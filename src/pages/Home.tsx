import { QuestList } from '@/components/quests/QuestList'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code, Zap, Shield, Trophy, Users, Coins, ChevronRight, Github, Terminal } from 'lucide-react'

const features = [
  {
    icon: <Code className="w-6 h-6" />,
    title: "Smart Contract Quests",
    description: "Decentralized quest management with automated escrow and verification on Avalanche C-Chain",
    tech: "Solidity • OpenZeppelin • Hardhat"
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Zero-Trust Architecture",
    description: "Non-custodial platform with cryptographic proof submissions and immutable quest history",
    tech: "IPFS • Merkle Proofs • EIP-712"
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Lightning Fast Execution",
    description: "Sub-second finality on Avalanche network with minimal gas fees and instant reward distribution",
    tech: "Avalanche Consensus • C-Chain • AVAX"
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "DAO-Governed Communities",
    description: "Community-driven moderation with on-chain governance and reputation-based voting power",
    tech: "ERC-20 Governance • Timelock • MultiSig"
  }
]

const stats = [
  { label: "Total Value Locked", value: "1.2M AVAX", change: "+23%" },
  { label: "Active Questers", value: "15,847", change: "+12%" },
  { label: "Quests Completed", value: "89,432", change: "+8%" },
  { label: "Gas Efficiency", value: "99.2%", change: "+0.3%" }
]

export function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent blur-3xl"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm mb-6">
            <Terminal className="w-4 h-4" />
            <span>Powered by Avalanche C-Chain</span>
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          </div>
          <h1 className="text-6xl md:text-7xl font-black gradient-text mb-6 leading-tight">
            Decentralized<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
              Quest Protocol
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Build, join, and complete cryptographically-verified quests with automated escrow and instant payouts. 
            <br className="hidden md:block" />
            <span className="text-cyan-300 font-mono">Zero trust. Maximum efficiency.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              to="/create" 
              className="glass px-8 py-4 rounded-2xl font-semibold bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 border-emerald-500/30 hover:shadow-glow transition-all duration-300 group"
            >
              Deploy Quest Contract
              <ChevronRight className="w-5 h-5 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="https://github.com/your-repo" 
              className="glass px-8 py-4 rounded-2xl font-semibold border-gray-500/30 hover:shadow-glow transition-all duration-300 group"
            >
              <Github className="w-5 h-5 inline-block mr-2" />
              View Source Code
            </a>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400 mb-2">{stat.label}</div>
              <div className="text-xs text-emerald-400 font-mono">{stat.change}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold gradient-text mb-4">Built for Developers, by Developers</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Production-ready smart contracts with battle-tested security patterns and gas-optimized implementations
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 group hover:shadow-glow transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-emerald-400 transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="text-xs font-mono text-cyan-300/80 bg-black/20 px-3 py-1 rounded-full border border-cyan-500/20">
                    {feature.tech}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technical Architecture */}
      <section className="glass rounded-3xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold gradient-text mb-2">Protocol Architecture</h2>
          <p className="text-gray-400">Gas-optimized contracts with comprehensive testing coverage</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-emerald-400" />
            </div>
            <div className="font-semibold text-white mb-2">Quest.sol</div>
            <div className="text-gray-400 mb-2">Escrow • Verification • Payouts</div>
            <div className="font-mono text-xs text-cyan-400">~2.3k SLOC • 98% Coverage</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center">
              <Users className="w-8 h-8 text-orange-400" />
            </div>
            <div className="font-semibold text-white mb-2">Community.sol</div>
            <div className="text-gray-400 mb-2">Membership • Governance • Moderation</div>
            <div className="font-mono text-xs text-orange-400">~1.8k SLOC • 96% Coverage</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-pink-500/20 to-yellow-500/20 flex items-center justify-center">
              <Coins className="w-8 h-8 text-pink-400" />
            </div>
            <div className="font-semibold text-white mb-2">Stats.sol</div>
            <div className="text-gray-400 mb-2">Metrics • Achievements • Leaderboards</div>
            <div className="font-mono text-xs text-pink-400">~0.9k SLOC • 100% Coverage</div>
          </div>
        </div>
      </section>

      {/* Active Quests */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold gradient-text">Live Protocol Activity</h2>
            <p className="text-gray-400 mt-1">Real-time quest deployments and completions</p>
          </div>
          <Link 
            to="/communities" 
            className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-2"
          >
            View All Communities
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <QuestList />
      </section>
    </div>
  )
}
