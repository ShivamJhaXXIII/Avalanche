import { expect } from "chai";
import { ethers } from "hardhat";

const toWei = (v: string) => ethers.parseEther(v)

describe("Quest + Community + Stats", function () {
  it("full quest lifecycle and stats tracking", async function () {
    const [owner, creator, participant] = await ethers.getSigners()

    const Community = await ethers.getContractFactory("Community")
    const community = await Community.connect(owner).deploy(owner.address)
    await community.waitForDeployment()

    const Quest = await ethers.getContractFactory("Quest")
    const quest = await Quest.connect(owner).deploy(owner.address)
    await quest.waitForDeployment()

    const Stats = await ethers.getContractFactory("Stats")
    const stats = await Stats.connect(owner).deploy(owner.address)
    await stats.waitForDeployment()

    // creator creates a quest with escrow
    const deadline = Math.floor(Date.now() / 1000) + 3600
    const tx = await quest.connect(creator).createQuest(1, deadline, false, "ipfs://meta", { value: toWei("1.0") })
    const rc = await tx.wait()
    const evt = rc!.logs.find(l => (l as any).fragment?.name === 'QuestCreated') as any
    const questId = evt?.args?.id ?? 1n

    // stats: count quest created (owner as controller)
    await stats.connect(owner).recordQuestCreated(creator.address)
    let s = await stats.getStats(creator.address)
    expect(s.questsCreated).to.equal(1n)

    // participant joins and submits
    await quest.connect(participant).joinQuest(questId)
    await quest.connect(participant).submitCompletion(questId, "ipfs://proof")

    // creator verifies
    await quest.connect(creator).verifyCompletion(questId)

    // participant withdraws payout
    const balBefore = await ethers.provider.getBalance(participant.address)
    const wd = await quest.connect(participant).withdrawPayout(questId)
    await wd.wait()
    const balAfter = await ethers.provider.getBalance(participant.address)
    expect(balAfter).to.be.gt(balBefore)

    // stats: count quest completed and earnings
    await stats.connect(owner).recordQuestCompleted(participant.address, toWei("1.0"))
    s = await stats.getStats(participant.address)
    expect(s.questsCompleted).to.equal(1n)
    expect(s.totalEarned).to.equal(toWei("1.0"))
  })

  it("refund path tracked in stats", async function () {
    const [owner, creator] = await ethers.getSigners()

    const Quest = await ethers.getContractFactory("Quest")
    const quest = await Quest.connect(owner).deploy(owner.address)
    await quest.waitForDeployment()

    const Stats = await ethers.getContractFactory("Stats")
    const stats = await Stats.connect(owner).deploy(owner.address)
    await stats.waitForDeployment()

    const pastDeadline = Math.floor(Date.now() / 1000) + 2
    const create = await quest.connect(creator).createQuest(0, pastDeadline, false, "ipfs://m", { value: toWei("0.5") })
    const rc = await create.wait()
    const evt = rc!.logs.find(l => (l as any).fragment?.name === 'QuestCreated') as any
    const questId = evt?.args?.id ?? 1n

    // wait until deadline passes
    await ethers.provider.send('evm_increaseTime', [10])
    await ethers.provider.send('evm_mine', [])

    const balBefore = await ethers.provider.getBalance(creator.address)
    const refund = await quest.connect(creator).refundCreator(questId)
    await refund.wait()
    const balAfter = await ethers.provider.getBalance(creator.address)
    expect(balAfter).to.be.gt(balBefore)

    await stats.connect(owner).recordRefund(creator.address, toWei("0.5"))
    const s = await stats.getStats(creator.address)
    expect(s.totalRefunded).to.equal(toWei("0.5"))
  })
})
