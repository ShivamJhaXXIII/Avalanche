// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IQuest {
    enum QuestStatus { Active, Joined, Submitted, Verified, Completed, Refunded, Expired }

    struct QuestData {
        uint256 id;
        address creator;
        address participant;
        uint256 communityId;
        uint256 payout;
        uint256 personalStake;
        uint256 deadline;
        string metadataHash;
        bool isPersonal;
        QuestStatus status;
    }

    event QuestCreated(uint256 indexed id, address indexed creator, uint256 payout, uint256 deadline, bool isPersonal);
    event QuestJoined(uint256 indexed id, address indexed participant);
    event QuestSubmitted(uint256 indexed id, address indexed participant, string proofHash);
    event QuestVerified(uint256 indexed id, address indexed verifier);
    event QuestCompleted(uint256 indexed id, address indexed participant, uint256 amount);
    event QuestRefunded(uint256 indexed id, address indexed creator, uint256 amount);

    function createQuest(uint256 communityId, uint256 deadline, bool isPersonal, string calldata metadataHash) external payable returns (uint256);
    function joinQuest(uint256 id) external;
    function submitCompletion(uint256 id, string calldata proofHash) external;
    function verifyCompletion(uint256 id) external;
    function withdrawPayout(uint256 id) external;
    function refundCreator(uint256 id) external;
    function getQuest(uint256 id) external view returns (QuestData memory);
}
