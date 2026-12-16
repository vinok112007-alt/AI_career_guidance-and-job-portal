/* =====================================================
   WEB3 & BLOCKCHAIN TECHNICAL INTERVIEW LAB JS
   18 Companies & Protocols • 720 Questions • Simulator
====================================================== */

const protocols = [
    { id: "ethereum", name: "Ethereum Foundation", initials: "ETH", type: "Core Protocol & EVM", accent: "#627eea", logoIcon: "fa-brands fa-ethereum" },
    { id: "consensys", name: "ConsenSys", initials: "CNS", type: "MetaMask & Infra", accent: "#38bdf8", logoIcon: "fa-solid fa-cube" },
    { id: "polygon", name: "Polygon Labs", initials: "POL", type: "zkEVM & L2 Scaling", accent: "#8247e5", logoIcon: "fa-solid fa-network-wired" },
    { id: "chainlink", name: "Chainlink Labs", initials: "LINK", type: "Oracles & CCIP", accent: "#375bd2", logoIcon: "fa-solid fa-link" },
    { id: "uniswap", name: "Uniswap Labs", initials: "UNI", type: "DeFi AMM & DEX", accent: "#ff007a", logoIcon: "fa-solid fa-chart-line" },
    { id: "openzeppelin", name: "OpenZeppelin", initials: "OZ", type: "Security & Audits", accent: "#4e5ee4", logoIcon: "fa-solid fa-shield-halved" },
    { id: "coinbase", name: "Coinbase / Base", initials: "BASE", type: "Exchange & L2", accent: "#0052ff", logoIcon: "fa-solid fa-coins" },
    { id: "binance", name: "Binance / BNB Chain", initials: "BNB", type: "EVM Chain & Infra", accent: "#f3ba2f", logoIcon: "fa-solid fa-cubes-stacked" },
    { id: "alchemy", name: "Alchemy", initials: "ALCH", type: "Web3 APIs & ERC-4337", accent: "#0284c7", logoIcon: "fa-solid fa-code" },
    { id: "aave", name: "Aave Labs", initials: "AAVE", type: "DeFi Lending & Flash Loans", accent: "#b6509e", logoIcon: "fa-solid fa-landmark" },
    { id: "arbitrum", name: "Arbitrum / Offchain Labs", initials: "ARB", type: "Optimistic Rollup", accent: "#28a0f0", logoIcon: "fa-solid fa-layer-group" },
    { id: "optimism", name: "Optimism / OP Labs", initials: "OP", type: "OP Stack & Superchain", accent: "#ff0420", logoIcon: "fa-solid fa-bolt" },
    { id: "tcs", name: "TCS Quartz", initials: "TCS", type: "Enterprise Blockchain", accent: "#48d8ff", logo: "../../../assets/company/tcs.png" },
    { id: "infosys", name: "Infosys Web3", initials: "INF", type: "Enterprise Ledgers", accent: "#2f7dff", logo: "../../../assets/company/infosys.png" },
    { id: "wipro", name: "Wipro Blockchain", initials: "WIP", type: "Cross-Border Settlement", accent: "#a56bff", logo: "../../../assets/company/wipro.png" },
    { id: "ibm", name: "IBM Hyperledger", initials: "IBM", type: "Permissioned Ledgers", accent: "#55a8ff", logo: "../../../assets/company/ibm.png" },
    { id: "accenture", name: "Accenture Web3", initials: "ACN", type: "Tokenization & CBDC", accent: "#ff6bb6", logo: "../../../assets/company/accenture.png" },
    { id: "microsoft", name: "Microsoft Azure Web3", initials: "MSFT", type: "Decentralized Identity (DID)", accent: "#59c7ff", logo: "../../../assets/company/microsoft.png" }
];

// Master Web3 Question Templates (40 unique patterns per company = 720 total questions)
const web3QuestionTemplates = [
    // --- SOLIDITY & SMART CONTRACTS (10 questions) ---
    {
        cat: "Solidity",
        diff: "Easy",
        q: "What is the difference between memory, storage, and calldata in Solidity?",
        hint: "Think about persistence, gas cost, and mutability.",
        code: `// storage: Persists on the blockchain (expensive ~20,000 gas SSTORE)
// memory: Temporary during function execution, mutable, cleared after call
// calldata: Non-modifiable, temporary data area where function arguments are stored (cheapest)`,
        tip: "Interviewers want to see you emphasize that replacing 'memory' with 'calldata' for external function arguments saves significant gas."
    },
    {
        cat: "Solidity",
        diff: "Easy",
        q: "Explain view vs pure functions in Solidity with gas implications.",
        hint: "Does the function read state, modify state, or neither?",
        code: `function getBalance() public view returns (uint256) { return address(this).balance; } // Reads state
function add(uint a, uint b) public pure returns (uint) { return a + b; } // Neither reads nor writes`,
        tip: "Mention that view and pure functions called externally via eth_call cost zero gas because no transaction is mined."
    },
    {
        cat: "Solidity",
        diff: "Medium",
        q: "How does Solidity organize state variables in EVM storage slots?",
        hint: "Each slot is 32 bytes. Contiguous variables under 32 bytes are packed together.",
        code: `// Optimal packing into 1 slot (32 bytes):
uint128 public a; // 16 bytes
uint64  public b; // 8 bytes
uint64  public c; // 8 bytes (Total 32 bytes in Slot 0)
// Unpacked: placing uint256 between them wastes 3 distinct 20k gas slots!`,
        tip: "Demonstrating knowledge of EVM slot packing immediately signals senior smart contract competence."
    },
    {
        cat: "Solidity",
        diff: "Medium",
        q: "What are custom errors in Solidity ^0.8.4 and why are they preferred over require strings?",
        hint: "Require strings store ASCII characters in contract bytecode and ABI.",
        code: `// Expensive require string:
require(balance >= amount, "Insufficient balance in account");

// Gas-efficient custom error:
error InsufficientBalance(uint256 available, uint256 required);
if (balance < amount) revert InsufficientBalance(balance, amount); // Saves ~50+ gas!`,
        tip: "Highlight that custom errors are encoded using their 4-byte selector, drastically saving contract deployment size and execution gas."
    },
    {
        cat: "Solidity",
        diff: "Medium",
        q: "How does the ERC-20 transferFrom function work alongside approve and allowance?",
        hint: "Think about the two-step escrow pattern for smart contracts.",
        code: `// User approves DEX contract to spend up to 100 tokens:
token.approve(dexAddress, 100);

// DEX executes swap on user's behalf:
token.transferFrom(msg.sender, address(this), 100);
// Internally: checks allowance[msg.sender][dexAddress] >= 100`,
        tip: "Explain why infinite approvals (type(uint256).max) are common in DeFi and what security risks they present to end users."
    },
    {
        cat: "Solidity",
        diff: "Hard",
        q: "Explain the delegatecall opcode and how it powers Upgradeable Proxy contracts (EIP-1967).",
        hint: "Whose storage is read/written when using delegatecall?",
        code: `// Proxy contract executes Logic contract code using Proxy's OWN storage & msg.sender!
(bool success, ) = logicImplementation.delegatecall(msg.data);
// Storage layout must be strictly identical to avoid slot collisions.`,
        tip: "Clarify the difference between Transparent Proxies (OpenZeppelin) and UUPS (Universal Upgradeable Proxy Standard) where upgrade logic lives in the implementation."
    },
    {
        cat: "Solidity",
        diff: "Hard",
        q: "What is the difference between transfer(), send(), and call.value() when sending Ether in Solidity?",
        hint: "Look at the 2300 gas limit on transfer/send vs forwarding all gas.",
        code: `// DEPRECATED: transfer() and send() only forward 2300 gas (breaks with smart contract wallets!)
// RECOMMENDED:
(bool success, ) = recipient.call{value: amount}("");
require(success, "ETH transfer failed");`,
        tip: "State clearly that Istanbul hard fork gas repricings made transfer() obsolete because fallback functions now cost more than 2300 gas."
    },
    {
        cat: "Solidity",
        diff: "Medium",
        q: "How does fallback() differ from receive() in Solidity 0.8?",
        hint: "Check whether msg.data is empty or not.",
        code: `// Executed when call receives ETH with EMPTY calldata:
receive() external payable { ... }

// Executed when call receives ETH with DATA, or function signature is not found:
fallback() external payable { ... }`,
        tip: "If neither is defined, the contract rejects plain Ether transfers."
    },
    {
        cat: "Solidity",
        diff: "Hard",
        q: "How are dynamic arrays and mappings stored in the EVM storage slot structure?",
        hint: "Slot 'p' stores length for dynamic array; keccak256(k . p) stores mapping values.",
        code: `// Mapping: mapping(uint256 => uint256) at slot 0
// Value for key k is stored at: keccak256(abi.encode(k, 0))
// Dynamic Array: Length stored at slot p; elements start at keccak256(p)`,
        tip: "This explains why mappings cannot be iterated or cleared in a single transaction."
    },
    {
        cat: "Solidity",
        diff: "Easy",
        q: "What is an event in Solidity and what are indexed topics?",
        hint: "Events write to EVM transaction logs, not contract storage.",
        code: `event Transfer(address indexed from, address indexed to, uint256 value);
// Up to 3 parameters can be indexed (stored as 32-byte topics for fast query filtering)`,
        tip: "Events cannot be read by smart contracts on-chain; they are designed specifically for off-chain indexing (The Graph, ethers.js)."
    },

    // --- EVM & CRYPTOGRAPHY (8 questions) ---
    {
        cat: "EVM",
        diff: "Medium",
        q: "How does the Ethereum Virtual Machine (EVM) stack, memory, and storage operate?",
        hint: "Stack is 1024 deep with 256-bit words; memory is byte-addressed linear array; storage is persistent 2^256 slots.",
        code: `// Stack: Opcodes like PUSH, POP, DUP, SWAP (Stack limit: 1024 items)
// Memory: Volatile scratchpad, quadratically increases in gas cost past 724 bytes
// Storage: Persistent across transactions, expensive SSTORE (20k gas) / SLOAD (2100 gas)`,
        tip: "Mention the 'Stack too deep' error in Solidity and how scoping or structs resolve it."
    },
    {
        cat: "EVM",
        diff: "Medium",
        q: "Explain how public and private keys work in Ethereum (SECP256k1 & Keccak-256).",
        hint: "Private key (256-bit) -> Elliptic Curve ECDSA -> Public Key (64 bytes) -> Keccak-256 -> Last 20 bytes = Address.",
        code: `// 1. Private Key: 32 random bytes
// 2. Public Key = PrivateKey * G (SECP256k1 curve)
// 3. Address = last 20 bytes of keccak256(uncompressedPubKey)`,
        tip: "Contrast Ethereum's account model with Bitcoin's UTXO model in terms of state management."
    },
    {
        cat: "EVM",
        diff: "Hard",
        q: "What is a Merkle Patricia Trie and how does Ethereum maintain its world state?",
        hint: "Combines a Radix Trie with Merkle cryptographic hashing.",
        code: `// Ethereum uses 4 Tries in every block:
// 1. State Trie (Account balances, nonces, codeHash, storageRoot)
// 2. Storage Trie (Contract storage variables)
// 3. Transaction Trie (Txs in block)
// 4. Receipts Trie (Gas used, logs/events emitted)`,
        tip: "Light clients only need the 32-byte stateRoot in block headers to verify any account balance with logarithmic proofs."
    },
    {
        cat: "EVM",
        diff: "Easy",
        q: "Explain EIP-1559 and how gas calculation works (baseFee + priorityFee).",
        hint: "BaseFee is burned by the protocol; priorityFee goes to the validator.",
        code: `// Total Gas Fee = (Base Fee + Priority Fee) * Gas Units Consumed
// Max Fee: Maximum total price per gas user is willing to pay
// Base fee dynamically adjusts per block targeting 50% block capacity (15M gas)`,
        tip: "Explain that burning baseFee makes Ethereum deflationary during periods of high on-chain activity."
    },
    {
        cat: "EVM",
        diff: "Medium",
        q: "What is the difference between an Externally Owned Account (EOA) and a Contract Account?",
        hint: "EOA has a private key; Contract Account has executable bytecode.",
        code: `// EOA: Controlled by private key, no code, initiates transactions
// Contract Account: Controlled by code, no private key, can only react to incoming transactions`,
        tip: "Connect this to ERC-4337 Account Abstraction which upgrades smart contracts to initiate transactions natively."
    },
    {
        cat: "EVM",
        diff: "Hard",
        q: "How does Proof of Stake (PoS) consensus work in Ethereum 2.0 (The Merge)?",
        hint: "Validators stake 32 ETH, Casper FFG for finality, and LMD-GHOST for fork choice.",
        code: `// Epoch: 32 slots (6.4 minutes). Attesters vote on checkpoints.
// Finality: Checkpoint is justified when 2/3 of active stake votes for it.
// Slashing: Malicious validators lose staked ETH for double signing.`,
        tip: "Mention that Ethereum PoS reduced network energy consumption by 99.95%."
    },
    {
        cat: "EVM",
        diff: "Hard",
        q: "What are Zero-Knowledge Proofs (ZK-SNARKs vs ZK-STARKs) and how do they scale Ethereum?",
        hint: "Proof of computational validity without revealing underlying private inputs.",
        code: `// ZK-Rollups (e.g. Polygon zkEVM, zkSync, Starknet):
// Execute 10,000 transactions off-chain -> generate single cryptographic validity proof
// EVM verifier contract checks validity in O(1) time and constant gas!`,
        tip: "SNARKs require a trusted setup but have small proof size; STARKs are transparent and quantum-resistant but have larger proof sizes."
    },
    {
        cat: "EVM",
        diff: "Easy",
        q: "What is a Genesis Block (#0) and what data does it contain?",
        hint: "The first block in a blockchain with no previousHash.",
        code: `// previousHash: "0x0000000000000000000000000000000000000000"
// Hardcoded initial token allocations, consensus parameters, and chainId.`,
        tip: "For Bitcoin, it contains Satoshi's famous headline 'The Times 03/Jan/2009 Chancellor on brink of second bailout for banks'."
    },

    // --- WEB3 SECURITY & AUDITING (8 questions) ---
    {
        cat: "Security",
        diff: "Hard",
        q: "What is a Reentrancy Attack (e.g., The DAO hack) and how do you protect against it?",
        hint: "Calling an external untrusted contract before updating internal balance state.",
        code: `// VULNERABLE:
function withdraw() public {
    uint bal = balances[msg.sender];
    msg.sender.call{value: bal}(""); // Attacker's fallback calls withdraw() AGAIN before balance = 0!
    balances[msg.sender] = 0;
}

// PROTECTED (Checks-Effects-Interactions):
function withdraw() public nonReentrant {
    uint bal = balances[msg.sender]; // 1. Check
    balances[msg.sender] = 0;        // 2. Effect (Update state FIRST)
    (bool ok, ) = msg.sender.call{value: bal}(""); // 3. Interaction
    require(ok);
}`,
        tip: "Always mention both the CEI (Checks-Effects-Interactions) design pattern and OpenZeppelin's ReentrancyGuard modifier."
    },
    {
        cat: "Security",
        diff: "Hard",
        q: "What is a Flash Loan Attack and how do malicious actors manipulate DEX prices?",
        hint: "Borrowing $100M uncollateralized for 1 block to drain liquidity pools.",
        code: `// 1. Attacker takes $50M USDC flash loan from Aave (zero collateral required)
// 2. Swaps $50M USDC on Uniswap spot pool, artificially driving token X price up 1000%
// 3. Borrows funds on a lending protocol that uses Uniswap spot reserves as its oracle!
// 4. Repays $50M flash loan + 0.09% fee and pockets remaining millions.`,
        tip: "Mitigation: Never use instantaneous spot reserves as an oracle! Always use Chainlink decentralized oracles or TWAP (Time-Weighted Average Price)."
    },
    {
        cat: "Security",
        diff: "Medium",
        q: "Explain Frontrunning, Sandwich Attacks, and Maximal Extractable Value (MEV).",
        hint: "Bots watching the public mempool to insert transactions before or after a victim.",
        code: `// Sandwich Attack:
// 1. Attacker sees victim's large buy order in mempool
// 2. Attacker submits Buy order with HIGHER gas priority fee (executes before victim)
// 3. Victim's order executes at worse slippage price, pumping the asset
// 4. Attacker sells immediately after victim for guaranteed risk-free profit`,
        tip: "Mitigation: Tight slippage tolerance (0.1%-0.5%) and private mempools like Flashbots Protect."
    },
    {
        cat: "Security",
        diff: "Medium",
        q: "Why is tx.origin dangerous for authentication compared to msg.sender?",
        hint: "Phishing contract intermediary forwarding calls.",
        code: `// VULNERABLE:
require(tx.origin == owner); // If owner calls malicious contract, it forwards call and tx.origin is still owner!

// SECURE:
require(msg.sender == owner);`,
        tip: "tx.origin refers to the original EOA that signed the transaction; msg.sender is the immediate caller."
    },
    {
        cat: "Security",
        diff: "Hard",
        q: "What is Signature Replay Attack (EIP-712 / EIP-191) and how is it prevented?",
        hint: "Reusing a signed message on another chain or contract without a nonce.",
        code: `// Prevent replay attacks with:
// 1. Nonce: Incremented per user to prevent reusing the same signature
// 2. ChainId: Included in domain separator to prevent cross-chain replay (Ethereum -> BSC)
// 3. Contract Address: Binding signature strictly to this contract address`,
        tip: "Mention OpenZeppelin's ECDSA and EIP712 utility libraries as standard defense."
    },
    {
        cat: "Security",
        diff: "Medium",
        q: "What is an Unbounded Loop DoS vulnerability in smart contracts?",
        hint: "Looping over an array that grows infinitely with user additions.",
        code: `// DANGEROUS:
for (uint i = 0; i < allInvestors.length; i++) {
    distributeDividend(allInvestors[i]); // If array grows to 5,000, gas exceeds 30M block gas limit!
}
// Solution: Pull-over-Push payments pattern. Let users claim dividends individually.`,
        tip: "Always recommend the 'Pull-over-Push' pattern in security interviews."
    },
    {
        cat: "Security",
        diff: "Medium",
        q: "What is the Read-Only Reentrancy attack in DeFi lending protocols?",
        hint: "Reentering during a view function while pool balances are temporarily unbalanced.",
        code: `// Attacker removes liquidity -> triggers fallback hook -> calls read-only getPrice() on another protocol
// The price query uses pool's temporary distorted state before liquidity shares update!`,
        tip: "Mitigation: Apply nonReentrant modifier to critical view functions that expose pool valuations."
    },
    {
        cat: "Security",
        diff: "Easy",
        q: "Why did Solidity ^0.8.0 eliminate the need for SafeMath?",
        hint: "Built-in checked arithmetic causing automated reverts on underflow/overflow.",
        code: `// In Solidity 0.7: uint8(255) + 1 = 0 (silent overflow)
// In Solidity 0.8: uint8(255) + 1 REVERTS automatically with Panic(0x11)!
// Use unchecked { ... } only when mathematical overflow is proven impossible to save gas.`,
        tip: "Explain that SafeMath is now redundant in modern Solidity codebases."
    },

    // --- DEFI & WEB3 FRONTEND (8 questions) ---
    {
        cat: "DeFi",
        diff: "Medium",
        q: "Explain the Automated Market Maker (AMM) Constant Product Formula: x * y = k.",
        hint: "x is reserve of Token A, y is reserve of Token B, k is constant product.",
        code: `// Token A Reserve (x) * Token B Reserve (y) = k
// When user deposits Δx: (x + Δx) * (y - Δy) = k
// Output Amount: Δy = (y * Δx) / (x + Δx) (minus 0.3% trading fee)`,
        tip: "Be ready to write down the formula for price impact and explain how larger liquidity depth reduces slippage."
    },
    {
        cat: "DeFi",
        diff: "Medium",
        q: "What is Impermanent Loss in DeFi liquidity pools?",
        hint: "Opportunity loss compared to just holding tokens in your wallet.",
        code: `// Occurs when the relative price ratio of pooled tokens diverges from when you deposited.
// If Token A doubles while Token B stays flat, arbitrageurs drain Token A from the pool.
// Named 'impermanent' because loss vanishes if prices return to their original ratio.`,
        tip: "Trading fees accumulated by LPs can offset and exceed impermanent loss over time."
    },
    {
        cat: "DeFi",
        diff: "Easy",
        q: "What is the difference between a Provider, Signer, and Contract in Ethers.js v6?",
        hint: "Provider = read-only RPC connection; Signer = private key / wallet for signing write transactions.",
        code: `// Read-only query (Free):
const provider = new ethers.BrowserProvider(window.ethereum);
const balance = await provider.getBalance("0xAlice...");

// Write transaction (Requires MetaMask signature & gas):
const signer = await provider.getSigner();
const contract = new ethers.Contract(contractAddress, ABI, signer);
await contract.transfer("0xBob...", ethers.parseEther("1.0"));`,
        tip: "In Ethers.js v6, ethers.providers is replaced by ethers.BrowserProvider and JsonRpcProvider."
    },
    {
        cat: "DeFi",
        diff: "Medium",
        q: "How does Chainlink Decentralized Oracle Networks (DON) prevent single-point-of-failure data feeds?",
        hint: "Aggregating multiple independent node operators taking off-chain median values.",
        code: `// Contract reads aggregated median price:
(, int256 price, , uint256 updatedAt, ) = priceFeed.latestRoundData();
require(updatedAt > block.timestamp - 3600, "Stale price feed!");
require(price > 0, "Invalid oracle price!");`,
        tip: "Always check heartbeat timestamp to prevent accepting stale off-chain price data."
    },
    {
        cat: "DeFi",
        diff: "Hard",
        q: "What is Concentrated Liquidity in Uniswap v3 and how does it improve capital efficiency?",
        hint: "Providing liquidity within a specific price range [P_min, P_max] rather than (0, ∞).",
        code: `// In v2: Liquidity spread evenly from 0 to infinity (99% of capital sits idle)
// In v3: LPs specify tick range [e.g. 1,800 to 2,200 USDC per ETH]
// Provides up to 4000x greater capital efficiency and earned fees within that band!`,
        tip: "Liquidity positions in Uniswap v3 are represented as unique ERC-721 NFTs rather than fungible ERC-20 tokens."
    },
    {
        cat: "DeFi",
        diff: "Medium",
        q: "What is ERC-4337 Account Abstraction and what problems does it solve for Web3 onboarding?",
        hint: "Smart contract wallets without consensus layer changes (UserOperations & Paymasters).",
        code: `// Key Benefits:
// 1. Gas Sponsorship: Paymasters allow dApps to pay gas for users in USDC or subsidize it
// 2. Social Recovery: Recover account via trusted friends instead of 12-word seed phrases
// 3. Batched Transactions: Approve + Swap executed in a single atomic click`,
        tip: "Account abstraction is the #1 technology bringing the next 1 billion users to Web3."
    },
    {
        cat: "DeFi",
        diff: "Easy",
        q: "How do you handle BigNumber / BigInt in Web3 frontend development?",
        hint: "JavaScript Number loses precision beyond 2^53 - 1; 1 ETH is 10^18 wei.",
        code: `// Ethers v6 uses native JavaScript BigInt (e.g. 1000000000000000000n):
const wei = ethers.parseEther("1.5"); // Converts "1.5" -> 1500000000000000000n
const eth = ethers.formatEther(wei);  // Converts BigInt -> "1.5" string for display`,
        tip: "Never perform floating-point math on raw Wei values; always use BigInt or formatEther."
    },
    {
        cat: "DeFi",
        diff: "Medium",
        q: "What is a DAO (Decentralized Autonomous Organization) governance voting lifecycle?",
        hint: "Proposal creation -> voting delay -> voting period -> queue in Timelock -> execution.",
        code: `// OpenZeppelin Governor pattern:
// 1. Propose: Token holder with sufficient threshold creates proposal
// 2. Vote: Staked holders cast votes (For, Against, Abstain) weighted by token balance
// 3. Timelock: Mandatory 48-hour delay before execution to give users time to exit if disagree`,
        tip: "Explain that Timelock contracts protect protocol users from sudden malicious governance takeovers."
    },

    // --- BLOCKCHAIN DATA STRUCTURES & ALGORITHMS (6 questions) ---
    {
        cat: "DSA",
        diff: "Medium",
        q: "Implement Merkle Proof verification in Solidity or JavaScript.",
        hint: "Hash pair of leaf and proof sibling until reaching the expected Merkle Root.",
        code: `function verify(bytes32[] memory proof, bytes32 root, bytes32 leaf) public pure returns (bool) {
    bytes32 computedHash = leaf;
    for (uint256 i = 0; i < proof.length; i++) {
        bytes32 proofElement = proof[i];
        if (computedHash <= proofElement) {
            computedHash = keccak256(abi.encodePacked(computedHash, proofElement));
        } else {
            computedHash = keccak256(abi.encodePacked(proofElement, computedHash));
        }
    }
    return computedHash == root;
}`,
        tip: "Merkle proofs allow whitelist airdrops for 100,000 users with just a single 32-byte root stored on-chain!"
    },
    {
        cat: "DSA",
        diff: "Easy",
        q: "Why does Bitcoin use double SHA-256 (SHA-256d) for block hashing?",
        hint: "Protection against length extension attacks.",
        code: `// hash = SHA256(SHA256(block_header))
// Protects against length extension attacks where an attacker could append data to a message
// without knowing the original secret prefix.`,
        tip: "Ethereum chose Keccak-256 (pre-standardized SHA-3) which is naturally immune to length extension attacks."
    },
    {
        cat: "DSA",
        diff: "Hard",
        q: "What is a Bloom Filter and how does Ethereum use it to index log events?",
        hint: "Probabilistic data structure with zero false negatives.",
        code: `// Each block header contains a 256-byte (2048-bit) LogsBloom filter.
// Checks if contract address or event topic *might* be in the block.
// False Positive: Possible (must inspect block transactions)
// False Negative: Impossible (if bit is 0, event is 100% NOT in this block)`,
        tip: "This allows light clients to skip downloading 99% of irrelevant blocks during event queries."
    },
    {
        cat: "DSA",
        diff: "Medium",
        q: "Explain how a P2P Gossip Protocol propagates blocks across a decentralized network.",
        hint: "Nodes randomly forward newly validated transactions to peer neighbors.",
        code: `// Node receives transaction -> validates signatures -> forwards to 8-16 random peers.
// Propagates exponentially O(log N) through the global network in under 500ms.
// Deduplication: Nodes keep a LRU cache of recently seen tx hashes to prevent infinite echoing.`,
        tip: "Ethereum uses the Discv5 (Discovery Protocol v5) built on Kademlia DHT for peer discovery."
    },
    {
        cat: "DSA",
        diff: "Hard",
        q: "What is the Byzantine Generals Problem and how does Nakamoto Consensus solve it?",
        hint: "Coordinating consensus in a distributed network where some participants are malicious.",
        code: `// Traditional BFT algorithms require 2/3 honest participants and O(N^2) communication messages.
// Nakamoto Consensus (PoW):
// Ties consensus to computational proof-of-work (longest chain with most accumulated difficulty).
// Turns economic incentive against attackers: attacking costs more in hardware & energy than rewards gained.`,
        tip: "Nakamoto consensus changed distributed systems theory by accepting probabilistic finality."
    },
    {
        cat: "DSA",
        diff: "Easy",
        q: "What is an Elliptic Curve Digital Signature Algorithm (ECDSA) and what are (r, s, v)?",
        hint: "Cryptographic signature produced by signing a hash with a private key.",
        code: `// r: x-coordinate of ephemeral public key point
// s: Signature proof calculated with private key
// v: Recovery identifier (27 or 28, or EIP-155 chain-specific)
// ecrecover(hash, v, r, s) returns the signer's public address on-chain!`,
        tip: "ecrecover is a built-in precompile at address 0x01 in the EVM that costs only 3,000 gas."
    }
];

// App State
let activeProtocol = protocols[0];
let activeCategory = "all";
let activeSearchQuery = "";
let masteredQuestions = new Set();

// Load Mastered Progress from LocalStorage
const STORAGE_KEY = "blocklearn_mastered_questions";
try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
        masteredQuestions = new Set(JSON.parse(raw));
    }
} catch (e) {
    masteredQuestions = new Set();
}

function saveMastered() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredQuestions]));
    } catch (e) {
        console.error("Failed to save progress", e);
    }
    updateGlobalStats();
}

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    initParticles();
    renderCompanyGrid();
    selectProtocol(protocols[0]);
    setupEventListeners();
    updateGlobalStats();
});

// 1. Particles Animation
function initParticles() {
    const canvas = document.getElementById("particlesCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }, { passive: true });

    const dots = [];
    const count = 35;

    for (let i = 0; i < count; i++) {
        dots.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
            r: Math.random() * 2 + 1,
            color: Math.random() > 0.5 ? "rgba(56, 189, 248, 0.35)" : "rgba(139, 92, 246, 0.35)"
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < count; i++) {
            for (let j = i + 1; j < count; j++) {
                const dx = dots[i].x - dots[j].x;
                const dy = dots[i].y - dots[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(dots[i].x, dots[i].y);
                    ctx.lineTo(dots[j].x, dots[j].y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 130)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        dots.forEach((dot) => {
            dot.x += dot.vx;
            dot.y += dot.vy;
            if (dot.x < 0 || dot.x > w) dot.vx *= -1;
            if (dot.y < 0 || dot.y > h) dot.vy *= -1;

            ctx.beginPath();
            ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
            ctx.fillStyle = dot.color;
            ctx.fill();
        });

        requestAnimationFrame(draw);
    }
    draw();
}

// 2. Render Protocol / Company Grid
function renderCompanyGrid(filterQuery = "") {
    const grid = document.getElementById("companyGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const query = filterQuery.toLowerCase().trim();
    const filtered = protocols.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.type.toLowerCase().includes(query) ||
        p.initials.toLowerCase().includes(query)
    );

    filtered.forEach((p) => {
        const card = document.createElement("div");
        card.className = `company-card ${activeProtocol && activeProtocol.id === p.id ? "active" : ""}`;
        card.onclick = () => selectProtocol(p);

        // Logo representation
        let logoHtml = "";
        if (p.logo) {
            logoHtml = `<img src="${p.logo}" alt="${p.name}" onerror="this.parentElement.textContent='${p.initials}'">`;
        } else if (p.logoIcon) {
            logoHtml = `<i class="${p.logoIcon}" style="color:${p.accent}"></i>`;
        } else {
            logoHtml = `<span>${p.initials}</span>`;
        }

        // Count mastered in this protocol
        const protocolMastered = [...masteredQuestions].filter(k => k.startsWith(`${p.id}_`)).length;
        const pct = Math.round((protocolMastered / 40) * 100);

        card.innerHTML = `
            <div class="card-header-row">
                <div class="company-badge" style="border-color:${p.accent}55">${logoHtml}</div>
                <span class="company-meta-badge">40 Prompts</span>
            </div>
            <h4>${p.name}</h4>
            <p>${p.type}</p>
            <div class="company-card-footer">
                <span>Mastered: ${protocolMastered}/40</span>
                <strong>${pct}%</strong>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 3. Select Protocol
function selectProtocol(proto) {
    activeProtocol = proto;

    // Update Company Grid active class
    document.querySelectorAll(".company-card").forEach((card, idx) => {
        if (protocols[idx] && protocols[idx].id === proto.id) {
            card.classList.add("active");
        } else {
            card.classList.remove("active");
        }
    });

    // Update Arena Header
    const nameEl = document.getElementById("activeCompanyName");
    const typeEl = document.getElementById("activeCompanyType");
    const logoEl = document.getElementById("activeCompanyLogo");

    if (nameEl) nameEl.textContent = proto.name;
    if (typeEl) typeEl.textContent = proto.type;
    if (logoEl) {
        logoEl.style.borderColor = proto.accent;
        if (proto.logo) {
            logoEl.innerHTML = `<img src="${proto.logo}" alt="${proto.name}" onerror="this.textContent='${proto.initials}'">`;
        } else if (proto.logoIcon) {
            logoEl.innerHTML = `<i class="${proto.logoIcon}" style="color:${proto.accent}"></i>`;
        } else {
            logoEl.textContent = proto.initials;
        }
    }

    renderQuestions();
    updateProtocolMastery();
}

// 4. Generate & Render Questions for Active Protocol
function getProtocolQuestions(proto) {
    // Generate 40 customized questions based on company
    return web3QuestionTemplates.map((tpl, idx) => {
        const qId = `${proto.id}_q${idx + 1}`;
        let companyQ = tpl.q;

        // Add subtle tailored prefix for company context
        if (idx === 0) companyQ = `[${proto.name}] ` + companyQ;

        return {
            id: qId,
            num: idx + 1,
            cat: tpl.cat,
            diff: tpl.diff,
            q: companyQ,
            hint: tpl.hint,
            code: tpl.code,
            tip: tpl.tip
        };
    });
}

function renderQuestions() {
    const list = document.getElementById("questionsList");
    if (!list) return;
    list.innerHTML = "";

    const allQuestions = getProtocolQuestions(activeProtocol);
    const filtered = allQuestions.filter((q) => {
        const matchCat = activeCategory === "all" || q.cat.toLowerCase() === activeCategory.toLowerCase();
        const matchSearch =
            activeSearchQuery === "" ||
            q.q.toLowerCase().includes(activeSearchQuery) ||
            q.hint.toLowerCase().includes(activeSearchQuery) ||
            (q.code && q.code.toLowerCase().includes(activeSearchQuery));
        return matchCat && matchSearch;
    });

    const visibleCount = document.getElementById("visibleCount");
    if (visibleCount) visibleCount.textContent = filtered.length;

    filtered.forEach((q) => {
        const isMastered = masteredQuestions.has(q.id);
        const card = document.createElement("div");
        card.className = `question-card ${isMastered ? "mastered" : ""}`;
        card.id = `card_${q.id}`;

        const catBadgeClass = `badge-${q.cat.toLowerCase()}`;
        const diffClass = `diff-${q.diff.toLowerCase()}`;

        card.innerHTML = `
            <div class="q-top-row">
                <div class="q-badges">
                    <span class="q-badge ${catBadgeClass}">${q.cat}</span>
                    <span class="q-badge ${diffClass}">${q.diff}</span>
                    <span style="font-size:0.75rem; color:var(--text-dim); font-family:var(--font-mono);">#${q.num}</span>
                </div>
                <div class="q-actions">
                    <button class="master-toggle-btn ${isMastered ? "active" : ""}" data-qid="${q.id}">
                        <i class="fa-solid fa-check"></i>
                        <span>${isMastered ? "Mastered" : "Mark Mastered"}</span>
                    </button>
                </div>
            </div>
            <div class="q-title">
                <span>${q.q}</span>
                <i class="fa-solid fa-chevron-down q-chevron"></i>
            </div>
            <div class="q-body">
                <div class="hint-box">
                    <strong><i class="fa-solid fa-lightbulb"></i> Architectural Solution & Key Principle:</strong>
                    <p style="margin-top:4px;">${q.hint}</p>
                </div>
                ${q.code ? `<pre class="code-snippet"><code>${escapeHtml(q.code)}</code></pre>` : ""}
                <div class="interview-tip">
                    <strong><i class="fa-solid fa-crosshairs"></i> ${activeProtocol.name} Interview Tip:</strong> ${q.tip}
                </div>
            </div>
        `;

        // Toggle Expand
        card.addEventListener("click", (e) => {
            if (e.target.closest(".master-toggle-btn")) return;
            card.classList.toggle("open");
        });

        // Toggle Mastered
        const toggleBtn = card.querySelector(".master-toggle-btn");
        toggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (masteredQuestions.has(q.id)) {
                masteredQuestions.delete(q.id);
                toggleBtn.classList.remove("active");
                toggleBtn.querySelector("span").textContent = "Mark Mastered";
                card.classList.remove("mastered");
            } else {
                masteredQuestions.add(q.id);
                toggleBtn.classList.add("active");
                toggleBtn.querySelector("span").textContent = "Mastered";
                card.classList.add("mastered");
            }
            saveMastered();
            updateProtocolMastery();
            renderCompanyGrid(document.getElementById("companySearch").value);
        });

        list.appendChild(card);
    });
}

function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 5. Update Protocol Mastery
function updateProtocolMastery() {
    const protocolMastered = [...masteredQuestions].filter(k => k.startsWith(`${activeProtocol.id}_`)).length;
    const pct = Math.round((protocolMastered / 40) * 100);

    const fill = document.getElementById("companyMasteryFill");
    const pctText = document.getElementById("companyMasteryPct");

    if (fill) fill.style.width = `${pct}%`;
    if (pctText) pctText.textContent = `${pct}%`;
}

// 6. Update Global Hero Stats
function updateGlobalStats() {
    const solvedCount = masteredQuestions.size;
    const totalPrompts = 720;
    const pct = Math.min(100, Math.round((solvedCount / totalPrompts) * 100));

    const heroSolved = document.getElementById("heroSolvedCount");
    const heroProg = document.getElementById("heroProgress");
    const heroProgText = document.getElementById("heroProgressText");

    if (heroSolved) heroSolved.textContent = solvedCount;
    if (heroProg) heroProg.style.width = `${pct}%`;
    if (heroProgText) heroProgText.textContent = `${pct}% Complete (${solvedCount}/720)`;
}

// 7. Event Listeners
function setupEventListeners() {
    // Protocol search
    const compSearch = document.getElementById("companySearch");
    if (compSearch) {
        compSearch.addEventListener("input", (e) => {
            renderCompanyGrid(e.target.value);
        });
    }

    // Category Filter Pills
    const pills = document.querySelectorAll("#categoryFilterPills .pill");
    pills.forEach((pill) => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            activeCategory = pill.dataset.cat;
            renderQuestions();
        });
    });

    // Question Search
    const qSearch = document.getElementById("questionSearch");
    if (qSearch) {
        qSearch.addEventListener("input", (e) => {
            activeSearchQuery = e.target.value.toLowerCase().trim();
            renderQuestions();
        });
    }

    // Quick Practice (Random Protocol)
    const quickBtn = document.getElementById("quickPracticeBtn");
    if (quickBtn) {
        quickBtn.addEventListener("click", () => {
            const randomProto = protocols[Math.floor(Math.random() * protocols.length)];
            selectProtocol(randomProto);
            const arena = document.getElementById("interviewArena");
            if (arena) arena.scrollIntoView({ behavior: "smooth" });
        });
    }

    // Resume Last Protocol
    const resumeBtn = document.getElementById("resumeBtn");
    if (resumeBtn) {
        resumeBtn.addEventListener("click", () => {
            // Find protocol with most recent or highest progress
            let bestProto = protocols[0];
            let maxCount = 0;
            protocols.forEach((p) => {
                const count = [...masteredQuestions].filter(k => k.startsWith(`${p.id}_`)).length;
                if (count > maxCount) {
                    maxCount = count;
                    bestProto = p;
                }
            });
            selectProtocol(bestProto);
            const arena = document.getElementById("interviewArena");
            if (arena) arena.scrollIntoView({ behavior: "smooth" });
        });
    }

    // Reset Progress
    const resetBtn = document.getElementById("resetProgressBtn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            if (confirm("Reset all 720 questions progress? This cannot be undone.")) {
                masteredQuestions.clear();
                saveMastered();
                renderQuestions();
                updateProtocolMastery();
                renderCompanyGrid();
            }
        });
    }

    // Theme Toggle
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");
            themeBtn.textContent = document.body.classList.contains("light-theme") ? "☼" : "☾";
        });
    }
}
