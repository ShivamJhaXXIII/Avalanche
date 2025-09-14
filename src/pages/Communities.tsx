import { Link } from 'react-router-dom'
import { communities } from '@/lib/mockData'

export function Communities() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold gradient-text">Communities</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {communities.map(c => (
          <Link key={c.id} to={`/communities/${c.id}`} className="glass rounded-2xl p-5 hover:shadow-glow border border-white/10">
            <div className="text-xl font-semibold">{c.name}</div>
            <div className="text-gray-300 text-sm mt-1">{c.description}</div>
            <div className="text-xs text-gray-400 mt-2">{c.members.toLocaleString()} members</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
