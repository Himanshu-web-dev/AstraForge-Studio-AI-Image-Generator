import { useState } from 'react'

const UploadGenerate = () => {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [generatedImages, setGeneratedImages] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedStyle, setSelectedStyle] = useState('realistic')
  const [prompt, setPrompt] = useState('')
  const [generatingStatus, setGeneratingStatus] = useState('')

  const generationStyles = [
    { id: 'realistic', name: '📸 Realistic', desc: 'HD Photo Quality', icon: '✨' },
    { id: 'artistic', name: '🎨 Artistic', desc: 'Painted Look', icon: '🖌️' },
    { id: 'cinematic', name: '🎬 Cinematic', desc: 'Movie Style', icon: '🎞️' },
    { id: 'fantasy', name: '✨ Fantasy', desc: 'Magical World', icon: '🌙' },
    { id: 'minimal', name: '⚪ Minimal', desc: 'Clean & Simple', icon: '◻️' },
    { id: 'vintage', name: '📷 Vintage', desc: 'Retro Classic', icon: '🎞️' },
  ]

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) processImage(files[0])
  }

  const handleFileSelect = (e) => {
    const files = e.target.files
    if (files.length > 0) processImage(files[0])
  }

  const processImage = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage({
        src: e.target.result,
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2),
      })
      setGeneratedImages([])
    }
    reader.readAsDataURL(file)
  }

  const handleGenerate = async () => {
    if (!uploadedImage) {
      alert('Please upload an image first')
      return
    }

    if (!prompt.trim()) {
      alert('Please add a prompt or select a template')
      return
    }

    setIsGenerating(true)
    setGeneratingStatus('🚀 Starting image generation...')
    
    try {
      console.log('\n' + '='.repeat(50))
      console.log('📤 SENDING REQUEST TO BACKEND:')
      console.log('='.repeat(50))
      console.log('• Endpoint: POST /api/generate')
      console.log('• Prompt:', prompt.trim())
      console.log('• Style:', selectedStyle)
      console.log('• Quantity: 3')
      console.log('='.repeat(50) + '\n')
      
      setGeneratingStatus('⏳ Waiting for AI service (this may take 5-15 seconds)...')
      
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 120000) // 2 minute timeout

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          style: selectedStyle,
          prompt: prompt.trim(),
          quantity: 3,
        }),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const errorMsg = errorData.error || `Server error: ${response.status}`
        setGeneratingStatus(`❌ Error: ${errorMsg}`)
        console.error('❌ HTTP Error:', response.status, errorMsg)
        throw new Error(errorMsg)
      }

      setGeneratingStatus('🎨 Processing images...')
      let data;
      try {
        data = await response.json()
      } catch (parseErr) {
        console.error('❌ Failed to parse JSON:', parseErr.message)
        throw new Error(`Server returned invalid JSON: ${parseErr.message}`)
      }
      
      // Log everything for debugging
      console.log('\n' + '='.repeat(60))
      console.log('📥 RESPONSE RECEIVED FROM SERVER:')
      console.log('='.repeat(60))
      console.log('Status:', response.status)
      console.log('Headers:', {
        'content-type': response.headers.get('content-type'),
        'content-length': response.headers.get('content-length'),
      })
      console.log('Data type:', typeof data)
      console.log('Data keys:', Object.keys(data || {}))
      console.log('Has images key:', 'images' in (data || {}))
      console.log('Images type:', typeof data?.images)
      console.log('Images is array:', Array.isArray(data?.images))
      console.log('Images length:', data?.images?.length || 0)
      console.log('\nFull response:')
      console.log(JSON.stringify(data, null, 2))
      console.log('='.repeat(60) + '\n')
      
      // Normalize response for base64-only or images array
      if (!data) {
        throw new Error('Server returned empty response')
      }

      let normalizedImages = []

      if (data.imageBase64) {
        const mimeType = data?.mimeType || 'image/png'
        normalizedImages = [
          {
            id: 1,
            src: `data:${mimeType};base64,${data.imageBase64}`,
            style: selectedStyle,
            seed: 0,
          },
        ]
      } else if (Array.isArray(data.images) && data.images.length > 0) {
        normalizedImages = data.images.map((img, index) => ({
          id: index + 1,
          src: img.url,
          style: selectedStyle,
          seed: img.seed || 0,
        }))
      } else {
        throw new Error('No image data in response')
      }

      console.log(`✅ SUCCESS! ${normalizedImages.length} images received!`)
      setGeneratingStatus(
        `✅ Generated ${normalizedImages.length} images${data.processingTime ? ` in ${data.processingTime}ms` : ''}`,
      )
      setGeneratedImages(normalizedImages)
      
      setTimeout(() => setGeneratingStatus(''), 3000)
    } catch (error) {
      console.error('❌ Error:', error)
      console.error('Full error object:', error)
      setGeneratingStatus(`❌ ${error.message}`)
      
      if (error.name === 'AbortError') {
        alert('⏱️ Request timed out. The image service is taking too long. Please try again with a simpler prompt.')
      } else {
        alert(`⚠️ Generation failed:\n\n${error.message}\n\n💡 Tips:\n• Make sure backend is running (npm run dev in server folder)\n• Wait 2-3 minutes and try again\n• Try a shorter, simpler prompt\n• Check browser console (F12) for more details`)
      }
    } finally {
      setIsGenerating(false)
    }
  }

  const handleClear = () => {
    setUploadedImage(null)
    setGeneratedImages([])
    setPrompt('')
  }

  const handleDownload = (imgSrc, index) => {
    const link = document.createElement('a')
    link.href = imgSrc
    link.download = `generated-${selectedStyle}-${index + 1}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleShare = async (imgSrc, index) => {
    try {
      if (navigator.share) {
        const blob = await fetch(imgSrc).then(r => r.blob())
        const file = new File([blob], `generated-${selectedStyle}-${index + 1}.png`, { type: 'image/png' })
        await navigator.share({
          files: [file],
          title: 'AI Generated Image',
          text: `Check out my AI-generated image in ${selectedStyle} style!`
        })
      } else {
        alert('Share functionality not supported. Image link copied to clipboard!')
        navigator.clipboard.writeText(imgSrc)
      }
    } catch (error) {
      console.log('Share cancelled or failed')
    }
  }

  return (
    <section className="flex flex-col gap-12 pb-20">
      {/* HERO SECTION */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-primary/40 to-secondary/50 p-16 border-2 border-primary/80 shadow-3xl transform transition-all duration-500 hover:scale-105" style={{ perspective: '1000px' }}>
        <div className="absolute inset-0 transform" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-bounce" style={{ animationDuration: '4s' }} />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
        
        <div className="relative space-y-6 text-center transform transition-transform duration-500" style={{ transformStyle: 'preserve-3d' }}>
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-500/50 to-primary/50 border-2 border-cyan-400 rounded-full shadow-lg animate-bounce hover:shadow-2xl transition-all" style={{ animationDuration: '2s', boxShadow: '0 0 30px rgba(34, 211, 238, 0.5)' }}>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-50 font-bold drop-shadow-lg filter brightness-110">✨ AI Magic Generator</p>
          </div>
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-cyan-100 to-blue-100 leading-tight drop-shadow-xl animate-pulse" style={{ animationDuration: '2.5s', textShadow: '0 0 30px rgba(34, 211, 238, 0.6), 0 0 60px rgba(59, 130, 246, 0.4)', filter: 'brightness(1.1)' }}>
            Transform Your Images
          </h1>
          <p className="text-xl font-bold text-cyan-50 max-w-2xl mx-auto drop-shadow-lg filter brightness-105 animate-fade-in" style={{ textShadow: '0 0 20px rgba(34, 211, 238, 0.4)' }}>
            Upload any image and watch AI transform it into 6 stunning artistic styles in seconds. Professional quality, incredible results.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="grid gap-12 lg:grid-cols-2">
        
        {/* LEFT: UPLOAD & GENERATE */}
        <div className="space-y-8">
          
          {/* Upload Area - Premium Card */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`group relative rounded-3xl border-3 transition-all duration-300 cursor-pointer overflow-hidden transform hover:scale-105 ${
              isDragging
                ? 'border-primary bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/20 shadow-3xl scale-105'
                : 'border-primary/60 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10 hover:border-primary/80 hover:bg-gradient-to-br hover:from-primary/30 hover:via-secondary/20 hover:to-accent/15 shadow-2xl hover:shadow-3xl'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {uploadedImage ? (
              <div className="relative p-8 space-y-6">
                <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-primary/50 shadow-deep group">
                  <img src={uploadedImage.src} alt="Uploaded" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-primary via-secondary to-accent px-4 py-1 rounded-full text-white text-xs font-bold shadow-lg animate-pulse">
                    Ready ✓
                  </div>
                </div>

                <div className="relative space-y-3 bg-gradient-to-br from-primary/30 to-secondary/20 backdrop-blur-sm rounded-2xl p-4 border-2 border-primary/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl drop-shadow-lg">📁</span>
                        <p className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-primary uppercase tracking-wider">File Info</p>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg drop-shadow-lg">🖼️</span>
                        <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-primary">{uploadedImage.name}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg drop-shadow-lg">💾</span>
                        <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent font-bold">{uploadedImage.size} MB</p>
                      </div>
                    </div>
                    <button
                      onClick={handleClear}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500/40 to-pink-500/40 border-2 border-red-400/80 text-red-200 text-xs font-bold hover:from-red-500/60 hover:to-pink-500/60 hover:shadow-lg transition flex items-center gap-1"
                    >
                      <span>🔄</span>
                      Change
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative p-12 text-center space-y-6">
                <div className="flex items-center justify-center">
                  <div className="relative inline-block">
                    {/* Camera Body */}
                    <div className="text-9xl animate-bounce drop-shadow-lg filter brightness-150">📷</div>
                    {/* Camera Flash Effect */}
                    <div className="absolute top-2 right-2 w-6 h-6 bg-yellow-300 rounded-full animate-pulse shadow-lg"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-primary to-secondary drop-shadow-lg">Drag & Drop Your Image</p>
                  <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">or click to select from your device</p>
                </div>
                <div className="flex gap-4 justify-center text-xs font-bold">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-300/40 to-cyan-500/40 border border-cyan-400/80 text-cyan-200">✓ JPG</span>
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary/40 to-secondary/40 border border-primary/80 text-blue-200">✓ PNG</span>
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-secondary/40 to-accent/40 border border-secondary/80 text-purple-200">✓ WebP</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* STYLES SECTION */}
          {uploadedImage && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-primary"><span className="text-2xl drop-shadow-lg">🎨</span> Choose Style</p>
                <div className="h-px flex-1 bg-gradient-to-r from-primary via-secondary to-accent" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {generationStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`group/style relative p-4 rounded-xl transition-all duration-300 border-2 overflow-hidden transform ${
                      selectedStyle === style.id
                        ? 'border-primary bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/20 shadow-2xl scale-105 hover:scale-110 hover:shadow-3xl'
                        : 'border-white/20 bg-gradient-to-br from-white/10 to-white/5 hover:border-primary/50 hover:bg-primary/10 hover:scale-105'
                    }`}
                    style={selectedStyle === style.id ? { boxShadow: '0 0 25px rgba(79, 70, 229, 0.5)' } : {}}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover/style:opacity-100 transition-all duration-300" />
                    <div className="relative space-y-2 text-center">
                      <p className="text-5xl drop-shadow-lg filter brightness-150 animate-pulse hover:animate-bounce">{style.icon}</p>
                      <p className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-primary">{style.name}</p>
                      <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">{style.desc}</p>
                    </div>
                    {selectedStyle === style.id && (
                      <div className="absolute top-2 right-2 text-lg drop-shadow-lg animate-bounce">✨</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PROMPT INPUT */}
          {uploadedImage && (
            <div className="space-y-3">
              <label className="text-sm font-bold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"><span className="text-2xl drop-shadow-lg">✨</span> Add Details (Optional)</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Add sunset lighting', 'Make it more vibrant', 'Golden hour mood'"
                className="w-full h-24 px-4 py-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 border-2 border-primary/50 text-white placeholder-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-primary/80 focus:border-primary/80 backdrop-blur-sm resize-none text-sm transition"
              />
              <p className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Combine with your selected style for best results</p>
            </div>
          )}

          {/* GENERATE BUTTON */}
          {uploadedImage && (
            <div className="space-y-4">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="group relative w-full py-4 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent font-black text-white text-lg uppercase tracking-wider shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:scale-100 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center gap-3">
                  {isGenerating ? (
                    <>
                      <span className="animate-spin">⚡</span>
                      Creating Magic...
                    </>
                  ) : (
                    <>
                      ✨ Generate Variations
                    </>
                  )}
                </span>
              </button>
              
              {/* Status message */}
              {generatingStatus && (
                <div className="p-4 bg-gradient-to-r from-primary/30 to-secondary/30 border-2 border-primary/70 rounded-lg text-cyan-50 text-sm text-center font-bold animate-pulse flex items-center justify-center gap-2 drop-shadow-lg" style={{ boxShadow: '0 0 20px rgba(79, 70, 229, 0.4)' }}>
                  <span className="text-lg drop-shadow-lg">⚡</span>
                  {generatingStatus}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT: RESULTS GALLERY */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-secondary via-accent to-primary"><span className="text-2xl drop-shadow-lg">🎁</span> Your Creations</p>
              <div className="h-px flex-1 bg-gradient-to-r from-secondary via-accent to-primary" />
            </div>
            {generatedImages.length > 0 && (
              <span className="px-4 py-1 bg-gradient-to-r from-primary/30 to-secondary/30 border border-primary/50 rounded-full text-primary text-xs font-bold">
                {generatedImages.length} Ready
              </span>
            )}
          </div>

          {generatedImages.length > 0 ? (
            <div className="space-y-4">
              {generatedImages.map((img, idx) => (
                <div
                  key={img.id}
                  className="group relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white/10 to-white/5 animate-fade-in"
                >
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden bg-slate-900 cursor-pointer" onClick={() => handleDownload(img.src, idx)}>
                    <img src={img.src} alt={`Result ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

                    {/* Result Number Badge */}
                    <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold text-sm shadow-lg">
                      #{idx + 1}
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="text-center space-y-2">
                        <p className="text-white font-bold text-sm">Click to Download</p>
                        <p className="text-white/80 text-xs">or use button below</p>
                      </div>
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="p-5 space-y-4 bg-gradient-to-b from-primary/10 to-secondary/5 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-lg drop-shadow-lg">🎨</span>
                      <div>
                        <p className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-primary uppercase tracking-wider">Style</p>
                        <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-primary capitalize">
                          {generationStyles.find(s => s.id === img.style)?.name}
                        </p>
                      </div>
                    </div>

                    {img.prompt && (
                      <div className="bg-gradient-to-br from-primary/20 to-secondary/10 border-2 border-primary/40 rounded-lg p-2.5">
                        <div className="flex items-start gap-2">
                          <span className="text-lg drop-shadow-lg">✍️</span>
                          <div className="flex-1">
                            <p className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Description:</p>
                            <p className="text-xs text-white font-medium mt-1">{img.prompt}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-primary/20">
                      <button 
                        onClick={() => handleDownload(img.src, idx)}
                        className="group/btn px-3 py-2.5 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-2xl hover:scale-110 transition duration-300 overflow-hidden relative">
                        <div className="absolute inset-0 bg-white/0 group-hover/btn:bg-white/20 transition" />
                        <span className="relative flex items-center justify-center gap-2">
                          <span>⬇️</span>
                          <span>Download</span>
                        </span>
                      </button>

                      <button 
                        onClick={() => handleShare(img.src, idx)}
                        className="group/btn px-3 py-2.5 rounded-lg border-2 border-primary/50 text-primary text-xs font-bold uppercase tracking-wider hover:bg-primary/20 hover:scale-110 transition duration-300">
                        <span className="flex items-center justify-center gap-2">
                          <span>🔗</span>
                          <span>Share</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-96 rounded-2xl border-2 border-dashed border-primary/50 bg-gradient-to-br from-primary/20 to-secondary/10 flex flex-col items-center justify-center text-center space-y-4">
              <div className="text-8xl drop-shadow-lg filter brightness-150 animate-pulse">🎨</div>
              <div className="space-y-2">
                <p className="text-white font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">No Creations Yet</p>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent text-sm">Upload an image and generate variations to see your results here</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-primary font-bold">Easy Process</p>
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">How It Works</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            { num: '1️⃣', title: 'Upload', desc: 'Choose your image', icon: '📸' },
            { num: '2️⃣', title: 'Select Style', desc: 'Pick your transformation', icon: '🎨' },
            { num: '3️⃣', title: 'Generate', desc: 'AI creates variations', icon: '✨' },
            { num: '4️⃣', title: 'Download', desc: 'Save & share results', icon: '📥' },
          ].map((step, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border-2 border-primary/50 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10 p-6 text-center hover:border-primary/80 hover:bg-gradient-to-br hover:from-primary/30 hover:via-secondary/20 hover:to-accent/20 hover:shadow-2xl transition-all duration-300 hover:scale-105 transform"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
              <div className="relative space-y-3">
                <p className="text-6xl mb-2 drop-shadow-lg filter brightness-150 animate-bounce">{step.icon}</p>
                <p className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-primary">{step.title}</p>
                <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { icon: '🚀', title: 'Lightning Fast', desc: 'Get results in seconds' },
          { icon: '🎯', title: '6 Unique Styles', desc: 'Endless creative possibilities' },
          { icon: '💎', title: 'Premium Quality', desc: 'Professional-grade output' },
        ].map((feature, idx) => (
          <div
            key={idx}
            className="group relative rounded-2xl border-2 border-secondary/70 bg-gradient-to-br from-secondary/20 via-accent/10 to-primary/10 p-8 hover:border-secondary/90 hover:bg-gradient-to-br hover:from-secondary/30 hover:via-accent/20 hover:to-primary/20 hover:shadow-2xl transition-all duration-300 hover:scale-105 transform"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
            <div className="relative space-y-3">
              <p className="text-6xl drop-shadow-lg filter brightness-150 animate-pulse hover:animate-bounce">{feature.icon}</p>
              <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">{feature.title}</p>
              <p className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default UploadGenerate
