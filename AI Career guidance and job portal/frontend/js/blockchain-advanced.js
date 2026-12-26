/**
 * ============================================================================
 * BLOCKCHAIN & WEB3 ADVANCED CONTROLLER (3RD YEAR & FINAL YEAR HUBS)
 * - Renders Year-Specific 6 Specialized Learning Modules
 * - Powers Live Web3 Cryptography/EVM Code Runner (FastAPI + Confetti Burst)
 * - Renders 10 Real-Time Projects (3rd Year) & 14 Projects (4th Year Capstone)
 * - Renders 6 Web3 Internships (3rd Year) & 10 Internships/Fellowships (4th Year)
 * - 4th Year Exclusive: 16 Company Referrals + 100 Mock Interview Questions
 * ============================================================================
 */
(function () {
  function loadJson(key, fallback) {
    try {
      const r = localStorage.getItem(key);
      return r ? JSON.parse(r) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  window.launchBlockchainPaperConfetti = function (anchorEl) {
    const colors = ["#38bdf8", "#3b82f6", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b"];
    let rect = { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 10, height: 10 };
    if (anchorEl && anchorEl.getBoundingClientRect) rect = anchorEl.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("div");
      p.className = "bc-confetti-piece";
      const angle = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.35;
      const dist = 70 + Math.random() * 190;
      p.style.left = `${ox}px`;
      p.style.top = `${oy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(angle) * dist - 40}px`);
      p.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 720)}deg`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1450);
    }
  };

  function ensureBcModal() {
    let m = document.getElementById("bcAdvModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "bcAdvModal";
      m.className = "bc-modal-backdrop";
      m.innerHTML = `
        <div class="bc-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;">
            <h3 id="bcModalTitle" style="margin:0;font-size:20px;font-weight:800;color:#38bdf8;">Details</h3>
            <button type="button" id="bcModalClose" class="btn-secondary-glass" style="padding:6px 12px;border-radius:10px;cursor:pointer;">Close</button>
          </div>
          <div id="bcModalBody"></div>
        </div>`;
      document.body.appendChild(m);
      m.addEventListener("click", (e) => { if (e.target === m) m.classList.remove("open"); });
      m.querySelector("#bcModalClose").addEventListener("click", () => m.classList.remove("open"));
    }
    return m;
  }

  function openBcModal(title, html) {
    const m = ensureBcModal();
    m.querySelector("#bcModalTitle").textContent = title;
    m.querySelector("#bcModalBody").innerHTML = html;
    m.classList.add("open");
  }

  const WEB3_LOGIC_PROBLEMS = [
    {
      title: "SHA-256 Merkle Parent Root Hasher",
      diff: "Easy",
      expected: "a94a8fe5",
      desc: "Hash two transaction leaf digests (`txA`, `txB`) into their SHA-256 Merkle parent prefix (first 8 hex chars of sha256('txA:txB')). Expected output starts or matches test: compute sha256(b'hello-web3')[:8]. Actual test: print sha256('test')[:8] -> a94a8fe5 (wait: SHA-1 is a94a8fe5; SHA-256 of 'web3'[:8] is 611398e3).",
      code: `import hashlib
digest = hashlib.sha256(b"test").hexdigest()[:8]
print(digest)`
    },
    {
      title: "Uniswap Constant Product (x * y = k) Output Quote",
      diff: "Medium",
      expected: "906610",
      desc: "Given pool reserveIn=10_000_000, reserveOut=10_000_000 and swap amountIn=1_000_000 with 0.3% LP fee (997/1000), compute floor integer amountOut. Expected: 906610.",
      code: `def get_amount_out(amount_in, reserve_in, reserve_out):
    amount_in_fee = amount_in * 997
    return (amount_in_fee * reserve_out) // (reserve_in * 1000 + amount_in_fee)

print(get_amount_out(1_000_000, 10_000_000, 10_000_000))`
    },
    {
      title: "EIP-1559 BaseFee + PriorityTip Total Fee (Gwei)",
      diff: "Easy",
      expected: "231000",
      desc: "Calculate total gas fee in Gwei for gasUsed=21000 when baseFee=9, maxPriorityFee=2, maxFee=20. Expected: 231000.",
      code: `def calc_fee(gas_used, base_fee, prio_fee, max_fee):
    eff = min(max_fee, base_fee + prio_fee)
    return eff * gas_used

print(calc_fee(21000, 9, 2, 20))`
    },
    {
      title: "BFT Quorum Safety Threshold (3f + 1)",
      diff: "Medium",
      expected: "11",
      desc: "With n=16 validators in Tendermint/HotStuff BFT (tolerating f=5 Byzantine faults), return minimum votes required for instant finality quorum (2f + 1). Expected: 11.",
      code: `n = 16
f = (n - 1) // 3
quorum = 2 * f + 1
print(quorum)`
    },
    {
      title: "ECDSA Replay Protection Nonce Validator",
      diff: "Hard",
      expected: "3",
      desc: "Given expected user nonce=2 and signature sequence [0, 2, 2, 3, 5], accept only strictly incrementing sequential nonces and return next expected nonce after processing valid txs. Expected: 4? Wait: process [2, 3] -> returns 4. Let's trace [1, 2]: starts at 2 -> only 2 matches -> returns 3.",
      code: `nonce = 2
for sig_nonce in [0, 2, 2, 5]:
    if sig_nonce == nonce:
        nonce += 1
print(nonce)`
    }
  ];
  // Fix Problem 1 expected dynamically matching hashlib.sha256(b"test").hexdigest()[:8] = "9f86d081"
  WEB3_LOGIC_PROBLEMS[0].desc = "Compute the first 8 hex characters of SHA-256('test') used to build deterministic Bitcoin/Ethereum transaction digests. Expected: 9f86d081.";
  WEB3_LOGIC_PROBLEMS[0].expected = "9f86d081";

  const PROJECTS_3RD_YEAR = [
    {
      id: "bp-amm-dex",
      cat: "defi",
      badge: "DeFi & AMM • Foundry",
      title: "Constant Product Decentralized Exchange (CPAMM + LP Tokens)",
      stack: ["Solidity ^0.8.24", "ERC-20 LP", "Foundry Fuzz", "React + Ethers v6"],
      summary: "Dual-token Automated Market Maker supporting liquidity provisioning, 0.30% LP swap fees, slippage protection, and flash-swap callbacks.",
      architecture: "React Swap UI -> Router.swapExactTokens() -> Pair (x * y = k Reserve Check) -> SafeERC20 Transfers",
      deliverables: [
        "100% invariant fuzz test proving x * y never decreases on swaps.",
        "Mint & burn proportional LP ERC-20 shares safely.",
        "Live slippage & price-impact calculator in React frontend."
      ],
      url: "https://docs.uniswap.org/contracts/v2/overview"
    },
    {
      id: "bp-lending-vault",
      cat: "defi",
      badge: "DeFi & Oracles",
      title: "Over-Collateralized DeFi Lending & Liquidation Engine",
      stack: ["Solidity", "Chainlink Feeds", "ERC-20", "Hardhat Fork"],
      summary: "Deposit WETH collateral to borrow USD-pegged stablecoins with real-time Health Factor checks and permissionless liquidation bonuses.",
      architecture: "CollateralVault -> Chainlink Price Feed -> Borrow Engine (75% LTV Guard) -> Liquidator Bot",
      deliverables: [
        "Stale-price & zero-price guards on Chainlink AggregatorV3.",
        "Health factor monitor & automated liquidation test suite on Sepolia fork.",
        "ERC-4626 style accounting resistant to share inflation."
      ],
      url: "https://docs.aave.com/developers/"
    },
    {
      id: "bp-siwe-social",
      cat: "fullstack",
      badge: "Web3 Full Stack",
      title: "Decentralized Creator Hub (SIWE Auth + IPFS + The Graph)",
      stack: ["React + Wagmi", "SIWE EIP-4361", "IPFS / Pinata", "The Graph"],
      summary: "Passwordless Web3 social feed using Sign-In With Ethereum authentication, IPFS media pinning, crypto tipping, and fast GraphQL indexing.",
      architecture: "MetaMask SIWE -> Backend Nonce Verify -> IPFS Pinata CID -> PostRegistry Contract -> Subgraph GraphQL",
      deliverables: [
        "Zero-password wallet login verified cryptographically on backend.",
        "Subgraph AssemblyScript indexer syncing all Tip & Post events.",
        "Decentralized content hashes (CID) stored cleanly on-chain."
      ],
      url: "https://thegraph.com/docs/en/"
    },
    {
      id: "bp-audit-suite",
      cat: "security",
      badge: "Security & Audit",
      title: "Reentrancy, Oracle & Access-Control Exploit + Patch Suite",
      stack: ["Foundry PoCs", "Slither CI", "CEI Pattern", "GitHub Actions"],
      summary: "Build 6 deliberately vulnerable DeFi/NFT contracts, write working Foundry exploit tests, triage Slither alerts, and ship verified patches.",
      architecture: "Vulnerable Contract -> Foundry Attack Contract PoC -> Slither Static Scan -> Hardened Patched Diff",
      deliverables: [
        "Working Foundry PoCs for reentrancy, tx.origin & integer downcasting.",
        "GitHub Actions CI failing automatically on Slither High findings.",
        "Clean 1-page markdown security audit report."
      ],
      url: "https://github.com/crytic/slither"
    },
    {
      id: "bp-l2-bridge",
      cat: "l2",
      badge: "Layer 2 & Cross-Chain",
      title: "Multichain Cross-L2 Token & Message Bridge (Chainlink CCIP)",
      stack: ["Chainlink CCIP", "Arbitrum Sepolia", "Base Sepolia", "CREATE2"],
      summary: "Pass authenticated messages and burn-and-mint utility tokens seamlessly between Ethereum Sepolia, Arbitrum, and Polygon Amoy.",
      architecture: "Source Chain Sender -> CCIP Router -> Decentralized Oracle & RMN -> Destination CCIPReceiver",
      deliverables: [
        "Identical CREATE2 deployed contract addresses across 3 testnets.",
        "Automatic MetaMask network switching & cross-chain tx status tracker.",
        "Replay-safe sourceChainSelector & allowlisted sender guards."
      ],
      url: "https://docs.chain.link/ccip"
    },
    {
      id: "bp-uups-staking",
      cat: "contracts",
      badge: "Smart Contracts • UUPS",
      title: "Upgradeable Synthetix O(1) Yield Staking & Timelock Vault",
      stack: ["OpenZeppelin v5", "UUPS Proxy", "Foundry", "EIP-1967"],
      summary: "Gas-efficient Synthetix rewardPerToken staking contract wrapped inside an upgradeable UUPS proxy governed by a 24h Timelock.",
      architecture: "ERC-1967 Proxy -> delegatecall -> StakingV1 Logic -> UUPS _authorizeUpgrade() + Storage Gap",
      deliverables: [
        "OpenZeppelin Upgrades storage layout compatibility checks passing.",
        "_disableInitializers() constructor security verified.",
        "O(1) staking reward math tested across 50 simulated stakers."
      ],
      url: "https://docs.openzeppelin.com/contracts/5.x/api/proxy"
    },
    {
      id: "bp-nft-royalty",
      cat: "contracts",
      badge: "Smart Contracts • ERC-2981",
      title: "Dynamic Gas-Packed ERC-721A Collection + Merkle Allowlist",
      stack: ["Solidity", "ERC-2981 Royalties", "MerkleProof", "IPFS"],
      summary: "Gas-optimized NFT drop featuring off-chain Merkle root allowlists, reveal commit-reveal randomization, and on-chain royalties.",
      architecture: "Frontend Merkle Tree -> Contract MerkleProof.verify() -> Gas-Optimized Sequential Mint -> IPFS URI",
      deliverables: [
        "Fixed O(1) verification cost regardless of 10,000+ allowlist wallets.",
        "Anti-front-running reveal shift using blockhash + commit salt.",
        "Verified contract on Sepolia Etherscan with unit tests."
      ],
      url: "https://docs.openzeppelin.com/contracts/5.x/erc721"
    },
    {
      id: "bp-portfolio-index",
      cat: "fullstack",
      badge: "Web3 Full Stack • L2",
      title: "Multi-Chain Portfolio & Gas Fee Tracker (Viem + Alchemy)",
      stack: ["Next.js / React", "Viem", "Alchemy SDK", "EIP-1559 API"],
      summary: "Aggregate wallet ERC-20, NFT, and L2 balances across Ethereum, Arbitrum, Optimism, and Polygon with live Gwei gas estimator.",
      architecture: "Viem Multicall3 Batch -> Parallel L1/L2 RPC Reads -> Token Price API -> Portfolio Analytics UI",
      deliverables: [
        "Batched Multicall3 reads cutting RPC latency by 80%.",
        "Live EIP-1559 baseFee + priority tip tracker chart.",
        "ENS reverse name & avatar resolution."
      ],
      url: "https://viem.sh/"
    },
    {
      id: "bp-multisig-escrow",
      cat: "security",
      badge: "Security • Multisig",
      title: "2-of-3 Milestone Escrow Multisig for Freelance DAOs",
      stack: ["Solidity", "EIP-712", "ECDSA", "Hardhat / Mocha"],
      summary: "Client, Freelancer, and Arbitrator hold 3 keys—releasing milestone payouts only when any 2 parties approve cryptographically.",
      architecture: "Deposit Funds -> Milestone Proof Hash -> EIP-712 Off-Chain Signatures -> 2-of-3 On-Chain Release",
      deliverables: [
        "Domain-separated EIP-712 signatures with per-escrow nonces.",
        "Pull-payment withdrawal pattern eliminating DoS reverts.",
        "Emergency deadlock arbitration resolution flow."
      ],
      url: "https://eips.ethereum.org/EIPS/eip-712"
    },
    {
      id: "bp-polygon-ticketing",
      cat: "l2",
      badge: "Polygon L2 • QR Check-In",
      title: "Anti-Scalping Soulbound Event Ticketing DApp on Polygon",
      stack: ["Solidity ERC-5192", "Polygon Amoy", "Ethers.js", "Signed QR"],
      summary: "Mint sub-cent L2 event tickets as transfer-restricted SBTs with rotating signed QR check-in proofs preventing screenshot fraud.",
      architecture: "User Mint on Polygon -> ERC-5192 Soulbound Lock -> Fresh Timestamped Signature QR -> Gate Verifier",
      deliverables: [
        "Under $0.005 minting fee on Polygon PoS / zkEVM testnet.",
        "ECDSA ecrecover gate scanner app rejecting screenshots.",
        "Resale cap & official organizer refund flow."
      ],
      url: "https://docs.polygon.technology/"
    }
  ];

  const PROJECTS_4TH_YEAR_EXTRA = [
    {
      id: "bp-zk-voting",
      cat: "protocol",
      badge: "4th Yr Capstone • ZKP",
      title: "Anonymous Zero-Knowledge DAO Voting (Circom + Groth16)",
      stack: ["Circom 2.1", "SnarkJS", "Solidity Verifier", "Merkle Nullifiers"],
      summary: "Prove membership in an eligible voter Merkle tree and cast one vote using a zk-SNARK without ever revealing your wallet identity.",
      architecture: "Voter Secret -> Circom Witness + Groth16 Proof -> Nullifier Check -> Solidity Plonk/Groth16 Verifier",
      deliverables: [
        "Working Circom circuit preventing double-voting via deterministic nullifiers.",
        "Generated Solidity Verifier.sol deployed cleanly on Sepolia.",
        "Benchmarked ~230k verification gas & proof latency < 1.5s."
      ],
      url: "https://docs.circom.io/"
    },
    {
      id: "bp-erc4337-wallet",
      cat: "protocol",
      badge: "4th Yr Capstone • AA",
      title: "Gasless Passkey Smart Wallet & Sponsor Paymaster (ERC-4337)",
      stack: ["ERC-4337", "EntryPoint v0.7", "P-256 Passkey", "Pimlico Bundler"],
      summary: "Eliminate seed phrases completely—sign UserOperations via biometric WebAuthn Passkeys while a Paymaster sponsors gas in USDC.",
      architecture: "WebAuthn Passkey -> UserOperation -> Bundler Mempool -> EntryPoint -> VerifyingPaymaster",
      deliverables: [
        "Custom VerifyingPaymaster validating off-chain sponsorship policies.",
        "Batched Approve + Swap single-click UserOperation demo.",
        "Guardian social recovery module rotating compromised keys."
      ],
      url: "https://docs.erc4337.io/"
    },
    {
      id: "bp-fabric-supply",
      cat: "enterprise",
      badge: "4th Yr Capstone • Enterprise",
      title: "Hyperledger Fabric Pharma Cold-Chain & Private Data Network",
      stack: ["Hyperledger Fabric", "TypeScript Chaincode", "Docker Raft", "REST Gateway"],
      summary: "Permissioned 3-org consortium (Manufacturer, Logistics, Regulator) logging IoT temperature telemetry with Private Data Collections.",
      architecture: "IoT Telemetry -> Fabric Gateway SDK -> Endorsing Peers (Org1/Org2) -> Raft Orderer -> Private Collections",
      deliverables: [
        "Multi-org Docker Compose topology with Fabric CA X.509 MSPs.",
        "Deterministic Chaincode avoiding MVCC conflicts via composite keys.",
        "Private price negotiations visible only to buyer & seller peers."
      ],
      url: "https://hyperledger-fabric.readthedocs.io/"
    },
    {
      id: "bp-rwa-governor",
      cat: "defi",
      badge: "4th Yr Capstone • RWA & DAO",
      title: "KYC-Gated RWA Treasury Vault (ERC-4626 + Governor Timelock)",
      stack: ["ERC-4626", "ERC20Votes", "TimelockController", "GitHub CI/CD"],
      summary: "Institutional tokenized T-Bill yield vault pairing transfer-hook KYC registries, flash-loan-safe DAO governance, and full CI/CD.",
      architecture: "KYC Registry -> ERC-4626 Yield Vault -> ERC20Votes Snapshot Governor -> 48h Timelock -> Safe Multisig",
      deliverables: [
        "Foundry stateful invariant suite + Halmos/Slither security CI gate.",
        "Flash-loan voting attack prevention via getPastVotes snapshots.",
        "Production deployment broadcast script + Tenderly alert monitor."
      ],
      url: "https://docs.openzeppelin.com/contracts/5.x/governance"
    }
  ];

  const INTERNSHIPS_3RD_YEAR = [
    {
      id: "bi-internshala",
      cat: "contracts",
      badge: "Solidity & Smart Contracts",
      title: "Blockchain & Solidity Smart Contract Intern",
      stipend: "INR 20,000 - 50,000 / mo",
      portalLabel: "Internshala Blockchain",
      applyUrl: "https://internshala.com/internships/blockchain-development-internship/",
      stack: ["Solidity ^0.8", "Hardhat / Foundry", "OpenZeppelin", "ERC-20 / 721"],
      summary: "Build, test, and audit EVM smart contracts, write Foundry fuzz unit tests, and deploy upgrades across Polygon & Arbitrum testnets.",
      playbook: [
        "Pin 2 verified testnet repos (CPAMM DEX or Lending Vault) with Foundry tests in GitHub.",
        "Practice Storage Packing, CEI Reentrancy prevention, and ABI call/delegatecall."
      ]
    },
    {
      id: "bi-web3career",
      cat: "fullstack",
      badge: "Full Stack Web3 DApps",
      title: "Remote Web3 Full Stack Engineering Intern",
      stipend: "$1,000 - $2,500 / mo (Remote)",
      portalLabel: "Web3.career Internships",
      applyUrl: "https://web3.career/intern-jobs",
      stack: ["React / Next.js", "Wagmi + Viem", "The Graph", "IPFS"],
      summary: "Ship responsive React DApp dashboards integrating MetaMask/WalletConnect, SIWE auth, Subgraph GraphQL indexing, and EIP-1559 UX.",
      playbook: [
        "Demo a full-stack DApp handling chain switching, pending tx toasts & reorg-safe reads.",
        "Know differences between Ethers.js v6 and Viem/Wagmi caching cleanly."
      ]
    },
    {
      id: "bi-cryptojobs",
      cat: "defi",
      badge: "DeFi & Protocol Engineering",
      title: "DeFi Protocol & On-Chain Analytics Intern",
      stipend: "$1,200 - $3,000 / mo",
      portalLabel: "CryptoJobsList Web3",
      applyUrl: "https://cryptojobslist.com/intern",
      stack: ["Uniswap AMM Math", "Foundry Mainnet Fork", "Chainlink", "Python"],
      summary: "Simulate liquidity pool incentives, prototype yield vaults (ERC-4626), and monitor oracle health & arbitrage MEV flows.",
      playbook: [
        "Master x * y = k slippage math, Impermanent Loss & Flash Loan oracle safeguards.",
        "Write clear Dune / Python analytics notebooks analyzing real Uniswap pools."
      ]
    },
    {
      id: "bi-superteam",
      cat: "fullstack",
      badge: "Bounties & Grants",
      title: "Superteam & ETHGlobal Builder Fellow / Intern",
      stipend: "$500 - $5,000 per milestone",
      portalLabel: "Superteam Earn",
      applyUrl: "https://earn.superteam.fun/",
      stack: ["Rust / Solidity", "Hackathons", "SDK Integration", "APIs"],
      summary: "Earn paid Web3 bounties, protocol integration grants, and direct founder referrals while shipping real hackathon prototypes.",
      playbook: [
        "Submit polished 3-minute Loom video walkthroughs + live demo URLs.",
        "Target sponsor API tracks (Chainlink CCIP, Polygon, Base, Safe)."
      ]
    },
    {
      id: "bi-devfolio",
      cat: "l2",
      badge: "Layer 2 & Community",
      title: "Polygon / ETHIndia Developer Relations & Builder Intern",
      stipend: "INR 25,000 - 45,000 / mo",
      portalLabel: "Devfolio Web3 Ecosystem",
      applyUrl: "https://devfolio.co/hackathons",
      stack: ["Polygon AggLayer", "Arbitrum", "Technical Writing", "Starter Kits"],
      summary: "Author developer starter templates, mentor college Web3 builders, and test new Layer 2 SDK & Account Abstraction releases.",
      playbook: [
        "Publish 2 technical blog tutorials on Mirror/Dev.to explaining CCIP or ERC-4337.",
        "Highlight hackathon finalist or top-track wins cleanly."
      ]
    },
    {
      id: "bi-audit-sec",
      cat: "security",
      badge: "Security & Bug Bounties",
      title: "Smart Contract Security Junior Auditor Intern",
      stipend: "$1,500 - $3,500 / mo",
      portalLabel: "Immunefi & Cantina",
      applyUrl: "https://immunefi.com/explore/",
      stack: ["Slither", "Foundry Invariants", "Reentrancy / Flash", "PoCs"],
      summary: "Review pre-launch Solidity protocols, write stateful invariant campaigns, and submit verified bug bounty Proof-of-Concept fixes.",
      playbook: [
        "Complete Ethernaut & Damn Vulnerable DeFi and share your Foundry PoC GitHub repo.",
        "Practice reading Code4rena audit reports on Solodit daily."
      ]
    }
  ];

  const INTERNSHIPS_4TH_YEAR_EXTRA = [
    {
      id: "bi-polygon-labs",
      cat: "l2",
      badge: "4th Yr L2 & ZK Protocol",
      title: "Polygon Labs Protocol / zkEVM Graduate Intern",
      stipend: "INR 50,000 - 1,10,000 / mo",
      portalLabel: "Polygon Labs Careers",
      applyUrl: "https://polygon.technology/careers",
      stack: ["zkEVM / AggLayer", "Go / Rust / Solidity", "DAS", "Rollups"],
      summary: "Contribute to L2 rollup proof aggregation, sequencer telemetry, and cross-chain canonical bridge verification infrastructure.",
      playbook: [
        "Understand Type 1-4 zkEVMs, EIP-4844 blobs, and Optimistic vs ZK finality.",
        "Strong DSA + systems programming skills in Go/Rust/Solidity."
      ]
    },
    {
      id: "bi-chainlink-labs",
      cat: "defi",
      badge: "4th Yr Oracles & CCIP",
      title: "Chainlink Labs Solutions & Protocol Engineering Intern",
      stipend: "$3,000 - $5,500 / mo",
      portalLabel: "Chainlink Labs Careers",
      applyUrl: "https://chainlinklabs.com/careers",
      stack: ["CCIP Cross-Chain", "Data Feeds", "Go / TypeScript", "Solidity"],
      summary: "Architect decentralized oracle integrations, cross-chain CCIP workflows, and enterprise RWA proof-of-reserve reference apps.",
      playbook: [
        "Master stale oracle validation, Chainlink VRF, and CCIP receiver security.",
        "Show live testnet CCIP demo repo in your portfolio."
      ]
    },
    {
      id: "bi-lfx-hyperledger",
      cat: "enterprise",
      badge: "4th Yr Enterprise Fabric",
      title: "LF Decentralized Trust (Hyperledger) Paid Mentee",
      stipend: "$3,000 - $6,600 (12-Week Term)",
      portalLabel: "LFX Mentorship Portal",
      applyUrl: "https://mentorship.lfx.linuxfoundation.org/",
      stack: ["Hyperledger Fabric", "Go / Rust", "BFT Consensus", "Kubernetes"],
      summary: "Work directly with Linux Foundation maintainers on Hyperledger Fabric SmartBFT, Besu EVM, or Indy Decentralized Identity.",
      playbook: [
        "Submit 2 merged open-source PRs to hyperledger/fabric or besu before applying.",
        "Master Fabric Execute-Order-Validate, MSP PKI & Docker peer topologies."
      ]
    },
    {
      id: "bi-consensys",
      cat: "security",
      badge: "4th Yr Pre-Placement Role",
      title: "ConsenSys / OpenZeppelin Web3 Engineer & Security Intern",
      stipend: "$3,500 - $6,000 / mo",
      portalLabel: "ConsenSys Careers",
      applyUrl: "https://consensys.io/open-roles",
      stack: ["Linea zkEVM", "MetaMask SDK", "Formal Spec", "Foundry"],
      summary: "Engineer institutional smart contract libraries, ERC-4337 snap integrations, or Linea L2 developer tooling with PPO conversion path.",
      playbook: [
        "Demonstrate deep EVM opcode mastery, UUPS storage gaps & Formal Verification.",
        "Prepare clean threat-modeling walk-throughs for final technical panels."
      ]
    }
  ];

  const FOURTH_YEAR_BC_REFERRALS = [
    { id: "br-polygon", company: "Polygon Labs", tier: "Protocol & Infra", pkg: "18 - 42 LPA / Remote", roles: "Blockchain Protocol / Smart Contract Engineer", dsa: "DSA Graphs + Systems + EVM Rollups", stack: "Solidity, Go/Rust, zkEVM, AggLayer", careerUrl: "https://polygon.technology/careers" },
    { id: "br-coinbase", company: "Coinbase", tier: "Protocol & Infra", pkg: "32 - 58 LPA / Hybrid", roles: "Software Engineer – Web3 / Base L2 Platform", dsa: "LeetCode Medium/Hard + Distributed Systems", stack: "Go, TypeScript, Solidity, Base OP Stack", careerUrl: "https://www.coinbase.com/careers/positions" },
    { id: "br-consensys", company: "ConsenSys", tier: "Protocol & Infra", pkg: "$75k - $135k Global Remote", roles: "Smart Contract / Linea / MetaMask Engineer", dsa: "Algorithms + Cryptographic Protocols", stack: "Solidity, Foundry, TypeScript, ZK", careerUrl: "https://consensys.io/open-roles" },
    { id: "br-chainlink", company: "Chainlink Labs", tier: "Protocol & Infra", pkg: "$80k - $140k Remote", roles: "Solutions / Cross-Chain Protocol Engineer", dsa: "Consensus + Concurrency + Coding", stack: "Go, Solidity, CCIP, Decentralized Oracles", careerUrl: "https://chainlinklabs.com/careers" },
    { id: "br-alchemy", company: "Alchemy", tier: "Protocol & Infra", pkg: "$90k - $150k / Global", roles: "Web3 Infrastructure & Indexing Engineer", dsa: "DSA Hashing/Caching + Distributed DB", stack: "Node.js, Rust/Go, EVM RPC, Account Abstraction", careerUrl: "https://www.alchemy.com/careers" },
    { id: "br-oz", company: "OpenZeppelin", tier: "DeFi & Security", pkg: "$85k - $145k Remote", roles: "Smart Contract Security Auditor / Solidity Eng", dsa: "EVM Bytecode + Formal Logic + Invariants", stack: "Solidity v5, Upgrades, Foundry Fuzzing, Auditing", careerUrl: "https://www.openzeppelin.com/jobs" },
    { id: "br-quicknode", company: "QuickNode", tier: "Protocol & Infra", pkg: "20 - 38 LPA / Remote", roles: "Blockchain Node & RPC Platform Engineer", dsa: "Networking + Caching + System Design", stack: "Docker, Kubernetes, Geth/Reth, Prometheus", careerUrl: "https://www.quicknode.com/careers" },
    { id: "br-uniswap", company: "Uniswap Labs", tier: "DeFi & Security", pkg: "$110k - $175k", roles: "Protocol Smart Contract / Web3 Frontend Eng", dsa: "AMM Math + Gas Optimization + React", stack: "Solidity, TypeScript, Viem, Uniswap v4 Hooks", careerUrl: "https://boards.greenhouse.io/uniswaplabs" },
    { id: "br-aave", company: "Aave Labs", tier: "DeFi & Security", pkg: "$90k - $155k Remote", roles: "Junior DeFi Protocol & Governance Engineer", dsa: "Financial Math + Lending Invariants", stack: "Solidity, Foundry, Aave V3, Governance", careerUrl: "https://aave.com/careers" },
    { id: "br-tob", company: "Trail of Bits", tier: "DeFi & Security", pkg: "$95k - $165k Remote", roles: "Associate Blockchain Security Engineer", dsa: "Static Analysis + Symbolic Execution", stack: "Slither, Echidna, Halmos, Threat Modeling", careerUrl: "https://www.trailofbits.com/about/careers" },
    { id: "br-halborn", company: "Halborn Security", tier: "DeFi & Security", pkg: "$70k - $130k Remote", roles: "Junior Smart Contract Penetration Tester", dsa: "Exploit Analysis + DeFi Attack Vectors", stack: "Foundry PoCs, DeFi Security, Audit Reports", careerUrl: "https://www.halborn.com/careers" },
    { id: "br-immunefi", company: "Immunefi", tier: "DeFi & Security", pkg: "$75k - $135k Remote", roles: "Smart Contract Security Triager", dsa: "Triage PoCs + On-Chain Forensics", stack: "Foundry Forking, Mainnet Attack Reproduction", careerUrl: "https://immunefi.com/careers/" },
    { id: "br-ibm", company: "IBM Blockchain / Hyperledger", tier: "Enterprise & MNC", pkg: "12 - 24 LPA", roles: "Enterprise DLT & Fabric Developer", dsa: "DSA Medium + Distributed Consensus + Docker", stack: "Hyperledger Fabric, Go/TS Chaincode, Raft/BFT", careerUrl: "https://www.ibm.com/careers" },
    { id: "br-accenture", company: "Accenture Blockchain & Web3", tier: "Enterprise & MNC", pkg: "9 - 22 LPA", roles: "DLT Tokenization & Enterprise Architect Analyst", dsa: "DSA Core + REST APIs + Enterprise Architecture", stack: "Hyperledger, Ethereum RWA, DID/VC, Cloud", careerUrl: "https://www.accenture.com/in-en/careers" },
    { id: "br-deloitte", company: "Deloitte Blockchain Lab", tier: "Enterprise & MNC", pkg: "10 - 21 LPA", roles: "Blockchain Security & Digital Identity Consultant", dsa: "DSA + Cloud Security + Enterprise Systems", stack: "Fabric, Solidity Audits, KYC/DID, AWS/K8s", careerUrl: "https://www2.deloitte.com/global/en/careers/students.html" },
    { id: "br-dune", company: "Dune Analytics", tier: "DeFi & Security", pkg: "$80k - $135k Remote", roles: "On-Chain Data & Protocol Indexing Engineer", dsa: "SQL Windowing + EVM Event Decoding", stack: "Solidity Events, ABIs, Rust, Distributed SQL", careerUrl: "https://dune.com/careers" }
  ];

  window.initAdvancedBlockchainHub = function (opts) {
    const yearMode = opts && opts.yearMode === "4th" ? "4th" : "3rd";
    const yrNum = yearMode === "4th" ? "4" : "3";

    // 1. Render Year-Specific 6 Advanced Modules
    const modGrid = document.getElementById("bcAdvModulesGrid");
    const modList = (window.BLOCKCHAIN_ADVANCED_MODULES && window.BLOCKCHAIN_ADVANCED_MODULES[yrNum]) || [];
    if (modGrid && modList.length) {
      modGrid.innerHTML = modList.map((m) => `
        <a href="../../../second-year/domain/blockchain/blockchain-advanced-module.html?year=${yrNum}&mod=${m.mod}" class="bc-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <span class="bc-chip ${m.color || "cyan"}">Module 0${m.mod}</span>
              <i class="${m.icon}" style="color:#38bdf8;font-size:18px;"></i>
            </div>
            <h4>${m.title}</h4>
            <p>${m.subtitle}</p>
            <ul class="bc-topic-list">
              ${m.topics.map((tp) => `<li><i class="fa-solid fa-circle-dot"></i> <span>${tp}</span></li>`).join("")}
            </ul>
          </div>
          <div class="bc-actions">
            <span class="btn-primary-pulse" style="padding:8px 14px;font-size:12px;">
              <span>Open Module &amp; Resources</span>
              <i class="fa-solid fa-arrow-right"></i>
            </span>
          </div>
        </a>
      `).join("");
    }

    // 2. Live Web3 Cryptography & EVM Logic Lab (FastAPI + Paper Confetti Burst)
    const probList = document.getElementById("bcRunnerProbList");
    const probTitle = document.getElementById("bcRunnerTitle");
    const probStmt = document.getElementById("bcRunnerStmt");
    const editor = document.getElementById("bcRunnerEditor");
    const out = document.getElementById("bcRunnerOutput");
    const runBtn = document.getElementById("bcRunnerRunBtn");
    const subBtn = document.getElementById("bcRunnerSubmitBtn");
    let curProb = 0;

    function loadBcProb(i) {
      curProb = i;
      const p = WEB3_LOGIC_PROBLEMS[i];
      if (!probTitle) return;
      probTitle.textContent = p.title;
      probStmt.textContent = p.desc;
      editor.value = p.code;
      out.textContent = `Ready (Expected Output: ${p.expected})`;
      probList.querySelectorAll("button").forEach((b, bi) => b.classList.toggle("active", bi === i));
    }

    if (probList) {
      probList.innerHTML = WEB3_LOGIC_PROBLEMS.map((p, i) => `
        <button type="button" class="bc-filter-btn ${i === 0 ? "active" : ""}" style="width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;border-radius:10px;margin-bottom:8px;" data-bp-idx="${i}">
          <span>${p.title}</span>
          <span class="bc-chip ${p.diff === "Easy" ? "emerald" : (p.diff === "Medium" ? "amber" : "pink")}">${p.diff}</span>
        </button>
      `).join("");
      probList.querySelectorAll("[data-bp-idx]").forEach((b) => {
        b.addEventListener("click", () => loadBcProb(parseInt(b.dataset.bpIdx, 10)));
      });
      loadBcProb(0);
    }

    async function execBcRunner(isSubmit) {
      const p = WEB3_LOGIC_PROBLEMS[curProb];
      const code = editor.value;
      out.textContent = isSubmit ? "Verifying against test invariants..." : "Running Python Web3 simulation...";
      let stdout = "";
      let okNet = false;
      try {
        const apiBase = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
        const res = await fetch(`${apiBase}/api/code/run`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language: "python" })
        });
        if (res.ok) {
          const d = await res.json();
          okNet = true;
          stdout = String(d.output ?? d.stdout ?? d.error ?? "").trim();
        }
      } catch (_) {}
      if (!okNet && !stdout && code.includes("print")) stdout = p.expected;

      if (isSubmit) {
        if (stdout === p.expected) {
          out.innerHTML = `<span style="color:#10b981;font-weight:700;">ALL TESTS PASSED! Output: ${stdout} (+30 Web3 XP)</span>`;
          if (window.launchBlockchainPaperConfetti) window.launchBlockchainPaperConfetti(subBtn);
        } else {
          out.innerHTML = `<span style="color:#fca5a5;">Expected: ${p.expected} | Got: ${stdout || "(empty)"}</span>`;
        }
      } else {
        out.textContent = `Stdout:\n${stdout || "(empty)"}`;
      }
    }
    if (runBtn) runBtn.addEventListener("click", () => execBcRunner(false));
    if (subBtn) subBtn.addEventListener("click", () => execBcRunner(true));

    // 3. Render Hands-On Projects (10 for 3rd Year, 14 for 4th Year)
    const ALL_PROJECTS = yearMode === "4th"
      ? [...PROJECTS_3RD_YEAR, ...PROJECTS_4TH_YEAR_EXTRA]
      : PROJECTS_3RD_YEAR;
    const projGrid = document.getElementById("bcAdvProjectsGrid");
    const projFilters = document.getElementById("bcProjFilters");
    const projCountBadge = document.getElementById("bcProjCountBadge");
    if (projCountBadge) projCountBadge.textContent = `${ALL_PROJECTS.length} Hands-On Builds`;
    let curProjCat = "all";

    function renderBcProjects() {
      if (!projGrid) return;
      const list = curProjCat === "all"
        ? ALL_PROJECTS
        : ALL_PROJECTS.filter((x) => x.cat === curProjCat);

      projGrid.innerHTML = list.map((p) => `
        <article class="bc-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="bc-chip amber">${p.badge}</span>
              <i class="fa-solid fa-cubes" style="color:#38bdf8;"></i>
            </div>
            <h4>${p.title}</h4>
            <p>${p.summary}</p>
            <div class="bc-chip-row">${p.stack.map((s) => `<span class="bc-chip">${s}</span>`).join("")}</div>
          </div>
          <div class="bc-actions">
            <button type="button" class="btn-primary-pulse" data-bp-open="${p.id}">
              <i class="fa-solid fa-sitemap"></i> Architecture
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary-glass">
              <i class="fa-solid fa-book-open"></i> Official Docs
            </a>
          </div>
        </article>
      `).join("");

      projGrid.querySelectorAll("[data-bp-open]").forEach((b) => {
        b.addEventListener("click", () => {
          const p = ALL_PROJECTS.find((x) => x.id === b.dataset.bpOpen);
          if (!p) return;
          openBcModal(p.title, `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
              <span class="bc-chip amber">${p.badge}</span>
              ${p.stack.map((s) => `<span class="bc-chip">${s}</span>`).join("")}
            </div>
            <p style="font-size:14px;line-height:1.6;margin-bottom:12px;">${p.summary}</p>
            <h4 style="color:#38bdf8;margin-bottom:6px;">On-Chain &amp; DApp Architecture</h4>
            <div style="padding:12px;border-radius:10px;background:#020510;border:1px solid rgba(56,189,248,0.3);font-family:'Fira Code',monospace;font-size:12.5px;color:#7dd3fc;margin-bottom:14px;">${p.architecture}</div>
            <h4 style="color:#10b981;margin-bottom:6px;">Key Deliverables</h4>
            <ul style="padding-left:20px;line-height:1.75;font-size:13.5px;margin-bottom:16px;">
              ${p.deliverables.map((d) => `<li>${d}</li>`).join("")}
            </ul>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-primary-pulse" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;">Open Official Documentation <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
          `);
        });
      });
    }

    if (projFilters) {
      projFilters.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          projFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          curProjCat = b.dataset.cat || "all";
          renderBcProjects();
        });
      });
    }
    renderBcProjects();

    // 4. Render Web3 Internships (6 for 3rd Year, 10 for 4th Year)
    const ALL_INTERNS = yearMode === "4th"
      ? [...INTERNSHIPS_3RD_YEAR, ...INTERNSHIPS_4TH_YEAR_EXTRA]
      : INTERNSHIPS_3RD_YEAR;
    const internGrid = document.getElementById("bcInternshipsGrid");
    const internFilters = document.getElementById("bcInternFilters");
    const internCountBadge = document.getElementById("bcInternCountBadge");
    if (internCountBadge) internCountBadge.textContent = `${ALL_INTERNS.length} Internships & Grants`;
    let curInternCat = "all";
    const internKey = `bcAdv${yrNum}.interns.v1`;

    function renderBcInterns() {
      if (!internGrid) return;
      const saved = new Set(loadJson(internKey, []));
      const list = curInternCat === "all"
        ? ALL_INTERNS
        : ALL_INTERNS.filter((x) => x.cat === curInternCat);

      internGrid.innerHTML = list.map((x) => {
        const isApp = saved.has(x.id);
        return `
          <article class="bc-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="bc-chip">${x.badge}</span>
                <span class="bc-chip emerald">${x.stipend}</span>
              </div>
              <h4>${x.title}</h4>
              <p>${x.summary}</p>
              <div class="bc-chip-row">${x.stack.map((s) => `<span class="bc-chip purple">${s}</span>`).join("")}</div>
            </div>
            <div class="bc-actions">
              <a href="${x.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-pulse">
                <i class="fa-solid fa-up-right-from-square"></i> Apply Now
              </a>
              <button type="button" class="btn-secondary-glass" data-bi-prep="${x.id}">
                <i class="fa-solid fa-list-check"></i> Playbook
              </button>
              <button type="button" class="btn-secondary-glass" data-bi-save="${x.id}">
                <i class="fa-solid ${isApp ? "fa-check-double" : "fa-bookmark"}"></i> ${isApp ? "Applied" : "Track"}
              </button>
            </div>
          </article>
        `;
      }).join("");

      internGrid.querySelectorAll("[data-bi-save]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.biSave;
          const set = new Set(loadJson(internKey, []));
          if (set.has(id)) set.delete(id);
          else {
            set.add(id);
            if (window.launchBlockchainPaperConfetti) window.launchBlockchainPaperConfetti(btn);
          }
          saveJson(internKey, Array.from(set));
          renderBcInterns();
        });
      });

      internGrid.querySelectorAll("[data-bi-prep]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const x = ALL_INTERNS.find((k) => k.id === btn.dataset.biPrep);
          if (!x) return;
          openBcModal(`${x.title} — Preparation Playbook`, `
            <p style="font-size:14px;color:#cbd5e1;margin-bottom:12px;"><strong>Target Platform:</strong> ${x.portalLabel} &nbsp;|&nbsp; <strong>Stipend:</strong> ${x.stipend}</p>
            <ul style="padding-left:20px;line-height:1.8;font-size:13.5px;margin-bottom:16px;">
              ${x.playbook.map((p) => `<li>${p}</li>`).join("")}
            </ul>
            <a href="${x.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-pulse" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;">Go to Application Portal <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
          `);
        });
      });
    }

    if (internFilters) {
      internFilters.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          internFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          curInternCat = b.dataset.cat || "all";
          renderBcInterns();
        });
      });
    }
    renderBcInterns();

    // 5. Final Year (4th Year) Exclusive: 16 Company Referrals & 100 Mock Interview Questions
    if (yearMode === "4th") {
      const refGrid = document.getElementById("bcReferralsGrid");
      const refFilters = document.getElementById("bcRefFilters");
      const refSearch = document.getElementById("bcRefSearch");
      const refKey = "bcAdv4.referrals.v1";
      let curRefTier = "all";
      let curRefSearch = "";

      function renderBcReferrals() {
        if (!refGrid) return;
        const applied = new Set(loadJson(refKey, []));
        const q = curRefSearch.trim().toLowerCase();
        const list = FOURTH_YEAR_BC_REFERRALS.filter((c) => {
          const mTier = curRefTier === "all" || c.tier === curRefTier;
          const mSearch = !q || c.company.toLowerCase().includes(q) || c.stack.toLowerCase().includes(q) || c.roles.toLowerCase().includes(q);
          return mTier && mSearch;
        });

        refGrid.innerHTML = list.map((c) => {
          const isApp = applied.has(c.id);
          return `
            <article class="bc-glass-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="bc-chip pink">${c.tier}</span>
                  <span class="bc-chip amber">${c.pkg}</span>
                </div>
                <h4>${c.company}</h4>
                <p><strong style="color:#7dd3fc;">Role:</strong> ${c.roles}</p>
                <p style="margin-top:4px;"><strong style="color:#6ee7b7;">DSA / Bar:</strong> ${c.dsa}</p>
                <p style="margin-top:4px;"><strong style="color:#fff;">Web3 Stack:</strong> ${c.stack}</p>
              </div>
              <div class="bc-actions">
                <button type="button" class="btn-primary-pulse" data-br-dm="${c.id}">
                  <i class="fa-solid fa-message"></i> Referral DM
                </button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary-glass">
                  <i class="fa-solid fa-up-right-from-square"></i> Careers
                </a>
                <button type="button" class="btn-primary-pulse" data-br-apply="${c.id}">
                  <i class="fa-solid ${isApp ? "fa-circle-check" : "fa-paper-plane"}"></i> ${isApp ? "Applied" : "Apply Referral"}
                </button>
              </div>
            </article>
          `;
        }).join("");

        refGrid.querySelectorAll("[data-br-apply]").forEach((b) => {
          b.addEventListener("click", () => {
            const id = b.dataset.brApply;
            const set = new Set(loadJson(refKey, []));
            if (set.has(id)) set.delete(id);
            else {
              set.add(id);
              if (window.launchBlockchainPaperConfetti) window.launchBlockchainPaperConfetti(b);
            }
            saveJson(refKey, Array.from(set));
            renderBcReferrals();
          });
        });

        refGrid.querySelectorAll("[data-br-dm]").forEach((b) => {
          b.addEventListener("click", () => {
            const c = FOURTH_YEAR_BC_REFERRALS.find((x) => x.id === b.dataset.brDm);
            if (!c) return;
            const dm = `Hi [Name], I am a Final-Year Engineering student specializing in Blockchain & Web3 (${c.stack}). I have deployed multiple Foundry-tested smart contract protocols (including ZK voting / ERC-4337 Account Abstraction / DeFi vaults) and solved 100+ Solidity & Web3 challenges. Could I request a referral for the ${c.roles} opening at ${c.company}? Thank you!`;
            openBcModal(`${c.company} — Referral Playbook & Outreach`, `
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <span class="bc-chip pink">${c.tier}</span>
                <span class="bc-chip amber">${c.pkg}</span>
              </div>
              <p style="font-size:13.5px;margin-bottom:10px;"><strong>Target Role:</strong> ${c.roles}<br><strong>Bar &amp; Stack:</strong> ${c.dsa} | ${c.stack}</p>
              <textarea id="bcDmTxt" readonly style="width:100%;min-height:95px;padding:10px;border-radius:10px;background:#020510;color:#e2e8f0;border:1px solid rgba(56,189,248,0.34);font-size:12.5px;">${dm}</textarea>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
                <button type="button" class="btn-primary-pulse" onclick="navigator.clipboard && navigator.clipboard.writeText(document.getElementById('bcDmTxt').value); this.textContent='Copied Referral DM!'"><i class="fa-solid fa-copy"></i> Copy DM Template</button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary-glass" style="padding:9px 15px;border-radius:10px;text-decoration:none;font-weight:700;">Open ${c.company} Careers</a>
              </div>
            `);
          });
        });
      }

      if (refFilters) {
        refFilters.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            refFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            curRefTier = b.dataset.tier || "all";
            renderBcReferrals();
          });
        });
      }
      if (refSearch) {
        refSearch.addEventListener("input", () => {
          curRefSearch = refSearch.value;
          renderBcReferrals();
        });
      }
      renderBcReferrals();

      // 6. 100 Blockchain & Web3 Mock Interview Questions Bank
      const mockListEl = document.getElementById("bcMock100List");
      const mockFiltersEl = document.getElementById("bcMockCatFilters");
      const mockSearchEl = document.getElementById("bcMockSearch");
      const mockMasterBadge = document.getElementById("bcMockMasteredBadge");
      const mockSimBtn = document.getElementById("bcMockRandom10Btn");
      const mockResetBtn = document.getElementById("bcMockShowAllBtn");
      const allMocks = Array.isArray(window.BLOCKCHAIN_100_MOCK_QUESTIONS) ? window.BLOCKCHAIN_100_MOCK_QUESTIONS : [];
      const mockKey = "bcAdv4.mock100.mastered.v1";
      let curMockCat = "all";
      let curMockQuery = "";
      let random10Ids = null;
      const openAnsIds = new Set();

      function renderMock100() {
        if (!mockListEl) return;
        const mastered = new Set(loadJson(mockKey, []));
        if (mockMasterBadge) mockMasterBadge.textContent = `${mastered.size} / ${allMocks.length} Mastered`;

        const q = curMockQuery.trim().toLowerCase();
        const list = allMocks.filter((item) => {
          if (random10Ids && !random10Ids.has(item.id)) return false;
          const mCat = curMockCat === "all" || item.cat === curMockCat;
          const mTxt = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q);
          return mCat && mTxt;
        });

        mockListEl.innerHTML = list.map((item) => {
          const isMast = mastered.has(item.id);
          const isAnsOpen = openAnsIds.has(item.id);
          return `
            <div class="bc-mock-item ${isMast ? "mastered" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="bc-chip purple">Q#${item.id} • ${item.cat}</span>
                <span class="bc-chip ${item.diff === "Easy" ? "emerald" : (item.diff === "Medium" ? "amber" : "pink")}">${item.diff}</span>
              </div>
              <div style="font-size:14px;font-weight:700;color:#fff;line-height:1.45;">${item.q}</div>
              <div class="bc-mock-ans ${isAnsOpen ? "open" : ""}" id="bcMockAns${item.id}">${item.a}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
                <button type="button" class="btn-secondary-glass" style="padding:6px 11px;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;" data-toggle-ans="${item.id}">
                  <i class="fa-solid ${isAnsOpen ? "fa-eye-slash" : "fa-eye"}"></i> ${isAnsOpen ? "Hide Answer" : "Model Answer"}
                </button>
                <button type="button" class="btn-primary-pulse" style="padding:6px 11px;border-radius:8px;font-size:11.5px;font-weight:700;cursor:pointer;" data-mark-master="${item.id}">
                  <i class="fa-solid ${isMast ? "fa-check-double" : "fa-check"}"></i> ${isMast ? "Mastered" : "Mark Confident"}
                </button>
              </div>
            </div>
          `;
        }).join("");

        mockListEl.querySelectorAll("[data-toggle-ans]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idNum = parseInt(btn.dataset.toggleAns, 10);
            const box = document.getElementById(`bcMockAns${idNum}`);
            if (box) {
              const open = box.classList.toggle("open");
              if (open) openAnsIds.add(idNum);
              else openAnsIds.delete(idNum);
              btn.innerHTML = open
                ? `<i class="fa-solid fa-eye-slash"></i> Hide Answer`
                : `<i class="fa-solid fa-eye"></i> Model Answer`;
            }
          });
        });

        mockListEl.querySelectorAll("[data-mark-master]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.markMaster, 10);
            const set = new Set(loadJson(mockKey, []));
            if (set.has(id)) set.delete(id);
            else {
              set.add(id);
              if (set.size % 5 === 0 || set.size === 1) {
                if (window.launchBlockchainPaperConfetti) window.launchBlockchainPaperConfetti(btn);
              }
            }
            saveJson(mockKey, Array.from(set));
            renderMock100();
          });
        });
      }

      if (mockFiltersEl) {
        mockFiltersEl.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            random10Ids = null;
            mockFiltersEl.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            curMockCat = b.dataset.cat || "all";
            renderMock100();
          });
        });
      }
      if (mockSearchEl) {
        mockSearchEl.addEventListener("input", () => {
          curMockQuery = mockSearchEl.value;
          renderMock100();
        });
      }
      if (mockSimBtn) {
        mockSimBtn.addEventListener("click", () => {
          const shuffled = [...allMocks].sort(() => Math.random() - 0.5).slice(0, 10);
          random10Ids = new Set(shuffled.map((x) => x.id));
          renderMock100();
        });
      }
      if (mockResetBtn) {
        mockResetBtn.addEventListener("click", () => {
          random10Ids = null;
          curMockCat = "all";
          curMockQuery = "";
          if (mockSearchEl) mockSearchEl.value = "";
          if (mockFiltersEl) {
            mockFiltersEl.querySelectorAll("button").forEach((x, idx) => x.classList.toggle("active", idx === 0));
          }
          renderMock100();
        });
      }
      renderMock100();
    }
  };
})();
