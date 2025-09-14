import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useAccount, useWriteContract, useReadContract } from 'wagmi'
import { formatEther } from 'viem'
import { quests } from '@/lib/mockData'
import { CONTRACTS } from '@/web3/contracts'
import { useToast } from '@/components/notifications/ToastProvider'
import { Clock, User, CheckCircle, Award } from 'lucide-react'

export function QuestDetails() {
  const { id } = useParams()
  const { address, isConnected } = useAccount()
  const { push } = useToast()
  const { writeContractAsync, status } = useWriteContract()
  const [proofUrl, setProofUrl] = useState('')
  
  // Mock quest data - in production, this would come from the blockchain
  const quest = quests.find(q => q.id === id)
  if (!quest) return <div>Quest not found.</div>

  const questContract = CONTRACTS.quest
  const questId = BigInt(id || '1')

  // Read quest data from contract (would need getQuest function)
  const { data: questData } = useReadContract({
    abi: questContract.abi,
    address: questContract.address as `0x${string}` | undefined,
    functionName: 'getQuest' as any, // Would need to add this to ABI
    args: [questId],
    query: { enabled: !!questContract.address }
  })

  const handleJoinQuest = async () => {
    if (!questContract.address) {
      push({ title: 'Contract not configured', description: 'Quest contract address not set', type: 'error' })
      return
    }

    try {
      await writeContractAsync({
        abi: questContract.abi,
        address: questContract.address as `0x${string}`,
        functionName: 'joinQuest',
        args: [questId]
      })
      push({ title: 'Quest joined!', description: 'You can now work on completing this quest', type: 'success' })
    } catch (err: any) {
      push({ title: 'Failed to join', description: err?.shortMessage || 'Please try again', type: 'error' })
    }
  }

  const handleSubmitProof = async () => {
    if (!proofUrl.trim()) {
      push({ title: 'Proof required', description: 'Please provide a proof URL', type: 'error' })
      return
    }

    try {
      await writeContractAsync({
        abi: questContract.abi,
        address: questContract.address as `0x${string}`,
        functionName: 'submitCompletion',
        args: [questId, proofUrl]
      })
      push({ title: 'Proof submitted!', description: 'Waiting for creator verification', type: 'success' })
      setProofUrl('')
    } catch (err: any) {
      push({ title: 'Submission failed', description: err?.shortMessage || 'Please try again', type: 'error' })
    }
  }

  const handleVerifyQuest = async () => {
    try {
      await writeContractAsync({
        abi: questContract.abi,
        address: questContract.address as `0x${string}`,
        functionName: 'verifyCompletion',
        args: [questId]
      })
      push({ title: 'Quest verified!', description: 'Participant can now claim reward', type: 'success' })
    } catch (err: any) {
      push({ title: 'Verification failed', description: err?.shortMessage || 'Please try again', type: 'error' })
    }
  }

  const handleClaimReward = async () => {
    try {
      await writeContractAsync({
        abi: questContract.abi,
        address: questContract.address as `0x${string}`,
        functionName: 'withdrawPayout',
        args: [questId]
      })
      push({ title: 'Reward claimed!', description: 'Payout sent to your wallet', type: 'success' })
    } catch (err: any) {
      push({ title: 'Claim failed', description: err?.shortMessage || 'Please try again', type: 'error' })
    }
  }

  const isCreator = address && quest.creator === address
  const isPending = status === 'pending'

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">{quest.title}</h2>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{quest.community}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>Deadline: {new Date(quest.deadline).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm">
              Active
            </div>
          </div>
          <p className="text-gray-300 leading-relaxed">
            Build a decentralized application with modern web3 technologies. 
            The solution should demonstrate best practices in smart contract development, 
            frontend integration, and user experience design.
          </p>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-cyan-400" />
            Completion Criteria
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>Deploy a working smart contract on testnet</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>Create a frontend interface with wallet connection</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>Provide comprehensive documentation and setup instructions</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>Submit demo video showing complete functionality</span>
            </li>
          </ul>
        </div>

        {/* Proof Submission Section */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Submit Your Work</h3>
          <div className="space-y-3">
            <input
              type="url"
              value={proofUrl}
              onChange={(e) => setProofUrl(e.target.value)}
              placeholder="https://github.com/your-repo or demo URL"
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <button
              onClick={handleSubmitProof}
              disabled={isPending || !isConnected}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? 'Submitting...' : 'Submit Proof'}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass rounded-2xl p-6">
          <div className="text-center">
            <Award className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-sm text-gray-400">Payout</div>
            <div className="text-3xl font-bold gradient-text">{quest.payoutEth} AVAX</div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-white/10">
            <div className="text-sm text-gray-400 mb-2">Time Remaining</div>
            <div className="text-lg font-semibold">
              {Math.max(0, Math.ceil((new Date(quest.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))} days
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 space-y-3">
          {!isConnected ? (
            <div className="text-center text-gray-400 py-4">
              <p>Connect your wallet to participate</p>
            </div>
          ) : (
            <>
              <button
                onClick={handleJoinQuest}
                disabled={isPending}
                className="w-full px-4 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 font-semibold transition-colors"
              >
                {isPending ? 'Joining...' : 'Join Quest'}
              </button>
              
              {isCreator && (
                <button
                  onClick={handleVerifyQuest}
                  disabled={isPending}
                  className="w-full px-4 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 font-semibold transition-colors"
                >
                  {isPending ? 'Verifying...' : 'Verify Completion'}
                </button>
              )}
              
              <button
                onClick={handleClaimReward}
                disabled={isPending}
                className="w-full px-4 py-3 rounded-lg bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 font-semibold transition-colors"
              >
                {isPending ? 'Claiming...' : 'Claim Reward'}
              </button>
            </>
          )}
        </div>

        {!questContract.address && (
          <div className="glass rounded-xl p-4 border border-orange-500/30 bg-orange-500/10">
            <p className="text-orange-300 text-sm">
              Quest contract not configured. Set VITE_QUEST_ADDRESS in your .env file.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
