import { useState, useMemo } from 'react'

const showcaseItems = [
  { id: 1, title: 'Luxury Product Still Life', category: 'Product', industry: 'Jewelry', description: 'Premium jewelry photography with studio lighting and reflective surfaces', tags: ['luxury', 'jewelry', 'studio'], views: '12.4K', likes: '2.8K', gradient: 'from-slate-900 via-slate-800 to-slate-700', icon: '💎', position: 'top-3 right-3 text-4xl opacity-40' },
  { id: 2, title: 'Editorial Fashion Portraits', category: 'Portrait', industry: 'Fashion', description: 'High-fashion editorial photography with professional lighting setups', tags: ['fashion', 'editorial', 'portrait'], views: '18.9K', likes: '4.2K', gradient: 'from-rose-300 via-pink-200 to-purple-300', icon: '👗', position: 'top-3 right-3 text-4xl opacity-35' },
  { id: 3, title: 'Minimal Packaging Mockups', category: 'Design', industry: 'Packaging', description: 'Clean, minimalist product packaging with sustainable design focus', tags: ['packaging', 'minimal', 'product'], views: '9.2K', likes: '1.9K', gradient: 'from-blue-200 via-cyan-200 to-teal-300', icon: '📦', position: 'top-3 right-3 text-4xl opacity-30' },
  { id: 4, title: 'Cinematic Moodboards', category: 'Concept', industry: 'Entertainment', description: 'Atmospheric cinematic visuals for film and video production inspiration', tags: ['cinematic', 'film', 'mood'], views: '22.5K', likes: '5.1K', gradient: 'from-indigo-800 via-purple-900 to-black', icon: '🎬', position: 'top-3 right-3 text-4xl opacity-45' },
  { id: 5, title: 'Architectural Concepts', category: 'Architecture', industry: 'Real Estate', description: 'Modern architectural visualizations with professional rendering techniques', tags: ['architecture', 'design', 'real-estate'], views: '14.7K', likes: '3.3K', gradient: 'from-slate-500 via-slate-400 to-gray-300', icon: '🏢', position: 'top-3 right-3 text-4xl opacity-40' },
  { id: 6, title: 'Fashion Lookbooks', category: 'Fashion', industry: 'Apparel', description: 'Complete seasonal fashion collections presented in professional lookbook format', tags: ['fashion', 'lookbook', 'apparel'], views: '16.8K', likes: '3.7K', gradient: 'from-purple-400 via-pink-300 to-red-300', icon: '👠', position: 'top-3 right-3 text-4xl opacity-35' },
  { id: 7, title: 'Food & Beverage Styling', category: 'Food', industry: 'Culinary', description: 'Gourmet food photography with professional styling and plating techniques', tags: ['food', 'beverage', 'culinary'], views: '20.1K', likes: '4.8K', gradient: 'from-orange-400 via-yellow-300 to-amber-400', icon: '🍽️', position: 'top-3 right-3 text-4xl opacity-40' },
  { id: 8, title: 'Interior Design Renders', category: 'Interior', industry: 'Real Estate', description: 'Photorealistic interior spaces showcasing luxury home design aesthetics', tags: ['interior', 'design', 'luxury'], views: '17.3K', likes: '3.9K', gradient: 'from-emerald-400 via-teal-300 to-cyan-300', icon: '🛋️', position: 'top-3 right-3 text-4xl opacity-35' },
  { id: 9, title: 'Brand Campaign Assets', category: 'Marketing', industry: 'Advertising', description: 'Complete marketing campaign visuals ready for multi-channel deployment', tags: ['marketing', 'campaign', 'brand'], views: '25.6K', likes: '5.9K', gradient: 'from-blue-600 via-indigo-500 to-purple-600', icon: '📢', position: 'top-3 right-3 text-4xl opacity-45' },
  { id: 10, title: 'Lifestyle Content', category: 'Lifestyle', industry: 'Wellness', description: 'Authentic lifestyle imagery for social media and brand storytelling', tags: ['lifestyle', 'wellness', 'social'], views: '13.5K', likes: '3.1K', gradient: 'from-amber-300 via-orange-300 to-red-300', icon: '🌟', position: 'top-3 right-3 text-4xl opacity-38' },
]

const categories = ['All', 'Product', 'Portrait', 'Design', 'Concept', 'Architecture', 'Fashion', 'Food', 'Interior', 'Marketing', 'Lifestyle']

// Preview SVG Graphics System
const PreviewGraphic = ({ item }) => {
  const getDetailElements = (id) => {
    switch(id) {
      case 1: // Jewelry
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <circle cx="100" cy="80" r="35" fill="rgba(255,255,255,0.1)" />
            <path d="M 65 80 Q 65 65 100 50 Q 135 65 135 80" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <circle cx="100" cy="80" r="20" fill="rgba(255,255,255,0.2)" />
            <circle cx="100" cy="75" r="8" fill="rgba(255,255,255,0.4)" />
          </svg>
        )
      case 2: // Fashion
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <path d="M 100 20 L 130 60 L 120 60 L 120 130 L 80 130 L 80 60 L 70 60 Z" fill="rgba(255,255,255,0.3)" />
            <circle cx="100" cy="35" r="12" fill="rgba(255,255,255,0.4)" />
            <path d="M 70 70 L 130 70" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          </svg>
        )
      case 3: // Packaging
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="50" y="30" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <line x1="50" y1="55" x2="150" y2="55" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="50" y1="85" x2="150" y2="85" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <circle cx="100" cy="65" r="6" fill="rgba(255,255,255,0.2)" />
            <path d="M 50 30 L 40 15 L 150 15 L 160 30" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
        )
      case 4: // Cinematic
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="30" y="40" width="140" height="80" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <path d="M 30 40 L 20 30 M 170 40 L 180 30 M 170 120 L 180 130 M 30 120 L 20 130" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            <circle cx="100" cy="80" r="12" fill="rgba(255,255,255,0.15)" />
            <path d="M 85 80 L 115 80 M 100 65 L 100 95" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          </svg>
        )
      case 5: // Architecture
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="60" y="50" width="20" height="80" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <rect x="90" y="40" width="20" height="90" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <rect x="120" y="60" width="20" height="70" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <circle cx="70" cy="60" r="2" fill="rgba(255,255,255,0.4)" />
            <circle cx="100" cy="50" r="2" fill="rgba(255,255,255,0.4)" />
            <line x1="50" y1="130" x2="150" y2="130" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
        )
      case 6: // Fashion Lookbook
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <path d="M 100 20 L 130 60 L 120 60 L 120 130 L 80 130 L 80 60 L 70 60 Z" fill="rgba(255,255,255,0.25)" opacity="0.8" />
            <path d="M 60 40 L 80 70 L 75 130 L 45 130 Z" fill="rgba(255,255,255,0.15)" opacity="0.6" />
            <path d="M 140 40 L 120 70 L 125 130 L 155 130 Z" fill="rgba(255,255,255,0.15)" opacity="0.6" />
            <circle cx="100" cy="30" r="10" fill="rgba(255,255,255,0.3)" />
          </svg>
        )
      case 7: // Food
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <circle cx="100" cy="80" r="35" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
            <path d="M 65 80 Q 75 65 100 55 Q 125 65 135 80" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <circle cx="90" cy="75" r="4" fill="rgba(255,255,255,0.3)" />
            <circle cx="110" cy="78" r="3" fill="rgba(255,255,255,0.2)" />
          </svg>
        )
      case 8: // Interior
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="35" y="45" width="130" height="85" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <rect x="50" y="65" width="40" height="35" fill="rgba(255,255,255,0.12)" rx="3" />
            <circle cx="140" cy="75" r="8" fill="rgba(255,255,255,0.15)" />
            <rect x="55" y="105" width="80" height="4" fill="rgba(255,255,255,0.15)" />
            <line x1="35" y1="130" x2="165" y2="130" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
        )
      case 9: // Campaign
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <g transform="translate(100, 80)">
              <circle r="30" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              <circle r="22" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
              <path d="M 0 -30 L 0 -38 M 21 -21 L 26 -30 M 30 0 L 38 0" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
        )
      case 10: // Lifestyle
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <circle cx="80" cy="70" r="18" fill="rgba(255,255,255,0.2)" />
            <rect x="100" y="55" width="50" height="40" fill="rgba(255,255,255,0.12)" rx="4" />
            <circle cx="125" cy="65" r="4" fill="rgba(255,255,255,0.3)" />
            <line x1="105" y1="80" x2="145" y2="80" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <rect x="70" y="105" width="70" height="3" fill="rgba(255,255,255,0.15)" />
          </svg>
        )
      default:
        return null
    }
  }
  
  return <>{getDetailElements(item.id)}</>
}

const Showcase = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const filteredItems = useMemo(() => {
    let items = showcaseItems.filter(item => activeCategory === 'All' || item.category === activeCategory)
    
    if (sortBy === 'popular') {
      items = [...items].sort((a, b) => parseInt(b.views) - parseInt(a.views))
    } else if (sortBy === 'trending') {
      items = [...items].sort((a, b) => parseInt(b.likes) - parseInt(a.likes))
    }
    return items
  }, [activeCategory, sortBy])

  return (
    <section className="flex flex-col gap-10 pb-20">
      {/* HERO SECTION */}
      <div className="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/95 via-white/90 to-white/80 p-12 shadow-deep">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(139,92,246,0.15),transparent_60%)] opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-secondary/20 to-primary/10 blur-3xl opacity-0 group-hover:opacity-60 transition duration-500" />
        
        <div className="relative space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-semibold">Portfolio Showcase</p>
            <h1 className="mt-4 text-5xl font-display text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent leading-tight">
              Real-world examples. Campaign-ready outputs.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Explore a curated collection of stunning visuals created with AstraForge Studio. Each piece represents professional-grade output ready for immediate deployment across your marketing channels.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 pt-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display text-primary">10+</span>
              <span className="text-sm text-slate-600">Showcase Categories</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display text-secondary">125.4K</span>
              <span className="text-sm text-slate-600">Total Views</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display text-accent">28.7K</span>
              <span className="text-sm text-slate-600">Community Likes</span>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER & SORT CONTROLS */}
      <div className="sticky top-20 z-40 flex flex-col gap-4 rounded-2xl border border-white/60 bg-white/95 backdrop-blur-md p-5 shadow-soft">
        {/* Category Filter */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Browse by Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-soft scale-105'
                    : 'border border-white/60 bg-white/70 text-slate-600 hover:bg-white hover:shadow-soft'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Sort By</p>
          <div className="flex gap-2">
            {[
              { id: 'popular', label: '📊 Most Popular' },
              { id: 'trending', label: '🔥 Trending' },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setSortBy(option.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                  sortBy === option.id
                    ? 'bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-soft'
                    : 'border border-white/60 bg-white/70 text-slate-600 hover:bg-white hover:shadow-soft'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-xs font-semibold text-slate-500">
          Showing {filteredItems.length} of {showcaseItems.length} pieces
        </p>
      </div>

      {/* SHOWCASE GRID */}
      {filteredItems.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-white/40 shadow-soft hover:shadow-deep transition duration-500 hover:scale-105 hover:-translate-y-1 [animation:slide-up_0.6s_ease-out_forwards]"
              style={{ animationDelay: `${(idx % 12) * 0.04}s`, opacity: 0 }}
            >
              {/* Preview Area */}
              <div className={`relative h-48 bg-gradient-to-br ${item.gradient} overflow-hidden`}>
                {/* Background Elements */}
                <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-white/15 blur-2xl" />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/10 blur-xl" />
                
                {/* SVG Graphics */}
                <PreviewGraphic item={item} />
                
                {/* Main Icon */}
                <p className={`absolute ${item.position} pointer-events-none`}>{item.icon}</p>
                
                {/* Corner Frames */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/50" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/50" />
                
                {/* Stats Badge */}
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md rounded-full px-2.5 py-1 text-xs text-white font-semibold flex items-center gap-1">
                  <span>👁</span> {item.views}
                </div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 -translate-x-full group-hover:translate-x-full" style={{ width: '200%' }} />
              </div>

              {/* Content Card */}
              <div className="relative bg-gradient-to-br from-white/95 via-white/90 to-white/85 backdrop-blur-sm p-4 space-y-3">
                {/* Title & Category */}
                <div className="space-y-2">
                  <h3 className="text-base font-display text-ink group-hover:text-primary transition duration-300 line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-primary/20 to-secondary/20 text-primary px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{item.industry}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Engagement Metrics */}
                <div className="flex items-center justify-between pt-2 border-t border-white/40">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs font-semibold text-slate-600">
                      ❤️ {item.likes}
                    </span>
                  </div>
                  <button className="rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold py-1.5 px-3 text-xs hover:shadow-deep hover:scale-105 transition duration-300 shadow-soft">
                    View
                  </button>
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition duration-300 animate-pulse" style={{ pointerEvents: 'none' }} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-6xl mb-4 opacity-50">🎨</div>
          <h3 className="text-2xl font-display text-ink mb-2">No showcases found</h3>
          <p className="text-slate-600 max-w-md">Try different category or sorting options to explore more work.</p>
          <button
            onClick={() => {
              setActiveCategory('All')
              setSortBy('popular')
            }}
            className="mt-6 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold px-6 py-2.5 shadow-soft hover:shadow-deep hover:scale-105 transition duration-300"
          >
            View All Showcases
          </button>
        </div>
      )}

      {/* FOOTER STATS */}
      <div className="grid gap-6 md:grid-cols-3 pt-10 border-t border-white/40">
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center hover:shadow-soft transition duration-300">
          <p className="text-4xl font-display text-primary mb-2">10</p>
          <p className="text-sm font-semibold text-slate-600">Content Categories</p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center hover:shadow-soft transition duration-300">
          <p className="text-4xl font-display text-secondary mb-2">125K+</p>
          <p className="text-sm font-semibold text-slate-600">Community Engagement</p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center hover:shadow-soft transition duration-300">
          <p className="text-4xl font-display text-accent mb-2">99%</p>
          <p className="text-sm font-semibold text-slate-600">Client Satisfaction</p>
        </div>
      </div>
    </section>
  )
}

export default Showcase
