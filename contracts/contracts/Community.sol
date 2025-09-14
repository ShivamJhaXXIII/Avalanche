// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ICommunity} from "./interfaces/ICommunity.sol";
import {Errors} from "./Errors.sol";

contract Community is ICommunity, Ownable {
    struct CommunityData {
        uint256 id;
        address admin;
        string metadataHash;
        bool active;
        uint256 memberCount;
    }

    uint256 private _idSeq;
    mapping(uint256 => CommunityData) private _communities;
    mapping(uint256 => mapping(address => bool)) private _members;
    mapping(uint256 => mapping(uint256 => bool)) private _quests;

    constructor(address owner_) Ownable(owner_) {}

    modifier onlyAdmin(uint256 id) {
        if (_communities[id].admin != _msgSender()) revert(Errors.NOT_ADMIN);
        _;
    }

    function createCommunity(string calldata metadataHash) external returns (uint256 id) {
        id = ++_idSeq;
        _communities[id] = CommunityData({ id: id, admin: _msgSender(), metadataHash: metadataHash, active: true, memberCount: 0 });
        emit CommunityCreated(id, _msgSender(), metadataHash);
    }

    function joinCommunity(uint256 id) external {
        require(_communities[id].active, "INACTIVE");
        if (!_members[id][_msgSender()]) {
            _members[id][_msgSender()] = true;
            _communities[id].memberCount++;
            emit MemberJoined(id, _msgSender());
        }
    }

    function addQuestToCommunity(uint256 communityId, uint256 questId) external onlyAdmin(communityId) {
        _quests[communityId][questId] = true;
        emit QuestLinked(communityId, questId);
    }

    function moderateQuest(uint256 communityId, uint256 questId, bool approve) external onlyAdmin(communityId) {
        // In a full implementation, we would coordinate with the Quest contract via an interface
        emit QuestModerated(communityId, questId, approve);
    }

    function isAdmin(uint256 id, address user) external view returns (bool) { return _communities[id].admin == user; }
}
