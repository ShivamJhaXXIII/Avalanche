# 🚀 Quick Setup Guide

Follow these steps to get the complete Avalanche Quest Protocol running locally:

## 1. Deploy Smart Contracts

```powershell
# Navigate to contracts directory
cd contracts

# Install dependencies
npm install

# Compile contracts
npm run build

# Run tests to verify everything works
npm test

# Start local Hardhat node (keep this terminal open)
npm run node
```

In a **new terminal**, deploy contracts:
```powershell
cd contracts
npm run deploy:local
```

This will automatically create a `.env` file in the project root with contract addresses!

## 2. Start Frontend

```powershell
# Navigate back to project root
cd ..

# Start the development server
npm run dev
```

## 3. Test the Complete Flow

1. **Open the app**: Visit `http://localhost:5173` (or the port shown)

2. **Connect wallet**: 
   - Install MetaMask if you don't have it
   - Add Hardhat network: 
     - Network name: `Localhost`
     - RPC URL: `http://127.0.0.1:8545`
     - Chain ID: `31337`
     - Currency: `ETH`

3. **Get test ETH**: 
   - Use one of the Hardhat test accounts
   - Import private key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
   - This gives you 10,000 ETH for testing

4. **Create a quest**:
   - Go to "Create Quest"
   - Fill out the form with title, description, payout, and deadline
   - Submit transaction (this locks ETH in escrow)

5. **Join and complete quest**:
   - Go to quest details page
   - Click "Join Quest" (free to join)
   - Add a proof URL (GitHub repo, demo link, etc.)
   - Click "Submit Proof"

6. **Verify and claim**:
   - As the creator, click "Verify Completion"
   - As the participant, click "Claim Reward"
   - Check your wallet balance increase!

7. **Check your profile**:
   - Go to "Profile" page
   - See your on-chain stats (earnings, quests completed, etc.)

## 🔧 Troubleshooting

**"Contract not configured" errors**: 
- Make sure you deployed contracts first
- Check that `.env` file exists in project root with contract addresses

**Transaction fails**:
- Ensure you're on the Hardhat localhost network (Chain ID 31337)  
- Make sure you have enough ETH for gas fees
- Check that contract addresses are correct

**Wallet won't connect**:
- Try refreshing the page
- Check that MetaMask is unlocked
- Switch to the Hardhat network

## 🌐 Deploy to Avalanche Fuji Testnet

1. Get AVAX testnet tokens from the [Avalanche Faucet](https://faucet.avax.network/)

2. Create `contracts/.env`:
```
SEPOLIA_RPC_URL=https://api.avax-test.network/ext/bc/C/rpc
PRIVATE_KEY=0x...your-private-key
```

3. Deploy to Fuji:
```powershell
cd contracts
npm run deploy:sepolia
```

4. Update frontend `.env` with the new addresses and restart dev server

## 📊 What's Working

✅ **Wallet Connection**: MetaMask, Core Wallet, WalletConnect  
✅ **Quest Creation**: With real escrow and IPFS metadata  
✅ **Quest Participation**: Join, submit proof, verify, claim rewards  
✅ **Profile Stats**: Live on-chain data from Stats contract  
✅ **Professional UI**: Modern design with loading states and error handling  
✅ **Multi-Network**: Localhost, Avalanche C-Chain, and Fuji testnet support

The application is now **fully functional** with real smart contract integration!