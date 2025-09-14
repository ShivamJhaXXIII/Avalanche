// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface ICommunity {
    event CommunityCreated(uint256 indexed id, address indexed admin, string metadataHash);
    event MemberJoined(uint256 indexed id, address indexed member);
    event QuestLinked(uint256 indexed communityId, uint256 indexed questId);
    event QuestModerated(uint256 indexed communityId, uint256 indexed questId, bool approved);

    function createCommunity(string calldata metadataHash) external returns (uint256);
    function joinCommunity(uint256 id) external;
    function addQuestToCommunity(uint256 communityId, uint256 questId) external;
    function moderateQuest(uint256 communityId, uint256 questId, bool approve) external;
    function isAdmin(uint256 id, address user) external view returns (bool);
}
