import { ethers } from "hardhat";
import { writeFileSync } from "fs";
import { join } from "path";

async function main() {
  const [deployer] = await ethers.getSigners()
  console.log("Deploying with:", deployer.address)

  const Community = await ethers.getContractFactory("Community")
  const community = await Community.deploy(deployer.address)
  await community.waitForDeployment()
  const communityAddress = await community.getAddress()
  console.log("Community deployed:", communityAddress)

  const Quest = await ethers.getContractFactory("Quest")
  const quest = await Quest.deploy(deployer.address)
  await quest.waitForDeployment()
  const questAddress = await quest.getAddress()
  console.log("Quest deployed:", questAddress)

  const Stats = await ethers.getContractFactory("Stats")
  const stats = await Stats.deploy(deployer.address)
  await stats.waitForDeployment()
  const statsAddress = await stats.getAddress()
  console.log("Stats deployed:", statsAddress)

  // Create .env content for frontend
  const envContent = `# Auto-generated contract addresses from deployment
VITE_QUEST_ADDRESS=${questAddress}
VITE_COMMUNITY_ADDRESS=${communityAddress}
VITE_STATS_ADDRESS=${statsAddress}

# Optional: Add your WalletConnect project ID
VITE_WALLETCONNECT_PROJECT_ID=

# Optional: Add IPFS token for metadata storage
VITE_IPFS_TOKEN=
`

  // Write to parent directory .env file
  const envPath = join(__dirname, '..', '..', '.env')
  writeFileSync(envPath, envContent)
  console.log("\n📝 Contract addresses written to .env file")
  console.log("🚀 You can now run 'npm run dev' in the project root!")
}

main().catch((e) => { console.error(e); process.exitCode = 1 })
