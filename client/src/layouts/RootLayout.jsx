import { NavLink, Outlet } from 'react-router-dom'
import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Generate', to: '/' },
  { label: 'Upload & Gen', to: '/upload' },
  { label: 'Templates', to: '/templates' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Showcase', to: '/showcase' },
  { label: 'About', to: '/about' },
]

const RootLayout = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="min-h-screen">
      {/* Animated background blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-primary/20 via-secondary/15 to-transparent blur-3xl animate-floaty" style={{ animationDelay: '0s' }} />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-gradient-to-bl from-accent/20 to-secondary/10 blur-3xl animate-floaty" style={{ animationDelay: '-2s' }} />
        <div className="absolute left-1/4 -bottom-32 h-80 w-80 rounded-full bg-gradient-to-tr from-success/15 to-accent/10 blur-3xl animate-floaty" style={{ animationDelay: '-4s' }} />
      </div>

      {/* Premium glass navbar */}
      <header className={`sticky top-0 z-50 transition duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
        <div className={`mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between transition duration-500 ${scrolled ? 'backdrop-blur-xl bg-white/10 rounded-2xl px-8 shadow-deep border border-white/20' : ''}`}>
          
          {/* Brand section with enhanced styling */}
          <div className="group flex items-center gap-4 cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-xl font-bold text-white shadow-deep transform group-hover:scale-110 transition duration-300">
                A
              </span>
            </div>
            <div className="transform group-hover:translate-x-1 transition duration-300">
              <p className="text-lg font-bold text-ink bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                AstraForge Studio
              </p>
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500 font-semibold">
                AI Image Generator
              </span>
            </div>
          </div>

          {/* Navigation with enhanced styling */}
          <nav className="hidden items-center gap-1 lg:flex backdrop-blur-sm bg-white/30 rounded-full p-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-soft scale-105'
                      : 'text-slate-600 hover:text-ink hover:bg-white/40 hover:scale-105'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Action buttons section */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Live badge with pulse effect */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-60 group-hover:opacity-100 transition duration-500 animate-pulse" />
              <span className="relative rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-xs font-bold text-white shadow-soft hover:shadow-deep transition duration-300 hover:scale-110 cursor-pointer inline-block">
                🔴 LIVE
              </span>
            </div>

            {/* Sign in button - REMOVED */}

            {/* Create button - Premium */}
            <button
              className="group relative rounded-full bg-gradient-to-r from-primary via-secondary to-accent px-7 py-2.5 text-sm font-bold text-white shadow-deep hover:shadow-deep transition duration-300 hover:scale-110 hover:-translate-y-1 overflow-hidden"
              type="button"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-secondary via-accent to-primary opacity-0 group-hover:opacity-100 transition duration-500" />
              <span className="relative flex items-center gap-2">
                ✨ Create
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content with smooth transitions */}
      <main className="relative px-6 pb-20 pt-6">
        <div className="mx-auto w-full max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default RootLayout
