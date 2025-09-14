import { Link, NavLink } from 'react-router-dom'
import { ThemeToggle } from '../theme/ThemeToggle'
import { Wallet } from 'lucide-react'
import { useAccount, useConnect, useDisconnect } from 'wagmi'

export function Header() {
  const { isConnected, address } = useAccount()
  const { connectors, connect, status: connectStatus } = useConnect()
  const { disconnect } = useDisconnect()
  const primary = connectors[0]
  const short = (a?: string) => a ? `${a.slice(0,6)}…${a.slice(-4)}` : ''
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl gradient-text">Avalanche Quests</Link>
        <nav className="flex items-center gap-4 text-sm">
          <NavLink to="/" className={({ isActive }) => `px-3 py-1.5 rounded-full hover:bg-white/10 ${isActive ? 'bg-white/10' : ''}`}>Home</NavLink>
          <NavLink to="/communities" className={({ isActive }) => `px-3 py-1.5 rounded-full hover:bg-white/10 ${isActive ? 'bg-white/10' : ''}`}>Communities</NavLink>
          <NavLink to="/create" className={({ isActive }) => `px-3 py-1.5 rounded-full hover:bg-white/10 ${isActive ? 'bg-white/10' : ''}`}>Create</NavLink>
          <NavLink to="/profile" className={({ isActive }) => `px-3 py-1.5 rounded-full hover:bg-white/10 ${isActive ? 'bg-white/10' : ''}`}>Profile</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          {!isConnected ? (
            <button
              onClick={() => connect({ connector: primary })}
              disabled={connectStatus === 'pending'}
              className="glass px-3 py-1.5 rounded-full inline-flex items-center gap-2 hover:shadow-glow disabled:opacity-60">
              <Wallet className="w-4 h-4 text-cyan-400" />
              <span>{connectStatus === 'pending' ? 'Connecting…' : 'Connect'}</span>
            </button>
          ) : (
            <button
              onClick={() => disconnect()}
              className="glass px-3 py-1.5 rounded-full inline-flex items-center gap-2 hover:shadow-glow">
              <Wallet className="w-4 h-4 text-emerald-400" />
              <span>{short(address)}</span>
            </button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
