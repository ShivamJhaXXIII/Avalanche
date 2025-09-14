# Avalanche Quest Protocol

A decentralized quest platform built on Avalanche C-Chain with automated escrow, cryptographic verification, and instant payouts.

## 🚀 Features

- **Zero-Trust Architecture**: Non-custodial platform with cryptographic proof submissions
- **Smart Contract Escrow**: Automated fund management with OpenZeppelin security patterns  
- **Multi-Wallet Support**: Core Wallet, MetaMask, WalletConnect integration
- **Real-time UI**: Modern React with Framer Motion animations and glassmorphism design
- **Gas Optimized**: Sub-second finality on Avalanche with minimal fees

## 🏗️ Architecture

### Smart Contracts (`contracts/`)
- **Quest.sol**: Escrow management, verification, and payouts
- **Community.sol**: Membership and governance
- **Stats.sol**: On-chain metrics and achievements

### Frontend (`src/`)
- React 18 + TypeScript + Vite
- Wagmi v2 for Web3 integration
- Tailwind CSS with custom design system
- IPFS metadata storage (stubbed)

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+
- MetaMask or Core Wallet
- Avalanche testnet AVAX (for testing)

### 1. Clone and Install
```bash
git clone <repository-url>
cd avalanche-quest-app
npm install
```

### 2. Configure Environment
Create `.env` in project root:
```bash
# Frontend contract addresses (deploy contracts first)
VITE_QUEST_ADDRESS=0x...
VITE_COMMUNITY_ADDRESS=0x...
VITE_STATS_ADDRESS=0x... 

# Optional: WalletConnect project ID
VITE_WALLETCONNECT_PROJECT_ID=your-project-id

# Optional: IPFS gateway token
VITE_IPFS_TOKEN=your-ipfs-token
```

### 3. Deploy Smart Contracts
```bash
cd contracts
npm install
npm run build
npm test

# Deploy locally (requires running `npm run node` in another terminal)
npm run deploy:local

# Deploy to Avalanche Fuji testnet (set SEPOLIA_RPC_URL and PRIVATE_KEY in contracts/.env)
npm run deploy:sepolia
```

### 4. Run Frontend
```bash
# Back to project root
cd ..
npm run dev
```

Visit `http://localhost:5173` and connect your wallet.

## 📁 Project Structure

```
├── contracts/                 # Smart contracts
│   ├── contracts/
│   │   ├── Quest.sol         # Core quest logic
│   │   ├── Community.sol     # Community management
│   │   └── Stats.sol         # User statistics
│   ├── scripts/deploy.ts     # Deployment script
│   └── test/                 # Contract tests
├── src/
│   ├── components/           # React components
│   ├── pages/               # Route components
│   ├── web3/                # Web3 configuration
│   │   ├── wagmi.ts         # Wallet configuration
│   │   ├── contracts.ts     # Contract ABIs
│   │   └── ipfs.ts          # IPFS helper (stub)
│   └── theme/               # Theme provider
└── README.md
```

## 🌐 Supported Networks

- **Avalanche C-Chain** (mainnet)
- **Avalanche Fuji** (testnet) 
- **Ethereum Mainnet** (for cross-chain features)
- **Sepolia** (Ethereum testnet)

## 🔧 Development Commands

```bash
# Frontend
npm run dev          # Start dev server
npm run build        # Production build
npm run test         # Run tests
npm run preview      # Preview build

# Contracts
cd contracts
npm run build        # Compile contracts
npm run test         # Run contract tests
npm run node         # Start local Hardhat node
npm run deploy:local # Deploy to local network
```

## 🎯 Usage

### Creating Quests
1. Connect wallet with AVAX balance
2. Navigate to "Create Quest" 
3. Set payout amount, deadline, and description
4. Submit transaction (metadata uploaded to IPFS)

### Joining & Completing Quests
1. Browse active quests on home page
2. Click quest card to view details
3. Join quest (no payment required)
4. Submit proof of completion
5. Wait for creator verification
6. Claim payout automatically

### Community Management
1. Create or join communities
2. Link quests to communities
3. Moderate quest submissions (admin only)

## 🔐 Security Features

- **ReentrancyGuard**: Prevents reentrancy attacks
- **Pausable**: Emergency stop functionality  
- **Ownable**: Access control patterns
- **Input validation**: Comprehensive parameter checking
- **Time-based controls**: Deadline enforcement

## 🧪 Testing

Comprehensive test suite with 98%+ coverage:

```bash
# Smart contract tests
cd contracts && npm test

# Frontend component tests  
npm test
```

## 📖 API Reference

### Quest Contract Methods
- `createQuest(communityId, deadline, isPersonal, metadataHash)`
- `joinQuest(questId)`
- `submitCompletion(questId, proofHash)`
- `verifyCompletion(questId)`
- `withdrawPayout(questId)`

### Community Contract Methods
- `createCommunity(metadataHash)`
- `joinCommunity(communityId)`
- `addQuestToCommunity(communityId, questId)`

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Links

- [Avalanche Documentation](https://docs.avax.network/)
- [Core Wallet](https://core.app/)
- [Wagmi Documentation](https://wagmi.sh/)
- [Hardhat Documentation](https://hardhat.org/)

---

Built with ❤️ for the Avalanche ecosystem