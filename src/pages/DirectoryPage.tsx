import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react'
import { COMPANIES } from '../data/companies'
import type { Company, PartnershipType } from '../data/companies'
import { getCustomCompanies, getShortlist, toggleShortlist } from '../lib/storage'
import CompanyCard from '../components/CompanyCard'

const COUNTRIES = ['All', 'Malaysia', 'UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'] as const
const ROLES = ['All', 'exporter', 'distributor', 'buyer', 'both'] as const
const SECTORS = ['All', 'Food & Beverage', 'Palm Oil & Oleochemicals', 'Rubber & Plastics', 'Electronics & Electrical', 'Medical Devices', 'Halal Cosmetics', 'Machinery & Equipment', 'Timber & Furniture', 'Textiles & Apparel', 'Chemicals'] as const
const PARTNERSHIP_TYPES: PartnershipType[] = ['Distribution Agreement', 'Joint Venture', 'OEM Supply', 'Agency Representation', 'Strategic Investment', 'Franchise', 'Direct Import']
const SORT_OPTIONS = ['Name A–Z', 'Name Z–A', 'Country', 'Sector', 'Recently added'] as const
type SortOption = typeof SORT_OPTIONS[number]

export default function DirectoryPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState<typeof COUNTRIES[number]>('All')
  const [role, setRole] = useState<typeof ROLES[number]>('All')
  const [sector, setSector] = useState<typeof SECTORS[number]>('All')
  const [partnershipType, setPartnershipType] = useState<PartnershipType | 'All'>('All')
  const [sortBy, setSortBy] = useState<SortOption>('Name A–Z')
  const [shortlist, setShortlist] = useState<string[]>(getShortlist)
  const [showFilters, setShowFilters] = useState(false)
  const [error, setError] = useState('')

  const allCompanies = useMemo(() => [...COMPANIES, ...getCustomCompanies()], [])

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    let result = allCompanies.filter(c => {
      if (country !== 'All' && c.country !== country) return false
      if (role !== 'All' && c.role !== role) return false
      if (sector !== 'All' && c.sector !== sector) return false
      if (partnershipType !== 'All' && !c.partnershipTypes.includes(partnershipType)) return false
      const fields = [
        c.name, c.sector, c.tagline, c.description, ...c.products, c.country, c.city, c.role,
      ].join(' ').toLowerCase()
      return terms.every(term => fields.includes(term))
    })

    switch (sortBy) {
      case 'Name A–Z': result = result.sort((a, b) => a.name.localeCompare(b.name)); break
      case 'Name Z–A': result = result.sort((a, b) => b.name.localeCompare(a.name)); break
      case 'Country': result = result.sort((a, b) => a.country.localeCompare(b.country) || a.name.localeCompare(b.name)); break
      case 'Sector': result = result.sort((a, b) => a.sector.localeCompare(b.sector) || a.name.localeCompare(b.name)); break
      case 'Recently added': result = result.sort((a, b) => {
        const aCustom = !a.isDemo
        const bCustom = !b.isDemo
        if (aCustom && !bCustom) return -1
        if (!aCustom && bCustom) return 1
        return b.established - a.established
      }); break
    }
    return result
  }, [allCompanies, query, country, role, sector, partnershipType, sortBy])

  function handleToggle(id: string) {
    try {
      setShortlist(toggleShortlist(id))
      setError('')
    } catch {
      setError('Could not update the shortlist. Check that browser storage is available.')
    }
  }

  function handleMatch(company: Company) {
    navigate(`/match?company=${encodeURIComponent(company.id)}`)
  }

  const hasFilters = country !== 'All' || role !== 'All' || sector !== 'All' || partnershipType !== 'All' || query !== ''

  function clearFilters() {
    setQuery('')
    setCountry('All')
    setRole('All')
    setSector('All')
    setPartnershipType('All')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Company Directory</h1>
        <p role="status" className="text-gray-500 text-sm mt-1">
          {COMPANIES.length} demo profiles · {filtered.length} of {allCompanies.length} companies shown
        </p>
      </div>

      {/* Search + controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search companies"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by name, sector, or description…"
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-tgpu-navy/20 focus:border-tgpu-navy bg-white transition"
          />
        </div>
        <div className="flex gap-2">
          {/* Sort */}
          <div className="relative">
            <ArrowUpDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" aria-hidden="true" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              aria-label="Sort companies"
              className="pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors bg-white focus:outline-none focus:ring-2 focus:ring-tgpu-navy/20 appearance-none cursor-pointer"
            >
              {SORT_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          </div>
          {/* Filter toggle */}
          <button
            type="button"
            aria-label="Filters"
            aria-expanded={showFilters}
            aria-controls="filter-panel"
            onClick={() => setShowFilters(f => !f)}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors bg-white"
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span>Filters</span>
            {hasFilters && <span className="w-2 h-2 rounded-full bg-tgpu-gold" aria-label="Filters active" />}
          </button>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-1 px-3 py-2.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X size={14} aria-hidden="true" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div id="filter-panel" className="bg-white border border-gray-200 rounded-2xl p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="filter-country" className="text-xs font-medium text-gray-600 mb-1.5 block">Country</label>
            <select
              id="filter-country"
              value={country}
              onChange={e => setCountry(e.target.value as typeof country)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-tgpu-navy/20 bg-white"
            >
              {COUNTRIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="filter-role" className="text-xs font-medium text-gray-600 mb-1.5 block">Role</label>
            <select
              id="filter-role"
              value={role}
              onChange={e => setRole(e.target.value as typeof role)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-tgpu-navy/20 bg-white capitalize"
            >
              {ROLES.map(r => <option key={r} className="capitalize">{r}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="filter-sector" className="text-xs font-medium text-gray-600 mb-1.5 block">Sector</label>
            <select
              id="filter-sector"
              value={sector}
              onChange={e => setSector(e.target.value as typeof sector)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-tgpu-navy/20 bg-white"
            >
              {SECTORS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="filter-partnership" className="text-xs font-medium text-gray-600 mb-1.5 block">Partnership Type</label>
            <select
              id="filter-partnership"
              value={partnershipType}
              onChange={e => setPartnershipType(e.target.value as typeof partnershipType)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-tgpu-navy/20 bg-white"
            >
              <option value="All">All</option>
              {PARTNERSHIP_TYPES.map(pt => <option key={pt}>{pt}</option>)}
            </select>
          </div>
        </div>
      )}

      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Search size={40} className="mx-auto mb-3 opacity-30" aria-hidden="true" />
          <p className="font-medium">No companies match your filters.</p>
          <button onClick={clearFilters} className="mt-2 text-sm text-tgpu-blue hover:underline">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(company => (
            <CompanyCard
              key={company.id}
              company={company}
              shortlisted={shortlist.includes(company.id)}
              onToggleShortlist={handleToggle}
              showMatchButton
              onMatch={handleMatch}
            />
          ))}
        </div>
      )}
    </div>
  )
}
