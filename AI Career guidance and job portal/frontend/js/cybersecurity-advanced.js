/* =====================================================================
   CYBER SECURITY 3RD & 4TH YEAR ADVANCED HUB ENGINE (cybersecurity-advanced.js)
   - Appends 6 Advanced 3rd/4th Year Cyber Security Modules (#13-#18) into
     the native modulesGrid using identical .module-card + openModuleModal UI.
   - Renders Cyber Security Internships, Real-Time Security Projects,
     Security-Aligned DSA Concept Resources + Shared 200 DSA Coding Lab &
     52-Week Quick Interview Module, and 4th-Year Security Company Referrals.
   ===================================================================== */

(function () {
  const ADVANCED_CYBER_MODULES = [
    {
      id: 13,
      num: "13",
      title: "Active Directory & Red Team Ops",
      topics: ["BloodHound Paths", "Kerberoasting", "Lateral Movement"],
      level: "3rd Year Adv",
      levelColor: "red",
      icon: "fa-network-wired",
      colorClass: "red",
      duration: "14 Hours",
      status: "not-started",
      description: "Audit enterprise Active Directory domains, map delegation abuse graphs with BloodHound, and defend against Kerberoasting and Pass-the-Hash.",
      syllabus: [
        {
          heading: "1. Active Directory Attack Paths & Enumeration",
          points: [
            "Enumerating GPOs, ACLs, Tier-0 Domain Admins, and unconstrained delegation using SharpHound / BloodHound.",
            "Understanding Kerberos TGT vs TGS tickets, AS-REP Roasting, and SPN Kerberoasting hardening."
          ]
        },
        {
          heading: "2. Lateral Movement & Blue-Team Containment",
          points: [
            "Detecting Pass-the-Hash, Overpass-the-Hash, DCSync replication abuse, and anomalous NTLM traffic.",
            "Implementing Tiered Admin Model, Protected Users security group, and LAPS."
          ]
        }
      ],
      handsOnNotes: "Trace AD privilege escalation graphs in BloodHound Community Edition and write Sigma rules detecting Event IDs 4769 (RC4 TGS) and 4662 (DCSync).",
      recommendedReading: [
        { title: "MITRE ATT&CK Credential Access (TA0006)", url: "https://attack.mitre.org/tactics/TA0006/" },
        { title: "HackTricks Active Directory Methodology", url: "https://book.hacktricks.wiki/en/windows-hardening/active-directory-methodology/" }
      ]
    },
    {
      id: 14,
      num: "14",
      title: "DevSecOps, Docker & K8s Security",
      topics: ["SAST / DAST CI/CD", "Kubernetes RBAC", "SBOM & Trivy"],
      level: "3rd Year Adv",
      levelColor: "amber",
      icon: "fa-cubes",
      colorClass: "blue",
      duration: "12 Hours",
      status: "not-started",
      description: "Embed automated security gates inside GitHub Actions pipelines, harden container runtime capabilities, and enforce Kubernetes Pod Security.",
      syllabus: [
        {
          heading: "1. Automated DevSecOps Pipelines",
          points: [
            "Running Semgrep (SAST), Trivy/Grype (Container SCA), Gitleaks (Secrets), and OWASP ZAP (DAST) in CI.",
            "Generating CycloneDX SBOM artifacts and cryptographic container signing with Sigstore Cosign."
          ]
        },
        {
          heading: "2. Container & Kubernetes Hardening",
          points: [
            "Non-root containers, readOnlyRootFilesystem, dropping Linux capabilities, and Seccomp/AppArmor profiles.",
            "Kubernetes NetworkPolicies, least-privilege RBAC Roles, and Kyverno admission control."
          ]
        }
      ],
      handsOnNotes: "Scan a vulnerable Python/FastAPI Docker image with Trivy, remediate HIGH/CRITICAL CVEs, and add a non-blocking GitHub Actions security gate.",
      recommendedReading: [
        { title: "OWASP DevSecOps Guideline", url: "https://owasp.org/www-project-devsecops-guideline/" },
        { title: "Kubernetes Security Checklist", url: "https://kubernetes.io/docs/concepts/security/overview/" }
      ]
    },
    {
      id: 15,
      num: "15",
      title: "Threat Hunting, SIEM & SOAR",
      topics: ["Sigma & YARA Rules", "SPL / KQL Hunting", "SOAR Playbooks"],
      level: "3rd/4th Year",
      levelColor: "purple",
      icon: "fa-magnifying-glass-chart",
      colorClass: "purple",
      duration: "15 Hours",
      status: "not-started",
      description: "Build proactive hypothesis-driven threat hunts across Sysmon, EDR, and cloud telemetry using Sigma rules and SOAR enrichment workflows.",
      syllabus: [
        {
          heading: "1. Detection Engineering with Sigma & YARA",
          points: [
            "Authoring portable Sigma rules for process creation anomalies (LOLBins: certutil, rundll32, mshta).",
            "Writing YARA memory/binary signatures targeting packed payloads and C2 beacons."
          ]
        },
        {
          heading: "2. SIEM Query Tuning & SOAR Response",
          points: [
            "Reducing false positives via statistical baselines, rare parent-child process trees, and threat-intel feeds.",
            "Automating IP reputation enrichment and host isolation steps inside SOAR playbooks."
          ]
        }
      ],
      handsOnNotes: "Ingest sample Sysmon EVTX logs into Wazuh or Splunk Free and write 5 detection queries mapped cleanly to MITRE ATT&CK techniques.",
      recommendedReading: [
        { title: "Sigma Generic Signature Format Docs", url: "https://sigmahq.io/" },
        { title: "YARA Documentation & Rule Writing", url: "https://yara.readthedocs.io/en/stable/" }
      ]
    },
    {
      id: 16,
      num: "16",
      title: "API Security, OAuth2 & Bug Bounty",
      topics: ["OWASP API Top 10", "JWT & OAuth2 Flaws", "SSRF / Race Bugs"],
      level: "3rd/4th Year",
      levelColor: "cyan",
      icon: "fa-bug",
      colorClass: "cyan",
      duration: "14 Hours",
      status: "not-started",
      description: "Audit REST and GraphQL APIs for BOLA/IDOR, broken object property authorization, JWT key confusion, and OAuth2 redirect bypasses.",
      syllabus: [
        {
          heading: "1. OWASP API Top 10 & Auth Protocols",
          points: [
            "Broken Object Level Authorization (BOLA), Broken Function Level Authorization, and Mass Assignment.",
            "Auditing OAuth2 PKCE flows, state/CSRF parameters, and JWT `alg=none` / `kid` header injection."
          ]
        },
        {
          heading: "2. Modern Bug Bounty Methodology",
          points: [
            "Testing SSRF to cloud IMDSv1, single-packet race conditions on coupon/payment endpoints, and writing crisp CVSS reports."
          ]
        }
      ],
      handsOnNotes: "Complete PortSwigger Web Security Academy labs on JWT attacks, OAuth2 authentication, and API testing with Burp Suite.",
      recommendedReading: [
        { title: "OWASP API Security Top 10", url: "https://owasp.org/API-Security/" },
        { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" }
      ]
    },
    {
      id: 17,
      num: "17",
      title: "Reverse Engineering & Binary Exploit",
      topics: ["Ghidra / ELF Disasm", "Stack & ROP Basics", "GDB / Dynamic Trace"],
      level: "4th Year Adv",
      levelColor: "red",
      icon: "fa-microchip",
      colorClass: "amber",
      duration: "16 Hours",
      status: "not-started",
      description: "Analyze compiled C/C++ ELF/PE binaries using Ghidra and GDB to understand stack frames, heap corruption, ASLR/NX, and defensive compiler flags.",
      syllabus: [
        {
          heading: "1. Static Disassembly & Control Flow",
          points: [
            "Reading x86-64 System V ABI calling conventions, stack frame prologues, and decompiled C pseudocode in Ghidra.",
            "Identifying unsafe functions (`strcpy`, `gets`, `sprintf`), format string leaks, and integer overflows."
          ]
        },
        {
          heading: "2. Mitigations & Modern Hardening",
          points: [
            "How DEP/NX, ASLR, PIE, Stack Canaries, and RELRO stop memory corruption exploits."
          ]
        }
      ],
      handsOnNotes: "Solve 10 pwn/reversing challenges on pwn.college or PicoCTF and verify mitigations using `checksec`.",
      recommendedReading: [
        { title: "pwn.college Free Binary Security", url: "https://pwn.college/" },
        { title: "NSA Ghidra Cheat Sheet & Docs", url: "https://ghidra-sre.org/" }
      ]
    },
    {
      id: 18,
      num: "18",
      title: "Zero Trust Cloud IAM & IR Playbooks",
      topics: ["AWS/Azure IAM Policy", "KMS & Secrets Vault", "Cloud Incident IR"],
      level: "4th Year Adv",
      levelColor: "green",
      icon: "fa-cloud-bolt",
      colorClass: "green",
      duration: "12 Hours",
      status: "not-started",
      description: "Architect least-privilege cloud IAM boundaries, manage short-lived OIDC/STS credentials, and contain compromised IAM keys in real time.",
      syllabus: [
        {
          heading: "1. IAM Policy Engineering & Zero Trust",
          points: [
            "Permission boundaries, SCPs, confused-deputy prevention (`aws:SourceArn`), and IMDSv2 enforcement.",
            "Secret rotation via HashiCorp Vault / KMS envelope encryption."
          ]
        },
        {
          heading: "2. Cloud Breach Containment Playbooks",
          points: [
            "Revoking active STS sessions, snapshotting compromised EC2 EBS volumes for forensics, and analyzing CloudTrail IOCs."
          ]
        }
      ],
      handsOnNotes: "Build a Terraform IAM least-privilege audit checklist and trace simulated privilege escalation events in flaws.cloud scenarios.",
      recommendedReading: [
        { title: "AWS Security Incident Response Guide", url: "https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/welcome.html" },
        { title: "NIST Zero Trust Architecture (SP 800-207)", url: "https://csrc.nist.gov/publications/detail/sp/800-207/final" }
      ]
    }
  ];

  const VERIFIED_CYBER_DSA_RESOURCES = [
    {
      title: "Arrays, Bit Manipulation & XOR Ciphers",
      level: "Crypto & Packets",
      desc: "XOR stream properties, Hamming distance, sliding-window rate limiters, and packet byte-offset slicing.",
      tags: ["Bitwise XOR", "Sliding Window", "Rate Limiters"],
      links: [
        { label: "GFG Bit Magic", url: "https://www.geeksforgeeks.org/bitwise-algorithms/" },
        { label: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "Strings, Regex Parsing & Log Pattern Matching",
      level: "WAF & SIEM Signatures",
      desc: "KMP prefix tables, Rabin-Karp rolling hashes for signature scanning, IPv4/IPv6 parsers & URL sanitization.",
      tags: ["KMP / Rolling Hash", "WAF Parsing", "Two Pointers"],
      links: [
        { label: "GFG String Algos", url: "https://www.geeksforgeeks.org/string-data-structure/" },
        { label: "GFG KMP Guide", url: "https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/" }
      ]
    },
    {
      title: "Tries, Bloom Filters & Firewall Allowlists",
      level: "Network & Threat Intel",
      desc: "IP prefix radix tries (CIDR LPM routing), probabilistic Bloom filters for malicious domain blocks, and HashSets.",
      tags: ["Prefix Trie", "Bloom Filter", "O(1) IOC Lookup"],
      links: [
        { label: "GFG Trie Guide", url: "https://www.geeksforgeeks.org/trie-insert-and-search/" },
        { label: "VisuAlgo Animator", url: "https://visualgo.net/en" }
      ]
    },
    {
      title: "Graphs, Attack Trees & Network Topology",
      level: "Red/Blue Team Core",
      desc: "BFS/DFS reachability in AD attack graphs, Kahn's topological dependencies, Union-Find lateral segments & Dijkstra.",
      tags: ["Attack Graph BFS", "Union-Find DSU", "Shortest Path"],
      links: [
        { label: "GFG Graph Algorithms", url: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/" },
        { label: "NeetCode Graphs", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "Priority Heaps, Intervals & Alert Triage",
      level: "SOC & Threat Priority",
      desc: "CVSS risk Top-K priority queues, merging overlapping intrusion time windows, and monotonic alert dedup stacks.",
      tags: ["Top-K Heaps", "Merge Intervals", "Monotonic Stack"],
      links: [
        { label: "GFG Heap Guide", url: "https://www.geeksforgeeks.org/heap-data-structure/" },
        { label: "GFG Intervals", url: "https://www.geeksforgeeks.org/merging-intervals/" }
      ]
    },
    {
      title: "Dynamic Programming & RBAC Permission Trees",
      level: "Security Interview Fav",
      desc: "Memoization, edit distance for phishing domain similarity (typosquatting), and recursive ACL inheritance trees.",
      tags: ["Edit Distance", "Tree ACL", "DP Memoization"],
      links: [
        { label: "GFG Dynamic Prog", url: "https://www.geeksforgeeks.org/dynamic-programming/" },
        { label: "Complete DSA Track", url: "https://www.geeksforgeeks.org/dsa-tutorial-learn-data-structures-and-algorithms/" }
      ]
    }
  ];

  const REALTIME_CYBER_PROJECTS = [
    {
      id: "siem-wazuh-pipeline",
      category: "soc",
      title: "Real-Time SIEM Log Ingestion & Sigma Alert Engine",
      badge: "SOC & SIEM",
      stack: ["Python", "Wazuh / Elastic", "Sigma Rules", "FastAPI", "WebSockets"],
      summary: "Streams SSH/auth/Sysmon logs, evaluates Sigma YAML rules in real time, and triggers prioritized SOC incident alerts.",
      architecture: "Sysmon/Linux Auditd -> Log Collector -> Sigma Rule Evaluator -> Redis Incident Queue -> SOC Live Alert UI",
      metrics: ["50+ mapped MITRE ATT&CK rules", "Sub-2s brute-force correlation", "Automated JSON IOC report export"],
      url: "https://documentation.wazuh.com/"
    },
    {
      id: "owasp-api-dast",
      category: "appsec",
      title: "Automated OWASP API & Web Vulnerability Scanner",
      badge: "AppSec DAST",
      stack: ["Python AsyncIO", "HTTPX", "JWT / OAuth Auditor", "CVSSv3", "React/HTML Report"],
      summary: "Scans target staging APIs for security headers, CORS misconfigs, JWT weak secrets, BOLA candidates & SQLi probes.",
      architecture: "OpenAPI Parser -> Async Probe Workers -> Payload Rule Engine -> False-Positive Verifier -> Sarif/HTML Report",
      metrics: ["SARIF CI/CD output support", "Respects rate-limits & safe scope", "OWASP API Top 10 checklist coverage"],
      url: "https://owasp.org/www-project-zap/"
    },
    {
      id: "suricata-pcap-ids",
      category: "network",
      title: "Live Network Packet Sniffer & Suricata IDS Dashboard",
      badge: "Network Defense",
      stack: ["Scapy", "Suricata", "Python", "Chart.js", "GeoIP"],
      summary: "Captures live TCP/UDP/DNS frames, detects SYN floods, port scans & DNS tunneling with interactive PCAP drilldowns.",
      architecture: "NIC / PCAP Capture -> Scapy Flow Extractor -> Entropy/SYN Detector -> Suricata EVE JSON -> Live Graph",
      metrics: ["Shannon entropy check for DNS tunneling", "SYN/ACK ratio flood detector", "Real-time top-talker IP visualization"],
      url: "https://docs.suricata.io/"
    },
    {
      id: "cloud-iam-auditor",
      category: "cloud",
      title: "Multi-Cloud IAM & S3 Zero-Trust Posture Auditor",
      badge: "Cloud Security",
      stack: ["Python Boto3", "OPA / Rego", "Terraform", "Docker", "CIS Benchmarks"],
      summary: "Inspects IAM wildcard policies, public buckets, missing MFA, and open security groups against CIS benchmarks.",
      architecture: "Cloud Metadata Snapshots -> Policy Graph Builder -> Rego CIS Rule Engine -> Risk Score & Fix Diffs",
      metrics: ["Detects transitive privilege escalation", "Auto-generates least-privilege JSON diffs", "CI Terraform pre-apply check"],
      url: "https://docs.prowler.com/"
    },
    {
      id: "yara-malware-sandbox",
      category: "soc",
      title: "Static Malware Triage & YARA Rule Hunter",
      badge: "Malware Triage",
      stack: ["Python pefile", "yara-python", "Entropy Analysis", "FastAPI", "SHA-256"],
      summary: "Extracts PE/ELF imports, section entropy, suspicious API patterns, and runs curated YARA signatures offline safely.",
      architecture: "Safe Binary Upload -> Hash + Metadata Extractor -> Section Entropy + Imports -> YARA Scanner -> Threat Card",
      metrics: ["Flags packed sections (entropy > 7.2)", "Extracts strings/IOCs without execution", "ATT&CK capability mapping"],
      url: "https://yara.readthedocs.io/en/stable/"
    },
    {
      id: "zerotrust-mtls-gateway",
      category: "appsec",
      title: "Zero-Trust mTLS Microservice Auth & Rate-Limit Proxy",
      badge: "Zero Trust",
      stack: ["Nginx / Envoy", "OpenSSL PKI", "Redis Sliding Window", "JWT", "Docker"],
      summary: "Enforces mutual TLS client certificates, short-lived signed JWT assertions, and per-tenant sliding-window throttling.",
      architecture: "Client Cert -> mTLS Proxy Terminator -> JWT Signature + Scope Check -> Redis Token Bucket -> Backend API",
      metrics: ["Automatic CRL/OCSP revocation check", "429 DDoS burst mitigation", "Immutable audit trail logs"],
      url: "https://csrc.nist.gov/publications/detail/sp/800-207/final"
    },
    {
      id: "devsecops-cicd-shield",
      category: "cloud",
      title: "Full DevSecOps GitHub Actions Hardening Blueprint",
      badge: "DevSecOps CI/CD",
      stack: ["GitHub Actions", "Semgrep", "Trivy", "Gitleaks", "Sigstore Cosign"],
      summary: "Complete reusable CI/CD workflow scanning secrets, dependencies, Python code & Docker layers before deployment.",
      architecture: "PR Push -> Gitleaks + Semgrep -> Docker Build -> Trivy CVE Gate -> Cosign Sign -> Protected Deploy",
      metrics: ["Zero plaintext secret leaks", "CycloneDX SBOM archived per build", "Fails build on Critical CVEs"],
      url: "https://trivy.dev/latest/"
    },
    {
      id: "phishing-header-analyzer",
      category: "network",
      title: "Email Header Forensics (SPF/DKIM/DMARC) & Phishing Guard",
      badge: "Blue Team",
      stack: ["Python", "DNS Resolver", "Levenshtein Similarity", "FastAPI", "HTML UI"],
      summary: "Parses raw `.eml` headers to verify SPF/DKIM alignment, hop delays, lookalike domains, and malicious URL redirects.",
      architecture: "EML Parser -> Received-Hop Trace -> SPF/DKIM DNS Check -> Lookalike Domain Scorer -> Verdict Report",
      metrics: ["Catches Punycode & typosquatting domains", "Verifies Return-Path vs From mismatch", "One-click SOC evidence summary"],
      url: "https://dmarc.org/overview/"
    }
  ];

  const CYBER_INTERNSHIPS = [
    {
      id: "crowdstrike-intern",
      category: "soc",
      company: "CrowdStrike University Recruiting",
      role: "Threat Intelligence & Falcon Engineering Intern",
      track: "EDR & Threat Intel",
      focus: "Telemetry detection engineering, malware triage, Python/Go systems & graph/string DSA interviews.",
      prepTags: ["MITRE ATT&CK", "Python / Go", "Trees & Graphs DSA"],
      applyUrl: "https://www.crowdstrike.com/en-us/careers/university-recruiting/"
    },
    {
      id: "paloalto-intern",
      category: "network",
      company: "Palo Alto Networks Early Talent",
      role: "Network & Cloud Security (Prisma / Strata) Intern",
      track: "Network & Cloud Sec",
      focus: "Next-gen firewall packet inspection, Kubernetes runtime defense, C/Python networking & DSA rounds.",
      prepTags: ["TCP/IP & TLS", "Cloud / K8s Sec", "C / Python DSA"],
      applyUrl: "https://jobs.paloaltonetworks.com/en/early-in-career/"
    },
    {
      id: "cloudflare-intern",
      category: "appsec",
      company: "Cloudflare Emerging Talent",
      role: "Security Engineering & WAF/Zero Trust Intern",
      track: "AppSec & Edge Defense",
      focus: "HTTP/TLS edge filtering, DDoS rate-limiting algorithms, Rust/Go/Python & strong DSA fundamentals.",
      prepTags: ["Zero Trust", "HTTP & TLS 1.3", "HashMaps & Bitwise"],
      applyUrl: "https://www.cloudflare.com/careers/students/"
    },
    {
      id: "microsoft-sec-intern",
      category: "cloud",
      company: "Microsoft Security & Sentinel Team",
      role: "Security Software / Cloud Defense Intern",
      track: "Cloud & SIEM",
      focus: "Azure Defender/Sentinel detections, OAuth/Entra ID hardening & 2–3 LeetCode medium DSA rounds.",
      prepTags: ["IAM & OAuth2", "KQL / SIEM", "Arrays & Graphs DSA"],
      applyUrl: "https://careers.microsoft.com/v2/global/en/universityinternship"
    },
    {
      id: "cisco-talos-intern",
      category: "network",
      company: "Cisco Security & Talos Threat Research",
      role: "Cybersecurity Engineer / Vulnerability Intern",
      track: "Network & Snort IDS",
      focus: "Snort/ClamAV signature writing, PCAP protocol dissection, router hardening & C/Python coding.",
      prepTags: ["Wireshark & Snort", "Linux Internals", "Strings & Tries DSA"],
      applyUrl: "https://www.cisco.com/c/en/us/about/careers/we-are-cisco/students-and-new-graduates.html"
    },
    {
      id: "zscaler-intern",
      category: "cloud",
      company: "Zscaler Zero Trust Engineering",
      role: "Cloud Proxy & Zero Trust Security Intern",
      track: "SASE & Zero Trust",
      focus: "SSL inspection proxy pipelines, DNS security filtering, high-throughput C/Python & DSA.",
      prepTags: ["SASE / ZTNA", "Proxy & DNS", "Heaps & Sliding Window"],
      applyUrl: "https://www.zscaler.com/careers/university-recruiting"
    },
    {
      id: "google-sec-intern",
      category: "appsec",
      company: "Google Security & Privacy Engineering",
      role: "Security Engineer / STEP & SWE Security Intern",
      track: "AppSec & Crypto",
      focus: "Web/binary vulnerability hunting, cryptographic key management & strong algorithmic DSA coding.",
      prepTags: ["OWASP & Crypto", "Threat Modeling", "Graphs & DP DSA"],
      applyUrl: "https://www.google.com/about/careers/applications/students/"
    },
    {
      id: "hackerone-bugcrowd",
      category: "appsec",
      company: "HackerOne / Bugcrowd VDP Programs",
      role: "Ethical Hacker & Bug Bounty Researcher",
      track: "Bug Bounty & VDP",
      focus: "Testing real authorized scope targets for IDOR, SSRF, XSS & API flaws while building a public portfolio.",
      prepTags: ["Burp Suite", "OWASP API Top 10", "Report Writing"],
      applyUrl: "https://www.hackerone.com/hackers/hacker101"
    }
  ];

  const FOURTH_YEAR_CYBER_REFERRALS = [
    {
      id: "ref-crowdstrike",
      company: "CrowdStrike",
      tier: "Pure-Play Cyber",
      roles: "Associate Threat Hunter, Falcon Security Engineer",
      dsaFocus: "Strings, Graphs, Tries, Concurrency + Python/Go/C++",
      secFocus: "EDR telemetry, Windows/Linux internals, MITRE ATT&CK, YARA/Sigma",
      packageFocus: "20 - 34 LPA",
      checklist: [
        "Build a Sysmon/Sigma threat-hunting repo mapped to MITRE ATT&CK",
        "Complete 150+ Medium DSA problems (Graphs, Tries, Sliding Window)",
        "Review process hollowing, DLL sideloading, and Linux auditd"
      ],
      careerUrl: "https://www.crowdstrike.com/en-us/careers/"
    },
    {
      id: "ref-paloalto",
      company: "Palo Alto Networks",
      tier: "Pure-Play Cyber",
      roles: "Associate Security Software Engineer, SOC Research Engineer",
      dsaFocus: "Bit Manipulation, Networking Data Structures, C/Python DSA",
      secFocus: "TLS 1.3 handshake, L7 firewall inspection, K8s/Cloud posture",
      packageFocus: "22 - 36 LPA",
      checklist: [
        "Explain TCP 3-way handshake, NAT, DNSSEC, and TLS certificate pinning cleanly",
        "Demonstrate a Packet Analyzer or Cloud Posture project on GitHub",
        "Solve C/Python array, pointer, and Trie lookup coding problems"
      ],
      careerUrl: "https://jobs.paloaltonetworks.com/"
    },
    {
      id: "ref-cloudflare",
      company: "Cloudflare",
      tier: "Cloud & Edge Sec",
      roles: "Security Systems Engineer, Application Security Engineer",
      dsaFocus: "Rate Limiters (Token Bucket), HashMaps, Networking Algorithms",
      secFocus: "BGP/DNSSEC, WAF bypass defense, mTLS Zero Trust, HTTP/2 & HTTP/3",
      packageFocus: "24 - 40 LPA",
      checklist: [
        "Implement a sliding-window rate limiter or proxy filter in Python/Go",
        "Understand DDoS Layer-3/4 vs Layer-7 defense strategies",
        "Walk through real OWASP Top 10 fixes with code diffs"
      ],
      careerUrl: "https://www.cloudflare.com/careers/"
    },
    {
      id: "ref-zscaler",
      company: "Zscaler",
      tier: "Pure-Play Cyber",
      roles: "Associate Software Engineer (Zero Trust), Threat Researcher",
      dsaFocus: "Sliding Window, Tries, LRU Cache, High-Throughput C/Python",
      secFocus: "ZTNA architecture, SASE proxies, SSL decryption & URL filtering",
      packageFocus: "18 - 30 LPA",
      checklist: [
        "Compare VPN perimeter security vs Zero Trust Network Access (ZTNA)",
        "Master Trie/Hash-based fast domain blocklist lookup coding tasks",
        "Practice packet flow debugging in Wireshark"
      ],
      careerUrl: "https://www.zscaler.com/careers"
    },
    {
      id: "ref-google-cloud-sec",
      company: "Google Cloud Security / Mandiant",
      tier: "MAANG Sec",
      roles: "Security Engineer, Cloud Incident Response Consultant",
      dsaFocus: "Graphs, DP, Trees, Clean Code Review under 35 mins",
      secFocus: "Threat Modeling, IAM Isolation, XSS/SSRF Root Cause, Crypto PKI",
      packageFocus: "28 - 46+ LPA",
      checklist: [
        "Practice doing live Threat Modeling on an auth + payment microservice",
        "Solve 180+ DSA questions (Graphs, DP, Intervals, Strings)",
        "Publish at least 2 detailed IR playbooks or CTF writeups"
      ],
      careerUrl: "https://www.google.com/about/careers/applications/"
    },
    {
      id: "ref-microsoft-sec",
      company: "Microsoft Security (MSRC / Defender)",
      tier: "MAANG Sec",
      roles: "Security Software Engineer, Cloud Security Engineer I",
      dsaFocus: "Trees, Graphs, HashMaps, Design Secure APIs",
      secFocus: "Active Directory Kerberos, OAuth2/JWT hardening, KQL hunting",
      packageFocus: "22 - 42 LPA",
      checklist: [
        "Understand Kerberoasting, Pass-the-Hash, and Azure Entra ID RBAC",
        "Complete LeetCode Medium Tree/Graph sets cleanly",
        "Show secure CI/CD DevSecOps integration on a repo"
      ],
      careerUrl: "https://careers.microsoft.com/"
    },
    {
      id: "ref-amazon-sec",
      company: "Amazon AWS AppSec & Cloud Security",
      tier: "MAANG Sec",
      roles: "Security Engineer I, Application Security Engineer",
      dsaFocus: "Heaps, Intervals, Strings + Amazon Leadership Principles",
      secFocus: "AWS IAM boundaries, KMS, Threat Modeling & Secure Code Review",
      packageFocus: "24 - 44 LPA",
      checklist: [
        "Spot SQLi, SSRF, IDOR, and hardcoded secrets in sample code snippets",
        "Prepare 6 Ownership/Dive Deep STAR stories",
        "Review AWS Shared Responsibility Model & IMDSv2 hardening"
      ],
      careerUrl: "https://www.amazon.jobs/en/job_categories/security"
    },
    {
      id: "ref-cisco-sec",
      company: "Cisco Security & Duo / Talos",
      tier: "Cloud & Edge Sec",
      roles: "Network Security Engineer, Product Security Engineer",
      dsaFocus: "Arrays, Strings, Subnet Math, Linked Lists & Trees",
      secFocus: "OSI layers, IPSec VPN, Snort IPS signatures, MFA WebAuthn",
      packageFocus: "16 - 28 LPA",
      checklist: [
        "Master CCNA-level routing, ACLs, VLANs, and IPSec phase 1/2",
        "Write clean Python automation scripts for log/network parsing",
        "Practice PortSwigger Authentication & Session labs"
      ],
      careerUrl: "https://jobs.cisco.com/"
    },
    {
      id: "ref-sentinelone",
      company: "SentinelOne",
      tier: "Pure-Play Cyber",
      roles: "Junior Detection Engineer, Security Software Engineer",
      dsaFocus: "Graphs, Heaps, Pattern Matching, Systems Programming",
      secFocus: "Behavioral ransomware detection, YARA, static/dynamic PE triage",
      packageFocus: "18 - 32 LPA",
      checklist: [
        "Demonstrate a static YARA / entropy malware triage tool",
        "Know differences between signature AV vs behavioral EDR hooks",
        "Solid grip on Linux process lifecycle and OS signals"
      ],
      careerUrl: "https://www.sentinelone.com/jobs/"
    },
    {
      id: "ref-flipkart-fintech-sec",
      company: "Razorpay / Flipkart InfoSec & AppSec",
      tier: "Product Sec India",
      roles: "Security Engineer I (AppSec / Product Security / SOC)",
      dsaFocus: "Arrays, HashMaps, API Logic Bugs, SQL + Python Scripting",
      secFocus: "PCI-DSS / ISO 27001, Payment IDOR/Race Conditions, Bug Bounty",
      packageFocus: "16 - 28 LPA",
      checklist: [
        "Practice finding business-logic and race-condition bugs in APIs",
        "Know PCI-DSS encryption-at-rest and tokenization principles",
        "Highlight any acknowledged CVE or VDP bug bounty hall-of-fame"
      ],
      careerUrl: "https://razorpay.com/jobs/"
    }
  ];

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function showCyberModal(title, htmlBody) {
    let overlay = document.getElementById("cyberAdvModalOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "cyberAdvModalOverlay";
      overlay.className = "cyber-adv-modal-overlay";
      overlay.innerHTML = `
        <div class="cyber-adv-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;">
            <h3 id="cyberAdvModalTitle" style="font-size:20px;color:#00e5ff;font-family:'Outfit',sans-serif;"></h3>
            <button type="button" id="cyberAdvModalClose" style="background:none;border:none;color:#fff;font-size:26px;cursor:pointer;line-height:1;">&times;</button>
          </div>
          <div id="cyberAdvModalBody"></div>
        </div>
      `;
      document.body.appendChild(overlay);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.remove("active");
      });
      overlay.querySelector("#cyberAdvModalClose").addEventListener("click", () => {
        overlay.classList.remove("active");
      });
    }
    overlay.querySelector("#cyberAdvModalTitle").textContent = title;
    overlay.querySelector("#cyberAdvModalBody").innerHTML = htmlBody;
    overlay.classList.add("active");
  }

  // Inject 6 extra 3rd/4th year Cyber Security modules cleanly into window.CYBER_DATA.modules
  function injectAdvancedModules() {
    if (!window.CYBER_DATA || !Array.isArray(window.CYBER_DATA.modules)) return;
    const existingIds = new Set(window.CYBER_DATA.modules.map((m) => m.id));
    ADVANCED_CYBER_MODULES.forEach((mod) => {
      if (!existingIds.has(mod.id)) {
        window.CYBER_DATA.modules.push(mod);
      }
    });
    const modCountBadge = document.getElementById("modulesTotalBadge");
    if (modCountBadge) {
      modCountBadge.textContent = `${window.CYBER_DATA.modules.length} Modules`;
    }
    const kpiModCount = document.getElementById("kpiModulesCount");
    if (kpiModCount) {
      kpiModCount.textContent = String(window.CYBER_DATA.modules.length);
    }
    if (typeof window.renderModules === "function") {
      window.renderModules();
    }
  }

  window.initAdvancedCyberHub = function ({ yearMode = "3rd" } = {}) {
    const isFourth = yearMode === "4th";
    const yrNum = isFourth ? "4" : "3";
    const internStoreKey = isFourth ? "cyber4th.internApplied" : "cyber3rd.internApplied";

    // Merge 6 advanced Cyber Security modules into native modules grid
    injectAdvancedModules();

    // 1. Cyber Security Internships
    const internGrid = document.getElementById("cyberInternshipsGrid");
    const internFilters = document.getElementById("cyberInternFilters");
    let currentInternCat = "all";

    function renderInternships() {
      if (!internGrid) return;
      const applied = new Set(loadJson(internStoreKey, []));
      const list = currentInternCat === "all"
        ? CYBER_INTERNSHIPS
        : CYBER_INTERNSHIPS.filter((item) => item.category === currentInternCat);

      internGrid.innerHTML = list.map((item) => {
        const isApplied = applied.has(item.id);
        return `
          <article class="cyber-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="cyber-chip green">${item.track}</span>
                <span class="cyber-chip">${isFourth ? "PPO / Final Year" : "Summer / Pre-Final"}</span>
              </div>
              <h3>${item.company}</h3>
              <div style="font-size:12.5px;color:#00e5ff;font-weight:600;margin-bottom:8px;">${item.role}</div>
              <p>${item.focus}</p>
              <div class="cyber-chip-row">
                ${item.prepTags.map((t) => `<span class="cyber-chip purple">${t}</span>`).join("")}
              </div>
            </div>
            <div class="cyber-card-btn-row">
              <a href="${item.applyUrl}" target="_blank" rel="noopener noreferrer" class="cyber-btn-glow">
                <i class="fa-solid fa-up-right-from-square"></i> Official Portal
              </a>
              <button type="button" class="cyber-btn-outline ${isApplied ? "saved" : ""}" data-apply-intern="${item.id}">
                <i class="fa-solid ${isApplied ? "fa-check-double" : "fa-bookmark"}"></i>
                ${isApplied ? "Tracked / Applied" : "Track Application"}
              </button>
            </div>
          </article>
        `;
      }).join("");

      internGrid.querySelectorAll("[data-apply-intern]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-apply-intern");
          const set = new Set(loadJson(internStoreKey, []));
          if (set.has(id)) set.delete(id);
          else set.add(id);
          saveJson(internStoreKey, Array.from(set));
          renderInternships();
        });
      });
    }

    if (internFilters) {
      internFilters.querySelectorAll(".cyber-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          internFilters.querySelectorAll(".cyber-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentInternCat = btn.getAttribute("data-cat") || "all";
          renderInternships();
        });
      });
    }
    renderInternships();

    // 2. Real-Time Cyber Security Projects
    const projGrid = document.getElementById("cyberProjectsGrid");
    const projFilters = document.getElementById("cyberProjectFilters");
    let currentProjCat = "all";

    function renderProjects() {
      if (!projGrid) return;
      const list = currentProjCat === "all"
        ? REALTIME_CYBER_PROJECTS
        : REALTIME_CYBER_PROJECTS.filter((p) => p.category === currentProjCat);

      projGrid.innerHTML = list.map((p) => `
        <article class="cyber-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="cyber-chip pink">${p.badge}</span>
              <i class="fa-solid fa-shield-halved" style="color:#00e5ff;"></i>
            </div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="cyber-chip-row">
              ${p.stack.map((s) => `<span class="cyber-chip">${s}</span>`).join("")}
            </div>
          </div>
          <div class="cyber-card-btn-row">
            <button type="button" class="cyber-btn-glow" data-proj-id="${p.id}">
              <i class="fa-solid fa-sitemap"></i> View Playbook
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="cyber-btn-outline">
              <i class="fa-solid fa-book-open"></i> Official Docs
            </a>
          </div>
        </article>
      `).join("");

      projGrid.querySelectorAll("[data-proj-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const proj = REALTIME_CYBER_PROJECTS.find((x) => x.id === btn.getAttribute("data-proj-id"));
          if (!proj) return;
          showCyberModal(proj.title, `
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
              <span class="cyber-chip pink">${proj.badge}</span>
              ${proj.stack.map((s) => `<span class="cyber-chip">${s}</span>`).join("")}
            </div>
            <p style="font-size:14px;line-height:1.6;color:#cbd5e1;margin-bottom:14px;">${proj.summary}</p>
            <h4 style="color:#00e5ff;font-size:13.5px;margin-bottom:6px;">Security Pipeline Architecture</h4>
            <div class="cyber-code-pill">${proj.architecture}</div>
            <h4 style="color:#10b981;font-size:13.5px;margin:14px 0 8px;">Verification &amp; Engineering Milestones</h4>
            <ul style="padding-left:18px;font-size:13.5px;line-height:1.7;color:#e2e8f0;margin-bottom:16px;">
              ${proj.metrics.map((m) => `<li>${m}</li>`).join("")}
            </ul>
            <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="cyber-btn-glow">
              <i class="fa-solid fa-up-right-from-square"></i> Open Security Documentation
            </a>
          `);
        });
      });
    }

    if (projFilters) {
      projFilters.querySelectorAll(".cyber-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          projFilters.querySelectorAll(".cyber-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentProjCat = btn.getAttribute("data-cat") || "all";
          renderProjects();
        });
      });
    }
    renderProjects();

    // 3. DSA Concept Resources + Shared 200-Question Coding Lab & 52-Week Quick Interview Module
    const dsaConceptHost = document.getElementById("cyberDsaConceptsGrid");
    if (dsaConceptHost) {
      dsaConceptHost.innerHTML = VERIFIED_CYBER_DSA_RESOURCES.map((item) => `
        <article class="cyber-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="cyber-chip purple">${item.level}</span>
              <i class="fa-solid fa-code-branch" style="color:#00e5ff;"></i>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="cyber-chip-row">${item.tags.map((t) => `<span class="cyber-chip">${t}</span>`).join("")}</div>
          </div>
          <div class="cyber-card-btn-row">
            ${item.links.map((lk, idx) => `
              <a href="${lk.url}" target="_blank" rel="noopener noreferrer" class="${idx === 0 ? "cyber-btn-glow" : "cyber-btn-outline"}">
                <i class="fa-solid fa-up-right-from-square"></i> ${lk.label}
              </a>
            `).join("")}
          </div>
        </article>
      `).join("");
    }

    const labHost = document.getElementById("cyberDsaLabContainer");
    if (labHost) {
      const dsaSolved = loadJson("dsa200.solved.v1", []);
      const wkScores = loadJson("dsaWeekly52.scores.v1", {});
      const solvedCount = Array.isArray(dsaSolved) ? dsaSolved.length : 0;
      const wkDoneCount = wkScores && typeof wkScores === "object" ? Object.keys(wkScores).length : 0;
      const dsaUrl = `../../../coding-practice/dsa-practice-lab.html?year=${yrNum}&domain=cybersecurity`;
      const wkUrl = `../../../coding-practice/quick-dsa-weekly.html?year=${yrNum}&domain=cybersecurity`;

      labHost.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <h3 style="font-family:'Outfit',sans-serif;font-size:18.5px;color:#fff;margin-bottom:4px;">
              <i class="fa-solid fa-layer-group" style="color:#00e5ff;margin-right:8px;"></i>DSA Practice Lab &amp; 52-Week Quick Interview Preparation
            </h3>
            <p style="font-size:13px;color:#94a3b8;">Practice 200 topic-wise DSA coding problems in the live backend editor and drill 52 weeks (2,600 unique non-repeating questions) for security engineering placements.</p>
          </div>
          <span class="cyber-chip green">2 Interactive Modules • Real Backend Runner</span>
        </div>

        <div class="cyber-dsa-modules-grid">
          <article class="cyber-dsa-module-card" id="cyberModuleDsaLab" onclick="window.location.href='${dsaUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="cyber-chip"><i class="fa-solid fa-terminal"></i> 200 Coding Qns</span>
                <span class="cyber-chip green">${solvedCount}/200 Solved</span>
              </div>
              <h3 style="font-size:18.5px;color:#fff;margin-bottom:8px;">DSA Practice Lab (Coding Practices)</h3>
              <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
                Solve 200 curated interview coding problems across 10 core topics with Topic-Wise sorting, Python/Java/C execution on FastAPI backend, and test-case grading.
              </p>
              <div class="cyber-chip-row">
                <span class="cyber-chip purple">10 Topics × 20 Qns</span>
                <span class="cyber-chip">Backend Run &amp; Submit</span>
                <span class="cyber-chip amber">Test Case Verification</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(56,189,248,0.18);">
              <span style="font-size:12px;color:#67e8f9;font-weight:600;">Open DSA Practice Lab (200)</span>
              <a href="${dsaUrl}" onclick="event.stopPropagation()" class="cyber-btn-glow" style="padding:8px 14px;">
                <i class="fa-solid fa-arrow-right"></i> Launch Lab
              </a>
            </div>
          </article>

          <article class="cyber-dsa-module-card weekly" id="cyberModuleQuickInterview" onclick="window.location.href='${wkUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="cyber-chip purple"><i class="fa-solid fa-bolt"></i> 52 Weeks × 50 Qns</span>
                <span class="cyber-chip amber">${wkDoneCount}/52 Weeks Practiced</span>
              </div>
              <h3 style="font-size:18.5px;color:#fff;margin-bottom:8px;">Quick Interview Preparation (52 Weeks)</h3>
              <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
                Train across 52 weekly sets of 50 strictly non-repeating DSA &amp; Technical Interview questions (2,600 unique questions total) with instant scoring and explanations.
              </p>
              <div class="cyber-chip-row">
                <span class="cyber-chip purple">52 Weekly Sets</span>
                <span class="cyber-chip green">50 Qns / Week</span>
                <span class="cyber-chip">2,600 Unique Questions</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(168,85,247,0.22);">
              <span style="font-size:12px;color:#ddd6fe;font-weight:600;">Open 52-Week Interview Prep</span>
              <a href="${wkUrl}" onclick="event.stopPropagation()" class="cyber-btn-glow" style="padding:8px 14px;background:linear-gradient(135deg,#8b5cf6,#ec4899);">
                <i class="fa-solid fa-arrow-right"></i> Open 52 Weeks
              </a>
            </div>
          </article>
        </div>
      `;
    }

    // 4. 4th Year Extra: Cyber Security Company Referrals & Placement Hub
    if (isFourth) {
      const refGrid = document.getElementById("cyberReferralsGrid");
      const refFilters = document.getElementById("cyberReferralFilters");
      const refSearch = document.getElementById("cyberReferralSearch");
      let currentTier = "all";
      let searchText = "";

      function renderReferrals() {
        if (!refGrid) return;
        const savedRefs = new Set(loadJson("cyber4th.referrals", []));
        const list = FOURTH_YEAR_CYBER_REFERRALS.filter((c) => {
          const matchTier = currentTier === "all" || c.tier === currentTier;
          const q = searchText.trim().toLowerCase();
          const matchText = !q ||
            c.company.toLowerCase().includes(q) ||
            c.roles.toLowerCase().includes(q) ||
            c.secFocus.toLowerCase().includes(q);
          return matchTier && matchText;
        });

        refGrid.innerHTML = list.map((c) => {
          const isSaved = savedRefs.has(c.id);
          return `
            <article class="cyber-glass-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="cyber-chip pink">${c.tier}</span>
                  <span class="cyber-chip amber">${c.packageFocus}</span>
                </div>
                <h3>${c.company}</h3>
                <div style="font-size:12.5px;color:#00e5ff;font-weight:600;margin-bottom:8px;">${c.roles}</div>
                <p><strong style="color:#e2e8f0;">DSA Bar:</strong> ${c.dsaFocus}</p>
                <p style="margin-top:4px;"><strong style="color:#e2e8f0;">Security Depth:</strong> ${c.secFocus}</p>
              </div>
              <div class="cyber-card-btn-row">
                <button type="button" class="cyber-btn-glow" data-ref-prep="${c.id}">
                  <i class="fa-solid fa-list-check"></i> Referral Prep
                </button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="cyber-btn-outline">
                  <i class="fa-solid fa-up-right-from-square"></i> Careers
                </a>
                <button type="button" class="cyber-btn-outline ${isSaved ? "saved" : ""}" data-ref-save="${c.id}">
                  <i class="fa-solid ${isSaved ? "fa-check" : "fa-paper-plane"}"></i> ${isSaved ? "Target Saved" : "Save Target"}
                </button>
              </div>
            </article>
          `;
        }).join("");

        refGrid.querySelectorAll("[data-ref-save]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-ref-save");
            const set = new Set(loadJson("cyber4th.referrals", []));
            if (set.has(id)) set.delete(id);
            else set.add(id);
            saveJson("cyber4th.referrals", Array.from(set));
            renderReferrals();
          });
        });

        refGrid.querySelectorAll("[data-ref-prep]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const c = FOURTH_YEAR_CYBER_REFERRALS.find((x) => x.id === btn.getAttribute("data-ref-prep"));
            if (!c) return;
            showCyberModal(`${c.company} — Security Referral Playbook`, `
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                <span class="cyber-chip pink">${c.tier}</span>
                <span class="cyber-chip amber">${c.packageFocus}</span>
                <span class="cyber-chip green">${c.roles}</span>
              </div>
              <p style="font-size:13.5px;color:#cbd5e1;margin-bottom:10px;"><strong>DSA Interview Focus:</strong> ${c.dsaFocus}</p>
              <p style="font-size:13.5px;color:#cbd5e1;margin-bottom:14px;"><strong>Security Round Focus:</strong> ${c.secFocus}</p>
              <h4 style="color:#00e5ff;font-size:14px;margin-bottom:8px;">Checklist Before Requesting a Referral</h4>
              <ul style="padding-left:18px;font-size:13.5px;line-height:1.7;color:#e2e8f0;margin-bottom:18px;">
                ${c.checklist.map((item) => `<li>${item}</li>`).join("")}
              </ul>
              <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="cyber-btn-glow">
                <i class="fa-solid fa-up-right-from-square"></i> Open ${c.company} Jobs Portal
              </a>
            `);
          });
        });
      }

      if (refFilters) {
        refFilters.querySelectorAll(".cyber-filter-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            refFilters.querySelectorAll(".cyber-filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentTier = btn.getAttribute("data-tier") || "all";
            renderReferrals();
          });
        });
      }

      if (refSearch) {
        refSearch.addEventListener("input", () => {
          searchText = refSearch.value;
          renderReferrals();
        });
      }
      renderReferrals();
    }
  };
})();
