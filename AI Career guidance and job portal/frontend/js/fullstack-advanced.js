/* =====================================================================
   ADVANCED FULL STACK HUB ENGINE (3RD & 4TH YEAR)
   Floating Particles + Real-Time Projects + DSA Concepts & Live Lab +
   Internships Tracker + 4th Year Company Referrals Showcase
   ===================================================================== */

(function () {
  const API_BASE =
    window.location.port === "8000"
      ? window.location.origin
      : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
          ? "http://127.0.0.1:8000"
          : "https://ai-career-guidance-and-job-portal-1.onrender.com");

  const VERIFIED_DSA_RESOURCES = [
    {
      title: "Arrays, Hashing & Sliding Window",
      level: "Core Pattern",
      desc: "Prefix sums, Kadane's algorithm, Two Pointers, HashMap frequency tables & window shrinking.",
      tags: ["O(n) Patterns", "Two Pointers", "Top Interview"],
      links: [
        { label: "GFG Array Guide", url: "https://www.geeksforgeeks.org/array-data-structure/" },
        { label: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "Linked Lists, Stacks & Monotonic Queues",
      level: "Linear Structures",
      desc: "Fast/slow pointers, cycle detection, LRU Cache (DLL + Map), Next Greater Element & expression parsing.",
      tags: ["Floyd Cycle", "LRU Cache", "Monotonic Stack"],
      links: [
        { label: "GFG Linked List Guide", url: "https://www.geeksforgeeks.org/linked-list-data-structure/" },
        { label: "VisuAlgo Animator", url: "https://visualgo.net/en" }
      ]
    },
    {
      title: "Trees, BST, Tries & Priority Heaps",
      level: "Hierarchical DSA",
      desc: "DFS/BFS level-order traversals, LCA, Trie prefix autocomplete & Top-K heap streaming.",
      tags: ["BFS / DFS", "BST Validation", "Min/Max Heap"],
      links: [
        { label: "GFG Binary Trees", url: "https://www.geeksforgeeks.org/binary-tree-data-structure/" },
        { label: "VisuAlgo Tree Sim", url: "https://visualgo.net/en" }
      ]
    },
    {
      title: "Graphs, Topological Sort & Shortest Path",
      level: "Product Company Fav",
      desc: "Adjacency lists, grid flood-fill islands, Kahn's cycle check, Dijkstra & Union-Find DSU.",
      tags: ["BFS Islands", "Dijkstra", "Union-Find"],
      links: [
        { label: "GFG Graph Algorithms", url: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/" },
        { label: "NeetCode Graphs", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "Dynamic Programming & Backtracking",
      level: "Placement Decider",
      desc: "Memoization vs tabulation, 0/1 Knapsack, Coin Change, LIS, LCS & N-Queens recursion trees.",
      tags: ["Memoization", "Tabulation", "Knapsack / LIS"],
      links: [
        { label: "GFG Dynamic Prog", url: "https://www.geeksforgeeks.org/dynamic-programming/" },
        { label: "Complete DSA Track", url: "https://www.geeksforgeeks.org/dsa-tutorial-learn-data-structures-and-algorithms/" }
      ]
    },
    {
      title: "Full Stack System Design + DSA",
      level: "SDE-1 Interviews",
      desc: "API rate limiters (Sliding Window + Redis), caching LRU/LFU, consistent hashing & DB indexing B-Trees.",
      tags: ["Rate Limiter", "B+Tree Index", "Redis Cache"],
      links: [
        { label: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" },
        { label: "GFG DSA Compendium", url: "https://www.geeksforgeeks.org/dsa-tutorial-learn-data-structures-and-algorithms/" }
      ]
    }
  ];

  const REAL_TIME_PROJECTS = [
    {
      id: "collab-ide",
      category: "realtime",
      title: "Real-Time Collaborative Code Editor",
      badge: "WebSockets + CRDT",
      stack: ["React", "Node.js", "Socket.IO", "Redis Pub/Sub", "Monaco"],
      summary: "Multi-cursor synced coding room with room IDs, live execution output & presence cursors.",
      schema: "Rooms(id, slug, language), Snapshots(room_id, code_blob, updated_at)",
      endpoints: ["WS join-room / code-delta", "POST /api/code/run", "GET /api/rooms/:slug"],
      githubQuery: "https://education.github.com/pack"
    },
    {
      id: "ats-job-portal",
      category: "ai",
      title: "Multi-Tenant Job Portal & AI ATS Matcher",
      badge: "AI + Full Stack",
      stack: ["React", "FastAPI", "PostgreSQL", "JWT", "Docker"],
      summary: "Role-based Student/Recruiter portal scoring resumes against JDs with skill-gap feedback.",
      schema: "Users(id, role), Jobs(id, recruiter_id, skills), Applications(job_id, user_id, score)",
      endpoints: ["POST /auth/token", "POST /jobs/match-resume", "GET /applications/track"],
      githubQuery: "https://internshala.com/internships/full-stack-development-internship/"
    },
    {
      id: "ecommerce-ms",
      category: "microservices",
      title: "Event-Driven E-Commerce Microservices",
      badge: "Microservices",
      stack: ["Next.js", "Express", "MongoDB", "Kafka/Redis", "Stripe API"],
      summary: "Cart inventory reservation, idempotent checkout webhooks, and live order status SSE stream.",
      schema: "Products(sku, stock), Orders(id, state, idempotency_key), Payments(tx_id, status)",
      endpoints: ["POST /orders/checkout", "POST /webhooks/payment", "GET /orders/:id/stream"],
      githubQuery: "https://www.geeksforgeeks.org/dsa-tutorial-learn-data-structures-and-algorithms/"
    },
    {
      id: "live-gps-fleet",
      category: "realtime",
      title: "Live Delivery & Campus Shuttle GPS Tracker",
      badge: "Real-Time Geo",
      stack: ["React", "WebSockets", "Redis GEO", "Leaflet Map", "Express"],
      summary: "Streams telemetry coordinates every 2s over WebSockets with ETA distance matrix updates.",
      schema: "Vehicles(id, driver_name, active), GeoLogs(vehicle_id, lat, lng, ts)",
      endpoints: ["WS telemetry:update", "GET /fleet/nearby?lat=&lng=", "GET /trips/:id/replay"],
      githubQuery: "https://visualgo.net/en"
    },
    {
      id: "url-shortener-analytics",
      category: "microservices",
      title: "Distributed URL Shortener + Click Analytics",
      badge: "System Design",
      stack: ["FastAPI / Node", "Redis LRU", "Base62", "PostgreSQL", "Chart.js"],
      summary: "High-throughput Base62 link encoder with sliding-window rate limits and geo/device analytics.",
      schema: "Links(short_code, target_url, owner_id), ClickEvents(code, ua, ts)",
      endpoints: ["POST /api/shorten", "GET /:code (302 Cache Hit)", "GET /api/stats/:code"],
      githubQuery: "https://neetcode.io/roadmap"
    },
    {
      id: "fintech-ledger",
      category: "fintech",
      title: "Double-Entry FinTech Expense & Wallet Ledger",
      badge: "FinTech ACID",
      stack: ["TypeScript", "PostgreSQL", "Prisma", "React", "JWT"],
      summary: "ACID transactional wallet transfers with immutable debit/credit ledger entries and CSV export.",
      schema: "Accounts(id, balance_cents), LedgerEntries(tx_id, account_id, delta_cents)",
      endpoints: ["POST /wallet/transfer", "GET /ledger/statement", "GET /analytics/monthly"],
      githubQuery: "https://razorpay.com/jobs/"
    },
    {
      id: "rag-docs-ai",
      category: "ai",
      title: "Full Stack AI Docs & Syllabus Assistant (RAG)",
      badge: "AI + Vector DB",
      stack: ["React", "FastAPI", "Embeddings", "Vector Search", "Streaming SSE"],
      summary: "Upload engineering PDFs and query answers with highlighted citations over streaming SSE.",
      schema: "Documents(id, title, owner_id), Chunks(doc_id, text, embedding_vec)",
      endpoints: ["POST /docs/ingest", "POST /chat/stream", "GET /docs/sources"],
      githubQuery: "https://huggingface.co/learn/llm-course/chapter1/1"
    },
    {
      id: "devops-monitor",
      category: "microservices",
      title: "Cloud Service Uptime & Log Alerting Dashboard",
      badge: "Observability",
      stack: ["React", "Node Worker", "WebSockets", "Docker", "REST Webhooks"],
      summary: "Cron health-check probes across APIs with latency p95 graphs and instant webhook alerts.",
      schema: "Monitors(id, url, interval_s), PingLogs(monitor_id, status, latency_ms, ts)",
      endpoints: ["POST /monitors", "GET /monitors/:id/metrics", "WS alert:incident"],
      githubQuery: "https://education.github.com/pack"
    }
  ];

  const DSA_PROBLEMS = [
    {
      id: 1,
      title: "1. Two Sum (Indices)",
      difficulty: "Easy",
      topic: "Arrays & HashMap",
      prompt: "Read two lines: line 1 has space-separated integers `nums`, line 2 has integer `target`. Print two 0-based indices `i j` such that nums[i] + nums[j] == target.",
      starter: "nums = list(map(int, input().split()))\ntarget = int(input())\nseen = {}\nfor i, x in enumerate(nums):\n    if target - x in seen:\n        print(seen[target - x], i)\n        break\n    seen[x] = i\n",
      testCases: [
        { input: "2 7 11 15\n9\n", expected: "0 1" },
        { input: "3 2 4\n6\n", expected: "1 2" }
      ],
      hint: "Store each visited value -> index in a dict (`seen`). Check `target - x` in O(1) time."
    },
    {
      id: 2,
      title: "2. Maximum Subarray Sum (Kadane)",
      difficulty: "Medium",
      topic: "Arrays & Greedy",
      prompt: "Given space-separated integers on one line (at least 1 element), print the maximum contiguous subarray sum.",
      starter: "nums = list(map(int, input().split()))\nbest = cur = nums[0]\nfor x in nums[1:]:\n    cur = max(x, cur + x)\n    best = max(best, cur)\nprint(best)\n",
      testCases: [
        { input: "-2 1 -3 4 -1 2 1 -5 4\n", expected: "6" },
        { input: "5 4 -1 7 8\n", expected: "23" }
      ],
      hint: "At each element, decide whether to extend `cur + x` or start fresh at `x`."
    },
    {
      id: 3,
      title: "3. Valid Parentheses Balance",
      difficulty: "Easy",
      topic: "Stack",
      prompt: "Given a string of brackets `()[]{}`, print `VALID` if properly balanced or `INVALID` otherwise.",
      starter: "s = input().strip()\nmatch = {')': '(', ']': '[', '}': '{'}\nst = []\nok = True\nfor ch in s:\n    if ch in '([{':\n        st.append(ch)\n    elif not st or st.pop() != match.get(ch):\n        ok = False\n        break\nprint('VALID' if ok and not st else 'INVALID')\n",
      testCases: [
        { input: "({[]})\n", expected: "VALID" },
        { input: "([)]\n", expected: "INVALID" }
      ],
      hint: "Push opening brackets onto a stack and verify top matches on closing brackets."
    },
    {
      id: 4,
      title: "4. Longest Unique Substring Length",
      difficulty: "Medium",
      topic: "Sliding Window",
      prompt: "Given a string on one line, print the length of the longest substring without repeating characters.",
      starter: "s = input().strip()\nlast = {}\nleft = best = 0\nfor right, ch in enumerate(s):\n    if ch in last and last[ch] >= left:\n        left = last[ch] + 1\n    last[ch] = right\n    best = max(best, right - left + 1)\nprint(best)\n",
      testCases: [
        { input: "abcabcbb\n", expected: "3" },
        { input: "pwwkew\n", expected: "3" }
      ],
      hint: "Track each character's last index and advance `left` past duplicates."
    },
    {
      id: 5,
      title: "5. Binary Search in Sorted Array",
      difficulty: "Easy",
      topic: "Binary Search",
      prompt: "Line 1: sorted space-separated ints. Line 2: target integer. Print index of target or -1.",
      starter: "nums = list(map(int, input().split()))\nt = int(input())\nlo, hi, ans = 0, len(nums) - 1, -1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == t:\n        ans = mid; break\n    elif nums[mid] < t:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(ans)\n",
      testCases: [
        { input: "-1 0 3 5 9 12\n9\n", expected: "4" },
        { input: "-1 0 3 5 9 12\n2\n", expected: "-1" }
      ],
      hint: "Standard O(log n) two-pointer binary search on [lo, hi]."
    },
    {
      id: 6,
      title: "6. Climbing Stairs Ways (DP)",
      difficulty: "Easy",
      topic: "Dynamic Programming",
      prompt: "Given integer `n`, you can climb 1 or 2 steps at a time. Print the total distinct ways to reach top.",
      starter: "n = int(input())\na, b = 1, 1\nfor _ in range(n - 1):\n    a, b = b, a + b\nprint(b if n >= 1 else 1)\n",
      testCases: [
        { input: "5\n", expected: "8" },
        { input: "3\n", expected: "3" }
      ],
      hint: "ways(n) = ways(n-1) + ways(n-2) in O(n) time and O(1) space."
    },
    {
      id: 7,
      title: "7. Coin Change Minimum Coins",
      difficulty: "Medium",
      topic: "Dynamic Programming",
      prompt: "Line 1: coin denominations. Line 2: amount. Print minimum coins needed or -1 if impossible.",
      starter: "coins = list(map(int, input().split()))\namount = int(input())\ndp = [amount + 1] * (amount + 1)\ndp[0] = 0\nfor a in range(1, amount + 1):\n    for c in coins:\n        if a >= c:\n            dp[a] = min(dp[a], 1 + dp[a - c])\nprint(dp[amount] if dp[amount] <= amount else -1)\n",
      testCases: [
        { input: "1 2 5\n11\n", expected: "3" },
        { input: "2\n3\n", expected: "-1" }
      ],
      hint: "Bottom-up 1D DP where dp[a] = min(1 + dp[a - c]) over valid coins."
    },
    {
      id: 8,
      title: "8. Number of Connected Islands (Grid BFS)",
      difficulty: "Medium",
      topic: "Graphs BFS/DFS",
      prompt: "Line 1: rows cols. Next `rows` lines: binary strings of 0s and 1s. Print count of connected 1-islands (4-dir).",
      starter: "from collections import deque\nr, c = map(int, input().split())\ngrid = [list(input().strip()) for _ in range(r)]\ncnt = 0\nfor i in range(r):\n    for j in range(c):\n        if grid[i][j] == '1':\n            cnt += 1\n            q = deque([(i, j)])\n            grid[i][j] = '0'\n            while q:\n                x, y = q.popleft()\n                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                    nx, ny = x + dx, y + dy\n                    if 0 <= nx < r and 0 <= ny < c and grid[nx][ny] == '1':\n                        grid[nx][ny] = '0'\n                        q.append((nx, ny))\nprint(cnt)\n",
      testCases: [
        { input: "3 4\n1100\n1100\n0011\n", expected: "2" },
        { input: "2 3\n101\n010\n", expected: "3" }
      ],
      hint: "Whenever an unvisited '1' is seen, increment counter and BFS flood-fill connected neighbors."
    }
  ];

  const DSA_MCQS = [
    {
      q: "Which data structure guarantees O(1) average lookup and powers Redis/Express rate-limit caches?",
      opts: ["Binary Search Tree", "Hash Table", "Linked List", "Bubble Heap"],
      ans: 1
    },
    {
      q: "What is the tight worst-case time complexity of Merge Sort on an array of n items?",
      opts: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
      ans: 1
    },
    {
      q: "Which traversal visits nodes level-by-level and finds shortest paths in unweighted graphs?",
      opts: ["DFS", "Breadth-First Search (BFS)", "Post-order Traversal", "Topological Sort"],
      ans: 1
    },
    {
      q: "In an LRU Cache, O(1) `get` and `put` combine a HashMap with which structure?",
      opts: ["Circular Stack", "Doubly Linked List", "Min-Heap", "Trie"],
      ans: 1
    },
    {
      q: "Dynamic Programming differs from greedy algorithms because DP solves overlapping subproblems using:",
      opts: ["Random sampling", "Memoization / Optimal Substructure Table", "Depth limiting", "Bit masking only"],
      ans: 1
    }
  ];

  const INTERNSHIPS_DATA = [
    {
      title: "Internshala Full Stack Developer Roles",
      org: "Paid Student Internships (Remote & Onsite)",
      stipend: "INR 10k – 35k / mo",
      focus: "React, Node.js, Next.js, MongoDB & REST APIs",
      url: "https://internshala.com/internships/full-stack-development-internship/"
    },
    {
      title: "AICTE National Internship Portal",
      org: "Govt & Industry Virtual / Field Tracks",
      stipend: "Verified Credit + Cert",
      focus: "Web Apps, Cyber Security, Cloud & Govt Tech",
      url: "https://internship.aicte-india.org/"
    },
    {
      title: "Google Summer of Code (GSoC)",
      org: "Global Open Source Mentorship",
      stipend: "Global Paid Grant",
      focus: "Ship PRs to Real Production Open-Source Repos",
      url: "https://summerofcode.withgoogle.com/"
    },
    {
      title: "GitHub Student Developer Pack",
      org: "Developer Cloud Credits & Career Access",
      stipend: "Free Pro Dev Tools",
      focus: "Cloud Hosting, Domains, CI/CD & Portfolio Launch",
      url: "https://education.github.com/pack"
    }
  ];

  const COMPANY_REFERRALS = [
    {
      id: "zoho",
      name: "Zoho Corp",
      tier: "saas",
      role: "Member Technical Staff (Full Stack / Java / JS)",
      ctc: "6.5 – 12 LPA",
      rounds: "Aptitude + C/Java/DSA + Zoho LLD Module Design + HR",
      url: "https://www.zoho.com/careers/",
      tip: "Highlight clean MVC full-stack architecture without heavy frameworks and strong DSA problem-solving."
    },
    {
      id: "freshworks",
      name: "Freshworks",
      tier: "saas",
      role: "Software Engineer I (React + Ruby/Node)",
      ctc: "10 – 16 LPA",
      rounds: "DSA Coding (2 Med) + Frontend/API Machine Coding + HM",
      url: "https://www.freshworks.com/company/careers/",
      tip: "Showcase deployed live SaaS apps, unit tests, and strong React state/API handling."
    },
    {
      id: "chargebee",
      name: "Chargebee",
      tier: "saas",
      role: "Software Development Engineer (Full Stack)",
      ctc: "12 – 18 LPA",
      rounds: "PS/DSA Round + Distributed API Design + Culture Fit",
      url: "https://www.chargebee.com/company/careers/",
      tip: "FinTech / subscription billing projects and clean SQL schema design stand out strongly."
    },
    {
      id: "razorpay",
      name: "Razorpay",
      tier: "fintech",
      role: "SDE-1 Frontend / Backend Full Stack",
      ctc: "16 – 24 LPA",
      rounds: "Machine Coding (Payment UI / Wallet API) + DSA + System Design",
      url: "https://razorpay.com/jobs/",
      tip: "Demonstrate idempotency, rate limiting, and ACID ledger understanding in your resume."
    },
    {
      id: "amazon",
      name: "Amazon",
      tier: "faang",
      role: "SDE-1 (University / Final Year Grad)",
      ctc: "22 – 45 LPA",
      rounds: "OA (2 DSA + Workstyle) + 3 Technical (Graphs/Trees/LLD) + Bar Raiser",
      url: "https://www.amazon.jobs/en/",
      tip: "Master Trees, Graphs, DP + Amazon 16 Leadership Principles behavioral STAR stories."
    },
    {
      id: "microsoft",
      name: "Microsoft",
      tier: "faang",
      role: "Software Engineer (L59)",
      ctc: "22 – 44 LPA",
      rounds: "Codility OA + 3–4 Technical Interviews (DSA + OOD + System Design)",
      url: "https://careers.microsoft.com/v2/global/en/home.html",
      tip: "Focus on Sliding Window, Trees, Graphs, clean modular code, and GitHub proof."
    },
    {
      id: "flipkart",
      name: "Flipkart",
      tier: "faang",
      role: "SDE-1 Full Stack / E-Commerce",
      ctc: "18 – 32 LPA",
      rounds: "90-Min Machine Coding Round + PS/DSA + Design Discussion",
      url: "https://www.flipkartcareers.com/",
      tip: "Practice timed 90-minute clean modular MVC machine coding without AI help."
    },
    {
      id: "atlassian",
      name: "Atlassian",
      tier: "faang",
      role: "Grad Software Engineer (P30)",
      ctc: "24 – 48 LPA",
      rounds: "HackerRank OA + Code Design + Data Structures + Values Interview",
      url: "https://www.atlassian.com/company/careers",
      tip: "Focus on practical Rate Limiter / File System HashMap DSA designs & clean tests."
    },
    {
      id: "cognizant",
      name: "Cognizant GenC Next / Pro",
      tier: "fintech",
      role: "Full Stack Engineer (GenC Next)",
      ctc: "6.75 LPA+",
      rounds: "Coding + SQL Query Lab + Full Stack Tech & HR",
      url: "https://careers.cognizant.com/global-en/",
      tip: "Practice SQL joins, Java/Python DSA basics, and explain your React + REST project end-to-end."
    },
    {
      id: "accenture",
      name: "Accenture (AEH / ASE)",
      tier: "fintech",
      role: "Advanced Application Engineering Analyst",
      ctc: "6.5 – 11 LPA",
      rounds: "Cognitive + Coding (2 Qns) + Communication + Technical Interview",
      url: "https://www.accenture.com/in-en/careers",
      tip: "Highlight deployed cloud capstone projects and agile teamwork."
    }
  ];

  // Animated Canvas Particles
  function initFsParticles() {
    const canvas = document.getElementById("fsParticlesCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const symbols = ["</>", "{ }", "REST", "DSA", "SQL", "JWT", "BFS", "O(1)", "API"];
    const nodes = Array.from({ length: 44 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2.2 + 1.2,
      sym: i % 5 === 0 ? symbols[i % symbols.length] : null,
      color: i % 3 === 0 ? "rgba(56,189,248,0.65)" : i % 3 === 1 ? "rgba(168,85,247,0.65)" : "rgba(52,211,153,0.6)"
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (p.sym) {
          ctx.font = "600 11px Consolas, monospace";
          ctx.fillStyle = p.color;
          ctx.fillText(p.sym, p.x, p.y);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  function showFsModal(title, htmlBody) {
    let overlay = document.getElementById("fsAdvModalOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "fsAdvModalOverlay";
      overlay.className = "fs-modal-overlay";
      overlay.innerHTML = `
        <div class="fs-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h3 id="fsAdvModalTitle" style="font-size:20px;color:#38bdf8;"></h3>
            <button type="button" id="fsAdvModalClose" style="background:none;border:none;color:#fff;font-size:26px;cursor:pointer;">&times;</button>
          </div>
          <div id="fsAdvModalBody"></div>
        </div>
      `;
      document.body.appendChild(overlay);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.remove("active");
      });
      overlay.querySelector("#fsAdvModalClose").addEventListener("click", () => overlay.classList.remove("active"));
    }
    overlay.querySelector("#fsAdvModalTitle").textContent = title;
    overlay.querySelector("#fsAdvModalBody").innerHTML = htmlBody;
    overlay.classList.add("active");
  }

  window.initAdvancedFullStackHub = function ({ yearMode = "3rd" } = {}) {
    initFsParticles();
    const isFourth = yearMode === "4th";
    const storagePrefix = isFourth ? "fs4th." : "fs3rd.";

    // 1. Render DSA Concept Learning Resources
    const dsaConceptHost = document.getElementById("fsDsaConceptsGrid");
    if (dsaConceptHost) {
      dsaConceptHost.innerHTML = VERIFIED_DSA_RESOURCES.map((item, idx) => `
        <article class="fs-glass-card" style="animation-delay:${idx * 0.05}s">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="fs-chip purple">${item.level}</span>
              <i class="fa-solid fa-code-branch" style="color:#38bdf8;"></i>
            </div>
            <h3 style="font-size:17px;color:#fff;margin-bottom:6px;">${item.title}</h3>
            <p style="font-size:13px;color:#cbd5e1;line-height:1.5;margin-bottom:10px;">${item.desc}</p>
            <div class="fs-chip-row">${item.tags.map((t) => `<span class="fs-chip">${t}</span>`).join("")}</div>
          </div>
          <div class="fs-card-btn-row">
            ${item.links.map((lk, i) => `
              <a href="${lk.url}" target="_blank" rel="noopener noreferrer" class="${i === 0 ? "fs-btn-glow" : "fs-btn-outline"}">
                <i class="fa-solid fa-up-right-from-square"></i> ${lk.label}
              </a>
            `).join("")}
          </div>
        </article>
      `).join("");
    }

    // 2. Interactive DSA Modules (200-Question Coding Lab + 52-Week Quick Interview Questions)
    const labHost = document.getElementById("fsDsaLabContainer");
    if (labHost) {
      const yrNum = isFourth ? "4" : "3";
      const dsaSolved = JSON.parse(localStorage.getItem("dsa200.solved.v1") || "[]");
      const wkScores = JSON.parse(localStorage.getItem("dsaWeekly52.scores.v1") || "{}");
      const solvedCount = Array.isArray(dsaSolved) ? dsaSolved.length : 0;
      const wkDoneCount = Object.keys(wkScores || {}).length;
      const dsaUrl = `../../../coding-practice/dsa-practice-lab.html?year=${yrNum}`;
      const wkUrl = `../../../coding-practice/quick-dsa-weekly.html?year=${yrNum}`;

      labHost.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <h3 style="font-size:20px;color:#fff;margin-bottom:4px;">
              <i class="fa-solid fa-layer-group" style="color:#38bdf8;margin-right:8px;"></i>DSA Practice &amp; Weekly Interview Modules
            </h3>
            <p style="font-size:13px;color:#94a3b8;">Click any module card to launch the dedicated 200-problem topic-wise coding lab or the 52-week (2,600 unique questions) interview test suite.</p>
          </div>
          <span class="fs-chip green">2 Interactive Modules • Real-Time Scoring</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;">
          <article class="fs-glass-card" id="fsModuleDsaLab" style="cursor:pointer;border:1px solid rgba(56,189,248,0.38);" onclick="window.location.href='${dsaUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="fs-chip" style="background:rgba(56,189,248,0.16);color:#38bdf8;border-color:rgba(56,189,248,0.4);">
                  <i class="fa-solid fa-terminal"></i> 200 Coding Qns
                </span>
                <span class="fs-chip green">${solvedCount}/200 Solved</span>
              </div>
              <h3 style="font-size:20px;color:#fff;margin-bottom:8px;">DSA Practice Lab</h3>
              <p style="font-size:13.5px;color:#cbd5e1;line-height:1.55;margin-bottom:12px;">
                Solve 200 curated interview coding problems across 10 core DSA topics (20 problems/topic) with Topic-Wise tabs, sorting (#, Topic, Difficulty, Unsolved First), and live Python execution on FastAPI backend.
              </p>
              <div class="fs-chip-row" style="margin-bottom:14px;">
                <span class="fs-chip">Arrays &amp; Hashing</span>
                <span class="fs-chip">Trees &amp; BST</span>
                <span class="fs-chip">Graphs</span>
                <span class="fs-chip">Dynamic Prog</span>
                <span class="fs-chip">+6 Topics</span>
              </div>
            </div>
            <div class="fs-card-btn-row">
              <a href="${dsaUrl}" class="fs-btn-glow" onclick="event.stopPropagation()">
                <i class="fa-solid fa-code"></i> Open DSA Practice Lab &rarr;
              </a>
            </div>
          </article>

          <article class="fs-glass-card" id="fsModuleQuickWeekly" style="cursor:pointer;border:1px solid rgba(168,85,247,0.42);" onclick="window.location.href='${wkUrl}'">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="fs-chip purple">
                  <i class="fa-solid fa-bolt"></i> 52 Weeks &times; 50 Qns
                </span>
                <span class="fs-chip green">${wkDoneCount}/52 Weeks Done</span>
              </div>
              <h3 style="font-size:20px;color:#fff;margin-bottom:8px;">Quick Interview Question</h3>
              <p style="font-size:13.5px;color:#cbd5e1;line-height:1.55;margin-bottom:12px;">
                52 dedicated weekly DSA &amp; system design interview sprints &mdash; 50 unique, non-repeating questions per week (2,600 unique questions total) with timed mode, instant answers &amp; detailed explanations.
              </p>
              <div class="fs-chip-row" style="margin-bottom:14px;">
                <span class="fs-chip">52 Weeks</span>
                <span class="fs-chip">50 Qns / Week</span>
                <span class="fs-chip">Zero Repeats</span>
                <span class="fs-chip">Complexity &amp; Patterns</span>
              </div>
            </div>
            <div class="fs-card-btn-row">
              <a href="${wkUrl}" class="fs-btn-glow" style="background:linear-gradient(135deg,#8b5cf6,#ec4899);" onclick="event.stopPropagation()">
                <i class="fa-solid fa-calendar-check"></i> Open 52-Week Quick Qns &rarr;
              </a>
            </div>
          </article>
        </div>
      `;
    }

    // 3. Real-Time Projects Showcase
    const projHost = document.getElementById("fsProjectsGrid");
    const projFilterBar = document.getElementById("fsProjectsFilterBar");
    let activeProjCat = "all";

    function renderProjects() {
      if (!projHost) return;
      const list = activeProjCat === "all" ? REAL_TIME_PROJECTS : REAL_TIME_PROJECTS.filter((p) => p.category === activeProjCat);
      projHost.innerHTML = list.map((p, idx) => `
        <article class="fs-glass-card" style="animation-delay:${idx * 0.05}s">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="fs-chip green">${p.badge}</span>
              <i class="fa-solid fa-diagram-project" style="color:#a855f7;"></i>
            </div>
            <h3 style="font-size:17px;color:#fff;margin-bottom:6px;">${p.title}</h3>
            <p style="font-size:13px;color:#cbd5e1;line-height:1.5;margin-bottom:10px;">${p.summary}</p>
            <div class="fs-chip-row">${p.stack.map((s) => `<span class="fs-chip">${s}</span>`).join("")}</div>
          </div>
          <div class="fs-card-btn-row">
            <button type="button" class="fs-btn-glow fs-proj-detail" data-pid="${p.id}">
              <i class="fa-solid fa-layer-group"></i> Architecture &amp; APIs
            </button>
            <a href="${p.githubQuery}" target="_blank" rel="noopener noreferrer" class="fs-btn-outline">
              <i class="fa-solid fa-book"></i> Resources
            </a>
          </div>
        </article>
      `).join("");

      projHost.querySelectorAll(".fs-proj-detail").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pr = REAL_TIME_PROJECTS.find((x) => x.id === btn.dataset.pid);
          if (!pr) return;
          showFsModal(pr.title, `
            <p style="color:#cbd5e1;margin-bottom:14px;">${pr.summary}</p>
            <div style="padding:12px;border-radius:12px;background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.28);margin-bottom:12px;">
              <strong style="color:#38bdf8;display:block;margin-bottom:4px;">Database Schema Design</strong>
              <code style="color:#e0f2fe;font-size:12.5px;">${pr.schema}</code>
            </div>
            <div style="padding:12px;border-radius:12px;background:rgba(168,85,247,0.1);border:1px solid rgba(168,85,247,0.28);margin-bottom:14px;">
              <strong style="color:#d8b4fe;display:block;margin-bottom:6px;">Core API &amp; Real-Time Endpoints</strong>
              <ul style="padding-left:18px;margin:0;color:#e2e8f0;font-size:13px;">
                ${pr.endpoints.map((ep) => `<li style="margin:4px 0;"><code>${ep}</code></li>`).join("")}
              </ul>
            </div>
            <div class="fs-chip-row">${pr.stack.map((s) => `<span class="fs-chip">${s}</span>`).join("")}</div>
          `);
        });
      });
    }

    if (projFilterBar) {
      projFilterBar.querySelectorAll(".fs-filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          projFilterBar.querySelectorAll(".fs-filter-pill").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          activeProjCat = btn.dataset.cat;
          renderProjects();
        });
      });
    }
    renderProjects();

    // 4. Internships Grid + Saved Tracker (3rd & 4th Year)
    const internHost = document.getElementById("fsInternshipsGrid");
    if (internHost) {
      const savedInt = new Set(JSON.parse(localStorage.getItem(storagePrefix + "internApplied") || "[]"));
      function renderInterns() {
        internHost.innerHTML = INTERNSHIPS_DATA.map((it, idx) => {
          const isApplied = savedInt.has(it.title);
          return `
            <article class="fs-glass-card" style="animation-delay:${idx * 0.05}s">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span class="fs-chip amber">${it.stipend}</span>
                  <span class="fs-chip ${isApplied ? "green" : ""}">${isApplied ? "Applied" : "Open Track"}</span>
                </div>
                <h3 style="font-size:17px;color:#fff;margin-bottom:6px;">${it.title}</h3>
                <p style="font-size:12.5px;color:#94a3b8;margin-bottom:6px;">${it.org}</p>
                <p style="font-size:13px;color:#cbd5e1;line-height:1.5;">Focus: ${it.focus}</p>
              </div>
              <div class="fs-card-btn-row">
                <a href="${it.url}" target="_blank" rel="noopener noreferrer" class="fs-btn-glow">
                  <i class="fa-solid fa-up-right-from-square"></i> Apply Portal
                </a>
                <button type="button" class="fs-btn-outline fs-int-track" data-name="${it.title}">
                  <i class="fa-solid ${isApplied ? "fa-check-circle" : "fa-bookmark"}"></i> ${isApplied ? "Tracked" : "Mark Applied"}
                </button>
              </div>
            </article>
          `;
        }).join("");

        internHost.querySelectorAll(".fs-int-track").forEach((btn) => {
          btn.addEventListener("click", () => {
            const nm = btn.dataset.name;
            if (savedInt.has(nm)) savedInt.delete(nm);
            else savedInt.add(nm);
            localStorage.setItem(storagePrefix + "internApplied", JSON.stringify([...savedInt]));
            renderInterns();
          });
        });
      }
      renderInterns();
    }

    // 5. FINAL YEAR EXCLUSIVE: Company Referrals & Placement Hub
    const refHost = document.getElementById("fsReferralsGrid");
    const refFilterBar = document.getElementById("fsReferralsFilterBar");
    if (isFourth && refHost) {
      let activeTier = "all";
      const refStatusMap = JSON.parse(localStorage.getItem(storagePrefix + "referrals") || "{}");

      function renderReferrals() {
        const list = activeTier === "all" ? COMPANY_REFERRALS : COMPANY_REFERRALS.filter((c) => c.tier === activeTier);
        refHost.innerHTML = list.map((comp, idx) => {
          const status = refStatusMap[comp.id] || "Target Ready";
          return `
            <article class="fs-glass-card" style="animation-delay:${idx * 0.04}s">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span class="fs-chip amber">${comp.ctc}</span>
                  <span class="fs-chip ${status === "Referred" ? "green" : "purple"}">${status}</span>
                </div>
                <h3 style="font-size:18px;color:#fff;margin-bottom:4px;">${comp.name}</h3>
                <p style="font-size:13px;color:#7dd3fc;font-weight:600;margin-bottom:6px;">${comp.role}</p>
                <p style="font-size:12.5px;color:#cbd5e1;line-height:1.45;margin-bottom:6px;"><strong>Rounds:</strong> ${comp.rounds}</p>
                <p style="font-size:12px;color:#94a3b8;"><strong>Referral Tip:</strong> ${comp.tip}</p>
              </div>
              <div class="fs-card-btn-row">
                <button type="button" class="fs-btn-glow fs-ref-pitch" data-cid="${comp.id}">
                  <i class="fa-solid fa-paper-plane"></i> Refer Me / Pitch
                </button>
                <a href="${comp.url}" target="_blank" rel="noopener noreferrer" class="fs-btn-outline">
                  <i class="fa-solid fa-building"></i> Careers
                </a>
              </div>
            </article>
          `;
        }).join("");

        refHost.querySelectorAll(".fs-ref-pitch").forEach((btn) => {
          btn.addEventListener("click", () => {
            const comp = COMPANY_REFERRALS.find((x) => x.id === btn.dataset.cid);
            if (!comp) return;
            const solvedCount = JSON.parse(localStorage.getItem(storagePrefix + "dsaSolved") || "[]").length;
            const defaultPitch =
              `Hi [Employee Name],\n\n` +
              `I am a final-year Engineering student specializing in Full Stack Development (React, Node.js/FastAPI, SQL/Redis). ` +
              `I noticed the ${comp.role} opening at ${comp.name} and would love to request a referral.\n\n` +
              `Highlights:\n` +
              `• Built production full-stack projects (Real-Time Collaborative Code Editor & AI ATS Job Portal)\n` +
              `• Solved ${Math.max(solvedCount, 1)}+ core DSA coding problems across Arrays, Trees, Graphs & DP\n\n` +
              `Careers Link: ${comp.url}\n` +
              `Resume & GitHub attached. Thank you for considering!`;

            showFsModal(`${comp.name} — Referral Pitch & Status`, `
              <p style="font-size:13px;color:#cbd5e1;margin-bottom:10px;">Customize and copy this ready-to-send LinkedIn / Employee Referral message for <strong>${comp.role}</strong>:</p>
              <textarea id="fsPitchTextArea" style="width:100%;min-height:175px;padding:12px;border-radius:12px;background:#030712;color:#e0f2fe;border:1px solid rgba(56,189,248,0.4);font-size:13px;line-height:1.5;margin-bottom:12px;">${defaultPitch}</textarea>
              <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
                <button type="button" id="fsCopyPitchBtn" class="fs-btn-glow"><i class="fa-solid fa-copy"></i> Copy Referral Message</button>
                <button type="button" id="fsMarkReferredBtn" class="fs-btn-outline"><i class="fa-solid fa-check-circle" style="color:#34d399;"></i> Mark as Referred</button>
                <a href="${comp.url}" target="_blank" rel="noopener noreferrer" class="fs-btn-outline"><i class="fa-solid fa-external-link-alt"></i> Open ${comp.name} Careers</a>
              </div>
              <p id="fsPitchFeedback" style="font-size:12px;color:#4ade80;margin-top:10px;"></p>
            `);

            document.getElementById("fsCopyPitchBtn").addEventListener("click", () => {
              const txt = document.getElementById("fsPitchTextArea").value;
              if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
              document.getElementById("fsPitchFeedback").textContent = "Referral pitch copied to clipboard!";
            });
            document.getElementById("fsMarkReferredBtn").addEventListener("click", () => {
              refStatusMap[comp.id] = "Referred";
              localStorage.setItem(storagePrefix + "referrals", JSON.stringify(refStatusMap));
              document.getElementById("fsPitchFeedback").textContent = `Marked ${comp.name} status as Referred!`;
              renderReferrals();
            });
          });
        });
      }

      if (refFilterBar) {
        refFilterBar.querySelectorAll(".fs-filter-pill").forEach((btn) => {
          btn.addEventListener("click", () => {
            refFilterBar.querySelectorAll(".fs-filter-pill").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeTier = btn.dataset.tier;
            renderReferrals();
          });
        });
      }
      renderReferrals();
    }

    function syncProgressBar() {
      const fill = document.getElementById("progressFill");
      const text = document.getElementById("progressText");
      if (!fill || !text) return;
      const dsaSolved = JSON.parse(localStorage.getItem("dsa200.solved.v1") || "[]");
      const wkScores = JSON.parse(localStorage.getItem("dsaWeekly52.scores.v1") || "{}");
      const dsaCount = Array.isArray(dsaSolved) ? dsaSolved.length : 0;
      const wkCount = Object.keys(wkScores || {}).length;
      const intCount = JSON.parse(localStorage.getItem(storagePrefix + "internApplied") || "[]").length;
      const refCount = isFourth ? Object.keys(JSON.parse(localStorage.getItem(storagePrefix + "referrals") || "{}")).length : 0;
      const base = isFourth ? 20 : 15;
      const pct = Math.min(100, base + Math.round(dsaCount * 0.25) + wkCount + intCount * 6 + refCount * 5);
      fill.style.width = pct + "%";
      fill.textContent = pct + "%";
      text.textContent = `${pct}% Completed (${dsaCount}/200 DSA • ${wkCount}/52 Weeks • ${intCount} Internships${isFourth ? ` • ${refCount} Referrals` : ""})`;
    }

    window.addEventListener("storage", syncProgressBar);
    document.addEventListener("click", () => setTimeout(syncProgressBar, 60));
    syncProgressBar();
  };
})();
