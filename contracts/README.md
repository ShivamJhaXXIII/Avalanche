# Avalanche Contracts

Smart contracts for the Quest-based application (tasks 10–15).

## Prerequisites
- Node.js 18+
- npm

## Install
```
cd contracts
npm install
```

## Compile
```
npm run build
```

## Test
```
npm test
```

## Run a local node
```
npm run node
```

## Deploy
Create a `.env` file in `contracts/` with:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/<key>
PRIVATE_KEY=0x<your-private-key>
```
Then:
```
# Local (Hardhat)
npm run deploy:local

# Sepolia
npm run deploy:sepolia
```

## Contracts Included
- Community: Manage communities, admins, membership, and quest linking.
- Quest: Escrowed quests with lifecycle: create → join → submit → verify → withdraw/refund.
- Stats: Simple accounting of quests created/completed and amounts earned/refunded.

## Notes
- These contracts are minimal and designed for iteration. Security measures used: Ownable, Pausable (Quest), ReentrancyGuard.
- Integrations (IPFS, frontend wiring) are left for later tasks.
