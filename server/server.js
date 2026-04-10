const fetch = (...args) =>
  import('node-fetch').then(({ default: fetchFn }) => fetchFn(...args))
const path = require('path')
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config({ path: path.resolve(__dirname, '.env') })

const app = express()
const port = process.env.PORT || 4000

app.set('trust proxy', 1)
app.use(express.json({ limit: '2mb' }))
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  }),
)

const rateState = new Map()
const RATE_LIMIT_WINDOW_MS = 60 * 1000
const RATE_LIMIT_MAX = 10

const rateLimiter = (req, res, next) => {
  const ip = req.ip || 'unknown'
  const now = Date.now()
  const entry = rateState.get(ip) || { count: 0, start: now }

  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    entry.count = 0
    entry.start = now
  }

  entry.count += 1
  rateState.set(ip, entry)

  if (entry.count > RATE_LIMIT_MAX) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a minute and try again.',
    })
  }

  return next()
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/generate', rateLimiter, async (req, res) => {
  const { prompt, style = 'realistic', quantity = 1 } = req.body || {}
  
  console.log('📨 Request received:', { prompt, style, quantity })
  
  if (!prompt || typeof prompt !== 'string') {
    console.error('❌ Missing prompt')
    return res.status(400).json({ error: 'Prompt is required.' })
  }

  try {
    // Limit to max 2 images and generate in parallel for speed
    const maxImages = Math.min(Math.max(quantity || 1, 1), 2)
    console.log(`🎨 Generating ${maxImages} image(s) in ${style} style...`)
    
    // Generate images in parallel (faster than sequential)
    const imagePromises = []
    
    for (let i = 0; i < maxImages; i++) {
      imagePromises.push(
        (async () => {
          try {
            const seed = Math.floor(Math.random() * 999999)
            const enhancedPrompt = `${prompt}. ${style} style`
            const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
              enhancedPrompt,
            )}?width=1024&height=1024&seed=${seed}&model=flux`

            console.log(`📤 [${i + 1}] Fetching: ${enhancedPrompt.substring(0, 50)}...`)
            
            const controller = new AbortController()
            const timeoutId = setTimeout(() => controller.abort(), 60000) // 60 seconds per image
            
            const response = await fetch(imageUrl, { signal: controller.signal })
            clearTimeout(timeoutId)

            console.log(`📥 [${i + 1}] Response: ${response.status} ${response.statusText}`)
            
            if (!response.ok) {
              const errorBody = await response.text().catch(() => 'No body')
              console.error(`❌ [${i + 1}] Error:`, response.status, errorBody)
              throw new Error(`Image failed: ${response.statusText} (${response.status})`)
            }

            const arrayBuffer = await response.arrayBuffer()
            const buffer = Buffer.from(arrayBuffer)
            const base64Image = buffer.toString('base64')
            const mimeType = response.headers.get('content-type') || 'image/png'

            console.log(`✅ [${i + 1}] Generated: ${buffer.length} bytes`)
            
            return {
              id: i + 1,
              url: `data:${mimeType};base64,${base64Image}`,
              style: style,
              seed: seed,
              base64: base64Image,
              mimeType: mimeType
            }
          } catch (imgErr) {
            console.error(`❌ [${i + 1}] Error:`, imgErr?.message)
            return null
          }
        })()
      )
    }

    // Wait for all images in parallel
    const results = await Promise.all(imagePromises)
    const images = results.filter(img => img !== null)

    if (images.length === 0) {
      throw new Error('Failed to generate any images. Try a shorter prompt or try again in a moment.')
    }

    console.log(`✅ Generated ${images.length}/${maxImages} images successfully`)
    
    return res.json({
      success: true,
      images: images,
      count: images.length,
      processingTime: Date.now()
    })
  } catch (err) {
    console.error('❌ Backend Error:', err?.message || err)
    
    if (err.name === 'AbortError') {
      return res.status(504).json({ 
        error: 'AI service is slow right now. Try a shorter prompt (5-10 words max) or wait a moment and try again.' 
      })
    }
    
    return res.status(500).json({ 
      error: err?.message || 'Server error. Please try again in a moment.',
      details: process.env.NODE_ENV === 'development' ? err?.stack : undefined
    })
  }
})

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
