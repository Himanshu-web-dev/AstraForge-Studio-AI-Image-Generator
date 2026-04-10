import { useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Generate', to: '/' },
  { label: 'Templates', to: '/templates' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Showcase', to: '/showcase' },
  { label: 'About', to: '/about' },
]

const Signup = () => {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  useState(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.includes('@')) newErrors.email = 'Valid email is required'
    if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true)
      setTimeout(() => {
        navigate('/')
        setIsLoading(false)
      }, 500)
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Navbar */}
      <header className={`sticky top-0 z-50 transition duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
        <div className={`mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between transition duration-500 ${scrolled ? 'backdrop-blur-xl bg-white/10 rounded-2xl px-8 shadow-soft border border-white/20' : ''}`}>
          {/* Brand */}
          <div className="group flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition" />
              <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary via-secondary to-accent text-sm font-bold text-white shadow-soft">A</span>
            </div>
            <p className="text-base font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">AstraForge</p>
          </div>
          
          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 backdrop-blur-sm bg-white/30 rounded-full p-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 text-xs font-semibold transition ${isActive ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-soft' : 'text-slate-600 hover:text-ink hover:bg-white/40'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="rounded-full border-2 border-white/40 bg-white/50 px-4 py-2 text-xs font-semibold text-ink hover:bg-white/70 transition"
            >
              Sign in
            </button>
          </div>
        </div>
      </header>

      {/* Form Container */}
      <div className="flex-1 flex items-center justify-center p-4"        <div className="w-full max-w-md">        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-2">
            AstraForge
          </h1>
          <p className="text-slate-600">Create stunning visuals with AI</p>
        </div>

        {/* Sign Up Card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/95 via-white/90 to-white/80 p-8 shadow-deep">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(139,92,246,0.1),transparent_60%)] opacity-0 group-hover:opacity-100 transition" />
          
          <div className="relative space-y-6">
            <div>
              <h2 className="text-2xl font-display text-ink">Create Account</h2>
              <p className="mt-2 text-sm text-slate-600">Join thousands of creators using AstraForge</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`w-full px-4 py-2.5 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.fullName
                      ? 'border-red-300 bg-red-50/30'
                      : 'border-white/60 bg-white/70 hover:bg-white'
                  }`}
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-2.5 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.email
                      ? 'border-red-300 bg-red-50/30'
                      : 'border-white/60 bg-white/70 hover:bg-white'
                  }`}
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  className={`w-full px-4 py-2.5 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.password
                      ? 'border-red-300 bg-red-50/30'
                      : 'border-white/60 bg-white/70 hover:bg-white'
                  }`}
                />
                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  className={`w-full px-4 py-2.5 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.confirmPassword
                      ? 'border-red-300 bg-red-50/30'
                      : 'border-white/60 bg-white/70 hover:bg-white'
                  }`}
                />
                {errors.confirmPassword && <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>}
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  className="mt-1 cursor-pointer"
                />
                <label className="text-xs text-slate-600 cursor-pointer">
                  I agree to the <span className="font-semibold text-primary hover:underline">Terms of Service</span> and <span className="font-semibold text-primary hover:underline">Privacy Policy</span>
                </label>
              </div>
              {errors.agreeToTerms && <p className="text-xs text-red-600">{errors.agreeToTerms}</p>}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-6 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold py-2.5 shadow-soft hover:shadow-deep hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center gap-3 py-2">
              <div className="flex-1 h-px bg-white/40" />
              <span className="text-xs text-slate-500">or</span>
              <div className="flex-1 h-px bg-white/40" />
            </div>

            {/* Social Sign Up */}
            <div className="grid grid-cols-2 gap-3">
              <button className="group flex items-center justify-center gap-2 rounded-lg border-2 border-white/60 bg-white/70 hover:bg-white hover:border-primary/50 hover:shadow-soft py-3 transition font-medium text-sm overflow-hidden">
                <span className="group-hover:scale-110 transition text-lg">🌐</span>
                <span className="group-hover:text-primary transition">Google</span>
              </button>
              <button className="group flex items-center justify-center gap-2 rounded-lg border-2 border-white/60 bg-white/70 hover:bg-white hover:border-slate-900/50 hover:shadow-soft py-3 transition font-medium text-sm overflow-hidden">
                <span className="group-hover:scale-110 transition text-lg">🐙</span>
                <span className="group-hover:text-slate-900 transition">GitHub</span>
              </button>
            </div>

            {/* Sign In Link */}
            <div className="text-center pt-4 border-t border-white/40">
              <p className="text-sm text-slate-600">
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="font-semibold text-primary hover:text-primary/80 transition"
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-lg bg-white/50 border border-white/60">
            <p className="text-2xl mb-1">🎨</p>
            <p className="text-xs font-semibold text-slate-700">Free Trial</p>
          </div>
          <div className="p-4 rounded-lg bg-white/50 border border-white/60">
            <p className="text-2xl mb-1">🚀</p>
            <p className="text-xs font-semibold text-slate-700">Quick Start</p>
          </div>
          <div className="p-4 rounded-lg bg-white/50 border border-white/60">
            <p className="text-2xl mb-1">🛡️</p>
            <p className="text-xs font-semibold text-slate-700">Secure</p>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
