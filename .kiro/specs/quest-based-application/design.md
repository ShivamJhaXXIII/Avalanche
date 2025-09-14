# Design Document

## Overview

The Quest-Based Application is a decentralized platform that combines gamification with cryptocurrency incentives. Users can create and participate in quests within organized communities, with Ethereum-based payouts and personal wagering capabilities. The platform leverages blockchain technology for transparent, trustless transactions while providing a user-friendly web interface.

## Architecture

### Architecture Options

#### Option 1: Decentralized Architecture (Recommended)

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[React Web Application]
        WC[Wallet Connector]
        IPFS_CLIENT[IPFS Client]
    end
    
    subgraph "Blockchain Layer"
        SC[Smart Contracts]
        ETH[Ethereum Network]
        EVENTS[Event Indexing]
    end
    
    subgraph "Decentralized Storage"
        IPFS[IPFS Network]
        METADATA[Quest Metadata]
    end
    
    UI --> WC
    WC --> SC
    SC --> ETH
    UI --> IPFS_CLIENT
    IPFS_CLIENT --> IPFS
    SC --> EVENTS
    EVENTS --> UI
```

#### Option 2: Hybrid Architecture (With Backend)

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[React Web Application]
        WC[Wallet Connector]
    end
    
    subgraph "Backend Layer"
        API[REST API Server]
        INDEXER[Blockchain Indexer]
        CACHE[(Redis Cache)]
    end
    
    subgraph "Blockchain Layer"
        SC[Smart Contracts]
        ETH[Ethereum Network]
    end
    
    subgraph "Storage Layer"
        IPFS[IPFS Storage]
    end
    
    UI --> API
    UI --> WC
    WC --> SC
    API --> INDEXER
    INDEXER --> SC
    SC --> ETH
    API --> CACHE
    API --> IPFS
```

### Recommended Approach: Decentralized Architecture

**Why No Backend is Preferred:**
- **True Decentralization**: Eliminates single points of failure
- **Lower Costs**: No server hosting or maintenance costs
- **Censorship Resistance**: Cannot be taken down by authorities
- **Trustless**: Users interact directly with smart contracts
- **Simpler Deployment**: Only frontend and smart contracts needed

**What Smart Contracts Handle:**
- Quest creation and escrow management
- Community membership and permissions
- Payout distribution and personal wagering
- Achievement tracking and reputation scores
- All transaction history on-chain

### Technology Stack (Decentralized Architecture)

**Frontend:**
- React 18 with TypeScript
- Wagmi/Viem for Ethereum integration
- TanStack Query for blockchain state management
- Tailwind CSS for styling
- React Router for navigation
- js-ipfs or Pinata SDK for IPFS integration

**Blockchain:**
- Solidity smart contracts
- Hardhat for development and testing
- OpenZeppelin for security standards
- The Graph Protocol for event indexing (optional)
- Ethereum mainnet/testnet deployment

**Decentralized Storage:**
- IPFS for quest metadata and images
- Pinata or Infura IPFS for reliable pinning
- Local browser storage for user preferences

**Development Tools:**
- Hardhat for smart contract development
- Remix IDE for contract testing
- MetaMask for wallet testing
- Vercel/Netlify for frontend deployment

## Components and Interfaces

### Frontend Components

#### Core Components
- **QuestCard**: Displays quest information, payout, and participation status
- **CommunitySelector**: Allows users to browse and filter communities
- **WalletConnector**: Handles wallet connection and balance display
- **QuestCreator**: Form interface for creating new quests
- **Dashboard**: User accomplishments and statistics overview
- **ProfileManager**: User profile and wallet management

#### Layout Components
- **Header**: Navigation, wallet status, user menu
- **Sidebar**: Community navigation and filters
- **Footer**: Platform information and links

### Frontend Data Access Patterns

#### Blockchain Data Queries
```typescript
// Using Wagmi hooks for smart contract interactions
const { data: quests } = useContractRead({
  address: QUEST_CONTRACT_ADDRESS,
  abi: questAbi,
  functionName: 'getActiveQuests'
});

const { data: userStats } = useContractRead({
  address: QUEST_CONTRACT_ADDRESS,
  abi: questAbi,
  functionName: 'getUserStats',
  args: [userAddress]
});

const { data: communityQuests } = useContractRead({
  address: COMMUNITY_CONTRACT_ADDRESS,
  abi: communityAbi,
  functionName: 'getCommunityQuests',
  args: [communityId]
});
```

#### IPFS Data Management
```typescript
// Quest metadata stored on IPFS
interface QuestMetadata {
  title: string;
  description: string;
  requirements: string[];
  images: string[];
  category: string;
}

// Upload quest metadata to IPFS
const uploadQuestMetadata = async (metadata: QuestMetadata) => {
  const ipfsHash = await ipfs.add(JSON.stringify(metadata));
  return ipfsHash.path;
};

// Retrieve quest metadata from IPFS
const getQuestMetadata = async (ipfsHash: string) => {
  const data = await ipfs.cat(ipfsHash);
  return JSON.parse(data.toString());
};
```

### Smart Contract Interfaces

#### QuestContract
```solidity
contract QuestContract {
    struct Quest {
        uint256 id;
        address creator;
        uint256 payout;
        uint256 deadline;
        bool isPersonal;
        bool isCompleted;
        address participant;
    }
    
    function createQuest(uint256 payout, uint256 deadline, bool isPersonal) external payable;
    function joinQuest(uint256 questId) external;
    function completeQuest(uint256 questId) external;
    function verifyCompletion(uint256 questId) external;
    function withdrawPayout(uint256 questId) external;
    function refundCreator(uint256 questId) external;
}
```

#### CommunityContract
```solidity
contract CommunityContract {
    struct Community {
        uint256 id;
        string name;
        address admin;
        bool isActive;
    }
    
    function createCommunity(string memory name) external;
    function joinCommunity(uint256 communityId) external;
    function addQuestToCommunity(uint256 questId, uint256 communityId) external;
}
```

## Data Models

### On-Chain Data Structures

#### Smart Contract Structs
```solidity
// Quest data stored on blockchain
struct Quest {
    uint256 id;
    address creator;
    address participant;
    uint256 communityId;
    uint256 payout;
    uint256 personalStake;
    uint256 deadline;
    string metadataHash; // IPFS hash for title, description, etc.
    QuestStatus status;
    bool isPersonal;
    uint256 createdAt;
}

// Community data on blockchain
struct Community {
    uint256 id;
    address admin;
    string metadataHash; // IPFS hash for name, description, etc.
    uint256 memberCount;
    uint256 questCount;
    bool isActive;
    uint256 createdAt;
}

// User statistics tracked on-chain
struct UserStats {
    uint256 totalEarnings;
    uint256 questsCompleted;
    uint256 questsCreated;
    uint256 communitiesJoined;
    uint256 reputation;
}
```

### IPFS Data Models

#### Quest Metadata (stored in IPFS)
```typescript
interface QuestMetadata {
  title: string;
  description: string;
  requirements: string[];
  category: string;
  tags: string[];
  images: string[];
  completionCriteria: {
    type: 'manual' | 'automatic' | 'proof_upload';
    description: string;
    proofRequired?: boolean;
  };
  difficulty: 'easy' | 'medium' | 'hard';
}
```

#### Community Metadata (stored in IPFS)
```typescript
interface CommunityMetadata {
  name: string;
  description: string;
  rules: string[];
  category: string;
  bannerImage?: string;
  logoImage?: string;
  socialLinks: {
    website?: string;
    discord?: string;
    twitter?: string;
  };
}
```

#### User Profile (stored in IPFS, optional)
```typescript
interface UserProfile {
  username?: string;
  bio?: string;
  avatar?: string;
  skills: string[];
  socialLinks: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
  preferences: {
    notifications: boolean;
    publicProfile: boolean;
  };
}
```

### Local Storage Models

#### Browser Storage for User Preferences
```typescript
interface LocalUserData {
  connectedWallet: string;
  preferredCommunities: string[];
  viewPreferences: {
    questView: 'grid' | 'list';
    sortBy: 'newest' | 'payout' | 'deadline';
    filterBy: string[];
  };
  notificationSettings: {
    questDeadlines: boolean;
    newQuests: boolean;
    payouts: boolean;
  };
}
```

### Data Flow Architecture

```mermaid
graph TB
    subgraph "On-Chain Storage"
        SC[Smart Contracts]
        QUEST_DATA[Quest Core Data]
        USER_STATS[User Statistics]
        COMMUNITY_DATA[Community Data]
    end
    
    subgraph "IPFS Storage"
        METADATA[Quest Metadata]
        PROFILES[User Profiles]
        COMM_META[Community Metadata]
        IMAGES[Images & Files]
    end
    
    subgraph "Local Storage"
        PREFS[User Preferences]
        CACHE[Cached Data]
    end
    
    SC --> QUEST_DATA
    SC --> USER_STATS
    SC --> COMMUNITY_DATA
    QUEST_DATA --> METADATA
    COMMUNITY_DATA --> COMM_META
    USER_STATS --> PROFILES
    METADATA --> IMAGES
    
    PREFS --> CACHE
```

## Error Handling

### Frontend Error Handling
- **Wallet Connection Errors**: Display user-friendly messages for connection failures, unsupported networks
- **Transaction Errors**: Show gas estimation failures, insufficient balance warnings, and transaction rejections
- **IPFS Errors**: Handle upload failures and retrieval timeouts with retry mechanisms
- **Network Errors**: Manage RPC endpoint failures and blockchain connectivity issues
- **Validation Errors**: Real-time form validation with clear error messages for quest creation
- **Smart Contract Errors**: Parse and display human-readable error messages from contract reverts

### Smart Contract Error Handling
- **Insufficient Funds**: Revert transactions when users lack required Ethereum for payouts or gas
- **Quest State Validation**: Prevent invalid state transitions (e.g., completing already completed quests)
- **Access Control**: Ensure only authorized users can perform specific actions (quest creators, community admins)
- **Deadline Enforcement**: Automatic quest expiration and fund handling through time-based logic
- **Reentrancy Protection**: Use OpenZeppelin's ReentrancyGuard for secure fund transfers
- **Integer Overflow Protection**: Use SafeMath or Solidity 0.8+ built-in overflow protection

### IPFS Error Handling
- **Upload Failures**: Retry mechanisms for metadata and image uploads
- **Retrieval Failures**: Fallback to alternative IPFS gateways
- **Pinning Issues**: Handle cases where content becomes unavailable
- **Content Validation**: Verify IPFS hashes and content integrity

## Testing Strategy

### Frontend Testing
- **Unit Tests**: Component testing with React Testing Library and Jest
- **Integration Tests**: User flow testing with Cypress or Playwright
- **Wallet Integration Tests**: Mock wallet interactions using wagmi test utilities
- **IPFS Integration Tests**: Mock IPFS uploads and retrievals for consistent testing
- **Accessibility Tests**: WCAG compliance validation with axe-core
- **Contract Interaction Tests**: Test smart contract calls with mock providers

### Smart Contract Testing
- **Unit Tests**: Individual contract function testing with Hardhat and Chai
- **Integration Tests**: Multi-contract interaction testing (Quest + Community contracts)
- **Security Tests**: Reentrancy, overflow protection, and access control validation
- **Gas Optimization Tests**: Transaction cost analysis and optimization
- **Fuzz Testing**: Property-based testing for edge cases and unexpected inputs
- **Upgrade Testing**: If using proxy patterns, test upgrade scenarios

### IPFS Testing
- **Upload Tests**: Verify metadata and image upload functionality
- **Retrieval Tests**: Test content retrieval from IPFS hashes
- **Pinning Tests**: Ensure content remains available through pinning services
- **Gateway Fallback Tests**: Test alternative gateway usage when primary fails

### End-to-End Testing
- **User Journey Tests**: Complete quest creation to completion flows on testnets
- **Wallet Connection Tests**: Test various wallet providers (MetaMask, WalletConnect)
- **Transaction Flow Tests**: Full Ethereum transaction testing on testnets
- **Community Management Tests**: Admin functionality and permission validation
- **Cross-Browser Tests**: Ensure compatibility across different browsers
- **Mobile Responsiveness Tests**: Test mobile wallet integration and UI