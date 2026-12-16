/**
 * ============================================================================
 * BLOCKCHAIN & WEB3 ADVANCED CURRICULUM DATA (3RD YEAR & FINAL YEAR MODULES)
 * Complete module concepts, authentic code examples, checklists, quizzes & links
 * ============================================================================
 */
window.BLOCKCHAIN_ADVANCED_MODULES = {
  "3": [
    {
      mod: 1,
      year: "3",
      badge: "3RD YEAR • MODULE 01 • INTERMEDIATE TO ADVANCED",
      icon: "fa-solid fa-layer-group",
      color: "cyan",
      title: "Module 1 – Advanced Blockchain Architecture",
      subtitle: "Master DLT internals, PoW/PoS/DPoS consensus, EVM gas optimization, validators, and Layer 1 vs Layer 2 scaling.",
      topics: [
        "Blockchain Architecture Deep Dive",
        "Distributed Ledger Technology (DLT)",
        "Consensus Mechanisms – PoW, PoS, DPoS",
        "Public vs Private vs Consortium Blockchain",
        "Ethereum Virtual Machine (EVM)",
        "Gas Fees and Gas Optimization",
        "Blockchain Nodes and Validators",
        "Layer 1 vs Layer 2 Blockchain"
      ],
      takeaways: [
        { title: "DLT vs Linear Blockchain", body: "Distinguish chained-block ledgers (Bitcoin/Ethereum) from DAG & BFT distributed ledgers across consistency and latency guarantees." },
        { title: "Consensus Economics", body: "Evaluate Proof of Work hash competition, Proof of Stake bonded slashing, and Delegated PoS validator elections." },
        { title: "EVM Memory & Storage", body: "Understand Stack (3 gas), Memory (quadratic byte expansion), Calldata (read-only), and 32-byte Storage slots (20,000 gas SSTORE)." },
        { title: "L1 Settlement vs L2 Rollups", body: "Analyze how Rollups execute batches off-chain and post compressed state diffs + validity/fraud proofs onto Ethereum L1." }
      ],
      sections: [
        {
          title: "1. Blockchain Architecture Deep Dive & DLT Taxonomy",
          desc: "Inspect how P2P gossip propagation, Merkle Patricia Tries (World State, Transactions, Receipts), and consensus engines coordinate thousands of trustless nodes. Understand Public permissionless chains, Private enterprise ledgers, and Consortium governance networks.",
          codeTitle: "EVM State Trie & Block Architecture (Pseudocode)",
          code: `// Ethereum Execution Block Structure
struct ExecutionBlock {
  bytes32 parentHash;
  bytes32 stateRoot;        // Merkle Patricia Trie root of ALL accounts
  bytes32 transactionsRoot; // Root of ordered Tx objects
  bytes32 receiptsRoot;     // Root of event logs & gas used
  uint256 baseFeePerGas;    // EIP-1559 algorithmic burn fee
  uint256 blobGasUsed;      // EIP-4844 L2 Data Blob metering
}`
        },
        {
          title: "2. Consensus Mechanisms: PoW, PoS, DPoS & Validators",
          desc: "Compare Nakamoto Proof of Work (hash puzzle difficulty), Ethereum Gasper Proof of Stake (32 ETH validators, Checkpoint Justification & 2-Epoch Economic Finality), and Delegated PoS (EOS/Tron token-elected block producers trading censorship resistance for 1s blocks).",
          codeTitle: "PoW vs PoS vs DPoS Engineering Matrix",
          code: `Consensus | Sybil Barrier    | Finality Type       | Node Scale
----------|------------------|---------------------|-----------
PoW       | ASIC Hashrate    | Probabilistic (~6)  | Unlimited
PoS (ETH) | 32 ETH + Slashing| Economic (~12.8 min)| 1M+ Validators
DPoS      | Token Vote Rank  | Fast BFT (~1-3 sec) | 21-101 Elected`
        },
        {
          title: "3. EVM Internals, EIP-1559 Fees & Gas Optimization",
          desc: "Reduce contract deployment and runtime user gas by packing structs into 32-byte slots, using calldata on external arrays, preferring custom errors over revert strings, caching storage reads in stack memory, and using immutable/constant constants.",
          codeTitle: "Solidity Gas-Optimized Storage Packing",
          code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract GasPackedAccount {
    // Packed into ONE 32-byte storage slot (20 + 12 = 32 bytes)
    struct PackedHolder {
        address owner;      // 20 bytes
        uint96 balance;     // 12 bytes
    }
    mapping(uint256 => PackedHolder) public accounts;

    error ZeroAmount();

    function deposit(uint256 id, uint96 amount) external {
        if (amount == 0) revert ZeroAmount(); // ~24 gas cheaper than string
        accounts[id].balance += amount;       // Single SLOAD/SSTORE slot
    }
}`
        },
        {
          title: "4. Full Nodes, Archive Nodes & Layer 1 vs Layer 2",
          desc: "Deploy or query RPC Full Nodes (recent verified state), Archive Nodes (historical state queries for analytics), and Light Clients (header + Merkle proof sync), and decide when dApps should run on Ethereum L1 vs Arbitrum/Optimism/Polygon L2s.",
          codeTitle: "L1 Settlement vs L2 Rollup Lifecycle",
          code: `[Users] -> [L2 Sequencer: Sub-second Soft Confirmation (~$0.002)]
               | Batch Compression (EIP-4844 Blobs every ~2 min)
               v
        [Ethereum L1 Rollup Contract: Anchors StateRoot + DA]
               | Optimistic: 7-day Fault Challenge | ZK: Validity Proof
               v
        [Final L1 Trustless Settlement]`
        }
      ],
      checklist: [
        "Explain Public vs Private vs Consortium DLT trade-offs clearly",
        "Trace World State, Transaction & Receipt Merkle Patricia Tries",
        "Compare PoW, PoS (Casper FFG + Slashing), and DPoS validator models",
        "Optimize Solidity structs to pack within 32-byte EVM storage slots",
        "Explain EIP-1559 baseFee burn + priority tip mechanics",
        "Differentiate Layer 1 consensus security vs Layer 2 execution scaling"
      ],
      quizzes: [
        {
          q: "Which EVM data location permanently writes to the Merkle Patricia Trie and incurs the highest gas cost (up to 20,000 gas)?",
          opts: [
            { text: "Memory", correct: false },
            { text: "Calldata", correct: false },
            { text: "Storage", correct: true, reason: "Storage writes (SSTORE) persist across transactions in Ethereum's global state trie." },
            { text: "Stack", correct: false }
          ]
        },
        {
          q: "In EIP-1559 transactions, what happens to the baseFeePerGas portion of the transaction fee?",
          opts: [
            { text: "It is transferred entirely to the block validator", correct: false },
            { text: "It is burned permanently from ETH supply", correct: true, reason: "Only maxPriorityFeePerGas goes to the validator; baseFeePerGas is burned." },
            { text: "It is refunded to the sender", correct: false },
            { text: "It pays Layer 2 sequencers", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Ethereum Official Architecture Docs", desc: "EVM, Accounts, Blocks, Gas & Consensus specs", url: "https://ethereum.org/en/developers/docs/evm/" },
        { title: "Foundry Book – EVM & Gas Guides", desc: "Interactive gas snapshots and EVM opcode debugging", url: "https://book.getfoundry.sh/" },
        { title: "EVM Codes Interactive Reference", desc: "Every EVM opcode with exact stack & gas cost breakdown", url: "https://www.evm.codes/" },
        { title: "L2BEAT – Layer 2 Scaling Risk Tracker", desc: "Real-time TVL, Data Availability & Rollup stage audits", url: "https://l2beat.com/scaling/summary" }
      ]
    },
    {
      mod: 2,
      year: "3",
      badge: "3RD YEAR • MODULE 02 • INTERMEDIATE TO ADVANCED",
      icon: "fa-solid fa-file-code",
      color: "blue",
      title: "Module 2 – Advanced Smart Contract Development",
      subtitle: "Write modular, upgradeable, OpenZeppelin-hardened Solidity contracts verified with Foundry & Hardhat suites.",
      topics: [
        "Advanced Solidity Programming",
        "Solidity Data Structures and Modifiers",
        "Inheritance and Interfaces",
        "Events and Error Handling",
        "Contract Interaction and Libraries",
        "Upgradeable Smart Contracts",
        "OpenZeppelin Framework",
        "Smart Contract Testing using Foundry / Hardhat"
      ],
      takeaways: [
        { title: "Inheritance & C3 Linearization", body: "Compose abstract contracts, virtual/override hooks, and clean external Interfaces for protocol interoperability." },
        { title: "Libraries & Delegatecall", body: "Distinguish internal embedded libraries from deployed external library calls and SafeERC20 wrappers." },
        { title: "Upgradeable Proxies", body: "Build UUPS & Transparent proxies using Initializable, _disableInitializers(), and gap/namespaced storage layouts." },
        { title: "Foundry & Hardhat Testing", body: "Write unit, fork, revert, event expectation, and invariant property tests with 95%+ branch coverage." }
      ],
      sections: [
        {
          title: "1. Data Structures, Modifiers, Inheritance & Interfaces",
          desc: "Combine nested mappings, enums, and structs with C3-linearized inheritance, multi-modifier guardrails, and lightweight `interface IProtocol` calls for cross-contract composability.",
          codeTitle: "Composable Interfaces, Modifiers & Custom Errors",
          code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IVault {
    event Deposited(address indexed user, uint256 amount);
    function deposit(uint256 amount) external;
}

abstract contract AccessBase {
    address public admin;
    error Unauthorized(address caller);

    modifier onlyAdmin() {
        if (msg.sender != admin) revert Unauthorized(msg.sender);
        _;
    }
}`
        },
        {
          title: "2. OpenZeppelin Framework & Safe Contract Interactions",
          desc: "Never hand-roll cryptography or token checks. Leverage OpenZeppelin `Ownable2Step`, `AccessControl`, `ReentrancyGuard`, and `SafeERC20` to safely interact with non-standard tokens like USDT.",
          codeTitle: "OpenZeppelin AccessControl + SafeERC20 Vault",
          code: `import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

contract TreasuryRouter is AccessControl {
    using SafeERC20 for IERC20;
    bytes32 public constant MANAGER_ROLE = keccak256("MANAGER_ROLE");

    function sweep(IERC20 token, address to, uint256 amt) external onlyRole(MANAGER_ROLE) {
        token.safeTransfer(to, amt);
    }
}`
        },
        {
          title: "3. Upgradeable Smart Contracts (UUPS Pattern)",
          desc: "Decouple persistent proxy state from upgradable implementation bytecode via `delegatecall`. Replace constructors with `initialize()` and lock the bare implementation with `_disableInitializers()`.",
          codeTitle: "UUPSUpgradeable Contract Pattern",
          code: `import {Initializable} from "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import {UUPSUpgradeable} from "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import {OwnableUpgradeable} from "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";

contract StakingV1 is Initializable, OwnableUpgradeable, UUPSUpgradeable {
    uint256 public rewardRate;

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() { _disableInitializers(); }

    function initialize(address owner_, uint256 rate_) external initializer {
        __Ownable_init(owner_);
        __UUPSUpgradeable_init();
        rewardRate = rate_;
    }

    function _authorizeUpgrade(address newImpl) internal override onlyOwner {}
}`
        },
        {
          title: "4. Automated Testing with Foundry (Forge) & Hardhat",
          desc: "Simulate multi-actor flows cleanly using Foundry cheatcodes (`vm.prank`, `vm.deal`, `vm.warp`, `vm.expectRevert`) and fuzz random uint256 inputs across invariants.",
          codeTitle: "Foundry Forge Fuzz & ExpectRevert Test",
          code: `import {Test} from "forge-std/Test.sol";

contract VaultTest is Test {
    address alice = makeAddr("alice");

    function testFuzz_DepositUpdatesBalance(uint96 amount) public {
        vm.assume(amount > 0);
        vm.deal(alice, amount);
        vm.prank(alice);
        // Call vault deposit & assert balance == amount
        assertEq(alice.balance, amount);
    }
}`
        }
      ],
      checklist: [
        "Use custom errors with parameters instead of gas-heavy revert strings",
        "Implement OpenZeppelin AccessControl with role separation",
        "Wrap external ERC-20 transfers using SafeERC20",
        "Build a UUPS Upgradeable contract with _disableInitializers()",
        "Write Foundry vm.prank and fuzz tests passing 100% locally"
      ],
      quizzes: [
        {
          q: "Why must Upgradeable Solidity implementation contracts call _disableInitializers() inside their constructor?",
          opts: [
            { text: "To reduce deployment gas by 50%", correct: false },
            { text: "To prevent anyone from calling initialize() directly on the logic contract itself", correct: true, reason: "Leaving the implementation uninitialized lets an attacker claim ownership of the implementation contract." },
            { text: "To disable delegatecall from the proxy", correct: false },
            { text: "To remove storage slot 0", correct: false }
          ]
        },
        {
          q: "Which Foundry cheatcode sets msg.sender only for the immediately following contract call?",
          opts: [
            { text: "vm.warp()", correct: false },
            { text: "vm.prank()", correct: true, reason: "vm.prank(address) impersonates the specified caller for the next single call." },
            { text: "vm.expectEmit()", correct: false },
            { text: "vm.snapshot()", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Solidity 0.8 Official Documentation", desc: "Complete language reference, inheritance, ABI & Yul", url: "https://docs.soliditylang.org/" },
        { title: "OpenZeppelin Contracts & Upgrades Docs", desc: "Battle-tested ERC standards, UUPS proxies & AccessControl", url: "https://docs.openzeppelin.com/contracts/5.x/" },
        { title: "Foundry Book – Forge Testing & Fuzzing", desc: "Rust-fast Solidity testing framework and cheatcodes", url: "https://book.getfoundry.sh/forge/tests" },
        { title: "Cyfrin Updraft – Advanced Solidity", desc: "Free hands-on Foundry & Upgradeable smart contract curriculum", url: "https://updraft.cyfrin.io/" }
      ]
    },
    {
      mod: 3,
      year: "3",
      badge: "3RD YEAR • MODULE 03 • INTERMEDIATE TO ADVANCED",
      icon: "fa-solid fa-coins",
      color: "pink",
      title: "Module 3 – DeFi and Financial Applications",
      subtitle: "Architect Constant-Product AMMs, Liquidity Pools, Yield Staking, Lending Liquidation engines, and Flash Loan defenses.",
      topics: [
        "Decentralized Finance Architecture",
        "Decentralized Exchanges (DEX)",
        "Automated Market Makers (AMM)",
        "Liquidity Pools",
        "Yield Farming and Staking",
        "Lending and Borrowing Protocols",
        "Flash Loans – Concepts and Risks",
        "DeFi Protocol Development"
      ],
      takeaways: [
        { title: "Constant Product x * y = k", body: "Implement deterministic DEX swap pricing, 0.30% LP swap fee accrual, and slippage bounds (amountOutMin)." },
        { title: "Synthetix Staking Math", body: "Distribute yield rewards fairly across thousands of stakers in O(1) gas via rewardPerTokenStored checkpoints." },
        { title: "Lending & Health Factor", body: "Design over-collateralized borrow vaults, Chainlink oracle price checks, and permissionless liquidation incentives." },
        { title: "Flash Loans & Attack Surfaces", body: "Write atomic flash loan callbacks (EIP-3156) and harden DeFi protocols against spot-price & donation attacks." }
      ],
      sections: [
        {
          title: "1. DEX & Automated Market Maker (x * y = k) Core",
          desc: "Unlike centralized orderbooks, Constant Product AMMs hold dual token reserves `(x, y)` in a smart contract pool. Every swap enforces invariant `(x + dx_with_fee) * (y - dy) >= x * y` and protects traders with `minAmountOut` slippage constraints.",
          codeTitle: "Constant Product AMM Swap Formula (0.3% Fee)",
          code: `function getAmountOut(
    uint256 amountIn,
    uint256 reserveIn,
    uint256 reserveOut
) public pure returns (uint256 amountOut) {
    require(amountIn > 0 && reserveIn > 0 && reserveOut > 0, "Invalid pool");
    uint256 amountInWithFee = amountIn * 997; // 0.3% LP fee
    uint256 numerator = amountInWithFee * reserveOut;
    uint256 denominator = (reserveIn * 1000) + amountInWithFee;
    amountOut = numerator / denominator;
}`
        },
        {
          title: "2. Liquidity Pools, LP Shares & Impermanent Loss",
          desc: "Liquidity providers deposit proportional reserves to mint fungible LP shares (`sqrt(dx * dy)` on pool initialization) and earn pro-rata swap fees while accounting for price-divergence Impermanent Loss.",
          codeTitle: "LP Minting Shares Calculation",
          code: `// Initial liquidity sets LP shares = sqrt(x * y)
// Subsequent deposits mint proportional shares:
shares = min(
    (amount0 * totalSupply) / reserve0,
    (amount1 * totalSupply) / reserve1
);`
        },
        {
          title: "3. Yield Farming & O(1) Synthetix Staking Rewards",
          desc: "Iterating over an array of stakers on every block exhausts gas. Instead, update a global `rewardPerTokenStored` accumulator on every stake/withdraw event so each user's earned rewards calculate in O(1).",
          codeTitle: "O(1) Yield Farming Accumulator Formula",
          code: `rewardPerToken() = rewardPerTokenStored +
    ((block.timestamp - lastUpdateTime) * rewardRate * 1e18) / totalSupply;

earned(user) = (balanceOf[user] *
    (rewardPerToken() - userRewardPerTokenPaid[user])) / 1e18 + rewards[user];`
        },
        {
          title: "4. Lending Health Factors & Flash Loan Risks",
          desc: "Track borrower LTV and Health Factor (`(collateralUSD * liquidationThreshold) / debtUSD`). Never price collateral via instantaneous AMM spot reserves because atomic uncollateralized Flash Loans can skew pool balances inside a single block.",
          codeTitle: "EIP-3156 Flash Loan Receiver Callback",
          code: `function onFlashLoan(
    address initiator,
    address token,
    uint256 amount,
    uint256 fee,
    bytes calldata data
) external returns (bytes32) {
    require(msg.sender == lender && initiator == address(this), "Auth");
    // Execute arbitrage / collateral swap strategy...
    IERC20(token).approve(lender, amount + fee);
    return keccak256("ERC3156FlashBorrower.onFlashLoan");
}`
        }
      ],
      checklist: [
        "Implement constant-product x * y = k swap & slippage protection",
        "Mint and burn proportional LP shares cleanly with SafeERC20",
        "Trace O(1) Synthetix staking rewardPerToken accumulation",
        "Explain Health Factor calculation and liquidation bonus math",
        "Defend lending pricing against single-block Flash Loan spot manipulation"
      ],
      quizzes: [
        {
          q: "Why is reading a Uniswap spot pool reserve ratio unsafe as a price oracle for a DeFi lending protocol?",
          opts: [
            { text: "Spot reserves cannot be read inside Solidity view functions", correct: false },
            { text: "An attacker can borrow millions via a Flash Loan to temporarily skew spot pool reserves in one block", correct: true, reason: "Flash loans alter spot balances atomically inside one transaction; use Chainlink or multi-block TWAPs instead." },
            { text: "Spot prices ignore ERC-20 decimals", correct: false },
            { text: "Uniswap charges 5% oracle gas fees", correct: false }
          ]
        },
        {
          q: "In a Constant Product AMM (x * y = k), what causes higher price slippage on a large trade?",
          opts: [
            { text: "High Ethereum validator fees", correct: false },
            { text: "Large trade size dx relative to existing pool reserve x shifts marginal curve price steeply", correct: true, reason: "Because k stays constant, consuming a large share of pool depth steeply moves marginal dy/dx." },
            { text: "Block timestamp drift", correct: false },
            { text: "Solidity 0.8 checked arithmetic", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Uniswap v2 & v3 Protocol Whitepapers & Docs", desc: "Canonical Constant Product & Concentrated Liquidity specs", url: "https://docs.uniswap.org/concepts/overview" },
        { title: "Aave V3 Developer Documentation", desc: "Lending pools, Health Factor, eMode & Flash Loan guides", url: "https://docs.aave.com/developers/" },
        { title: "Solidity by Example – DeFi Track", desc: "Executable CPAMM, CSAMM, Vault & Staking code", url: "https://solidity-by-example.org/defi/constant-product-amm/" },
        { title: "Cyfrin DeFi Security & Foundry Course", desc: "Build an over-collateralized algorithmic stablecoin from scratch", url: "https://updraft.cyfrin.io/" }
      ]
    },
    {
      mod: 4,
      year: "3",
      badge: "3RD YEAR • MODULE 04 • INTERMEDIATE TO ADVANCED",
      icon: "fa-solid fa-code-branch",
      color: "purple",
      title: "Module 4 – Web3 Full Stack Development",
      subtitle: "Connect React frontends with Ethers.js v6 / Wagmi, MetaMask SIWE authentication, IPFS storage, and The Graph subgraphs.",
      topics: [
        "React.js for Web3 Applications",
        "Web3.js and Ethers.js",
        "Wallet Integration – MetaMask",
        "Connecting Frontend with Smart Contracts",
        "Web3 Authentication",
        "IPFS and Decentralized Storage",
        "The Graph – Blockchain Indexing",
        "Building Full Stack DApps"
      ],
      takeaways: [
        { title: "Ethers.js v6 & Wagmi/Viem", body: "Manage BrowserProvider, Signer tx receipts, ABI decoding, optimistic UI updates, and chainId switching." },
        { title: "Sign-In With Ethereum (SIWE)", body: "Verify wallet signatures cleanly on backends via EIP-4361 nonces instead of trusting raw client address strings." },
        { title: "IPFS Content Addressing", body: "Pin images & NFT JSON metadata on IPFS / Pinata using immutable Content Identifiers (CIDs)." },
        { title: "The Graph Subgraph Indexing", body: "Index historical smart contract events into fast GraphQL queries without freezing browser RPC loops." }
      ],
      sections: [
        {
          title: "1. React + Ethers.js v6 Wallet & Contract Binding",
          desc: "Request MetaMask EIP-1193 accounts safely, verify the active chainId (e.g., Sepolia `0xaa36a7`), instantiate read-only Providers vs write-enabled Signers, and await `tx.wait()` finality confirmations.",
          codeTitle: "Ethers.js v6 MetaMask Connect & Contract Write",
          code: `import { BrowserProvider, Contract, parseEther } from "ethers";

export async function mintTicket(contractAddr, abi) {
  if (!window.ethereum) throw new Error("Install MetaMask");
  const provider = new BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();

  const contract = new Contract(contractAddr, abi, signer);
  const tx = await contract.mint({ value: parseEther("0.01") });
  const receipt = await tx.wait(1);
  return receipt.hash;
}`
        },
        {
          title: "2. Web3 Authentication (SIWE / EIP-4361)",
          desc: "Never authenticate users by sending `req.body.walletAddress`. Issue a server nonce, ask MetaMask to sign a standardized Sign-In With Ethereum message, verify `ethers.verifyMessage` on the backend, and issue an HTTP-only JWT.",
          codeTitle: "Backend SIWE Signature Verification",
          code: `import { verifyMessage } from "ethers";

function verifySiweLogin(message, signature, expectedAddress) {
  const recovered = verifyMessage(message, signature);
  return recovered.toLowerCase() === expectedAddress.toLowerCase();
}`
        },
        {
          title: "3. IPFS Decentralized Storage & Pinning",
          desc: "Upload assets to IPFS via Pinata/Web3.Storage to receive a deterministic content-addressed CID (`ipfs://Qm...`), keeping blockchain storage slim while preserving censorship-resistant media.",
          codeTitle: "ERC-721 On-Chain Metadata -> IPFS CID URI",
          code: `{
  "name": "Web3 Builder Badge #42",
  "description": "Verified 3rd-Year Full Stack DApp Milestone",
  "image": "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi",
  "attributes": [{ "trait_type": "Track", "value": "Full Stack" }]
}`
        },
        {
          title: "4. The Graph Protocol – Fast GraphQL Blockchain Indexing",
          desc: "Transform raw EVM event logs into structured queryable GraphQL entities using `schema.graphql` and AssemblyScript event handlers so React dashboards render leaderboards & trade history in <50ms.",
          codeTitle: "Subgraph Event Mapping (AssemblyScript)",
          code: `export function handleTransfer(event: TransferEvent): void {
  let id = event.transaction.hash.toHex() + "-" + event.logIndex.toString();
  let transfer = new TokenTransfer(id);
  transfer.from = event.params.from;
  transfer.to = event.params.to;
  transfer.value = event.params.value;
  transfer.save();
}`
        }
      ],
      checklist: [
        "Connect MetaMask via EIP-1193 and detect accountsChanged / chainChanged",
        "Await tx.wait() receipts and parse human-readable revert reasons",
        "Implement nonce-backed SIWE signature authentication cleanly",
        "Pin DApp JSON metadata and media on IPFS using Pinata CIDs",
        "Query indexed historical events via a GraphQL Subgraph endpoint"
      ],
      quizzes: [
        {
          q: "Why should a Web3 backend verify an EIP-4361 SIWE signature instead of trusting an address string sent from React?",
          opts: [
            { text: "MetaMask blocks HTTP POST requests containing addresses", correct: false },
            { text: "Any attacker can spoof another user's public wallet address in curl unless cryptographic private-key ownership is proven via signature", correct: true, reason: "Public addresses are visible to everyone; only signing a fresh server nonce proves ownership." },
            { text: "Ethers.js requires signatures for read-only calls", correct: false },
            { text: "Gas fees are charged otherwise", correct: false }
          ]
        },
        {
          q: "What problem does The Graph (Subgraphs) solve for Full Stack Web3 DApps?",
          opts: [
            { text: "It generates Solidity unit tests automatically", correct: false },
            { text: "It indexes smart contract events into fast GraphQL queries instead of slow sequential JSON-RPC eth_getLogs scans", correct: true, reason: "Raw RPC log queries across millions of blocks don't support relational sorting/filtering cleanly." },
            { text: "It hosts MetaMask private keys in the cloud", correct: false },
            { text: "It replaces EVM consensus nodes", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Ethers.js v6 Documentation", desc: "Providers, Signers, Contracts, ABIs & Event listeners", url: "https://docs.ethers.org/v6/" },
        { title: "Wagmi & Viem React Hooks Docs", desc: "Type-safe modern Web3 React wallet & contract hooks", url: "https://wagmi.sh/" },
        { title: "The Graph Academy & Subgraph Docs", desc: "Build, deploy, and query decentralized GraphQL subgraphs", url: "https://thegraph.com/docs/en/" },
        { title: "IPFS & Pinata Web3 Storage Guides", desc: "Content-addressed media uploads and CID pinning", url: "https://docs.ipfs.tech/" }
      ]
    },
    {
      mod: 5,
      year: "3",
      badge: "3RD YEAR • MODULE 05 • INTERMEDIATE TO ADVANCED",
      icon: "fa-solid fa-shield-halved",
      color: "amber",
      title: "Module 5 – Blockchain Security and Auditing",
      subtitle: "Identify Reentrancy, Overflows, Access Control flaws & Front-Running, and run Slither static analysis for Bug Bounties.",
      topics: [
        "Smart Contract Security Fundamentals",
        "Reentrancy Attacks",
        "Integer Overflow and Underflow",
        "Access Control Vulnerabilities",
        "Front-Running Attacks",
        "Smart Contract Auditing",
        "Static Analysis Tools – Slither",
        "Security Testing and Bug Bounty Basics"
      ],
      takeaways: [
        { title: "CEI & ReentrancyGuard", body: "Enforce Checks -> Effects -> Interactions order on every withdrawal and prevent cross-function / read-only reentrancy." },
        { title: "Arithmetic & Downcasting Safety", body: "Catch pre-0.8 underflows, dangerous unchecked blocks, precision loss division truncation, and silent uint128 downcasts." },
        { title: "Mempool & Front-Running", body: "Mitigate sandwich attacks and commit-reveal races via slippage bounds, deadlines, and hash commitments." },
        { title: "Slither & Audit Workflow", body: "Run Trail of Bits Slither detectors, write PoC exploit tests in Foundry, and classify Critical/High/Medium risks." }
      ],
      sections: [
        {
          title: "1. Reentrancy Attacks & Checks-Effects-Interactions (CEI)",
          desc: "Whenever a contract sends ETH via `.call{value: bal}('')` or transfers ERC-777/NFT callbacks before zeroing `balances[msg.sender]`, an attacker's `receive()` fallback can re-enter `withdraw()` recursively to drain the entire vault.",
          codeTitle: "Vulnerable vs CEI + ReentrancyGuard Hardened Withdraw",
          code: `// SAFE PATTERN: Checks -> Effects -> Interactions + nonReentrant
function withdraw() external nonReentrant {
    uint256 bal = balances[msg.sender];
    if (bal == 0) revert NothingToWithdraw(); // 1. CHECK

    balances[msg.sender] = 0;                 // 2. EFFECT (Update BEFORE external call!)

    (bool ok, ) = payable(msg.sender).call{value: bal}(""); // 3. INTERACTION
    require(ok, "ETH transfer failed");
}`
        },
        {
          title: "2. Integer Overflows, Underflows, Access Control & Front-Running",
          desc: "Audit for unprotected initializers, broken `tx.origin` auth, unsafe `unchecked` math, downcasting `uint256 -> uint64`, and transparent mempool front-running in NFT reveals or swaps.",
          codeTitle: "Commit-Reveal Scheme to Prevent Front-Running",
          code: `// Phase 1: Commit sealed hash(answer, salt, msg.sender)
function commit(bytes32 commitment) external {
    commits[msg.sender] = commitment;
}

// Phase 2 (after commit window): Reveal & verify commitment
function reveal(uint256 answer, bytes32 salt) external {
    require(keccak256(abi.encodePacked(answer, salt, msg.sender)) == commits[msg.sender], "Mismatch");
}`
        },
        {
          title: "3. Smart Contract Auditing & Slither Static Analysis",
          desc: "Integrate `slither .` early to catch uninitialized state pointers, shadowed variables, arbitrary `send/ether` destinations, and dangerous `delegatecall` targets before manual line-by-line audit.",
          codeTitle: "Essential Slither Audit CLI Commands",
          code: `# Install and run full AST static vulnerability detectors
pip install slither-analyzer
slither . --exclude-dependencies

# Generate human-summary & check ERC conformance
slither . --print human-summary
slither-check-erc src/MyToken.sol MyToken`
        },
        {
          title: "4. Bug Bounty Basics & PoC Exploit Writing",
          desc: "Responsible disclosure starts with reproducing the vulnerability deterministically on a forked mainnet state in Foundry (`vm.createSelectFork`), quantifying exact fund loss, and writing clean remediation diffs for Immunefi/Code4rena.",
          codeTitle: "Audit Finding Classification Matrix",
          code: `Severity | Impact Criterion
---------|----------------------------------------------------------
Critical | Direct theft of user/protocol funds or permanent lock
High     | Conditional fund loss, frozen yield, broken core invariant
Medium   | Griefing, temporary DoS, gas exhaustion, incorrect edge math
Low/Info | Missing zero-address checks, non-indexed events, style`
        }
      ],
      checklist: [
        "Audit and patch single-function & cross-function reentrancy with CEI",
        "Eliminate tx.origin checks and verify every privileged role modifier",
        "Implement Commit-Reveal or slippage deadlines against front-running",
        "Run Slither static analysis and triage detector findings cleanly",
        "Write an executable Foundry PoC exploit proving an invariant breach"
      ],
      quizzes: [
        {
          q: "In the Checks-Effects-Interactions (CEI) pattern, when must a contract update user balances?",
          opts: [
            { text: "Immediately after calling msg.sender.call{value: amount}('')", correct: false },
            { text: "Before making any external contract or ETH transfer call", correct: true, reason: "Zeroing balances BEFORE external calls guarantees recursive re-entry sees 0 balance." },
            { text: "Inside the receive() fallback function", correct: false },
            { text: "At the end of the block", correct: false }
          ]
        },
        {
          q: "Which static analysis tool built by Trail of Bits parses Solidity ASTs to detect reentrancy and access-control bugs?",
          opts: [
            { text: "Hardhat Ignition", correct: false },
            { text: "Slither", correct: true, reason: "Slither converts Solidity code into SlithIR and runs dozens of vulnerability detectors." },
            { text: "MetaMask Snaps", correct: false },
            { text: "Pinata CLI", correct: false }
          ]
        }
      ],
      resources: [
        { title: "SWC Registry & Smart Contract Security Top 10", desc: "Catalog of Solidity vulnerability weaknesses and mitigations", url: "https://swcregistry.io/" },
        { title: "Trail of Bits Slither Documentation", desc: "Static analysis detectors, printers & CI integration", url: "https://github.com/crytic/slither" },
        { title: "Ethernaut Security Wargame (OpenZeppelin)", desc: "Interactive Web3 hacking challenges in the browser", url: "https://ethernaut.openzeppelin.com/" },
        { title: "Damn Vulnerable DeFi", desc: "Practice realistic DeFi flash loan & governance exploits", url: "https://www.damnvulnerabledefi.xyz/" }
      ]
    },
    {
      mod: 6,
      year: "3",
      badge: "3RD YEAR • MODULE 06 • INTERMEDIATE TO ADVANCED",
      icon: "fa-solid fa-diagram-project",
      color: "emerald",
      title: "Module 6 – Layer 2 and Cross-Chain Technology",
      subtitle: "Build on Optimistic & ZK Rollups, Polygon AggLayer ecosystem, secure Blockchain Bridges, and Multichain CCIP DApps.",
      topics: [
        "Layer 2 Scaling Solutions",
        "Optimistic Rollups",
        "Zero-Knowledge Rollups",
        "Polygon Ecosystem",
        "Cross-Chain Communication",
        "Blockchain Bridges",
        "Interoperability Protocols",
        "Multichain DApp Development"
      ],
      takeaways: [
        { title: "Optimistic vs ZK Rollups", body: "Contrast 7-day fraud-proof challenge windows (Arbitrum/OP Stack) against instant mathematical validity proofs (zkSync/Polygon zkEVM)." },
        { title: "Polygon Stack & AggLayer", body: "Explore Polygon PoS, zkEVM, CDK chains, and unified AggLayer cross-chain liquidity aggregation." },
        { title: "Bridge Threat Models", body: "Understand Lock-and-Mint vs native Burn-and-Mint (CCTP) vs decentralized Oracle/Relayer verification." },
        { title: "Cross-Chain Messaging (CCIP/LZ)", body: "Send verifiable arbitrary data + token payloads safely between Sepolia, Arbitrum, Base, and Polygon." }
      ],
      sections: [
        {
          title: "1. Layer 2 Scaling: Optimistic vs Zero-Knowledge Rollups",
          desc: "Rollups execute thousands of transactions off-chain, compress batch data into EIP-4844 Ethereum L1 Blobs, and settle state securely. Optimistic Rollups rely on fraud-proof watchers during a 7-day challenge window, while ZK Rollups generate cryptographic validity proofs verified immediately on L1.",
          codeTitle: "Optimistic vs ZK Rollup Architecture Comparison",
          code: `Feature          | Optimistic (Arbitrum/Base) | ZK Rollup (zkSync/Starknet)
-----------------|----------------------------|----------------------------
Proof Mechanism  | Fraud Proofs (Interactive) | Validity Proofs (SNARK/STARK)
L1 Native Final  | ~7 Days Challenge Window   | Minutes (Once Proof Verified)
EVM Parity       | Near-100% EVM Equivalent   | Type-2 to Type-4 zkEVM
Gas Cost         | Sub-cent L2 + Blob Fee     | Low Execution + Prover Overhead`
        },
        {
          title: "2. Polygon Ecosystem: PoS, zkEVM, CDK & AggLayer",
          desc: "Deploy Solidity contracts with zero code rewrites onto Polygon's EVM-compatible chains, leverage AggLayer to eliminate fragmented wrapped-token pools, and spin up app-specific Layer 2 rollups using Polygon CDK.",
          codeTitle: "Foundry Multi-Chain Deployment Config (foundry.toml)",
          code: `[rpc_endpoints]
sepolia = "\${SEPOLIA_RPC_URL}"
polygon_amoy = "\${POLYGON_AMOY_RPC_URL}"
arbitrum_sepolia = "\${ARBITRUM_SEPOLIA_RPC_URL}"
base_sepolia = "\${BASE_SEPOLIA_RPC_URL}"`
        },
        {
          title: "3. Cross-Chain Bridges & Interoperability Protocols",
          desc: "Lock-and-Mint bridges trap huge collateral reserves in a single target contract. Modern interoperability stacks like Chainlink CCIP (with Risk Management Network) and LayerZero v2 (modular DVNs) pass authenticated cross-chain messages and burn-and-mint native tokens securely.",
          codeTitle: "Chainlink CCIP Cross-Chain Receiver Pattern",
          code: `import {CCIPReceiver} from "@chainlink/contracts-ccip/src/v0.8/ccip/applications/CCIPReceiver.sol";
import {Client} from "@chainlink/contracts-ccip/src/v0.8/ccip/libraries/Client.sol";

contract MultichainMessenger is CCIPReceiver {
    string public lastMessage;
    constructor(address router) CCIPReceiver(router) {}

    function _ccipReceive(Client.Any2EVMMessage memory msgIn) internal override {
        lastMessage = abi.decode(msgIn.data, (string));
    }
}`
        },
        {
          title: "4. Multichain DApp Frontend Switching & Reorg Safety",
          desc: "Build multichain UX that detects the user's connected `chainId`, prompts `wallet_switchEthereumChain` cleanly, uses deterministic `CREATE2` so contracts share identical addresses across L2s, and guards against `block.number` timing differences.",
          codeTitle: "EIP-3326 / EIP-3085 Network Switch Helper",
          code: `async function switchToArbitrumSepolia() {
  await window.ethereum.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: "0x66eee" }] // 421614
  });
}`
        }
      ],
      checklist: [
        "Explain Optimistic Fraud Proofs vs ZK Validity Proofs cleanly",
        "Deploy and verify identical contracts across two L2 testnets",
        "Compare Lock-and-Mint bridges vs Burn-and-Mint & CCIP messaging",
        "Implement Chainlink CCIPReceiver or LayerZero OApp cross-chain call",
        "Add automatic wallet_switchEthereumChain prompts in React DApps"
      ],
      quizzes: [
        {
          q: "What is the key finality advantage of Zero-Knowledge Rollups over Optimistic Rollups on native L1 withdrawals?",
          opts: [
            { text: "ZK Rollups skip Ethereum L1 completely", correct: false },
            { text: "Validity proofs mathematically prove batch correctness immediately, avoiding the 7-day challenge window", correct: true, reason: "Once the SNARK/STARK validity proof verifies on Ethereum L1, state is final." },
            { text: "ZK Rollups never charge any gas fees", correct: false },
            { text: "ZK Rollups use Proof of Work mining", correct: false }
          ]
        },
        {
          q: "Why do developers use CREATE2 factories when building Multichain DApps?",
          opts: [
            { text: "To double block gas limits", correct: false },
            { text: "To deploy smart contracts at the exact same deterministic address across every EVM network", correct: true, reason: "CREATE2 hashes factory, salt, and initCode instead of deployer nonce." },
            { text: "To bypass Solidity compilation", correct: false },
            { text: "To encrypt private keys on-chain", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Arbitrum & Optimism Developer Docs", desc: "Optimistic rollup architecture, Nitro & OP Stack specs", url: "https://docs.arbitrum.io/" },
        { title: "Polygon Knowledge Layer & AggLayer Docs", desc: "Polygon zkEVM, PoS, CDK & cross-chain aggregation", url: "https://docs.polygon.technology/" },
        { title: "Chainlink CCIP Cross-Chain Docs", desc: "Send verified arbitrary messages and tokens cross-chain", url: "https://docs.chain.link/ccip" },
        { title: "Vitalik: Different Types of ZK-EVMs", desc: "Type 1 through Type 4 zkEVM trade-off analysis", url: "https://vitalik.eth.limo/general/2022/08/04/zkevm.html" }
      ]
    }
  ],
  "4": [
    {
      mod: 1,
      year: "4",
      badge: "FINAL YEAR • MODULE 01 • ADVANCED / PROFESSIONAL",
      icon: "fa-solid fa-atom",
      color: "cyan",
      title: "Module 1 – Blockchain Research and Advanced Protocols",
      subtitle: "Architect Byzantine Fault Tolerant consensus, Solana PoH, Zero-Knowledge Proofs (SNARKs/STARKs), ERC-4337, and Modular chains.",
      topics: [
        "Advanced Consensus Algorithms",
        "Byzantine Fault Tolerance (BFT)",
        "Proof of History (PoH)",
        "Zero-Knowledge Proofs (ZKP)",
        "zk-SNARKs and zk-STARKs",
        "Account Abstraction (ERC-4337)",
        "Modular Blockchain Architecture",
        "Blockchain Protocol Design"
      ],
      takeaways: [
        { title: "BFT & PoH Protocol Mechanics", body: "Model safety & liveness under f < n/3 malicious nodes in Tendermint/HotStuff and clock synchronization in Solana PoH." },
        { title: "zk-SNARKs vs zk-STARKs", body: "Write arithmetic constraint circuits (Circom/Noir), manage Nullifiers, and evaluate trusted setup vs post-quantum hashes." },
        { title: "ERC-4337 Account Abstraction", body: "Implement IAccount UserOperation signature validation, Paymaster gas sponsorship, and social-recovery smart wallets." },
        { title: "Modular Blockchain Stacks", body: "Separate Execution, Settlement, Consensus, and Data Availability (Ethereum Blobs / Celestia DAS) cleanly." }
      ],
      sections: [
        {
          title: "1. Byzantine Fault Tolerance (BFT) & Proof of History (PoH)",
          desc: "In PBFT / HotStuff / CometBFT, validators exchange pre-vote and pre-commit quorums so honest nodes reach deterministic instant finality whenever `n >= 3f + 1`. Solana augments Tower BFT with Proof of History—a verifiable sequential SHA-256 hash chain giving validators a trustless cryptographic clock.",
          codeTitle: "Sequential Proof of History Hash Chain Simulation",
          code: `// Each tick proves elapsed time before embedding transactions
H_0 = sha256(seed)
H_1 = sha256(H_0)
...
H_10000 = sha256(H_9999 || txBatchHash) // Anchors tx order cryptographically`
        },
        {
          title: "2. Zero-Knowledge Proofs: zk-SNARKs vs zk-STARKs",
          desc: "Prove knowledge of private secrets without leaking inputs. zk-SNARKs (Groth16/PLONK) deliver ~200-byte proofs verified cheaply on Ethereum; zk-STARKs eliminate trusted setups and remain quantum-resistant using FRI Reed-Solomon proximity proofs.",
          codeTitle: "Circom Arithmetic ZK Constraint Example",
          code: `pragma circom 2.1.6;

// Proves you know private factors (a, b) such that a * b == c without revealing a or b
template FactorProof() {
    signal input a;       // private witness
    signal input b;       // private witness
    signal output c;      // public output

    c <== a * b;          // R1CS quadratic constraint
}
component main {public [c]} = FactorProof();`
        },
        {
          title: "3. Account Abstraction (ERC-4337) & Paymasters",
          desc: "Turn user accounts into programmable Smart Contract Wallets supporting Passkey FaceID signers, multi-call transaction batching, session keys, and ERC-20 gas sponsorship via EntryPoint `UserOperation` bundles.",
          codeTitle: "Minimal ERC-4337 Smart Account Validation Hook",
          code: `function validateUserOp(
    PackedUserOperation calldata userOp,
    bytes32 userOpHash,
    uint256 missingAccountFunds
) external returns (uint256 validationData) {
    require(msg.sender == address(entryPoint), "Only EntryPoint");
    bytes32 ethHash = MessageHashUtils.toEthSignedMessageHash(userOpHash);
    if (ECDSA.recover(ethHash, userOp.signature) != owner) return 1; // SIG_FAILED
    if (missingAccountFunds > 0) payable(msg.sender).transfer(missingAccountFunds);
    return 0; // VALID
}`
        },
        {
          title: "4. Modular Blockchain Architecture & Protocol Design",
          desc: "Rather than forcing one monolithic node layer to scale everything, modern protocols separate Data Availability Sampling (DAS via Celestia/EigenDA), Settlement (Ethereum L1), and custom App-Rollup Execution environments.",
          codeTitle: "Modular Stack Layering",
          code: `Layer          | Responsibility                 | Production Examples
---------------|--------------------------------|----------------------------
Execution      | Run tx & compute state diffs   | Arbitrum Orbit, Fuel, OP Stack
Settlement     | Dispute resolution & bridging  | Ethereum L1, Dymension
Consensus      | Transaction ordering & liveness| Ethereum Beacon, CometBFT
Data Avail (DA)| Publish blobs so users exit    | EIP-4844 Blobs, Celestia, EigenDA`
        }
      ],
      checklist: [
        "Explain why BFT requires n >= 3f + 1 validators for safety",
        "Write & compile a simple Circom or Noir ZK constraint circuit",
        "Trace UserOperation lifecycle across Bundler, EntryPoint & Paymaster",
        "Compare zk-SNARK trusted setups against transparent zk-STARKs",
        "Design a modular rollup stack separating Execution & Data Availability"
      ],
      quizzes: [
        {
          q: "In Byzantine Fault Tolerant consensus tolerating f malicious validators, what is the minimum total number of nodes n required?",
          opts: [
            { text: "2f + 1", correct: false },
            { text: "3f + 1", correct: true, reason: "With f offline and f malicious nodes, 2f + 1 votes must still form an honest quorum: n >= 3f + 1." },
            { text: "f + 1", correct: false },
            { text: "4f", correct: false }
          ]
        },
        {
          q: "Which ERC-4337 component enables users to pay gas fees in USDC or enjoy zero-gas onboarding?",
          opts: [
            { text: "Bundler", correct: false },
            { text: "Paymaster", correct: true, reason: "Paymaster contracts validate UserOperations and reimburse the EntryPoint ETH gas cost on the user's behalf." },
            { text: "Merkle Verifier", correct: false },
            { text: "Execution Client", correct: false }
          ]
        }
      ],
      resources: [
        { title: "ERC-4337 Account Abstraction Spec & Docs", desc: "EntryPoint, UserOperations, Bundlers & Paymasters", url: "https://docs.erc4337.io/" },
        { title: "Circom 2 & SnarkJS ZK Tutorial", desc: "Build, prove, and verify Groth16 zk-SNARKs on Ethereum", url: "https://docs.circom.io/" },
        { title: "Celestia Modular Blockchain Docs", desc: "Data Availability Sampling (DAS) and modular rollup architecture", url: "https://docs.celestia.org/" },
        { title: "Solana Proof of History Deep Dive", desc: "Sequential VDF clocking and Tower BFT architecture", url: "https://solana.com/news/proof-of-history" }
      ]
    },
    {
      mod: 2,
      year: "4",
      badge: "FINAL YEAR • MODULE 02 • ADVANCED / PROFESSIONAL",
      icon: "fa-solid fa-cubes-stacked",
      color: "blue",
      title: "Module 2 – Advanced Web3 Engineering",
      subtitle: "Architect production DApps using Proxy Upgrades, M-of-N Multisig wallets, Chainlink Oracles, W3C DIDs, and Real-Time Event Monitors.",
      topics: [
        "Advanced DApp Architecture",
        "Smart Contract Design Patterns",
        "Proxy Contracts and Contract Upgrades",
        "Multi-Signature Wallets",
        "Oracle Integration – Chainlink",
        "Decentralized Identity (DID)",
        "Verifiable Credentials",
        "Real-Time Blockchain Event Monitoring"
      ],
      takeaways: [
        { title: "Design Patterns & EIP-7201", body: "Apply Factory clones (EIP-1167), Diamond facets, Pull-Payments, and collision-free Namespaced Proxy Storage." },
        { title: "Multi-Signature Governance", body: "Require M-of-N cryptographic approvals before executing high-value treasury or protocol upgrade calldata." },
        { title: "Chainlink Price Feeds & VRF", body: "Consume stale-checked decentralized Data Feeds, Verifiable Randomness (VRF), and Chainlink Automation keepers." },
        { title: "DID, VCs & Real-Time Indexing", body: "Issue W3C Verifiable Credentials and monitor reorg-safe live smart contract events with Slack/PagerDuty alerts." }
      ],
      sections: [
        {
          title: "1. Proxy Patterns, EIP-1167 Clones & Storage Layout Safety",
          desc: "Deploy thousands of lightweight user vaults at ~10% normal gas using EIP-1167 Minimal Proxies (`Clones.clone`), and protect upgradeable singletons with EIP-1967 / EIP-7201 storage slots so variable additions never corrupt existing slots.",
          codeTitle: "EIP-1167 Minimal Proxy Factory Pattern",
          code: `import {Clones} from "@openzeppelin/contracts/proxy/Clones.sol";

contract EscrowFactory {
    address public immutable implementation;
    constructor(address impl) { implementation = impl; }

    function createEscrow(bytes32 salt, address buyer) external returns (address proxy) {
        proxy = Clones.cloneDeterministic(implementation, salt);
        IEscrow(proxy).initialize(buyer);
    }
}`
        },
        {
          title: "2. Multi-Signature Wallets & M-of-N Consensus Execution",
          desc: "Eliminate single points of failure across protocol admins. Signers submit transactions, accumulate M distinct owner approvals on-chain or off-chain (Safe Transaction Service), and execute arbitrary encoded `target.call{value}(data)`.",
          codeTitle: "M-of-N Multisig Approval Guard",
          code: `function executeTransaction(uint256 txId) external onlyOwner {
    Transaction storage txn = transactions[txId];
    require(!txn.executed && txn.confirmations >= requiredConfirmations, "Quorum missing");
    txn.executed = true;
    (bool ok, ) = txn.to.call{value: txn.value}(txn.data);
    require(ok, "Tx failed");
}`
        },
        {
          title: "3. Chainlink Oracle Integration with Stale-Price Checks",
          desc: "Blockchains are deterministic islands; Chainlink Data Feeds bridge real-world FX/crypto prices safely. Always validate `answer > 0`, `updatedAt > 0`, and heartbeat staleness (`block.timestamp - updatedAt <= MAX_DELAY`).",
          codeTitle: "Production Chainlink Data Feed Consumer",
          code: `function getLatestEthPrice(AggregatorV3Interface feed) external view returns (uint256) {
    (uint80 roundId, int256 price, , uint256 updatedAt, uint80 answeredInRound) = feed.latestRoundData();
    require(price > 0, "Invalid price");
    require(updatedAt != 0 && block.timestamp - updatedAt <= 3600, "Stale oracle feed");
    require(answeredInRound >= roundId, "Incomplete round");
    return uint256(price);
}`
        },
        {
          title: "4. Decentralized Identity (DID), VCs & Real-Time Event Monitoring",
          desc: "Resolve W3C DIDs (`did:ethr`), verify signed Verifiable Credentials (JWT/EIP-712 VC), and run WebSocket / Webhook event listeners handling chain reorgs and anomaly alerts in real time.",
          codeTitle: "Viem Real-Time Contract Event Monitor",
          code: `import { createPublicClient, webSocket } from "viem";
import { mainnet } from "viem/chains";

const client = createPublicClient({ chain: mainnet, transport: webSocket(process.env.WS_RPC) });
client.watchContractEvent({
  address: VAULT_ADDR, abi: VAULT_ABI, eventName: "LargeWithdraw",
  onLogs: (logs) => alertSecurityTeam(logs)
});`
        }
      ],
      checklist: [
        "Implement EIP-1167 deterministic minimal proxy cloning",
        "Verify Chainlink price feed staleness & L2 sequencer uptime",
        "Explain Safe M-of-N multisig execution & replay protection",
        "Model a W3C DID + Verifiable Credential issuance & verification flow",
        "Stream live WebSocket contract alerts with finalized confirmation tracking"
      ],
      quizzes: [
        {
          q: "When consuming a Chainlink AggregatorV3Interface feed in production, what critical check prevents trading at frozen oracle prices?",
          opts: [
            { text: "Using block.number instead of msg.sender", correct: false },
            { text: "Checking block.timestamp - updatedAt <= heartbeatMaxDelay and price > 0", correct: true, reason: "If a Chainlink feed stalls or stops updating during network congestion, staleness validation prevents mispriced liquidations." },
            { text: "Calling transferOwnership() first", correct: false },
            { text: "Storing prices in memory", correct: false }
          ]
        },
        {
          q: "What is the primary gas advantage of EIP-1167 Minimal Proxies (Clones) in factories?",
          opts: [
            { text: "They bypass Ethereum L1 entirely", correct: false },
            { text: "Each clone deploys ~45 bytes of bytecode delegating to one shared immutable logic implementation", correct: true, reason: "Instead of re-deploying full multi-KB bytecode per user vault, EIP-1167 saves ~90% deployment gas." },
            { text: "They turn ERC-20 into ERC-721", correct: false },
            { text: "They allow zero gas transactions", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Chainlink Data Feeds, VRF & Automation Docs", desc: "Production oracle best practices and stale-price patterns", url: "https://docs.chain.link/data-feeds" },
        { title: "Safe{Core} Smart Account & Multisig Docs", desc: "Industry standard M-of-N treasury security architecture", url: "https://docs.safe.global/" },
        { title: "W3C Decentralized Identifiers (DIDs) Core Spec", desc: "DID resolution, keys & Verifiable Credential standards", url: "https://www.w3.org/TR/did-core/" },
        { title: "Viem TypeScript Web3 SDK Docs", desc: "High-speed RPC clients, WebSockets & ABI watching", url: "https://viem.sh/" }
      ]
    },
    {
      mod: 3,
      year: "4",
      badge: "FINAL YEAR • MODULE 03 • ADVANCED / PROFESSIONAL",
      icon: "fa-solid fa-building-shield",
      color: "emerald",
      title: "Module 3 – Enterprise Blockchain Development",
      subtitle: "Design Hyperledger Fabric permissioned networks, Go/Node Chaincode, Private Data Collections, Supply Chain, Banking & Healthcare solutions.",
      topics: [
        "Hyperledger Fabric Architecture",
        "Permissioned Blockchain Networks",
        "Enterprise Smart Contracts (Chaincode)",
        "Private Blockchain Deployment",
        "Blockchain-based Digital Identity",
        "Enterprise Supply Chain Solutions",
        "Blockchain in Banking and Healthcare",
        "Enterprise Blockchain Integration"
      ],
      takeaways: [
        { title: "Execute-Order-Validate", body: "Understand how Fabric Endorsing Peers simulate Chaincode first, Orderers batch blocks via Raft/BFT, and Peers commit MVCC checks." },
        { title: "PKI MSP & Channels", body: "Configure Fabric CA X.509 certificates, organizational Membership Service Providers, and confidential consortium channels." },
        { title: "Deterministic Chaincode", body: "Author modular Go / TypeScript smart contracts using `PutState`/`GetState` without non-deterministic traps or MVCC hot keys." },
        { title: "Regulated Industry Integrations", body: "Integrate ERP/HL7 FHIR healthcare logs, provenance tracking, and cross-bank RTGS settlements with REST Fabric Gateways." }
      ],
      sections: [
        {
          title: "1. Hyperledger Fabric Architecture & Permissioned MSPs",
          desc: "Unlike anonymous public blockchains, Hyperledger Fabric authenticates every participant through Fabric CA X.509 certificates mapped by the Membership Service Provider (MSP) across Endorsing Peers, Ordering Services (Raft/SmartBFT), and Channel isolation.",
          codeTitle: "Fabric Execute -> Order -> Validate Flow",
          code: `1. Client SDK -> Proposes tx to Endorsing Peers (Org1 + Org2)
2. Peers run Chaincode in Docker -> Return signed Read/Write Sets (Endorsement)
3. Client submits Endorsements -> Ordering Service (Raft / SmartBFT) creates block
4. Committing Peers check Endorsement Policy + MVCC State Version -> Commit Ledger`
        },
        {
          title: "2. Enterprise Smart Contracts (Chaincode) & Private Data",
          desc: "Write deterministic Go or TypeScript Fabric Chaincode managing asset provenance, and keep sensitive pricing or HIPAA medical fields hidden in Private Data Collections (anchoring only SHA-256 verification hashes on-chain).",
          codeTitle: "Hyperledger Fabric Asset Chaincode (TypeScript ContractAPI)",
          code: `import { Context, Contract, Transaction } from "fabric-contract-api";

export class PharmaSupplyContract extends Contract {
  @Transaction()
  public async TransferBatch(ctx: Context, batchId: string, newCustodian: string): Promise<void> {
    const raw = await ctx.stub.getState(batchId);
    if (!raw || raw.length === 0) throw new Error(\`Batch \${batchId} not found\`);
    const batch = JSON.parse(raw.toString());
    batch.custodian = newCustodian;
    batch.updatedAt = ctx.stub.getTxTimestamp().seconds.toString();
    await ctx.stub.putState(batchId, Buffer.from(JSON.stringify(batch)));
  }
}`
        },
        {
          title: "3. Supply Chain, Banking & Healthcare Enterprise Use Cases",
          desc: "Model cold-chain IoT temperature compliance for pharma logistics, inter-bank DvP (Delivery-vs-Payment) tokenized CBDC settlements, and patient-consented audit logs for EHR healthcare interoperability.",
          codeTitle: "Supply Chain & Banking Integration Pattern",
          code: `[Enterprise ERP / SAP / IoT Gateway]
        | REST / gRPC Fabric Gateway SDK
        v
[Fabric Peer Network + Private Data Collections (GDPR/HIPAA Safe)]
        | Immutable Audit Trail + Event Webhook
        v
[Hospital EHR / Core Banking Settlement Reconciliation]`
        },
        {
          title: "4. Deploying Private Networks & Fabric Gateway Integration",
          desc: "Orchestrate multi-org Docker/Kubernetes Peer + Orderer topologies, enforce `AND('Org1MSP.member','Org2MSP.member')` endorsement policies, and connect existing Spring Boot / FastAPI enterprise backends cleanly.",
          codeTitle: "Fabric Endorsement Policy & CLI Lifecycle",
          code: `# Package, Install, Approve & Commit Chaincode across Consortium Orgs
peer lifecycle chaincode approveformyorg -C supplychannel -n pharma \\
  --signature-policy "AND('ManufacturerMSP.peer','DistributorMSP.peer')"
peer lifecycle chaincode commit -C supplychannel -n pharma`
        }
      ],
      checklist: [
        "Diagram Fabric Execute-Order-Validate vs Ethereum Order-Execute",
        "Explain why Chaincode must use ctx.stub.getTxTimestamp() instead of Date.now()",
        "Configure Channels and Private Data Collections for regulated B2B privacy",
        "Write and package a Fabric Contract API Chaincode transaction",
        "Design an enterprise REST Gateway bridge to ERP or Healthcare APIs"
      ],
      quizzes: [
        {
          q: "Why does Hyperledger Fabric forbid calling Math.random() or Date.now() directly inside Chaincode?",
          opts: [
            { text: "Docker containers lack system clocks", correct: false },
            { text: "Different Endorsing Peers would produce mismatched Read/Write sets, failing Endorsement Policy validation", correct: true, reason: "Fabric requires every endorsing peer to compute byte-identical simulation outputs—use ctx.stub.getTxTimestamp()." },
            { text: "It consumes extra ETH gas", correct: false },
            { text: "Chaincode only supports read-only SQL", correct: false }
          ]
        },
        {
          q: "How does Hyperledger Fabric share confidential pricing between 2 orgs on a 5-org Channel?",
          opts: [
            { text: "By storing plaintext JSON in world state", correct: false },
            { text: "Using Private Data Collections (PDC) storing raw data peer-to-peer and writing only hashes to the shared ledger", correct: true, reason: "PDCs keep confidential payloads off the shared channel ledger while preserving cryptographic hash auditability." },
            { text: "By switching to Bitcoin UTXOs", correct: false },
            { text: "By turning off the Ordering Service", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Hyperledger Fabric Official Documentation", desc: "Architecture, Fabric Gateway SDK, Channels & Chaincode", url: "https://hyperledger-fabric.readthedocs.io/" },
        { title: "Hyperledger Lab & Sample Networks (GitHub)", desc: "Commercial Paper, Asset Transfer & Private Data samples", url: "https://github.com/hyperledger/fabric-samples" },
        { title: "LF Decentralized Trust Mentorships", desc: "Apply to official Hyperledger open-source internships", url: "https://mentorship.lfx.linuxfoundation.org/" },
        { title: "Enterprise Ethereum Alliance (EEA) Specs", desc: "Enterprise permissioned EVM & banking standards", url: "https://entethalliance.org/specs/" }
      ]
    },
    {
      mod: 4,
      year: "4",
      badge: "FINAL YEAR • MODULE 04 • ADVANCED / PROFESSIONAL",
      icon: "fa-solid fa-landmark",
      color: "pink",
      title: "Module 4 – Advanced DeFi, DAOs and Tokenomics",
      subtitle: "Design institutional RWA Tokenization, Stablecoin vaults, On-Chain DAO Governor + Timelocks, and Sustainable Tokenomics.",
      topics: [
        "Advanced DeFi Protocol Architecture",
        "Stablecoin Mechanisms",
        "Real World Asset Tokenization (RWA)",
        "DAO Governance Models",
        "DAO Voting and Treasury Management",
        "Tokenomics and Token Distribution",
        "Governance Tokens",
        "Decentralized Autonomous Organizations Development"
      ],
      takeaways: [
        { title: "Stablecoins & Peg Defense", body: "Engineer CDP over-collateralized stablecoins (DAI/LUSD style), liquidation auctions, and PSM peg stability modules." },
        { title: "RWA Tokenization (ERC-3643/4626)", body: "Tokenize yield-bearing T-Bills and Real Estate cleanly using ERC-4626 vaults and KYC compliance transfer hooks." },
        { title: "Flash-Loan-Safe DAO Governance", body: "Combine OpenZeppelin `ERC20Votes` historical snapshots, `Governor`, and `TimelockController` delays." },
        { title: "Tokenomics & Treasury Vesting", body: "Model token supply sinks/emissions, cliff + linear vesting contracts, and multisig/DAO treasury diversification." }
      ],
      sections: [
        {
          title: "1. Advanced DeFi Architecture & Stablecoin CDP Engine",
          desc: "Build over-collateralized Debt Position (CDP) stablecoins backed by ETH/RWA collateral, maintaining stability through interest rate levers, liquidation thresholds, and Peg Stability Modules (PSM).",
          codeTitle: "CDP Vault Mint Safety Check (Solidity)",
          code: `function mintStablecoin(uint256 mintAmount) external {
    debt[msg.sender] += mintAmount;
    uint256 collateralUsd = (collateral[msg.sender] * getEthPriceUsd()) / 1e18;
    // Enforce >= 150% minimum collateralization ratio
    require((collateralUsd * 100) / debt[msg.sender] >= 150, "Undercollateralized");
    stableToken.mint(msg.sender, mintAmount);
}`
        },
        {
          title: "2. Real World Asset Tokenization (RWA) & ERC-4626 Vaults",
          desc: "Represent treasury bonds, private credit, or real estate fractions using standardized ERC-4626 yield vaults paired with on-chain Identity Registries enforcing KYC whitelist checks on every transfer.",
          codeTitle: "KYC-Gated RWA Token Transfer Hook (OpenZeppelin v5)",
          code: `function _update(address from, address to, uint256 value) internal override {
    if (from != address(0) && to != address(0)) {
        require(kycRegistry.isVerified(from) && kycRegistry.isVerified(to), "KYC Required");
    }
    super._update(from, to, value);
}`
        },
        {
          title: "3. On-Chain DAO Governance, Snapshots & Timelock Execution",
          desc: "Prevent flash-loan voting hijacks using `ERC20Votes` checkpoints, enforce minimum Quorum thresholds, route passed proposals through a 48-hour `TimelockController`, and govern protocol treasuries transparently.",
          codeTitle: "Flash-Loan-Resistant Governor + Timelock Lifecycle",
          code: `1. propose(targets, values, calldatas, desc) -> Snapshots block at proposal start
2. Voting Delay (e.g. 1 day) -> Gives delegators time to mobilize
3. Voting Period (e.g. 5 days) -> castVote() checks getPastVotes(voter, snapshotBlock)
4. queue() -> Moves approved calldata into 48h TimelockController
5. execute() -> Invokes protocol upgrade/treasury transfer cleanly`
        },
        {
          title: "4. Tokenomics, Emissions & Transparent Vesting Contracts",
          desc: "Balance supply schedules across Community Incentives, Protocol Treasury, Core Team (12-mo cliff + 36-mo linear vest via OpenZeppelin `VestingWallet`), and sustainable fee-burn / ve-staking utility sinks.",
          codeTitle: "Sample Balanced Web3 Protocol Allocation",
          code: `Pool                  | Allocation | Schedule
----------------------|------------|-------------------------------------
Community & Ecosystem | 45%        | Staking gauges, grants, retro drops
Protocol Treasury     | 25%        | DAO-governed Timelock multisig
Core Engineering Team | 18%        | 1-year Cliff + 36-mo linear VestingWallet
Seed & Audit Partners | 12%        | 1-year Cliff + 24-mo linear unlock`
        }
      ],
      checklist: [
        "Calculate minimum collateral ratios and liquidation health thresholds",
        "Implement an ERC-4626 yield vault with virtual shares inflation protection",
        "Add KYC whitelist hooks suitable for compliant RWA asset tokens",
        "Deploy an ERC20Votes + Governor + TimelockController DAO stack",
        "Write an immutable VestingWallet contract with cliff & linear release"
      ],
      quizzes: [
        {
          q: "How does OpenZeppelin ERC20Votes defeat Flash Loan DAO Governance takeover attacks?",
          opts: [
            { text: "It bans all smart contracts from owning tokens", correct: false },
            { text: "It checkpoints voting power at a historical snapshot block before the proposal voting starts", correct: true, reason: "Flash-loaned tokens borrowed during voting have zero historical voting power at the snapshot block." },
            { text: "It charges 10 ETH to cast a vote", correct: false },
            { text: "It stores votes off-chain in JSON", correct: false }
          ]
        },
        {
          q: "Why do DAOs place a TimelockController between a passed vote and protocol execution?",
          opts: [
            { text: "To earn extra gas refunds", correct: false },
            { text: "To give token holders a 24-48 hour window to inspect queued actions and exit before harmful changes execute", correct: true, reason: "Timelocks eliminate instant governance rug pulls." },
            { text: "To convert ERC-721 into ERC-20", correct: false },
            { text: "To bypass multisigs", correct: false }
          ]
        }
      ],
      resources: [
        { title: "OpenZeppelin Governance & Governor Wizard", desc: "Generate ERC20Votes + Governor + Timelock contracts", url: "https://wizard.openzeppelin.com/#governor" },
        { title: "ERC-4626 Tokenized Vault Alliance", desc: "Standard yield-bearing & RWA vault integrations", url: "https://ethereum.org/en/developers/docs/standards/tokens/erc-4626/" },
        { title: "ERC-3643 T-REX RWA Compliance Standard", desc: "Institutional permissioned asset tokenization architecture", url: "https://www.erc3643.org/" },
        { title: "Tally – Live On-Chain DAO Explorer", desc: "Inspect Arbitrum, Uniswap & ENS Governor proposals live", url: "https://www.tally.xyz/" }
      ]
    },
    {
      mod: 5,
      year: "4",
      badge: "FINAL YEAR • MODULE 05 • ADVANCED / PROFESSIONAL",
      icon: "fa-solid fa-bug-slash",
      color: "amber",
      title: "Module 5 – Blockchain Security and Professional Auditing",
      subtitle: "Master Threat Modeling, Formal Verification, Stateful Invariant Fuzzing, Penetration Testing, Audit Reports, and Mainnet Security.",
      topics: [
        "Advanced Smart Contract Auditing",
        "Threat Modeling",
        "Formal Verification",
        "Fuzz Testing",
        "Penetration Testing for Smart Contracts",
        "Security Audit Reports",
        "Bug Bounty Platforms",
        "Mainnet Security and Risk Management"
      ],
      takeaways: [
        { title: "Threat Modeling & Invariants", body: "Identify privileged actors, external token dependencies, re-entry points, and mathematical conservation invariants before reading code line-by-line." },
        { title: "Stateful Invariant Fuzzing", body: "Run Foundry / Echidna handlers calling randomized sequences of deposit/swap/borrow/liquidate until a core solvency invariant fails." },
        { title: "Formal Verification & SMT", body: "Prove algebraic safety properties over ALL possible 2^256 inputs using Halmos symbolic execution or Certora Prover CVL rules." },
        { title: "Audit Reports & Live Defense", body: "Write executive audit findings with PoCs, launch Immunefi bug bounties, and set up Circuit Breakers / Pause Guardians." }
      ],
      sections: [
        {
          title: "1. Threat Modeling & Protocol Invariant Extraction",
          desc: "Great auditors start by mapping architecture trust assumptions: Which tokens enter (fee-on-transfer? rebasing? ERC-777)? Can an admin rug? What invariants must NEVER break (e.g. `sum(userShares) <= totalAssetReserves`)?",
          codeTitle: "Foundry Stateful Invariant Fuzz Test",
          code: `// Foundry calls random handler functions 256+ depths and verifies invariant_solvency()
function invariant_vaultAlwaysSolvent() public view {
    assertGe(
        token.balanceOf(address(vault)),
        vault.totalAccountedDeposits(),
        "CRITICAL: Vault drained below accounted user deposits!"
    );
}`
        },
        {
          title: "2. Formal Verification & Symbolic Execution (Halmos / Certora)",
          desc: "Unit tests check 1 case; Fuzzing checks 10,000 random cases; Formal Verification mathematically solves SMT constraints proving a bug CANNOT exist for ANY `uint256` input up to 2^256 - 1.",
          codeTitle: "Symbolic Equivalence / Property Check (Halmos Style)",
          code: `function check_withdrawNeverExceedsDeposit(uint256 amt) public {
    vm.assume(amt > 0 && amt <= 1e24);
    vault.deposit(amt);
    uint256 beforeBal = address(this).balance;
    vault.withdraw(amt);
    assertEq(address(this).balance - beforeBal, amt); // Proven across all uint256!
}`
        },
        {
          title: "3. Penetration Testing & Professional Security Audit Reports",
          desc: "Audit reports follow a strict standard: Summary -> Scope Commit Hash -> Threat Model -> Detailed Findings (`[H-01] Precision Loss Allows Vault Drain` -> Root Cause -> Impact -> Runnable Foundry PoC -> Recommended Fix).",
          codeTitle: "Professional Audit Report Finding Template",
          code: `### [C-01] First-Depositor Inflation Attack Drains ERC-4626 Vault
**Severity:** Critical | **Status:** Resolved
**Root Cause:** totalAssets() uses live balanceOf(), allowing 1 wei deposit + direct transfer donation to round subsequent depositor shares to 0.
**PoC:** Run \`forge test --match-test testExploit_ShareInflation -vvv\`
**Remediation:** Inherit OpenZeppelin v5 _decimalsOffset() virtual shares protection.`
        },
        {
          title: "4. Bug Bounties & Mainnet Risk Management",
          desc: "Before mainnet launch: run at least 2 independent audits, stage guarded launch caps (TVL caps), deploy Timelocks + Safe Multisig, wire Forta / Tenderly pause guardians, and publish a tiered Immunefi Bug Bounty.",
          codeTitle: "Defense-in-Depth Mainnet Launch Checklist",
          code: `1. Static Audit (Slither / Aderyn) -> 0 Highs in CI
2. Stateful Fuzzing (100k+ runs) + Fork Tests against Mainnet Pools
3. Dual Independent Audits + Competitive Code4rena / Sherlock Contest
4. Pause Guardian + TVL Cap + Real-Time Anomaly Alerting
5. Active Immunefi Bug Bounty (Up to 10% funds-at-risk cap)`
        }
      ],
      checklist: [
        "Create a Threat Model & list 5 strict invariants for a DeFi vault",
        "Write and run a stateful Foundry invariant_* campaign with Handlers",
        "Test symbolic bounds via Halmos / Certora CVL examples",
        "Draft a structured Audit Report with Root Cause + Foundry PoC",
        "Design a Mainnet Incident Response plan with Pause Guardian + Timelock"
      ],
      quizzes: [
        {
          q: "How does Formal Verification (Certora / Halmos) differ fundamentally from Fuzz Testing?",
          opts: [
            { text: "Formal verification compiles contracts to Python", correct: false },
            { text: "Formal verification mathematically proves an invariant holds across ALL possible inputs rather than sampling random values", correct: true, reason: "Symbolic/SMT solvers check the entire state space rather than probabilistic samples." },
            { text: "Fuzzing only checks syntax errors", correct: false },
            { text: "Formal verification runs inside MetaMask", correct: false }
          ]
        },
        {
          q: "What makes a bug bounty report on Immunefi or Code4rena immediately actionable for triage teams?",
          opts: [
            { text: "A 1-line ChatGPT summary without code", correct: false },
            { text: "A clear impact breakdown paired with a reproducible Foundry mainnet-fork PoC test", correct: true, reason: "Reproducible Foundry tests eliminate ambiguity and prove exact exploitability." },
            { text: "Modifying production contracts on Etherscan", correct: false },
            { text: "Sending screenshots of gas prices", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Cyfrin Aderyn & Solodit Vulnerability Database", desc: "Search 10,000+ real Code4rena, Sherlock & Spearbit audit reports", url: "https://solodit.cyfrin.io/" },
        { title: "Trail of Bits Building Secure Smart Contracts", desc: "Threat modeling, Echidna fuzzing & audit handbooks", url: "https://secure-contracts.com/" },
        { title: "Certora Prover Tutorials & Halmos", desc: "Formal verification rules (CVL) & symbolic EVM proving", url: "https://docs.certora.com/" },
        { title: "Immunefi & Code4rena Security Contests", desc: "Compete in live Web3 bug bounties and audit contests", url: "https://immunefi.com/" }
      ]
    },
    {
      mod: 6,
      year: "4",
      badge: "FINAL YEAR • MODULE 06 • ADVANCED / PROFESSIONAL",
      icon: "fa-solid fa-server",
      color: "purple",
      title: "Module 6 – Production Deployment and Web3 DevOps",
      subtitle: "Automate Mainnet deployments with Hardhat/Foundry workflows, CI/CD, Docker node stacks, RPC failover infra, and monitoring.",
      topics: [
        "Ethereum Testnet and Mainnet Deployment",
        "Hardhat and Foundry Advanced Workflows",
        "CI/CD for Smart Contracts",
        "Docker and Containerization",
        "Blockchain Node Deployment",
        "RPC Providers and Infrastructure",
        "Monitoring and Logging"
      ],
      takeaways: [
        { title: "Deterministic Production Deployments", body: "Execute dry-run Mainnet fork simulations before `forge script --broadcast --verify` using Safe hardware signers." },
        { title: "Smart Contract CI/CD Pipelines", body: "Enforce formatting, fuzzing, gas regression diffs, and Slither security gates automatically on every GitHub Pull Request." },
        { title: "Containerized Geth/Reth Nodes", body: "Run Dockerized Execution + Consensus clients connected over JWT Engine API with persistent NVMe storage volumes." },
        { title: "RPC Resilience & Telemetry", body: "Configure multi-provider RPC failovers (Alchemy/QuickNode/Self-hosted), Tenderly alerts, and Prometheus/Grafana node metrics." }
      ],
      sections: [
        {
          title: "1. Advanced Hardhat / Foundry Testnet & Mainnet Scripts",
          desc: "Never deploy with raw `.env` private keys pasted on disk for Mainnet. Use `cast wallet import --interactive` encrypted keystores or Safe Multisig proposals, simulate locally on a mainnet fork first, and auto-verify source on Etherscan + Sourcify.",
          codeTitle: "Production Foundry Broadcast & Verify Command",
          code: `# 1. Dry-run simulation against live Mainnet state (zero gas spent)
forge script script/DeployVault.s.sol --fork-url $MAINNET_RPC

# 2. Encrypted keystore broadcast + instant Etherscan verification
forge script script/DeployVault.s.sol --rpc-url $MAINNET_RPC \\
  --account prodDeployer --broadcast --verify --etherscan-api-key $ETHERSCAN_KEY`
        },
        {
          title: "2. Smart Contract CI/CD with GitHub Actions",
          desc: "Gate every PR automatically: check formatting (`forge fmt --check`), execute full unit + invariant tests with gas reports, and fail builds cleanly if Slither discovers a new High vulnerability.",
          codeTitle: ".github/workflows/web3-ci.yml",
          code: `name: Web3 CI & Security Gate
on: [push, pull_request]
jobs:
  forge-and-slither:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { submodules: recursive }
      - uses: foundry-rs/foundry-toolchain@v1
      - run: forge fmt --check && forge test --gas-report
      - uses: crytic/slither-action@v0.4.0`
        },
        {
          title: "3. Dockerizing Blockchain Nodes (Execution + Consensus Clients)",
          desc: "Post-Merge Ethereum nodes pair an Execution client (`reth` or `geth`) with a Consensus client (`lighthouse` or `prysm`) inside Docker Compose sharing a 32-byte `jwt.hex` secret on port 8551.",
          codeTitle: "docker-compose.yml (Reth + Lighthouse Node Stack)",
          code: `services:
  reth:
    image: ghcr.io/paradigmxyz/reth:latest
    command: node --http --http.addr 0.0.0.0 --authrpc.jwtsecret /jwt.hex
    ports: ["8545:8545", "30303:30303"]
    volumes: ["./reth-data:/root/.local/share/reth", "./jwt.hex:/jwt.hex:ro"]
  lighthouse:
    image: sigp/lighthouse:latest
    command: lighthouse bn --execution-endpoint http://reth:8551 --execution-jwt /jwt.hex`
        },
        {
          title: "4. RPC Infrastructure, Failover & Real-Time Monitoring",
          desc: "Eliminate single-RPC downtime using multi-provider fallback transports (Alchemy + QuickNode + private Reth node), index live contract anomalies with Tenderly/Defender/OpenTelemetry, and track sync lag & error budgets in Prometheus + Grafana.",
          codeTitle: "Resilient Fallback RPC Transport (Viem)",
          code: `import { createPublicClient, fallback, http } from "viem";
import { mainnet } from "viem/chains";

export const resilientClient = createPublicClient({
  chain: mainnet,
  transport: fallback([
    http(process.env.ALCHEMY_RPC),
    http(process.env.QUICKNODE_RPC),
    http("http://internal-reth-node:8545")
  ], { rank: true })
});`
        }
      ],
      checklist: [
        "Run a fork dry-run and Etherscan verification via Foundry forge script",
        "Set up GitHub Actions running forge fmt, forge test & Slither checks",
        "Configure Docker Compose Execution + Consensus node stack with JWT auth",
        "Implement multi-provider Viem/Ethers fallback RPC handling",
        "Wire webhook alerts for failed transactions, large transfers & sync lag"
      ],
      quizzes: [
        {
          q: "Why does a Post-Merge Ethereum node run BOTH an Execution Client (Geth/Reth) and a Consensus Client (Lighthouse/Prysm)?",
          opts: [
            { text: "One mines Bitcoin while the other mines Ether", correct: false },
            { text: "Execution handles EVM state/JSON-RPC while Consensus manages PoS Beacon chain attestations & finality over Engine API JWT", correct: true, reason: "Post-Merge Ethereum split execution and PoS consensus into two modular clients." },
            { text: "To double wallet storage", correct: false },
            { text: "To compile Solidity on-chain", correct: false }
          ]
        },
        {
          q: "What is the safest key management practice before running a production Mainnet forge deployment?",
          opts: [
            { text: "Commit the deployer private key inside .env in GitHub", correct: false },
            { text: "Use encrypted keystores (cast wallet) / hardware wallets + Safe Multisig with fork simulation first", correct: true, reason: "Encrypted keystores / hardware signers prevent plaintext key leaks and fork runs catch bugs pre-broadcast." },
            { text: "Paste the seed phrase in frontend React state", correct: false },
            { text: "Disable gas estimation", correct: false }
          ]
        }
      ],
      resources: [
        { title: "Foundry Scripting & Verification Docs", desc: "Deterministic deployments, encrypted keystores & fork testing", url: "https://book.getfoundry.sh/tutorials/solidity-scripting" },
        { title: "Ethereum Run a Node Docs (Geth/Reth + Lighthouse)", desc: "Docker Engine API JWT & Mainnet hardware sizing guide", url: "https://ethereum.org/en/run-a-node/" },
        { title: "Tenderly Web3 Observability & Simulations", desc: "Real-time tx alerting, gas profiler & fork simulations", url: "https://docs.tenderly.co/" },
        { title: "Alchemy & QuickNode Production RPC Docs", desc: "Enterprise archive endpoints, webhooks & rate handling", url: "https://docs.alchemy.com/" }
      ]
    }
  ]
};
