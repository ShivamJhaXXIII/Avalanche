// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract Stats is Ownable {
    struct UserStats {
        uint256 questsCreated;
        uint256 questsCompleted;
        uint256 totalEarned;
        uint256 totalRefunded;
    }

    mapping(address => UserStats) private _stats;

    event QuestCreatedCounted(address indexed creator);
    event QuestCompletedCounted(address indexed user, uint256 amount);
    event RefundCounted(address indexed creator, uint256 amount);

    constructor(address owner_) Ownable(owner_) {}

    function recordQuestCreated(address creator) external onlyOwner {
        _stats[creator].questsCreated += 1;
        emit QuestCreatedCounted(creator);
    }

    function recordQuestCompleted(address user, uint256 amount) external onlyOwner {
        _stats[user].questsCompleted += 1;
        _stats[user].totalEarned += amount;
        emit QuestCompletedCounted(user, amount);
    }

    function recordRefund(address creator, uint256 amount) external onlyOwner {
        _stats[creator].totalRefunded += amount;
        emit RefundCounted(creator, amount);
    }

    function getStats(address user) external view returns (UserStats memory) {
        return _stats[user];
    }
}
