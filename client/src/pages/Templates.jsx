import { useState, useMemo } from 'react'

const allTemplates = [
  { id: 1, title: 'Luxury Watch Product', category: 'Product', subcategory: 'Premium', description: 'Polished jewelry-style presentation with reflective surfaces', tags: ['luxury', 'minimal', 'jewelry'], prompt: 'luxury watch on black marble background, studio lighting, macro photography, 8k', preview: 'from-slate-900 via-slate-800 to-slate-700', icon: '⌚', elements: 'top-4 right-4 text-5xl opacity-40' },
  { id: 2, title: 'Editorial Fashion Portrait', category: 'Portrait', subcategory: 'Editorial', description: 'High-fashion model photography with professional lighting', tags: ['fashion', 'editorial', 'professional'], preview: 'from-rose-300 via-pink-200 to-purple-300', icon: '👗', elements: 'top-3 right-4 text-4xl opacity-30' },
  { id: 3, title: 'Modern Interior Design', category: 'Architecture', subcategory: 'Interior', description: 'Minimalist home design with natural light', tags: ['interior', 'minimal', 'modern'], preview: 'from-blue-200 via-cyan-200 to-teal-300', icon: '🏠', elements: 'top-4 right-4 text-5xl opacity-35' },
  { id: 4, title: 'Gourmet Food Plating', category: 'Food', subcategory: 'Fine Dining', description: 'Haute cuisine artistic presentation & styling', tags: ['food', 'luxury', 'culinary'], preview: 'from-orange-300 via-yellow-200 to-amber-300', icon: '🍽️', elements: 'top-3 right-4 text-4xl opacity-30' },
  { id: 5, title: 'Mountain Adventure Landscape', category: 'Travel', subcategory: 'Landscape', description: 'Grand mountain peak with golden hour lighting', tags: ['landscape', 'adventure', 'nature'], preview: 'from-indigo-400 via-blue-300 to-cyan-300', icon: '🏔️', elements: 'top-4 right-4 text-5xl opacity-40' },
  { id: 6, title: 'Beach Sunset Romance', category: 'Travel', subcategory: 'Beach', description: 'Scenic coastal sunset with romantic ambiance', tags: ['beach', 'sunset', 'romance'], preview: 'from-orange-500 via-yellow-400 to-red-300', icon: '🌅', elements: 'top-3 right-4 text-4xl opacity-35' },
  { id: 7, title: 'Professional Headshot', category: 'Portrait', subcategory: 'Corporate', description: 'LinkedIn-style corporate professional portrait', tags: ['corporate', 'professional', 'headshot'], preview: 'from-gray-300 via-slate-200 to-gray-300', icon: '👤', elements: 'top-4 right-4 text-5xl opacity-35' },
  { id: 8, title: 'Artisanal Coffee Scene', category: 'Food', subcategory: 'Beverage', description: 'Warm café ambiance with latte art presentation', tags: ['beverage', 'café', 'lifestyle'], preview: 'from-amber-600 via-amber-500 to-orange-400', icon: '☕', elements: 'top-3 right-4 text-4xl opacity-40' },
  { id: 9, title: 'Urban City Skyline', category: 'Travel', subcategory: 'Urban', description: 'Modern cityscape photography at night', tags: ['urban', 'cityscape', 'night'], preview: 'from-slate-800 via-indigo-900 to-purple-900', icon: '🌃', elements: 'top-4 right-4 text-5xl opacity-45' },
  { id: 10, title: 'Luxury Minimalist Lifestyle', category: 'Fashion', subcategory: 'Lifestyle', description: 'Premium casual wear on neutral background', tags: ['fashion', 'minimal', 'luxury'], preview: 'from-slate-300 via-zinc-200 to-gray-300', icon: '✨', elements: 'top-4 right-4 text-4xl opacity-35' },
]

const categories = ['All', 'Product', 'Portrait', 'Architecture', 'Food', 'Travel', 'Fashion']

// Enhanced preview generator with layered elements
const PreviewImage = ({ template }) => {
  const getDetailElements = (id) => {
    switch(id) {
      case 1: // Luxury watch
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <defs>
              <radialGradient id="shine1" cx="40%" cy="40%">
                <stop offset="0%" stopColor="white" stopOpacity="0.8" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="80" r="35" fill="url(#shine1)" opacity="0.6" />
            <circle cx="100" cy="80" r="30" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <rect x="80" y="65" width="40" height="30" fill="rgba(255,255,255,0.1)" rx="3" />
          </svg>
        )
      case 2: // Fashion
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <path d="M 100 20 L 130 60 L 120 60 L 120 130 L 80 130 L 80 60 L 70 60 Z" fill="rgba(255,255,255,0.3)" />
            <circle cx="100" cy="35" r="12" fill="rgba(255,255,255,0.4)" />
            <line x1="70" y1="70" x2="130" y2="70" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
        )
      case 3: // Interior
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="30" y="40" width="140" height="100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <rect x="50" y="60" width="40" height="50" fill="rgba(255,255,255,0.15)" />
            <rect x="110" y="60" width="40" height="50" fill="rgba(255,255,255,0.15)" />
            <line x1="100" y1="40" x2="100" y2="140" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="5,5" />
          </svg>
        )
      case 4: // Food
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <circle cx="100" cy="85" r="35" fill="rgba(255,255,255,0.2)" />
            <path d="M 80 85 Q 100 50 120 85" fill="rgba(255,255,255,0.15)" />
            <circle cx="90" cy="80" r="6" fill="rgba(255,255,255,0.3)" />
            <circle cx="110" cy="82" r="5" fill="rgba(255,255,255,0.25)" />
          </svg>
        )
      case 5: // Mountain
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <polygon points="100,20 50,120 150,120" fill="rgba(255,255,255,0.15)" />
            <polygon points="140,80 110,130 170,130" fill="rgba(255,255,255,0.1)" />
            <line x1="0" y1="130" x2="200" y2="130" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          </svg>
        )
      case 6: // Beach
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <circle cx="100" cy="50" r="20" fill="rgba(255,255,255,0.3)" />
            <path d="M 0 90 Q 50 80 100 90 T 200 90" fill="rgba(255,255,255,0.15)" />
            <path d="M 0 100 Q 50 95 100 100 T 200 100" fill="rgba(255,255,255,0.1)" />
            <line x1="0" y1="110" x2="200" y2="110" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
          </svg>
        )
      case 7: // Headshot
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <circle cx="100" cy="50" r="25" fill="rgba(255,255,255,0.25)" />
            <ellipse cx="100" cy="110" rx="40" ry="35" fill="rgba(255,255,255,0.15)" />
            <rect x="60" y="55" width="80" height="25" rx="4" fill="rgba(255,255,255,0.1)" />
          </svg>
        )
      case 8: // Coffee
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="70" y="50" width="60" height="70" rx="4" fill="rgba(255,255,255,0.15)" />
            <ellipse cx="100" cy="50" rx="30" ry="8" fill="rgba(255,255,255,0.2)" />
            <path d="M 145 80 Q 155 75 155 90 Q 155 100 145 95" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
            <circle cx="100" cy="65" r="15" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="2,2" />
          </svg>
        )
      case 9: // City
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="30" y="60" width="25" height="70" fill="rgba(255,255,255,0.15)" />
            <rect x="65" y="40" width="20" height="90" fill="rgba(255,255,255,0.2)" />
            <rect x="95" y="50" width="25" height="80" fill="rgba(255,255,255,0.15)" />
            <rect x="130" y="70" width="20" height="60" fill="rgba(255,255,255,0.18)" />
            <circle cx="40" cy="65" r="2" fill="rgba(255,255,255,0.6)" />
            <circle cx="75" cy="50" r="2" fill="rgba(255,255,255,0.5)" />
          </svg>
        )
      case 10: // Lifestyle
        return (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 160">
            <rect x="40" y="30" width="120" height="100" fill="rgba(255,255,255,0.15)" rx="8" />
            <circle cx="80" cy="50" r="12" fill="rgba(255,255,255,0.2)" />
            <rect x="55" y="75" width="70" height="8" fill="rgba(255,255,255,0.12)" rx="2" />
            <rect x="55" y="90" width="50" height="6" fill="rgba(255,255,255,0.1)" rx="2" />
            <line x1="120" y1="50" x2="150" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <>
      {getDetailElements(template.id)}
    </>
  )
}

const Templates = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTemplates = useMemo(() => {
    return allTemplates.filter((template) => {
      const matchesCategory = activeCategory === 'All' || template.category === activeCategory
      const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <section className="flex flex-col gap-10 pb-20">
      {/* HERO SECTION */}
      <div className="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/95 via-white/90 to-white/80 p-12 shadow-deep">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(139,92,246,0.15),transparent_60%)] opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-secondary/20 to-primary/10 blur-3xl opacity-0 group-hover:opacity-60 transition duration-500" />
        
        <div className="relative space-y-6">
          <div className="inline-block">
            <p className="text-xs uppercase tracking-[0.4em] font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              🎨 Template Library
            </p>
          </div>

          <h1 className="text-6xl md:text-7xl font-display text-ink leading-tight">
            Start from <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">100+ Layouts</span>
          </h1>

          <p className="text-xl text-slate-700 max-w-2xl leading-relaxed">
            Professional templates crafted for every creative need. From product photography to lifestyle content, find the perfect starting point for your next project.
          </p>

          <div className="pt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Popular Tags:</p>
            <div className="flex flex-wrap gap-2">
              {['luxury', 'minimal', 'studio', 'lifestyle', 'professional'].map(tag => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-white hover:shadow-soft transition duration-300 hover:scale-105"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH & FILTERS SECTION */}
      <div className="sticky top-20 z-40 space-y-4 bg-gradient-to-b from-background to-background/80 backdrop-blur-xl py-4">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search templates by name, description, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-white/60 bg-white/80 backdrop-blur-sm px-6 py-3 text-slate-700 placeholder-slate-400 shadow-soft focus:outline-none focus:ring-2 focus:ring-primary/50 transition duration-300"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg">🔍</div>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          <p className="text-sm font-semibold text-slate-600 whitespace-nowrap">Filter:</p>
          <div className="flex gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-soft hover:scale-105'
                    : 'border border-white/60 bg-white/70 text-slate-600 hover:bg-white hover:shadow-soft'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-xs font-semibold text-slate-500">
          Showing {filteredTemplates.length} of {allTemplates.length} templates
        </p>
      </div>

      {/* TEMPLATES GRID */}
      {filteredTemplates.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {filteredTemplates.map((template, idx) => (
            <div
              key={template.id}
              className="group relative overflow-hidden rounded-2xl border-2 border-white/40 shadow-soft hover:shadow-deep transition duration-500 hover:scale-[1.05] hover:-translate-y-2 [animation:slide-up_0.6s_ease-out_forwards]"
              style={{ animationDelay: `${(idx % 10) * 0.05}s`, opacity: 0 }}
            >
              {/* Preview Image - Enhanced with SVG details */}
              <div className={`relative h-40 bg-gradient-to-br ${template.preview} overflow-hidden group`}>
                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
                
                {/* Background decorative elements */}
                <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-white/20 blur-3xl" />
                <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-white/15 blur-2xl" />
                
                {/* SVG Detail elements */}
                <PreviewImage template={template} />
                
                {/* Large centered emoji icon */}
                <p className={`absolute ${template.elements} pointer-events-none`}>{template.icon}</p>
                
                {/* Corner frame lines */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/50" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/50" />
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 -translate-x-full group-hover/template:translate-x-full" style={{ width: '200%' }} />
              </div>

              {/* Content Card - Overlay style */}
              <div className="relative bg-gradient-to-br from-white/95 via-white/90 to-white/85 backdrop-blur-sm p-4 space-y-2">
                {/* Title */}
                <h3 className="text-sm font-display text-ink group-hover:text-primary transition duration-300 line-clamp-2 leading-tight">
                  {template.title}
                </h3>

                {/* Category Badge */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-primary/20 to-secondary/20 text-primary px-2 py-0.5 rounded-full">
                    {template.category}
                  </span>
                </div>

                {/* CTA Button */}
                <button className="w-full mt-2 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold py-2 text-xs hover:shadow-deep hover:scale-105 transition duration-300 shadow-soft relative overflow-hidden group/btn">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition duration-500 -translate-x-full group-hover/btn:translate-x-full" style={{ width: '200%' }} />
                  <span className="relative">Use</span>
                </button>
              </div>

              {/* Hover indicator dot */}
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition duration-300 animate-pulse" />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-6xl mb-4 opacity-50">🔍</div>
          <h3 className="text-2xl font-display text-ink mb-2">No templates found</h3>
          <p className="text-slate-600 max-w-md">
            Try adjusting your filters or search query. We have 10 professional templates.
          </p>
          <button
            onClick={() => {
              setSearchQuery('')
              setActiveCategory('All')
            }}
            className="mt-6 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold px-6 py-2.5 shadow-soft hover:shadow-deep hover:scale-105 transition duration-300"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* FOOTER STATS */}
      <div className="grid gap-6 md:grid-cols-3 pt-10 border-t border-white/40">
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center">
          <p className="text-4xl font-display text-primary mb-2">10</p>
          <p className="text-sm font-semibold text-slate-600">Premium Templates</p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center">
          <p className="text-4xl font-display text-secondary mb-2">6</p>
          <p className="text-sm font-semibold text-slate-600">Content Categories</p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center">
          <p className="text-4xl font-display text-accent mb-2">∞</p>
          <p className="text-sm font-semibold text-slate-600">Creative Possibilities</p>
        </div>
      </div>
    </section>
  )
}

export default Templates
