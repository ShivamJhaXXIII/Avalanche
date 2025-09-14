export interface Quest {
  id: string
  title: string
  payoutEth: number
  deadline: string
  communityId: string
  isPersonal?: boolean
  tags: string[]
  status: 'active' | 'joined' | 'completed' | 'expired'
}

export interface Community {
  id: string
  name: string
  description: string
  members: number
}
