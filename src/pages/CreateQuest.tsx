import { useState } from 'react'
import { DragDropUpload } from '@/components/form/DragDropUpload'
import { useToast } from '@/components/notifications/ToastProvider'
import { useAccount, useWriteContract } from 'wagmi'
import { parseEther } from 'viem'
import { CONTRACTS } from '@/web3/contracts'
import { uploadJson } from '@/web3/ipfs'

export function CreateQuest() {
  const { push } = useToast()
  const { isConnected } = useAccount()
  const { writeContractAsync, status } = useWriteContract()
  const [title, setTitle] = useState('')
  const [payout, setPayout] = useState('')
  const [deadline, setDeadline] = useState('')
  const [errors, setErrors] = useState<string[]>([])
  const [description, setDescription] = useState('')
  
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: string[] = []
    if (!title.trim()) errs.push('Title is required')
    if (!description.trim()) errs.push('Description is required')
    if (!payout.trim() || Number.isNaN(Number(payout))) errs.push('Valid payout is required')
    if (!deadline) errs.push('Deadline is required')
    if (!isConnected) errs.push('Connect wallet to create a quest')
    
    const deadlineDate = new Date(deadline)
    if (deadlineDate <= new Date()) errs.push('Deadline must be in the future')
    
    setErrors(errs)
    if (errs.length > 0) return

    const { abi, address } = CONTRACTS.quest
    if (!address) {
      push({ title: 'Missing contract', description: 'Quest contract address not set', type: 'error' })
      return
    }
    const ts = Math.floor(deadlineDate.getTime() / 1000)
    ;(async () => {
      try {
        push({ title: 'Uploading metadata...', description: 'Please wait while we process your quest', type: 'info' })
        
        // Build metadata and upload via stubbed IPFS helper
        const meta = { title, description, createdAt: Date.now(), deadline: ts }
        const cid = await uploadJson(meta)
        
        push({ title: 'Creating quest...', description: 'Confirm the transaction in your wallet', type: 'info' })
        
        const result = await writeContractAsync({
          abi, address: address as `0x${string}`,
          functionName: 'createQuest',
          args: [0n, BigInt(ts), false, cid],
          value: parseEther(payout)
        })
        
        push({ title: 'Quest published!', description: `Transaction: ${result}`, type: 'success' })
        setTitle(''); setPayout(''); setDeadline(''); setDescription('')
      } catch (err: any) {
        push({ title: 'Transaction failed', description: err?.shortMessage || err?.message || 'Please try again', type: 'error' })
      }
    })()
  }
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold gradient-text">Create a Quest</h2>
      <form onSubmit={onSubmit} className="glass rounded-2xl p-6 grid gap-4">
        {errors.length > 0 && (
          <div className="rounded-lg border border-orange-500/40 bg-orange-500/10 p-3 text-orange-200 text-sm">
            {errors.map((e, i) => <div key={i}>• {e}</div>)}
          </div>
        )}
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Quest Title" className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none" />
        <textarea 
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          placeholder="Detailed description of the quest requirements and completion criteria" 
          rows={4}
          className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none resize-none" 
        />
        <div className="grid md:grid-cols-3 gap-4">
          <input value={payout} onChange={e => setPayout(e.target.value)} placeholder="Payout (ETH)" className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" />
          <input value={deadline} onChange={e => setDeadline(e.target.value)} placeholder="Deadline" type="date" className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" />
          <select aria-label="Community" className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
            <option>React</option>
            <option>Frontend</option>
            <option>Solidity</option>
          </select>
        </div>
        <div>
          <div className="text-sm text-gray-400 mb-2">Upload images</div>
          <DragDropUpload onFiles={() => {}} />
        </div>
        <button disabled={status==='pending'} type="submit" className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60">{status==='pending'?'Publishing…':'Publish'}</button>
      </form>
    </div>
  )
}
