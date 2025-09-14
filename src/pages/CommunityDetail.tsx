import { useParams } from 'react-router-dom'
import { communities, quests } from '@/lib/mockData'
import { Link } from 'react-router-dom'

export function CommunityDetail() {
  const { id } = useParams()
  const community = communities.find(c => c.id === id)
  const list = quests.filter(q => q.communityId === id)
  if (!community) return <div>Community not found.</div>
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold gradient-text">{community.name}</h2>
          <p className="text-gray-300">{community.description}</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500">Join</button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map(q => (
          <Link key={q.id} to={`/quests/${q.id}`} className="glass rounded-2xl p-5 hover:shadow-glow border border-white/10">
            <div className="text-sm text-cyan-300">Payout: {q.payoutEth} ETH</div>
            <div className="text-xl font-semibold mt-1">{q.title}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
