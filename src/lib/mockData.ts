import { Community, Quest } from '../types'

export const communities: Community[] = [
  { id: 'react', name: 'React', description: 'All things React and UI engineering', members: 12345 },
  { id: 'frontend', name: 'Frontend', description: 'CSS, UX, performance and more', members: 9876 },
  { id: 'solidity', name: 'Solidity', description: 'Smart contracts and EVM dev', members: 4321 },
]

export const quests: Quest[] = [
  {
    id: 'q1',
    title: 'Build a React Hook Library',
    payoutEth: 0.25,
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
    communityId: 'react',
    tags: ['react', 'hooks', 'library'],
    status: 'active',
  },
  {
    id: 'q2',
    title: 'Improve Lighthouse Score to 95+',
    payoutEth: 0.5,
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
    communityId: 'frontend',
    tags: ['performance', 'lighthouse'],
    status: 'active',
  },
  {
    id: 'q3',
    title: 'Write a Reentrancy-Safe Escrow Contract',
    payoutEth: 1,
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10).toISOString(),
    communityId: 'solidity',
    tags: ['solidity', 'security'],
    status: 'active',
  },
]
