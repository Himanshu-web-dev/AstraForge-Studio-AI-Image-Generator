import { useState, useEffect, useRef } from 'react'

const highlights = [
  {
    title: 'Studio-grade control',
    body: 'Precision presets and guardrails keep every render on brand.',
    icon: '⚙️',
    gradient: 'from-primary/20 to-secondary/10',
  },
  {
    title: 'Campaign-ready formats',
    body: 'Export in exact aspect ratios with consistent visual direction.',
    icon: '📐',
    gradient: 'from-secondary/20 to-accent/10',
  },
  {
    title: 'Fast iteration loop',
    body: 'Render, review, and refine without breaking your flow.',
    icon: '⚡',
    gradient: 'from-accent/20 to-primary/10',
  },
  {
    title: 'Unified workspace',
    body: 'Prompts, history, and controls live together in one studio.',
    icon: '🎨',
    gradient: 'from-success/20 to-secondary/10',
  },
]

const stats = [
  { label: 'Renders Generated', value: 50000, suffix: '+' },
  { label: 'Active Users', value: 2500, suffix: '+' },
  { label: 'Projects Created', value: 12000, suffix: '+' },
  { label: 'Performance Boost', value: 85, suffix: '%' },
]

const Counter = ({ value, suffix = '' }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let current = 0
    const target = value
    const increment = target / 60
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 30)
    return () => clearInterval(timer)
  }, [value])

  return (
    <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent font-display">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

const Mouse3DCard = ({ children, index }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    
    const rotateX = (y - 0.5) * 20
    const rotateY = (x - 0.5) * -20
    
    setMousePos({ rotateX, rotateY })
  }

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${mousePos.rotateX || 0}deg) rotateY(${mousePos.rotateY || 0}deg)`,
        transition: mousePos.rotateX === 0 ? 'transform 0.6s ease-out' : 'none',
      }}
      className="h-full"
    >
      {children}
    </div>
  )
}

const About = () => {
  const [hoveredCard, setHoveredCard] = useState(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="flex flex-col gap-16">
      {/* HERO SECTION - Enhanced with 3D depth */}
      <div className="relative overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-white/95 via-white/90 to-white/80 p-12 shadow-deep">
        {/* Animated gradient overlays with parallax */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.25),transparent_50%)]"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(99,102,241,0.15),transparent_50%)]"
          style={{ transform: `translateY(${scrollY * -0.2}px)` }}
        />
        
        {/* Floating animated elements with multiple layers */}
        <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 opacity-20 blur-3xl animate-floaty" />
        <div className="absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-gradient-to-tl from-cyan-200 to-blue-300 opacity-20 blur-3xl animate-floaty" style={{ animationDelay: '2s' }} />
        <div className="absolute left-1/3 top-1/4 h-32 w-32 rounded-full bg-gradient-to-r from-secondary/30 to-accent/30 blur-2xl animate-floaty" style={{ animationDelay: '1s' }} />
        
        {/* Extra glow layers for depth */}
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gradient-to-bl from-amber-100/40 via-transparent to-transparent blur-2xl" />
        <div className="absolute left-0 bottom-0 h-48 w-48 rounded-full bg-gradient-to-tr from-cyan-100/30 via-transparent to-transparent blur-3xl animate-pulse" />

        <div className="relative z-10">
          <div className="inline-block mb-4">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500 font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-sm">
              🚀 Premium Studio
            </p>
          </div>
          
          <h1 className="mt-4 text-6xl md:text-7xl font-display text-ink leading-tight [text-shadow:0_4px_12px_rgba(0,0,0,0.05)]">
            Why <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-lg animate-pulse" style={{ animationDuration: '3s' }}>AstraForge</span>
            <br />
            <span className="text-5xl md:text-6xl">Studio?</span>
          </h1>
          
          <p className="mt-8 max-w-4xl text-lg md:text-xl text-slate-700 leading-relaxed font-light">
            AstraForge Studio blends <span className="font-semibold text-primary bg-primary/10 px-2 py-1 rounded-lg">cinematic prompting</span>, <span className="font-semibold text-secondary bg-secondary/10 px-2 py-1 rounded-lg">brand-friendly presets</span>, and <span className="font-semibold text-accent bg-accent/10 px-2 py-1 rounded-lg">rapid iteration</span> into a single premium workspace. Built for teams who need consistent, high-fidelity visuals.
          </p>
          
          <div className="mt-10 flex flex-wrap gap-3">
            {['✨ Studio-grade rendering', '🎯 Creative consistency', '⚡ Fast iteration'].map(
              (badge, idx) => (
                <span
                  key={badge}
                  className="rounded-full bg-gradient-to-r from-white/60 to-white/40 border border-white/80 backdrop-blur-sm px-5 py-3 text-sm font-semibold text-slate-700 shadow-soft hover:shadow-deep transition duration-300 hover:scale-110 cursor-pointer hover:from-white/80 hover:to-white/60 [animation:slide-up_0.6s_ease-out_forwards]"
                  style={{ animationDelay: `${idx * 0.1}s`, opacity: 0 }}
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      {/* STATS SECTION - Enhanced with 3D effects */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-2xl border border-white/50 bg-gradient-to-br from-white/80 to-white/60 p-8 shadow-soft hover:shadow-deep transition duration-500 cursor-pointer hover:scale-110 [transform-style:preserve-3d]"
            style={{
              animationDelay: `${index * 0.15}s`,
              perspective: '1000px',
            }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-1000 -translate-x-full group-hover:translate-x-full" style={{ width: '200%' }} />
            
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-secondary/5 to-accent/8 opacity-0 group-hover:opacity-100 transition duration-500" />
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-amber-200/40 to-transparent blur-2xl group-hover:scale-150 transition duration-500" />
            
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold group-hover:text-slate-700 transition">{stat.label}</p>
              <div className="mt-5 text-5xl md:text-6xl font-display font-bold group-hover:scale-110 transition duration-300 origin-bottom-left">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FEATURES GRID - Advanced 3D with mouse tracking */}
      <div className="grid gap-8 md:grid-cols-2">
        {highlights.map((item, index) => (
          <Mouse3DCard key={item.title} index={index}>
            <div
              className={`group relative h-full overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br ${item.gradient} bg-white/85 p-10 shadow-soft hover:shadow-deep transition duration-500 cursor-pointer [transform-style:preserve-3d]`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Triple-layer glow effect */}
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-amber-200/70 via-orange-200/50 to-transparent blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute -left-8 -bottom-8 h-28 w-28 rounded-full bg-gradient-to-tr from-cyan-200/60 to-blue-200/40 blur-2xl opacity-0 transition duration-500 group-hover:opacity-75" style={{ transitionDelay: '0.1s' }} />
              <div className="absolute top-1/2 left-1/2 h-20 w-20 rounded-full bg-gradient-to-b from-white/60 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition duration-500 -translate-x-1/2 -translate-y-1/2" />

              {/* Animated top border accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-40 bg-gradient-to-br from-white/50 via-transparent to-transparent transition duration-500" />

              <div className="relative z-10">
                {/* Icon with advanced animation */}
                <div className="text-7xl mb-6 transform transition duration-500 group-hover:scale-125 group-hover:rotate-[15deg] inline-block origin-center drop-shadow-lg">
                  {item.icon}
                </div>

                {/* Premium title with hover color change */}
                <h2 className="text-2xl md:text-3xl font-display text-ink transition duration-300 group-hover:text-primary group-hover:drop-shadow-lg">
                  {item.title}
                </h2>
                
                {/* Body text with enhanced styling */}
                <p className="mt-5 text-sm md:text-base text-slate-600 leading-relaxed font-light group-hover:text-slate-800 transition duration-300">
                  {item.body}
                </p>

                {/* Enhanced premium badge with animation */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex gap-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="h-2 w-2 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-30 group-hover:opacity-100 transition duration-500 transform scale-75 group-hover:scale-100"
                        style={{ transitionDelay: `${i * 0.08}s` }}
                      />
                    ))}
                  </div>
                  <span className="text-xs uppercase tracking-[0.15em] text-slate-400 font-bold group-hover:text-slate-700 transition duration-300">
                    Pro +
                  </span>
                </div>
              </div>
            </div>
          </Mouse3DCard>
        ))}
      </div>

      {/* CALL TO ACTION SECTION - Ultimate enhancement */}
      <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/95 via-white/90 to-white/80 p-16 shadow-deep">
        {/* Animated decorative elements */}
        <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full border-2 border-primary/20 opacity-40 animate-spin" style={{ animationDuration: '30s' }} />
        <div className="absolute -right-32 -bottom-32 h-64 w-64 rounded-full border-2 border-secondary/20 opacity-40 animate-spin" style={{ animationDuration: '40s', animationDirection: 'reverse' }} />
        
        {/* Gradient background decorations */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_30%,rgba(139,92,246,0.08)_50%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(99,102,241,0.1),transparent_60%)]" />

        <div className="relative z-10 max-w-3xl">
          <h3 className="text-5xl md:text-6xl font-display text-ink leading-tight [text-shadow:0_2px_8px_rgba(0,0,0,0.05)]">
            Ready to <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Transform</span> Your Workflow?
          </h3>
          
          <p className="mt-6 text-xl text-slate-700 leading-relaxed font-light">
            Join thousands of creative professionals who are already using AstraForge Studio to produce stunning, brand-consistent visuals at scale. No learning curve. Pure creative power.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-4 rounded-full font-bold text-white bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-deep hover:scale-105 transition duration-300 shadow-soft text-lg tracking-wide hover:from-accent hover:via-primary hover:to-secondary [animation:slide-up_0.6s_ease-out_forwards]">
              Start Free Trial
            </button>
            <button className="px-10 py-4 rounded-full font-bold text-ink border-2 border-primary bg-white/70 hover:bg-white hover:shadow-soft hover:scale-105 transition duration-300 text-lg tracking-wide [animation:slide-up_0.6s_ease-out_forwards]" style={{ animationDelay: '0.1s', opacity: 0 }}>
              View Pricing
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
      {/* HERO SECTION */}
      <div className="relative overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-white/90 via-white/85 to-white/80 p-12 shadow-deep">
        {/* Animated gradient overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.25),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(99,102,241,0.15),transparent_50%)]" />
        
        {/* Floating animated elements */}
        <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 opacity-20 blur-3xl animate-floaty" />
        <div className="absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-gradient-to-tl from-cyan-200 to-blue-300 opacity-20 blur-3xl animate-floaty" style={{ animationDelay: '2s' }} />
        <div className="absolute left-1/3 top-1/4 h-32 w-32 rounded-full bg-gradient-to-r from-secondary/30 to-accent/30 blur-2xl animate-floaty" style={{ animationDelay: '1s' }} />

        {/* Corner accent glow */}
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gradient-to-bl from-amber-100/40 via-transparent to-transparent blur-2xl" />

        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500 font-semibold">Premium Studio</p>
          <h1 className="mt-4 text-5xl md:text-6xl font-display text-ink leading-tight">
            Why <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">AstraForge</span> Studio?
          </h1>
          <p className="mt-6 max-w-4xl text-lg text-slate-700 leading-relaxed">
            AstraForge Studio blends <span className="font-semibold text-primary">cinematic prompting</span>, <span className="font-semibold text-secondary">brand-friendly presets</span>, and <span className="font-semibold text-accent">rapid iteration</span> into a single premium workspace. Built for teams who need consistent, high-fidelity visuals without the overhead of traditional production.
          </p>
          
          <div className="mt-8 flex flex-wrap gap-3">
            {['Studio-grade rendering', '✓ Creative consistency', '⚡ Fast iteration'].map(
              (badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-gradient-to-r from-white/60 to-white/40 border border-white/80 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-slate-700 shadow-soft hover:shadow-deep transition duration-300 hover:scale-105"
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="relative overflow-hidden rounded-2xl border border-white/50 bg-gradient-to-br from-white/70 to-white/50 p-6 shadow-soft hover:shadow-deep transition duration-500 group"
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-200/30 blur-2xl group-hover:opacity-50 opacity-0 transition duration-500" />
            
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold">{stat.label}</p>
              <div className="mt-4 text-4xl md:text-5xl font-display font-bold">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FEATURES GRID */}
      <div className="grid gap-8 md:grid-cols-2 [perspective:1200px]">
        {highlights.map((item, index) => (
          <div
            key={item.title}
            className="group relative rounded-3xl border border-white/50 bg-gradient-to-br from-white/80 via-white/70 to-white/60 p-8 shadow-soft hover:shadow-deep transition duration-500 [transform-style:preserve-3d] hover:-translate-y-2 hover:scale-[1.02] cursor-pointer"
            style={{
              transform: `rotateY(${index % 2 === 0 ? '-1.5deg' : '1.5deg'})`,
            }}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Multi-layer glow effect */}
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-amber-200/60 via-orange-200/40 to-transparent blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />
            <div className="absolute -left-6 -bottom-6 h-20 w-20 rounded-full bg-gradient-to-tl from-cyan-200/50 to-blue-200/30 blur-2xl opacity-0 transition duration-500 group-hover:opacity-75" style={{ transitionDelay: '0.1s' }} />
            
            {/* Animated border accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

            <div className="relative z-10">
              {/* Icon with animation */}
              <div className="text-5xl mb-4 transform transition duration-500 group-hover:scale-110 group-hover:rotate-12 inline-block">
                {item.icon}
              </div>

              <h2 className="text-2xl font-display text-ink transition duration-300 group-hover:text-primary">
                {item.title}
              </h2>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">{item.body}</p>

              {/* Premium badge */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex gap-1.5">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-40 group-hover:opacity-100 transition duration-500"
                      style={{ transitionDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <span className="text-xs uppercase tracking-[0.15em] text-slate-400 font-semibold group-hover:text-slate-600 transition duration-300">
                  Premium Feature
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CALL TO ACTION SECTION */}
      <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/90 to-white/70 p-12 shadow-deep">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_30%,rgba(139,92,246,0.05)_50%,transparent_70%)]" />
        <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full border border-amber-200/20 [animation:spin_20s_linear_infinite]" />
        <div className="absolute -right-20 -bottom-20 h-40 w-40 rounded-full border border-cyan-200/20 [animation:spin_25s_linear_infinite_reverse]" />

        <div className="relative z-10 max-w-3xl">
          <h3 className="text-3xl md:text-5xl font-display text-ink">
            Ready to Transform Your Workflow?
          </h3>
          <p className="mt-4 text-lg text-slate-600">
            Join thousands of creative professionals who are already using AstraForge Studio to produce stunning, brand-consistent visuals at scale. No learning curve. Pure creative power.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-deep hover:scale-105 transition duration-300 shadow-soft">
              Start Free Trial
            </button>
            <button className="px-8 py-3 rounded-full font-semibold text-ink border-2 border-primary bg-white/50 hover:bg-white hover:shadow-soft transition duration-300">
              View Pricing
            </button>
          </div>
        </div>
      </div>
    
