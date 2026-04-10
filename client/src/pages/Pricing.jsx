import { useState } from 'react'

const pricingTiers = [
  {
    id: 1,
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    billingCycle: 'Free Forever',
    description: 'Perfect for experimenting and learning with AI image generation.',
    highlight: false,
    popular: false,
    icon: '🚀',
    ctaText: 'Get Started Free',
    features: [
      { name: 'Monthly Credits', value: '50 credits', included: true },
      { name: 'Output Resolution', value: 'Up to 1024x1024', included: true },
      { name: 'Standard Models', value: 'Basic AI models', included: true },
      { name: 'Community Templates', value: '50+ templates', included: true },
      { name: 'Download Formats', value: 'PNG, JPEG', included: true },
      { name: 'Priority Support', value: 'Community forum', included: true },
      { name: 'Batch Processing', value: '5 images max', included: true },
      { name: 'API Access', value: 'No API access', included: false },
      { name: 'Custom Models', value: 'No', included: false },
      { name: 'Team Collaboration', value: 'No', included: false },
    ]
  },
  {
    id: 2,
    name: 'Professional',
    monthlyPrice: 29,
    annualPrice: 290,
    savings: 32,
    description: 'For creators and small teams producing visuals regularly.',
    highlight: true,
    popular: true,
    icon: '⭐',
    ctaText: 'Start Free Trial',
    features: [
      { name: 'Monthly Credits', value: '500 credits/month', included: true },
      { name: 'Output Resolution', value: 'Up to 2048x2048 (4K)', included: true },
      { name: 'Premium Models', value: 'All advanced models', included: true },
      { name: 'Custom Templates', value: 'Unlimited custom templates', included: true },
      { name: 'Download Formats', value: 'PNG, JPEG, WebP, TIFF', included: true },
      { name: 'Priority Support', value: '24/7 Email support', included: true },
      { name: 'Batch Processing', value: 'Up to 100 images', included: true },
      { name: 'API Access', value: '100K requests/month', included: true },
      { name: 'Custom Models', value: 'Limited (2 models)', included: true },
      { name: 'Team Collaboration', value: 'Up to 3 members', included: true },
    ]
  },
  {
    id: 3,
    name: 'Enterprise',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    billingCycle: 'Custom Plans',
    description: 'For agencies and enterprises with unlimited production needs.',
    highlight: false,
    popular: false,
    icon: '👑',
    ctaText: 'Contact Sales',
    features: [
      { name: 'Monthly Credits', value: 'Unlimited credits', included: true },
      { name: 'Output Resolution', value: 'Up to 4096x4096 (8K)', included: true },
      { name: 'Premium Models', value: 'All models + beta access', included: true },
      { name: 'Custom Templates', value: 'Unlimited with versioning', included: true },
      { name: 'Download Formats', value: 'All formats + RAW export', included: true },
      { name: 'Priority Support', value: 'Dedicated account manager', included: true },
      { name: 'Batch Processing', value: 'Unlimited batch processing', included: true },
      { name: 'API Access', value: 'Unlimited API requests', included: true },
      { name: 'Custom Models', value: 'Unlimited custom models', included: true },
      { name: 'Team Collaboration', value: 'Unlimited team seats', included: true },
    ]
  },
]

const faqs = [
  {
    question: 'Can I switch plans anytime?',
    answer: "Yes! Switch your plan at any time. If you upgrade, credits are prorated. If you downgrade, you'll have until the end of your billing cycle."
  },
  {
    question: 'What happens to my credits if I cancel?',
    answer: 'Unused credits expire at the end of your billing cycle. We recommend using all your credits before cancellation.'
  },
  {
    question: 'Do you offer refunds?',
    answer: "We offer a 30-day money-back guarantee for all paid plans if you're not satisfied. No questions asked."
  },
  {
    question: 'Can I purchase additional credits?',
    answer: "Yes, you can purchase credit top-ups for $0.10 per credit. Top-up credits don't expire and carry over monthly."
  },
  {
    question: 'Is there a free trial for paid plans?',
    answer: 'All Professional and Enterprise plans include a 7-day free trial with full feature access. No credit card required to start.'
  },
  {
    question: 'What are API rate limits?',
    answer: 'Starter: 10 req/min, Professional: 100 req/min, Enterprise: Custom limits. Burst limits are 2x higher for all tiers.'
  },
]

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [expandedFaq, setExpandedFaq] = useState(null)

  return (
    <section className="flex flex-col gap-16 pb-20">
      {/* HERO SECTION */}
      <div className="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/95 via-white/90 to-white/80 p-12 shadow-deep">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(139,92,246,0.15),transparent_60%)] opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-secondary/20 to-primary/10 blur-3xl opacity-0 group-hover:opacity-60 transition duration-500" />
        
        <div className="relative space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-semibold">Simple, Transparent Pricing</p>
            <h1 className="mt-4 text-5xl font-display text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent leading-tight">
              Plans built for momentum.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Choose the perfect plan for your needs. Scale as you grow. All plans include a 7-day free trial—no credit card required to get started.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center gap-6 pt-4">
            <div className="flex items-center gap-3 rounded-full border border-white/60 bg-white/70 p-1">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition duration-300 ${
                  billingPeriod === 'monthly'
                    ? 'bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-soft'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod('annual')}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition duration-300 ${
                  billingPeriod === 'annual'
                    ? 'bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-soft'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual
              </button>
            </div>
            {billingPeriod === 'annual' && (
              <span className="text-sm font-semibold text-accent">Save up to 32% with annual billing</span>
            )}
          </div>
        </div>
      </div>

      {/* PRICING CARDS */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pricingTiers.map((tier, idx) => (
          <div
            key={tier.id}
            className={`group relative overflow-hidden rounded-2xl transition duration-500 ${
              tier.highlight
                ? 'ring-2 ring-primary/50 shadow-deep hover:shadow-deep scale-105 lg:scale-110 hover:scale-110'
                : 'border border-white/40 shadow-soft hover:shadow-deep hover:scale-105'
            } [animation:slide-up_0.6s_ease-out_forwards]`}
            style={{ animationDelay: `${idx * 0.1}s`, opacity: 0 }}
          >
            {/* Popular Badge */}
            {tier.popular && (
              <div className="absolute top-0 right-0 z-10">
                <div className="px-4 py-1 bg-gradient-to-r from-primary via-secondary to-accent text-white text-xs font-bold uppercase tracking-wider rounded-bl-2xl">
                  Most Popular
                </div>
              </div>
            )}

            {/* Card Content */}
            <div className={`relative h-full flex flex-col p-6 ${tier.highlight ? 'bg-gradient-to-br from-primary/5 via-white/95 to-secondary/5' : 'bg-white/95'}`}>
              {/* Header */}
              <div className="mb-6">
                <div className="text-3xl mb-3">{tier.icon}</div>
                <p className="text-sm uppercase tracking-[0.2em] font-bold text-slate-500">{tier.name}</p>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">{tier.description}</p>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  {typeof tier.monthlyPrice === 'number' ? (
                    <>
                      <span className="text-4xl font-display text-ink">
                        ${billingPeriod === 'monthly' ? tier.monthlyPrice : Math.floor(tier.annualPrice / 12)}
                      </span>
                      <span className="text-slate-600 font-medium">/month</span>
                    </>
                  ) : (
                    <span className="text-3xl font-display text-ink">{tier.monthlyPrice}</span>
                  )}
                </div>
                {tier.savings && billingPeriod === 'annual' && (
                  <p className="mt-2 text-xs font-semibold text-accent">✓ Save {tier.savings}% with annual billing</p>
                )}
                <p className="mt-1 text-xs text-slate-500">{tier.billingCycle}</p>
              </div>

              {/* CTA Button */}
              <button
                className={`mb-6 w-full rounded-lg font-semibold py-2.5 text-sm transition duration-300 relative overflow-hidden group/btn ${
                  tier.highlight
                    ? 'bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-soft hover:shadow-deep hover:scale-105'
                    : 'border border-white/60 text-slate-700 hover:bg-white hover:shadow-soft'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition duration-500 -translate-x-full group-hover/btn:translate-x-full" style={{ width: '200%' }} />
                <span className="relative">{tier.ctaText}</span>
              </button>

              {/* Features List */}
              <div className="flex-1 space-y-2 border-t border-white/40 pt-6">
                {tier.features.map((feature, fidx) => (
                  <div
                    key={fidx}
                    className={`flex items-start gap-2.5 text-xs transition-all duration-300 ${
                      feature.included ? 'text-slate-700' : 'text-slate-400 opacity-60'
                    }`}
                  >
                    <span className={`mt-0.5 text-sm flex-shrink-0 ${feature.included ? 'text-accent' : 'text-slate-300'}`}>
                      {feature.included ? '✓' : '✗'}
                    </span>
                    <div>
                      <p className="font-semibold">{feature.name}</p>
                      <p className="text-slate-500">{feature.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* COMPARISON FEATURE MATRIX */}
      <div className="rounded-2xl border border-white/60 bg-white/95 backdrop-blur-sm p-8 overflow-x-auto">
        <h2 className="text-2xl font-display text-ink mb-6">Complete Feature Comparison</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/60">
              <th className="text-left py-3 px-4 font-semibold text-slate-600">Feature</th>
              {pricingTiers.map((tier) => (
                <th key={tier.id} className="text-center py-3 px-4 font-semibold text-slate-600">{tier.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {['Monthly Credits', 'Max Resolution', 'API Requests', 'Custom Models', 'Team Members', 'Support Level', 'SLA Guarantee'].map((feature, idx) => (
              <tr key={idx} className="border-b border-white/40 hover:bg-white/50 transition">
                <td className="py-3 px-4 font-medium text-slate-700">{feature}</td>
                <td className="text-center py-3 px-4 text-slate-600">
                  {feature === 'Monthly Credits' && '50'}
                  {feature === 'Max Resolution' && '1K'}
                  {feature === 'API Requests' && '600'}
                  {feature === 'Custom Models' && '—'}
                  {feature === 'Team Members' && '1'}
                  {feature === 'Support Level' && 'Forum'}
                  {feature === 'SLA Guarantee' && '—'}
                </td>
                <td className="text-center py-3 px-4 text-slate-600">
                  {feature === 'Monthly Credits' && '500'}
                  {feature === 'Max Resolution' && '4K'}
                  {feature === 'API Requests' && '6M'}
                  {feature === 'Custom Models' && '2'}
                  {feature === 'Team Members' && '3'}
                  {feature === 'Support Level' && '24/7'}
                  {feature === 'SLA Guarantee' && '99.5%'}
                </td>
                <td className="text-center py-3 px-4 text-slate-600">
                  {feature === 'Monthly Credits' && 'Unlimited'}
                  {feature === 'Max Resolution' && '8K'}
                  {feature === 'API Requests' && 'Unlimited'}
                  {feature === 'Custom Models' && 'Unlimited'}
                  {feature === 'Team Members' && 'Unlimited'}
                  {feature === 'Support Level' && 'Dedicated'}
                  {feature === 'SLA Guarantee' && '99.9%'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FAQ SECTION */}
      <div className="space-y-4">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-semibold">Common Questions</p>
          <h2 className="mt-3 text-3xl font-display text-ink">Frequently Asked Questions</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
              className="group cursor-pointer rounded-xl border border-white/60 bg-white/95 p-5 shadow-soft hover:shadow-soft transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-ink group-hover:text-primary transition">{faq.question}</p>
                <span className={`text-lg transition-transform duration-300 flex-shrink-0 ${expandedFaq === idx ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </div>
              {expandedFaq === idx && (
                <p className="mt-3 pt-3 border-t border-white/40 text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-12 shadow-soft">
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-secondary/20 to-primary/10 blur-3xl opacity-60" />
        <div className="relative text-center space-y-6 max-w-2xl mx-auto">
          <div>
            <h2 className="text-3xl font-display text-ink">Still have questions?</h2>
            <p className="mt-3 text-slate-600">
              Our team is here to help. Reach out for custom quotes, volume pricing, or any other questions.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold shadow-soft hover:shadow-deep hover:scale-105 transition">
              Get Started Free
            </button>
            <button className="px-6 py-3 rounded-lg border border-white/60 bg-white/70 text-slate-700 font-semibold hover:bg-white hover:shadow-soft transition">
              Contact Sales
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER STATS */}
      <div className="grid gap-6 md:grid-cols-3 border-t border-white/40 pt-10">
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center hover:shadow-soft transition">
          <p className="text-4xl font-display text-primary mb-2">50K+</p>
          <p className="text-sm font-semibold text-slate-600">Active Users</p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center hover:shadow-soft transition">
          <p className="text-4xl font-display text-secondary mb-2">99.9%</p>
          <p className="text-sm font-semibold text-slate-600">Uptime SLA</p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/70 p-8 text-center hover:shadow-soft transition">
          <p className="text-4xl font-display text-accent mb-2">24/7</p>
          <p className="text-sm font-semibold text-slate-600">Customer Support</p>
        </div>
      </div>
    </section>
  )
}

export default Pricing
