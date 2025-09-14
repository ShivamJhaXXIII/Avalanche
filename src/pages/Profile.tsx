import { useAccount, useReadContract } from 'wagmi'
import { formatEther } from 'viem'
import { CONTRACTS } from '@/web3/contracts'

export function Profile() {
  const { address } = useAccount()
  const statsCfg = CONTRACTS.stats
  const { data } = useReadContract({
    abi: statsCfg.abi,
    address: statsCfg.address as `0x${string}` | undefined,
    functionName: 'getStats',
    args: address ? [address as `0x${string}`] : undefined,
    query: { enabled: !!address && !!statsCfg.address },
  }) as { data: any }

  const { isConnected } = useAccount()
  
  // Parse tuple response from Stats contract
  const questsCreated = data?.[0] ? Number(data[0]) : 0
  const questsCompleted = data?.[1] ? Number(data[1]) : 0
  const totalEarned = data?.[2] ? formatEther(data[2]) : '0'
  const totalRefunded = data?.[3] ? formatEther(data[3]) : '0'
  
  const successRate = questsCreated > 0 ? Math.round((questsCompleted / questsCreated) * 100) : 0

  if (!isConnected) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold gradient-text mb-4">Connect Your Wallet</h2>
        <p className="text-gray-400">Please connect your wallet to view your profile and stats.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold gradient-text">Your Profile</h2>
      
      {!statsCfg.address && (
        <div className="glass rounded-xl p-4 border border-orange-500/30 bg-orange-500/10">
          <p className="text-orange-300 text-sm">
            Stats contract address not configured. Set VITE_STATS_ADDRESS in your .env file.
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-4 gap-5">
        <div className="glass rounded-2xl p-5">
          <div className="text-sm text-gray-400">Total Earnings</div>
          <div className="text-2xl font-bold">{totalEarned} AVAX</div>
        </div>
        <div className="glass rounded-2xl p-5">
          <div className="text-sm text-gray-400">Quests Completed</div>
          <div className="text-2xl font-bold">{questsCompleted}</div>
        </div>
        <div className="glass rounded-2xl p-5">
          <div className="text-sm text-gray-400">Quests Created</div>
          <div className="text-2xl font-bold">{questsCreated}</div>
        </div>
        <div className="glass rounded-2xl p-5">
          <div className="text-sm text-gray-400">Success Rate</div>
          <div className="text-2xl font-bold">{successRate}%</div>
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">Wallet Information</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Address:</span>
            <span className="font-mono text-cyan-400">{address}</span>
          </div>
          {Number(totalRefunded) > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-400">Total Refunded:</span>
              <span className="text-orange-400">{totalRefunded} AVAX</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
