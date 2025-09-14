import { Quest } from '../../types'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function QuestCard({ quest }: { quest: Quest }) {
  return (
    <motion.div whileHover={{ y: -3 }} className="glass rounded-2xl p-5 border border-white/10">
      <div className="flex items-center justify-between text-sm">
        <span className="text-cyan-300">{quest.payoutEth} ETH</span>
        <span className="text-gray-400">{new Date(quest.deadline).toLocaleDateString()}</span>
      </div>
      <div className="text-xl font-semibold mt-2">{quest.title}</div>
      <div className="mt-3 flex gap-2 flex-wrap">
        {quest.tags.map(t => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">{t}</span>
        ))}
      </div>
      <Link to={`/quests/${quest.id}`} className="mt-4 inline-block px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500">View</Link>
    </motion.div>
  )
}
