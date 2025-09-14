export const CONTRACTS = {
  quest: {
    address: (import.meta as any).env.VITE_QUEST_ADDRESS as string | undefined,
    abi: [
      { "inputs": [
          {"internalType":"uint256","name":"communityId","type":"uint256"},
          {"internalType":"uint256","name":"deadline","type":"uint256"},
          {"internalType":"bool","name":"isPersonal","type":"bool"},
          {"internalType":"string","name":"metadataHash","type":"string"}
        ],
        "name":"createQuest","outputs":[{"internalType":"uint256","name":"id","type":"uint256"}],"stateMutability":"payable","type":"function" },
      { "inputs": [{"internalType":"uint256","name":"id","type":"uint256"}], "name":"joinQuest","outputs":[],"stateMutability":"nonpayable","type":"function" },
      { "inputs": [{"internalType":"uint256","name":"id","type":"uint256"},{"internalType":"string","name":"proofHash","type":"string"}], "name":"submitCompletion","outputs":[],"stateMutability":"nonpayable","type":"function" },
      { "inputs": [{"internalType":"uint256","name":"id","type":"uint256"}], "name":"verifyCompletion","outputs":[],"stateMutability":"nonpayable","type":"function" },
      { "inputs": [{"internalType":"uint256","name":"id","type":"uint256"}], "name":"withdrawPayout","outputs":[],"stateMutability":"nonpayable","type":"function" },
      { "inputs": [{"internalType":"uint256","name":"id","type":"uint256"}], "name":"refundCreator","outputs":[],"stateMutability":"nonpayable","type":"function" },
      { "inputs": [{"internalType":"uint256","name":"id","type":"uint256"}], "name":"getQuest","outputs":[{
        "components": [
          {"internalType":"uint256","name":"id","type":"uint256"},
          {"internalType":"address","name":"creator","type":"address"},
          {"internalType":"address","name":"participant","type":"address"},
          {"internalType":"uint256","name":"communityId","type":"uint256"},
          {"internalType":"uint256","name":"payout","type":"uint256"},
          {"internalType":"uint256","name":"personalStake","type":"uint256"},
          {"internalType":"uint256","name":"deadline","type":"uint256"},
          {"internalType":"string","name":"metadataHash","type":"string"},
          {"internalType":"bool","name":"isPersonal","type":"bool"},
          {"internalType":"uint8","name":"status","type":"uint8"}
        ],
        "internalType":"struct Quest.QuestData","name":"","type":"tuple"
      }],"stateMutability":"view","type":"function" },
    ] as const,
  },
  community: {
    address: (import.meta as any).env.VITE_COMMUNITY_ADDRESS as string | undefined,
    abi: [
      { "inputs": [{"internalType":"string","name":"metadataHash","type":"string"}], "name":"createCommunity","outputs":[{"internalType":"uint256","name":"id","type":"uint256"}],"stateMutability":"nonpayable","type":"function" },
      { "inputs": [{"internalType":"uint256","name":"id","type":"uint256"}], "name":"joinCommunity","outputs":[],"stateMutability":"nonpayable","type":"function" },
    ] as const,
  },
  stats: {
    address: (import.meta as any).env.VITE_STATS_ADDRESS as string | undefined,
    abi: [
      { "inputs":[{"internalType":"address","name":"user","type":"address"}], "name":"getStats","outputs":[{"components":[{"internalType":"uint256","name":"questsCreated","type":"uint256"},{"internalType":"uint256","name":"questsCompleted","type":"uint256"},{"internalType":"uint256","name":"totalEarned","type":"uint256"},{"internalType":"uint256","name":"totalRefunded","type":"uint256"}],"internalType":"struct Stats.UserStats","name":"","type":"tuple"}],"stateMutability":"view","type":"function" }
    ] as const,
  }
}
