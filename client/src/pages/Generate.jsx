import { useMemo, useState, useRef, useEffect } from 'react'

const Generate = () => {
  const [prompt, setPrompt] = useState('')
  const [negativePrompt, setNegativePrompt] = useState('')
  const [stylePreset, setStylePreset] = useState('Cinematic')
  const [aspectRatio, setAspectRatio] = useState('1:1')
  const [size, setSize] = useState('1024')
  const [seed, setSeed] = useState('')
  const [steps, setSteps] = useState(28)
  const [guidance, setGuidance] = useState(7)
  const [isHighDetail, setIsHighDetail] = useState(true)
  const [isSafeMode, setIsSafeMode] = useState(true)
  const [history, setHistory] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [imageSrc, setImageSrc] = useState('')
  const [lastPrompt, setLastPrompt] = useState('')
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [zoomedImage, setZoomedImage] = useState(false)
  const imageRef = useRef(null)

  const hints = useMemo(
    () => [
      'Cinematic astronaut portrait, reflective visor, soft rim light',
      'Ancient library carved in canyon walls, golden hour glow',
      'Minimalist product shot, glass bottle on wet stone, studio light',
      'Cyberpunk street market in monsoon rain, neon haze',
    ],
    [],
  )

  const apiBase = import.meta.env.VITE_API_BASE || ''

  const generateImage = async () => {
    const cleanPrompt = prompt.trim()
    if (!cleanPrompt) {
      setError('Please describe the image you want to create.')
      return
    }

    setStatus('loading')
    setError('')
    setNotice('')
    setImageSrc('')

    try {
      const response = await fetch(`${apiBase}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: cleanPrompt }),
      })

      const data = await response.json()
      console.log('Frontend received data:', data)

      if (!response.ok) {
        throw new Error(data?.error || 'Generation failed. Try again.')
      }

      let nextImageSrc = ''

      if (data?.imageBase64) {
        const mimeType = data?.mimeType || 'image/png'
        nextImageSrc = `data:${mimeType};base64,${data.imageBase64}`
      } else if (data?.imageUrl) {
        nextImageSrc = data.imageUrl
      } else if (Array.isArray(data?.images) && data.images.length > 0) {
        const first = data.images[0]
        if (first?.base64) {
          nextImageSrc = `data:image/png;base64,${first.base64}`
        } else if (first?.url) {
          nextImageSrc = first.url
        } else {
          throw new Error('No image data in response.')
        }
      } else {
        throw new Error('No image returned. Try a different prompt.')
      }

      setImageSrc(nextImageSrc)
      setLastPrompt(cleanPrompt)
      setHistory((prev) => {
        const next = [
          {
            id: `${Date.now()}`,
            prompt: cleanPrompt,
            image: nextImageSrc || undefined,
          },
          ...prev,
        ]
        return next.slice(0, 6)
      })
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError(err?.message || 'Something went wrong. Try again.')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await generateImage()
  }

  const handleCopyPrompt = async () => {
    if (!lastPrompt) return
    try {
      await navigator.clipboard.writeText(lastPrompt)
      setNotice('Prompt copied to clipboard.')
    } catch (err) {
      setError('Copy failed. Please copy manually.')
    }
  }

  const handleDownload = () => {
    if (!imageSrc) return
    const link = document.createElement('a')
    link.href = imageSrc
    link.download = 'render.png'
    link.click()
  }

  return (
    <div className="flex flex-col gap-10">
      {/* HERO SECTION - Enhanced with 3D & Gradients */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 p-16 border-2 border-gradient-to-r from-primary via-secondary to-accent shadow-3xl hover:shadow-2xl transition-all duration-300">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/40 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/40 rounded-full blur-3xl animate-bounce" style={{ animationDuration: '3s' }} />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="relative space-y-6 text-center">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500/40 to-primary/40 border-2 border-gradient-to-r from-cyan-400 to-primary rounded-full mx-auto hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-pointer animate-bounce" style={{ animationDuration: '2s' }}>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-200 font-bold">🎨 AI Image Generator</p>
          </div>
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-primary to-secondary leading-tight drop-shadow-lg hover:scale-105 transition-transform duration-300 animate-pulse" style={{ animationDuration: '2s' }}>
            Generate Stunning Images
          </h1>
          <p className="text-xl font-bold text-indigo-200 max-w-2xl mx-auto hover:text-indigo-100 transition-colors duration-300 animate-pulse" style={{ animationDelay: '0.5s', animationDuration: '2s' }}>
            Create professional-quality images with advanced AI. Fast, precise, and unlimited possibilities.
          </p>
        </div>
      </section>

      {/* CONTROLS SECTION - Dark theme with gradients */}
      <section className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        {/* Live Render & Prompt */}
        <div>
          {/* Live Render Section */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-primary/50 bg-gradient-to-br from-slate-900 via-primary/20 to-secondary/20 p-8 shadow-lg mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative">
              <div className="flex items-start justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-primary">🎬 Live render</h2>
                  <p className="text-sm text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent font-bold">AI canvas in real time</p>
                </div>
                <div className="flex items-center gap-2">
                  {lastPrompt ? (
                    <span className="rounded-full bg-gradient-to-r from-primary/30 to-secondary/30 border border-primary/50 backdrop-blur-sm px-4 py-2 text-xs text-slate-100 font-bold animate-pulse">
                      ✓ Generated
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-800/70 border border-slate-700/50 px-4 py-2 text-xs text-slate-400 font-semibold">
                      ⏳ Waiting
                    </span>
                  )}
                </div>
              </div>
              
              {/* Premium image container with multiple effects */}
              <div className="relative min-h-[400px] rounded-2xl border-2 border-slate-700/40 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950/80 p-2 overflow-hidden group/render shadow-deep"
                style={{
                  boxShadow: imageSrc ? '0 0 40px rgba(139, 92, 246, 0.2), inset 0 0 20px rgba(99, 102, 241, 0.1)' : 'none'
                }}
              >
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/0 via-primary/30 to-secondary/0 opacity-0 group-hover/render:opacity-100 transition duration-700" />
                
                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-primary/40 rounded-tl" />
                <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-secondary/40 rounded-br" />
                
                {status === 'loading' ? (
                  <div className="flex h-full flex-col items-center justify-center gap-6 text-slate-300">
                    {/* Premium loading spinner */}
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent blur-lg opacity-40 animate-pulse" />
                      <div className="absolute inset-0 rounded-full border-3 border-slate-700 border-t-2 border-t-primary border-r-2 border-r-secondary animate-spin" style={{ animationDuration: '1.5s' }} />
                      <div className="relative h-16 w-16 rounded-full bg-gradient-to-br from-slate-800 to-slate-900" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-white mb-1">Painting the scene...</p>
                      <p className="text-xs text-slate-400">Step {Math.min(Math.floor(Math.random() * 30) + 1, 30)} of 30</p>
                    </div>
                    
                    {/* Animated progress bar */}
                    <div className="w-full max-w-xs bg-slate-800/70 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary via-secondary to-primary animate-pulse"
                        style={{ width: '66%', animationDuration: '1.5s' }}
                      />
                    </div>
                  </div>
                ) : imageSrc ? (
                  <div className="relative w-full h-full">
                    <img 
                      ref={imageRef}
                      src={imageSrc} 
                      alt="Generated" 
                      onLoad={() => setIsImageLoaded(true)}
                      onError={(event) => console.log('Image Load Error:', event.currentTarget?.src)}
                      className="relative z-10 w-full h-[396px] rounded-xl object-cover shadow-deep group-hover/render:scale-[1.02] transition duration-500 cursor-zoom-in hover:cursor-zoom-out"
                      onClick={() => setZoomedImage(!zoomedImage)}
                    />
                    
                    {/* Image frame effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/10 via-transparent to-black/30 pointer-events-none" />
                    
                    {/* Glow effect behind image */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-2xl blur-xl -z-10 opacity-0 group-hover/render:opacity-100 transition duration-500" />
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-slate-400 py-12">
                    <div className="text-6xl opacity-20">🎨</div>
                    <div>
                      <p className="text-base font-bold text-white mb-1">Your masterpiece awaits</p>
                      <p className="text-sm text-slate-500">Write a prompt and generate something amazing</p>
                    </div>
                    <div className="mt-4 px-6 py-3 rounded-full border border-slate-700/50 text-xs text-slate-400 font-semibold">
                      Try: "cinematic portrait, dramatic lighting"
                    </div>
                  </div>
                )}
              </div>
              
              {/* Action buttons with enhanced styling */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  className="group/btn flex-1 rounded-full border border-slate-700/70 bg-gradient-to-r from-slate-800 to-slate-900 backdrop-blur-sm px-5 py-3 text-sm font-bold text-slate-100 hover:from-slate-700 hover:to-slate-800 hover:border-slate-600 transition duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl relative overflow-hidden group"
                  type="button"
                  onClick={handleDownload}
                  disabled={!imageSrc}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 -translate-x-full group-hover:translate-x-full" style={{ width: '200%' }} />
                  <span className="relative">📥 Download</span>
                </button>
                <button
                  className="group/btn flex-1 rounded-full border border-slate-700/70 bg-gradient-to-r from-slate-800 to-slate-900 backdrop-blur-sm px-5 py-3 text-sm font-bold text-slate-100 hover:from-slate-700 hover:to-slate-800 hover:border-slate-600 transition duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl relative overflow-hidden group"
                  type="button"
                  onClick={handleCopyPrompt}
                  disabled={!lastPrompt}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 -translate-x-full group-hover:translate-x-full" style={{ width: '200%' }} />
                  <span className="relative">📋 Copy prompt</span>
                </button>
                {imageSrc && (
                  <button
                    className="rounded-full border border-slate-700/70 bg-gradient-to-r from-slate-800 to-slate-900 px-4 py-3 text-sm font-bold text-slate-100 hover:from-slate-700 hover:to-slate-800 transition duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                    type="button"
                    onClick={() => setZoomedImage(!zoomedImage)}
                    title={zoomedImage ? 'Zoom out' : 'Zoom in'}
                  >
                    {zoomedImage ? '🔍−' : '🔍+'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Prompt Workspace */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-cyan-400/60 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-8 hover:border-cyan-300 hover:shadow-2xl transition-all duration-300 shadow-lg hover:scale-105 group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
          <div className="absolute -left-12 -bottom-12 h-32 w-32 rounded-full bg-gradient-to-tr from-cyan-400/40 to-transparent blur-3xl opacity-60 group-hover:opacity-100 animate-pulse transition duration-500" />
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-blue-400/40 to-transparent blur-3xl opacity-0 group-hover:opacity-60 animate-bounce transition duration-500" style={{ animationDuration: '3s' }} />
          
          <div className="relative">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div className="hover:scale-110 transition-transform duration-300">
                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 hover:from-cyan-200 hover:to-blue-200 transition-all duration-300 animate-pulse" style={{ animationDuration: '2.5s' }}>✨ Prompt Workspace</h2>
                <p className="text-sm text-cyan-100 font-bold hover:text-cyan-50 transition-colors duration-300">Describe your vision in detail</p>
              </div>
              <span className="rounded-full bg-gradient-to-r from-cyan-500/50 to-blue-500/50 border-2 border-cyan-300/80 px-4 py-2 text-xs font-bold text-cyan-100 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 animate-bounce" style={{ animationDuration: '2s' }}>
                🚀 Auto-enhanced
              </span>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="hover:scale-105 origin-left transition-transform duration-300">
                <label htmlFor="prompt" className="text-xs uppercase tracking-[0.2em] font-bold text-cyan-200 hover:text-cyan-100 transition-colors duration-300">
                  📝 Describe the image
                </label>
                <textarea
                  id="prompt"
                  className="mt-3 w-full rounded-2xl border-2 border-cyan-500/50 bg-gradient-to-br from-slate-700 to-slate-800 backdrop-blur-sm px-5 py-4 text-sm text-cyan-50 placeholder-cyan-300/60 focus:outline-none hover:border-cyan-400 transition-all duration-300 resize-none shadow-lg hover:shadow-cyan-500/20 origin-top-left"
                  placeholder="A luxury watch on black stone, soft rim light, hyper-detailed..."
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  rows={4}
                />
              </div>
              
              <div className="hover:scale-105 origin-left transition-transform duration-300">
                <label htmlFor="negative" className="text-xs uppercase tracking-[0.2em] font-bold text-blue-200 hover:text-blue-100 transition-colors duration-300">
                  ❌ Negative prompt
                </label>
                <input
                  id="negative"
                  className="mt-3 w-full rounded-2xl border-2 border-blue-500/50 bg-gradient-to-br from-slate-700 to-slate-800 backdrop-blur-sm px-5 py-3 text-sm text-blue-50 placeholder-blue-300/60 focus:outline-none hover:border-blue-400 transition-all duration-300 shadow-lg hover:shadow-blue-500/20 origin-top-left"
                  placeholder="Low quality, blur, watermark, artifacts..."
                  value={negativePrompt}
                  onChange={(event) => setNegativePrompt(event.target.value)}
                />
              </div>
              
              {error && (
                <div className="rounded-2xl bg-gradient-to-r from-red-500/30 to-pink-500/30 border-2 border-red-400/80 px-4 py-3 text-sm font-semibold text-red-200 shadow-lg animate-pulse flex items-center gap-2">
                  <span className="text-lg drop-shadow-lg">⚠️</span> {error}
                </div>
              )}
              {notice && (
                <div className="rounded-2xl bg-gradient-to-r from-green-500/30 to-cyan-500/30 border-2 border-green-400/80 px-4 py-3 text-sm font-semibold text-green-200 shadow-lg animate-pulse flex items-center gap-2">
                  <span className="text-lg drop-shadow-lg">✓</span> {notice}
                </div>
              )}
              
              <div className="flex gap-3 pt-2">
                <button
                  className="flex-1 rounded-full border-2 border-cyan-400/60 bg-gradient-to-r from-slate-700 to-slate-800 px-4 py-3 text-sm font-bold text-cyan-100 hover:text-cyan-50 hover:shadow-lg hover:shadow-cyan-500/40 transition duration-300 hover:scale-110 hover:border-cyan-300 active:scale-95 animate-pulse" style={{ animationDuration: '2s' }}
                  type="button"
                  onClick={() => setPrompt('')}
                >
                  Clear
                </button>
                <button
                  className="flex-1 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/60 transition duration-300 hover:scale-110 hover:-translate-y-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 animate-bounce" style={{ animationDuration: '2.5s' }}
                  type="submit"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="animate-spin">⚡</span>
                      Generating...
                    </>
                  ) : (
                    <>
                      <span>✨</span>
                      Generate
                    </>
                  )}
                </button>
              </div>
              
              <p className="text-xs text-cyan-200 font-bold hover:text-cyan-100 transition-colors duration-300 text-center animate-pulse" style={{ animationDuration: '3s' }}>We automatically enhance prompts with quality tags for optimal results.</p>
            </form>
          </div>
        </div>

        {/* Studio Controls */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-cyan-400/60 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-8 hover:border-cyan-300 hover:shadow-2xl transition-all duration-300 shadow-lg">
          
          <div className="relative">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">🎛️ Studio Controls</h2>
                <p className="text-sm text-cyan-100 font-semibold">Fine-tune your render</p>
              </div>
              <span className="rounded-full bg-gradient-to-r from-cyan-500/30 to-blue-500/30 border border-cyan-400/80 px-4 py-2 text-xs font-bold text-cyan-200 shadow-lg hover:shadow-cyan-500/40 transition duration-300">
                {stylePreset}
              </span>
            </div>
            
            <div className="space-y-6">
              {/* Style Preset */}
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-cyan-200 mb-3 flex items-center gap-2"><span>🎨</span> Style preset</p>
                <div className="flex flex-wrap gap-2">
                  {['Cinematic', 'Product', 'Illustration', 'Editorial'].map((style) => (
                    <button
                      key={style}
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-bold transition duration-300 hover:scale-105 ${
                        stylePreset === style
                          ? 'bg-gradient-to-r from-cyan-500/40 to-blue-500/30 text-cyan-50 border-2 border-cyan-400/80 shadow-lg hover:shadow-cyan-500/40'
                          : 'border-2 border-cyan-400/30 bg-gradient-to-br from-slate-700 to-slate-800 text-cyan-100 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-500/20 hover:text-cyan-50'
                      }`}
                      onClick={() => setStylePreset(style)}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Aspect Ratio & Size */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-cyan-200 mb-3 block flex items-center gap-2" htmlFor="aspect">
                    <span className="text-lg">📐</span> Aspect ratio
                  </label>
                  <select
                    id="aspect"
                    className="w-full rounded-2xl border-2 border-cyan-500/50 bg-slate-900 backdrop-blur-sm px-4 py-3 text-sm text-cyan-100 font-semibold focus:outline-none hover:border-cyan-400 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
                    style={{ colorScheme: 'dark' }}
                    value={aspectRatio}
                    onChange={(event) => setAspectRatio(event.target.value)}
                  >
                    {['1:1', '4:5', '3:2', '16:9', '9:16'].map((ratio) => (
                      <option key={ratio} value={ratio} style={{ backgroundColor: '#1e293b', color: '#e0f2fe' }}>
                        {ratio}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-blue-200 mb-3 block flex items-center gap-2" htmlFor="size">
                    <span className="text-lg">📏</span> Output size
                  </label>
                  <select
                    id="size"
                    className="w-full rounded-2xl border-2 border-blue-500/50 bg-slate-900 backdrop-blur-sm px-4 py-3 text-sm text-blue-100 font-semibold focus:outline-none hover:border-blue-400 transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
                    style={{ colorScheme: 'dark' }}
                    value={size}
                    onChange={(event) => setSize(event.target.value)}
                  >
                    {['512', '768', '1024', '1536'].map((value) => (
                      <option key={value} value={value} style={{ backgroundColor: '#1e293b', color: '#e0f2fe' }}>
                        {value}px
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Advanced Parameters */}
              <div className="pt-4 border-t border-cyan-400/20">
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-cyan-200 mb-4 flex items-center gap-2"><span>⚙️</span> Advanced tuning</p>
                
                <div className="grid gap-4 md:grid-cols-2 mb-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] font-bold text-cyan-200 block mb-2 flex items-center gap-2" htmlFor="seed">
                      <span>🌱</span> Seed
                    </label>
                    <input
                      id="seed"
                      className="w-full rounded-2xl border-2 border-cyan-500/50 bg-gradient-to-br from-slate-700 to-slate-800 backdrop-blur-sm px-4 py-3 text-sm text-cyan-50 placeholder-cyan-300/60 focus:outline-none hover:border-cyan-400 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
                      placeholder="Auto"
                      value={seed}
                      onChange={(event) => setSeed(event.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] font-bold block mb-2 flex items-center gap-2">
                      <span>🎯</span>
                      <span className="text-cyan-200">Steps:</span> 
                      <span className="text-lg drop-shadow-lg text-cyan-300 font-black">{steps}</span>
                    </label>
                    <input
                      className="w-full accent-cyan-500"
                      type="range"
                      min="10"
                      max="60"
                      value={steps}
                      onChange={(event) => setSteps(Number(event.target.value))}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs uppercase tracking-[0.2em] font-bold block mb-2 flex items-center gap-2">
                    <span>📊</span>
                    <span className="text-cyan-200">Guidance:</span> 
                    <span className="text-lg drop-shadow-lg text-blue-300 font-black">{guidance}</span>
                  </label>
                  <input
                    className="w-full accent-blue-500"
                    type="range"
                    min="2"
                    max="14"
                    value={guidance}
                    onChange={(event) => setGuidance(Number(event.target.value))}
                  />
                </div>

                {/* Checkboxes */}
                <div className="grid gap-3 md:grid-cols-2">
                  <label className="flex items-center gap-3 rounded-2xl border-2 border-cyan-400/60 bg-gradient-to-br from-slate-700 to-slate-800 px-4 py-3 text-sm text-cyan-50 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/40 transition cursor-pointer duration-300 hover:scale-105">
                    <input
                      type="checkbox"
                      checked={isHighDetail}
                      onChange={(event) => setIsHighDetail(event.target.checked)}
                      className="w-4 h-4 accent-cyan-500 rounded"
                    />
                    <span className="font-bold text-cyan-100 flex items-center gap-2"><span>✨</span> High detail</span>
                  </label>
                  <label className="flex items-center gap-3 rounded-2xl border-2 border-blue-400/60 bg-gradient-to-br from-slate-700 to-slate-800 px-4 py-3 text-sm text-blue-50 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/40 transition cursor-pointer duration-300 hover:scale-105">
                    <input
                      type="checkbox"
                      checked={isSafeMode}
                      onChange={(event) => setIsSafeMode(event.target.checked)}
                      className="w-4 h-4 accent-blue-500 rounded"
                    />
                    <span className="font-bold text-blue-100 flex items-center gap-2"><span>🛡️</span> Safety filter</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMPT STARTERS & RECENT RENDERS */}
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] mt-12">
        {/* Prompt Starters */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-cyan-400/60 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-8 hover:border-cyan-300 hover:shadow-2xl transition-all duration-300 shadow-lg">
          
          <div className="relative">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">💡 Prompt starters</h2>
                <p className="text-sm text-cyan-100 font-semibold">Pick a trending concept</p>
              </div>
              <span className="rounded-full bg-gradient-to-r from-cyan-500/30 to-blue-500/30 border border-cyan-400/80 px-4 py-2 text-xs font-bold text-cyan-200 shadow-lg hover:shadow-cyan-500/40 transition duration-300">
                🔥 Trending
              </span>
            </div>
            
            <div className="grid gap-3 md:grid-cols-2">
              {hints.map((hint, idx) => (
                <button
                  key={hint}
                  type="button"
                  className="group/hint rounded-2xl border-2 border-cyan-400/60 bg-gradient-to-br from-slate-700 to-slate-800 backdrop-blur-sm px-5 py-4 text-left text-sm text-cyan-50 font-bold shadow-lg hover:shadow-2xl hover:shadow-cyan-500/40 transition duration-300 hover:scale-105 hover:-translate-y-1 hover:border-cyan-300 relative overflow-hidden"
                  onClick={() => setPrompt(hint)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-transparent opacity-0 group-hover/hint:opacity-100 transition duration-500" />
                  <span className="relative flex items-start gap-2 text-cyan-100">
                    <span className="text-lg">✨</span>
                    <span>{hint}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Renders */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-blue-400/60 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-8 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 shadow-lg">
          
          <div className="relative">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">⏱️ Recent renders</h2>
                <p className="text-sm text-blue-100 font-semibold">Your latest generations</p>
              </div>
              <button className="rounded-full border-2 border-blue-400/60 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 px-4 py-2 text-xs font-bold text-blue-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/40 transition duration-300 hover:scale-105 shadow-lg">
                📂 Browse
              </button>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {history.length ? (
                history.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className="group/render flex flex-col gap-2 rounded-2xl border-2 border-blue-400/60 bg-gradient-to-br from-slate-700 to-slate-800 p-3 text-left transition duration-300 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105 hover:-translate-y-1 hover:border-blue-300"
                    onClick={() => {
                      if (item.image) setImageSrc(item.image)
                      setLastPrompt(item.prompt)
                    }}
                  >
                    <div className="relative h-32 w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-blue-400/40 group-hover/render:shadow-xl group-hover/render:shadow-blue-500/40 transition duration-300">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.prompt} 
                          className="h-full w-full object-cover group-hover/render:scale-110 transition duration-500" 
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <span className="text-3xl drop-shadow-lg">📸</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-blue-200 line-clamp-2 font-bold">{item.prompt}</p>
                  </button>
                ))
              ) : (
                <div className="col-span-2 text-center py-8">
                  <p className="text-base font-bold text-blue-200">No renders yet</p>
                  <span className="text-xs text-blue-100 font-semibold">Generate to populate your gallery</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Generate
