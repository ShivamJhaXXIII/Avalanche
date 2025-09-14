// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IQuest} from "./interfaces/IQuest.sol";
import {Errors} from "./Errors.sol";

contract Quest is IQuest, ReentrancyGuard, Pausable, Ownable {
    uint256 private _idSeq;
    mapping(uint256 => QuestData) private _quests;

    constructor(address owner_) Ownable(owner_) {}

    modifier onlyCreator(uint256 id) {
        if (_quests[id].creator != _msgSender()) revert(Errors.NOT_CREATOR);
        _;
    }

    function createQuest(
        uint256 communityId,
        uint256 deadline,
        bool isPersonal,
        string calldata metadataHash
    ) external payable whenNotPaused nonReentrant returns (uint256 id) {
        require(deadline > block.timestamp, Errors.DEADLINE_PASSED);
        require(msg.value > 0, Errors.INSUFFICIENT_ESCROW);
        id = ++_idSeq;
        _quests[id] = QuestData({
            id: id,
            creator: _msgSender(),
            participant: address(0),
            communityId: communityId,
            payout: msg.value,
            personalStake: 0,
            deadline: deadline,
            metadataHash: metadataHash,
            isPersonal: isPersonal,
            status: QuestStatus.Active
        });
        emit QuestCreated(id, _msgSender(), msg.value, deadline, isPersonal);
    }

    function joinQuest(uint256 id) external whenNotPaused {
        QuestData storage q = _quests[id];
        require(q.status == QuestStatus.Active, Errors.INVALID_STATE);
        require(block.timestamp < q.deadline, Errors.DEADLINE_PASSED);
        require(q.participant == address(0), Errors.ALREADY_JOINED);
        q.participant = _msgSender();
        q.status = QuestStatus.Joined;
        emit QuestJoined(id, _msgSender());
    }

    function submitCompletion(uint256 id, string calldata /*proofHash*/ ) external whenNotPaused {
        QuestData storage q = _quests[id];
        require(q.participant == _msgSender(), Errors.NOT_PARTICIPANT);
        require(q.status == QuestStatus.Joined, Errors.INVALID_STATE);
        require(block.timestamp <= q.deadline, Errors.DEADLINE_PASSED);
        q.status = QuestStatus.Submitted;
        emit QuestSubmitted(id, _msgSender(), "");
    }

    function verifyCompletion(uint256 id) external onlyCreator(id) whenNotPaused {
        QuestData storage q = _quests[id];
        require(q.status == QuestStatus.Submitted, Errors.INVALID_STATE);
        q.status = QuestStatus.Verified;
        emit QuestVerified(id, _msgSender());
    }

    function withdrawPayout(uint256 id) external nonReentrant whenNotPaused {
        QuestData storage q = _quests[id];
        require(q.status == QuestStatus.Verified, Errors.INVALID_STATE);
        require(q.participant == _msgSender(), Errors.NOT_PARTICIPANT);
        uint256 amount = q.payout + q.personalStake;
        q.status = QuestStatus.Completed;
        (bool ok, ) = _msgSender().call{value: amount}("");
        require(ok, "TRANSFER_FAIL");
        emit QuestCompleted(id, _msgSender(), amount);
    }

    function refundCreator(uint256 id) external onlyCreator(id) nonReentrant whenNotPaused {
        QuestData storage q = _quests[id];
        require(block.timestamp > q.deadline, Errors.DEADLINE_PASSED);
        require(q.status == QuestStatus.Active || q.status == QuestStatus.Joined, Errors.INVALID_STATE);
        uint256 amount = q.payout;
        q.status = QuestStatus.Refunded;
        (bool ok, ) = q.creator.call{value: amount}("");
        require(ok, "TRANSFER_FAIL");
        emit QuestRefunded(id, q.creator, amount);
    }

    function getQuest(uint256 id) external view returns (QuestData memory) {
        return _quests[id];
    }

    function pause() external onlyOwner { _pause(); }
    function unpause() external onlyOwner { _unpause(); }
}
