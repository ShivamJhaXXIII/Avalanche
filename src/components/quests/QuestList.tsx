import { useMemo, useState } from 'react'
import { quests as allQuests, communities } from '@/lib/mockData'
import { QuestCard } from './QuestCard'

export function QuestList() {
  const [search, setSearch] = useState('')
  const [community, setCommunity] = useState<string>('all')
  const [page, setPage] = useState(1)
  const pageSize = 6

  const filtered = useMemo(() => {
    let qs = allQuests
    if (community !== 'all') qs = qs.filter(q => q.communityId === community)
    if (search.trim()) {
      const s = search.toLowerCase()
      qs = qs.filter(q => q.title.toLowerCase().includes(s) || q.tags.some(t => t.includes(s)))
    }
    return qs
  }, [community, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="flex gap-2">
          <select aria-label="Filter by community" value={community} onChange={e => { setCommunity(e.target.value); setPage(1) }} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
            <option value="all">All communities</option>
            {communities.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <input
          aria-label="Search quests"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="Search quests..."
          className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 w-full md:w-80"
        />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {pageItems.map(q => (
          <QuestCard key={q.id} quest={q} />
        ))}
      </div>
      <div className="flex items-center justify-center gap-2">
        <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1.5 rounded-lg glass disabled:opacity-50">Prev</button>
        <span className="text-sm text-gray-300">Page {page} of {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="px-3 py-1.5 rounded-lg glass disabled:opacity-50">Next</button>
      </div>
    </div>
  )
}
