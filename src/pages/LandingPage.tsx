import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Globe, Search, BarChart3, Shield, Users, Building2, TrendingUp } from 'lucide-react'
import { COMPANIES } from '../data/companies'

const STATS = [
  { label: 'Demo Companies', value: `${COMPANIES.length}+` },
  { label: 'Demo GCC Markets', value: '6' },
  { label: 'Industry Sectors', value: '10' },
  { label: 'Match Factors', value: '6' },
]

const FEATURES = [
  {
    icon: Search,
    title: 'Partner Discovery',
    desc: 'Search and filter Malaysian exporters and GCC buyers by sector, country, and partnership type.',
  },
  {
    icon: Zap,
    title: 'Transparent Matching',
    desc: 'A transparent weighted-rule engine scores compatibility across six factors and explains every recommendation.',
  },
  {
    icon: BarChart3,
    title: 'Explainable Scores',
    desc: 'Every match comes with a 0–100 score and a plain-language breakdown of why it works.',
  },
  {
    icon: Globe,
    title: 'Global Vision, GCC Demo',
    desc: 'UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman — all six GCC markets in one place.',
  },
  {
    icon: Users,
    title: 'Partnership Enquiries',
    desc: 'Send a partnership enquiry directly from the match results page and track it in your dashboard.',
  },
  {
    icon: Shield,
    title: 'No Account Required',
    desc: 'Register your company profile and shortlist matches — everything saves locally in your browser.',
  },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Building2,
    title: 'Register or browse',
    desc: 'Add your company profile or browse the demo companies to explore the directory.',
  },
  {
    step: '02',
    icon: Zap,
    title: 'Run the matching engine',
    desc: 'Select any company and the engine scores every compatible candidate across six weighted factors.',
  },
  {
    step: '03',
    icon: TrendingUp,
    title: 'Review insights and enquire',
    desc: 'Examine the score breakdown, market entry insights, risk indicators, and send a partnership enquiry.',
  },
]

export default function LandingPage() {
  const featured = COMPANIES.filter(c => c.featured).slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#022c22] via-[#065f46] to-[#064e3b] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-300/10 border border-emerald-300/30 rounded-full px-4 py-1.5 text-tgpu-gold text-sm font-medium mb-6">
              <Zap size={14} aria-hidden="true" /> TGPU Legacy · International Business Matching
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Find the right business.{' '}
              <span className="text-tgpu-gold">Anywhere.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
              MatchOS uses six transparent scoring factors to help Malaysian businesses discover
              distributors, buyers, and strategic partners across the Gulf Cooperation Council.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/match?company=my-001"
                className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-tgpu-gold text-tgpu-navy font-bold rounded-xl hover:bg-amber-400 transition-colors text-base"
              >
                Try a sample match <ArrowRight size={18} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/directory"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20 text-base"
              >
                Browse Directory
              </Link>
            </div>
            <p className="mt-6 text-xs text-gray-500 italic">
              All companies shown are fictional demo data. No real partnerships are implied.
            </p>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-tgpu-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-extrabold text-tgpu-navy">{s.value}</div>
                <div className="text-tgpu-navy/70 text-sm font-medium mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-tgpu-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How it works</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              Three steps from discovery to partnership enquiry — no account needed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.step} className="relative bg-white rounded-2xl border border-gray-100 p-6">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute top-10 -right-3 z-10">
                    <ArrowRight size={20} className="text-gray-300" aria-hidden="true" />
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-extrabold text-tgpu-gold/40">{step.step}</span>
                  <div className="w-10 h-10 rounded-xl bg-tgpu-navy flex items-center justify-center">
                    <step.icon size={18} className="text-tgpu-gold" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Everything you need to find the right partner</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Built by TGPU Legacy to demonstrate how transparent business matching can support
              Malaysian export market development.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="p-6 rounded-2xl border border-gray-100 hover:border-emerald-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-200">
                <div className="w-11 h-11 rounded-xl bg-tgpu-navy flex items-center justify-center mb-4">
                  <f.icon size={20} className="text-tgpu-gold" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market opportunity context */}
      <section className="py-16 bg-tgpu-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-tgpu-navy rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-tgpu-gold/20 border border-tgpu-gold/30 rounded-full px-3 py-1 text-tgpu-gold text-xs font-medium mb-4">
                  <TrendingUp size={12} aria-hidden="true" /> Market Context
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Malaysia–GCC trade is growing</h2>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  The GCC is Malaysia's largest export destination outside of Asia. Saudi Vision 2030 and UAE industrial diversification
                  are driving demand for quality halal products, medical devices, electronics, and industrial components — sectors
                  where Malaysian exporters have established competitive advantage.
                </p>
                <p className="text-gray-400 text-xs italic">
                  Market statistics are indicative context for the demo. Verify current figures from official trade sources before making commercial decisions.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'GCC halal market', value: '$600B+', note: 'combined halal economy' },
                  { label: 'Malaysia–GCC trade', value: 'RM 50B+', note: 'annual bilateral trade' },
                  { label: 'Vision 2030 targets', value: 'SAR 1T+', note: 'Saudi non-oil GDP goal' },
                  { label: 'UAE import growth', value: '8%+ p.a.', note: 'consumer goods CAGR' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white/10 rounded-xl p-4">
                    <div className="text-tgpu-gold font-extrabold text-xl">{stat.value}</div>
                    <div className="text-white text-xs font-medium mt-1">{stat.label}</div>
                    <div className="text-gray-400 text-xs mt-0.5">{stat.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured companies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Companies</h2>
              <p className="text-sm text-gray-500 mt-1">Fictional demonstration data — not real businesses</p>
            </div>
            <Link to="/directory" className="text-tgpu-blue text-sm font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map(company => (
              <Link
                key={company.id}
                to={`/directory/${company.id}`}
                className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: company.logoColor }}
                    aria-hidden="true"
                  >
                    {company.logoInitials}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-tgpu-blue transition-colors line-clamp-1">
                      {company.name}
                    </div>
                    <div className="text-xs text-gray-500">{company.country} · {company.sector}</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{company.tagline}</p>
                <div className="mt-3 flex items-center gap-1 text-tgpu-blue text-xs font-medium">
                  View profile <ArrowRight size={12} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-tgpu-navy text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Your next partnership starts here.</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Register your company profile and let the matching engine surface the most compatible
            distributors, buyers, and strategic partners across the GCC.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-3.5 bg-tgpu-gold text-tgpu-navy font-bold rounded-xl hover:bg-amber-400 transition-colors"
            >
              Register Your Company
            </Link>
            <Link
              to="/match"
              className="px-8 py-3.5 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              Try Demo Matching
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
