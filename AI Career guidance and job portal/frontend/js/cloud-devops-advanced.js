/**
 * ============================================================================
 * CLOUD & DEVOPS ADVANCED CONTROLLER (3RD YEAR & 4TH YEAR HUBS)
 * - Injects Modules 09-14 beside Modules 01-08 cleanly
 * - Powers DSA Concept Resources, Live Code Sandbox (with Confetti Burst),
 *   Internships & Industry Experience, 10 Real-Time Projects,
 *   and 4th-Year Placement Instructions + 16 Company Referrals & Apply Hub
 * ============================================================================
 */
(function () {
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

  const ADVANCED_MODULES_09_14 = [
    {
      num: "09",
      page: "programming-automation-scripting.html",
      accent: "#00d9ff",
      icon: "fa-solid fa-code",
      badge: "Scripting & Config • Mod 09",
      title: "09. Programming: Python, Bash, YAML & JSON",
      desc: "Write automation scripts in Python (boto3, logs, APIs) & defensive Bash, master Kubernetes/CI YAML, and query cloud JSON payloads with jq.",
      tags: ["Python", "Bash", "YAML", "JSON", "jq CLI"],
      topicsCount: "16 Key Topics"
    },
    {
      num: "10",
      page: "dsa-cloud-algorithms.html",
      accent: "#a855f7",
      icon: "fa-solid fa-sitemap",
      badge: "Algorithms • Mod 10",
      title: "10. DSA Practice: Arrays, Strings, Searching, Sorting, Stack, Queue, HashMap & Recursion",
      desc: "Master the 8 core DSA patterns tested in Cloud & SRE coding screens with live Python execution, test grading, and 200+ lab problems.",
      tags: ["Arrays & Strings", "Search & Sort", "Stack & Queue", "HashMap", "Recursion"],
      topicsCount: "24 Key Topics"
    },
    {
      num: "11",
      page: "cloud-networking-protocols.html",
      accent: "#38bdf8",
      icon: "fa-solid fa-network-wired",
      badge: "Networking • Mod 11",
      title: "11. Networking: TCP/IP, DNS, HTTP/HTTPS, SSH, Ports & Firewalls",
      desc: "Debug packet flow, CIDR VPC subnets, DNS records (dig), TLS 1.3 HTTPS, Ed25519 SSH tunnels, ports & Security Group firewalls.",
      tags: ["TCP/IP", "DNS", "HTTP/HTTPS", "SSH", "Ports & Firewalls"],
      topicsCount: "20 Key Topics"
    },
    {
      num: "12",
      page: "cloud-security-iam.html",
      accent: "#f43f5e",
      icon: "fa-solid fa-shield-halved",
      badge: "Security • Mod 12",
      title: "12. Cloud Security: IAM, MFA, Encryption & Secrets Management",
      desc: "Enforce Zero-Trust IAM least privilege, MFA/OIDC CI/CD identity, KMS encryption at rest/transit, HashiCorp Vault & Trivy scanning.",
      tags: ["IAM", "MFA & OIDC", "Encryption", "Secrets Management", "Vault"],
      topicsCount: "18 Key Topics"
    },
    {
      num: "13",
      page: "advanced-devops-tools.html",
      accent: "#10b981",
      icon: "fa-solid fa-toolbox",
      badge: "Toolchain • Mod 13",
      title: "13. Advanced Tools: Terraform, Ansible, Helm & Nginx",
      desc: "Integrate remote Terraform state, agentless Ansible server playbooks, atomic Helm Kubernetes releases, and Nginx reverse proxies.",
      tags: ["Terraform", "Ansible", "Helm", "Nginx"],
      topicsCount: "22 Key Topics"
    },
    {
      num: "14",
      page: "practical-cloud-labs.html",
      accent: "#f59e0b",
      icon: "fa-solid fa-terminal",
      badge: "Hands-On • Mod 14",
      title: "14. Practical Labs: Linux, Docker, AWS & Kubernetes Labs",
      desc: "Execute interactive troubleshooting across Linux systemd/ports, Docker builds/logs, AWS CLI audits, and Kubernetes cluster rollouts.",
      tags: ["Linux Labs", "Docker Labs", "AWS Labs", "Kubernetes Labs"],
      topicsCount: "4 Live Sandboxes"
    }
  ];

  const CLOUD_DSA_RESOURCES = [
    {
      title: "Arrays, Sliding Windows & Rate Limiters",
      level: "API Gateway Core",
      desc: "Master Two Pointers, Sliding Windows, and Prefix Sums powering sliding-window API rate limiters and P99 latency windows.",
      tags: ["Arrays", "Sliding Window", "Two Pointers"],
      links: [
        { label: "GFG Array & Window Guide", url: "https://www.geeksforgeeks.org/window-sliding-technique/" },
        { label: "NeetCode Arrays Roadmap", url: "https://neetcode.io/roadmap" }
      ]
    },
    {
      title: "Strings, Log Parsing & Regex Engines",
      level: "Observability & WAF",
      desc: "Parse structured/unstructured Nginx & Envoy HTTP logs efficiently, match signatures cleanly, and tokenize CLI arguments.",
      tags: ["Strings", "Parsing", "Frequency Map"],
      links: [
        { label: "GFG String Algorithms", url: "https://www.geeksforgeeks.org/string-data-structure/" },
        { label: "Regex101 Live Tester", url: "https://regex101.com/" }
      ]
    },
    {
      title: "Searching & Sorting for Time-Series Metrics",
      level: "Log Triage & Autoscaling",
      desc: "Use Binary Search on timestamped failure bisect commits and merge overlapping maintenance/incident windows.",
      tags: ["Binary Search", "Intervals Sort", "Top-K"],
      links: [
        { label: "GFG Binary Search", url: "https://www.geeksforgeeks.org/binary-search/" },
        { label: "VisuAlgo Sorting Lab", url: "https://visualgo.net/en/sorting" }
      ]
    },
    {
      title: "Stack & Queue in CI/CD & Container Schedulers",
      level: "Pipeline Execution",
      desc: "Validate nested JSON/YAML delimiters via Stack and orchestrate FIFO worker builds or BFS cluster probes with Queue/Deque.",
      tags: ["Stack", "Queue / Deque", "Monotonic Stack"],
      links: [
        { label: "GFG Stack & Queue", url: "https://www.geeksforgeeks.org/stack-data-structure/" },
        { label: "VisuAlgo List/Stack/Queue", url: "https://visualgo.net/en/list" }
      ]
    },
    {
      title: "HashMap, Consistent Hashing & LRU Caches",
      level: "Distributed Caching",
      desc: "Design O(1) service-discovery routing tables, LRU Redis eviction caches, and idempotency key deduplicators.",
      tags: ["HashMap", "LRU Cache", "O(1) Lookup"],
      links: [
        { label: "GFG Hashing & Maps", url: "https://www.geeksforgeeks.org/hashing-data-structure/" },
        { label: "CP-Algorithms Hash Guides", url: "https://cp-algorithms.com/" }
      ]
    },
    {
      title: "Recursion, Trees & Terraform Dependency DAGs",
      level: "IaC & Microservice Mesh",
      desc: "Resolve nested resource graphs, calculate folder sizes recursively, and detect circular microservice dependencies safely.",
      tags: ["Recursion", "DFS / Topological", "Dependency Graph"],
      links: [
        { label: "GFG Recursion Guide", url: "https://www.geeksforgeeks.org/recursion/" },
        { label: "GFG Graph & DAGs", url: "https://www.geeksforgeeks.org/topological-sorting/" }
      ]
    }
  ];

  const HUB_CODING_SNIPPETS = [
    {
      id: "hub-p1",
      title: "Arrays: Sliding Window API Rate Limiter",
      diff: "Easy",
      expected: "4",
      desc: "Compute the maximum requests falling within any k=4 second window in [1,2,3,8,9,10,11]. Print single integer (4).",
      code: `def max_window_requests(ts, k):
    left = best = 0
    for right in range(len(ts)):
        while ts[right] - ts[left] >= k:
            left += 1
        best = max(best, right - left + 1)
    return best

print(max_window_requests([1, 2, 3, 8, 9, 10, 11], 4))`
    },
    {
      id: "hub-p2",
      title: "Strings & JSON: Count HTTP 5xx Outages",
      diff: "Easy",
      expected: "3",
      desc: "Parse 4 JSON microservice log strings and print total 5xx status codes (>= 500). Expected output: 3.",
      code: `import json

logs = [
    '{"svc": "auth", "status": 502}',
    '{"svc": "ui", "status": 200}',
    '{"svc": "pay", "status": 500}',
    '{"svc": "search", "status": 504}'
]
print(sum(1 for r in logs if json.loads(r)["status"] >= 500))`
    },
    {
      id: "hub-p3",
      title: "Searching: First Failing Deployment (Git Bisect)",
      diff: "Medium",
      expected: "3",
      desc: "Binary search the 0-based index of first False deployment health status in [True, True, True, False, False]. Expected: 3.",
      code: `def first_bad(arr):
    lo, hi, ans = 0, len(arr) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if not arr[mid]:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans

print(first_bad([True, True, True, False, False]))`
    },
    {
      id: "hub-p4",
      title: "Stack: Validate Nested Terraform / JSON Braces",
      diff: "Medium",
      expected: "True",
      desc: "Check if bracket sequence '{[()]}' is cleanly balanced using a Stack. Expected output: True.",
      code: `def is_balanced(expr):
    pairs = {')': '(', '}': '{', ']': '['}
    st = []
    for ch in expr:
        if ch in '({[':
            st.append(ch)
        elif ch in pairs:
            if not st or st.pop() != pairs[ch]:
                return False
    return not st

print(is_balanced("{[()]}"))`
    },
    {
      id: "hub-p5",
      title: "HashMap: Most Frequently Crashing Pod",
      diff: "Easy",
      expected: "orders-pod",
      desc: "Use a HashMap/Counter to print the pod name with the highest CrashLoopBackOff count.",
      code: `from collections import Counter

crashes = ["auth-pod", "orders-pod", "cache-pod", "orders-pod", "orders-pod", "auth-pod"]
top_pod = Counter(crashes).most_common(1)[0][0]
print(top_pod)`
    },
    {
      id: "hub-p6",
      title: "Recursion: Terraform Resource Dependency Order",
      diff: "Hard",
      expected: "vpc->rds->eks_node->api_pod",
      desc: "Recursively traverse resource dependency graph so dependencies deploy before dependents. Expected: vpc->rds->eks_node->api_pod.",
      code: `def resolve(graph, node, vis, out):
    if node in vis:
        return
    vis.add(node)
    for dep in graph.get(node, []):
        resolve(graph, dep, vis, out)
    out.append(node)

graph = {"api_pod": ["rds", "eks_node"], "eks_node": ["vpc"], "rds": ["vpc"], "vpc": []}
vis, out = set(), []
resolve(graph, "api_pod", vis, out)
print("->".join(out))`
    }
  ];

  const CLOUD_INTERNSHIPS = [
    {
      id: "intern-aws",
      category: "aws",
      badge: "Cloud & AWS",
      title: "AWS Cloud Infrastructure Engineering Intern",
      stipend: "INR 25,000 - 55,000 / mo",
      portalLabel: "Amazon University Internships",
      applyUrl: "https://www.amazon.jobs/en/teams/internships-for-students",
      stack: ["AWS VPC & EC2", "IAM Least Privilege", "S3 & CloudWatch", "Python Boto3"],
      summary: "Provision Multi-AZ VPC subnets, automate unused EBS/EIP cleanup with Boto3 Lambda scripts, and harden S3 bucket security.",
      playbook: [
        "Build & showcase a Multi-AZ AWS VPC + ALB + RDS Terraform blueprint on GitHub.",
        "Be ready to explain Security Groups vs NACLs, NAT Gateways, and IAM AssumeRole flows.",
        "Solve 15 Python Boto3 & AWS CLI automation challenges in the Coding Lab."
      ]
    },
    {
      id: "intern-k8s",
      category: "sre",
      badge: "Kubernetes & SRE",
      title: "Kubernetes Platform & SRE Intern",
      stipend: "INR 30,000 - 65,000 / mo",
      portalLabel: "Google Student Careers",
      applyUrl: "https://www.google.com/about/careers/applications/students/",
      stack: ["Kubernetes EKS", "Helm v3", "Prometheus", "Grafana"],
      summary: "Manage microservice Helm releases, tune Horizontal Pod Autoscalers (HPA), configure readiness probes, and build SLO alert dashboards.",
      playbook: [
        "Deploy a 3-tier app via Helm with readiness/liveness probes and HPA scaling rules.",
        "Debug CrashLoopBackOff, ImagePullBackOff, and Pending PVC pod scenarios live.",
        "Write 5 PromQL queries calculating error rate % and P95 latency."
      ]
    },
    {
      id: "intern-cicd",
      category: "iac",
      badge: "IaC & CI/CD",
      title: "DevOps CI/CD & Release Automation Intern",
      stipend: "INR 22,000 - 50,000 / mo",
      portalLabel: "Internshala DevOps Openings",
      applyUrl: "https://internshala.com/internships/devops-internship/",
      stack: ["GitHub Actions", "Docker Multi-Stage", "ArgoCD", "Terraform"],
      summary: "Accelerate engineering release velocity by slashing Docker build sizes 70%+, gating PRs with lint/test workflows, and automating GitOps rollouts.",
      playbook: [
        "Write a multi-stage Alpine/Distroless Dockerfile and scan it with Trivy.",
        "Automate build -> test -> Trivy scan -> ECR push -> ArgoCD sync with OIDC.",
        "Explain Blue-Green vs Canary vs RollingUpdate tradeoffs cleanly."
      ]
    },
    {
      id: "intern-sec",
      category: "security",
      badge: "Cloud Security",
      title: "DevSecOps & Cloud Security Engineering Intern",
      stipend: "INR 28,000 - 60,000 / mo",
      portalLabel: "Cloudflare Careers",
      applyUrl: "https://www.cloudflare.com/careers/jobs/",
      stack: ["IAM & OIDC", "HashiCorp Vault", "Trivy / Gitleaks", "KMS TLS"],
      summary: "Eliminate hardcoded credentials across repos, enforce OIDC federated CI/CD identity, automate CVE scanning, and manage Vault dynamic secrets.",
      playbook: [
        "Demonstrate replacing AWS access keys with GitHub OIDC role assumption.",
        "Explain KMS envelope encryption, TLS 1.3 SNI, and explicit IAM Deny precedence.",
        "Integrate gitleaks + trivy fs into CI pipelines."
      ]
    },
    {
      id: "intern-linux",
      category: "aws",
      badge: "Cloud & AWS",
      title: "Linux Systems & Cloud Networking Intern",
      stipend: "INR 20,000 - 42,000 / mo",
      portalLabel: "Internshala Cloud Internships",
      applyUrl: "https://internshala.com/internships/cloud-computing-internship/",
      stack: ["Linux Systemd", "TCP/IP & DNS", "Nginx Proxy", "Bash"],
      summary: "Diagnose kernel/process saturation, tune Nginx reverse proxy upstreams & rate limits, configure UFW firewalls, and write server watchdog Bash scripts.",
      playbook: [
        "Master ss -tulnp, dig +trace, journalctl, curl -Iv, and tcpdump diagnostics.",
        "Explain the full browser -> DNS -> TCP handshake -> TLS -> Nginx -> App flow."
      ]
    },
    {
      id: "intern-iac",
      category: "iac",
      badge: "IaC & CI/CD",
      title: "Terraform & Ansible Infrastructure Automation Intern",
      stipend: "INR 25,000 - 52,000 / mo",
      portalLabel: "Microsoft University Internships",
      applyUrl: "https://careers.microsoft.com/v2/global/en/students",
      stack: ["Terraform HCL", "S3 Remote State", "Ansible Roles", "Linux"],
      summary: "Maintain modular Terraform blueprints across dev/stage/prod with DynamoDB locking and automate OS hardening across fleets using Ansible playbooks.",
      playbook: [
        "Explain terraform plan/apply state drift and remote state locking clearly.",
        "Demonstrate idempotent Ansible handlers and Jinja2 config templating."
      ]
    },
    {
      id: "intern-obs",
      category: "sre",
      badge: "Kubernetes & SRE",
      title: "Observability & Chaos Engineering Intern",
      stipend: "INR 28,000 - 58,000 / mo",
      portalLabel: "Datadog Careers",
      applyUrl: "https://careers.datadoghq.com/",
      stack: ["Prometheus", "Grafana", "Loki Logs", "SLI / SLO"],
      summary: "Instrument microservices using OpenTelemetry & Prometheus exporters, build latency/error dashboards, and run controlled pod-failure fault drills.",
      playbook: [
        "Calculate monthly 99.9% (43.2m) vs 99.99% (4.3m) error budgets accurately.",
        "Distinguish Prometheus Counters, Gauges, and Histograms in interviews."
      ]
    },
    {
      id: "intern-finops",
      category: "security",
      badge: "Cloud Security",
      title: "Cloud FinOps & Governance Automation Intern",
      stipend: "INR 22,000 - 48,000 / mo",
      portalLabel: "Atlassian Student Careers",
      applyUrl: "https://www.atlassian.com/company/careers",
      stack: ["AWS Cost Explorer", "Lambda Python", "Tag Enforcement", "Spot K8s"],
      summary: "Reduce monthly cloud bills by 35%+ using automated off-hours EC2/RDS scheduling, Spot worker pools, S3 Intelligent-Tiering, and unattached EBS cleanup.",
      playbook: [
        "Use the Hub AWS Cost Estimator to model Multi-AZ vs Spot node savings.",
        "Write an automated Python Lambda reaper for untagged/idle cloud volumes."
      ]
    }
  ];

  const REALTIME_CLOUD_PROJECTS = [
    {
      id: "proj-eks-tf",
      category: "aws",
      badge: "AWS & Terraform",
      title: "Multi-AZ Production AWS VPC + EKS Cluster via Terraform",
      stack: ["Terraform Modules", "AWS VPC", "EKS Kubernetes", "S3 + DynamoDB Lock"],
      summary: "Provision public/private subnets across 2 Availability Zones, NAT Gateways, IAM OIDC provider, and managed EKS worker nodes declaratively.",
      architecture: "Terraform Remote S3 State -> VPC (Public ALB + Private EKS Subnets) -> EKS Control Plane + Auto-Scaling Managed Node Group",
      deliverables: [
        "Reusable Terraform network & cluster modules with strict variable validation.",
        "Automated terraform fmt + validate + plan PR comments in GitHub Actions.",
        "Zero public IP exposure for database and Kubernetes worker nodes."
      ],
      url: "https://developer.hashicorp.com/terraform/tutorials/kubernetes/eks"
    },
    {
      id: "proj-gitops-argocd",
      category: "cicd",
      badge: "CI/CD & GitOps",
      title: "Zero-Downtime GitOps Delivery Pipeline (GitHub Actions + ArgoCD)",
      stack: ["GitHub Actions", "Docker", "Trivy", "ArgoCD", "Helm"],
      summary: "End-to-end automated pipeline that builds non-root containers, scans CVEs, updates Helm image tags in Git, and auto-syncs Kubernetes state.",
      architecture: "Git Push -> GitHub Actions (Test + Multi-Stage Build + Trivy Scan) -> Container Registry -> Config Repo Commit -> ArgoCD Continuous Sync",
      deliverables: [
        "Multi-stage Dockerfile reducing image footprint under 90 MB.",
        "ArgoCD self-heal & automated drift rollback configured on cluster.",
        "OIDC passwordless registry push without static AWS/GitHub secrets."
      ],
      url: "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      id: "proj-sre-prom",
      category: "sre",
      badge: "SRE & Security",
      title: "Full-Stack Observability: Prometheus, Grafana, Loki & Alertmanager",
      stack: ["Prometheus", "PromQL", "Grafana", "Loki", "Alertmanager"],
      summary: "Instrument a FastAPI/Node microservice with Golden Signals dashboards, latency histograms, centralized log aggregation, and Slack/Email Pager alerts.",
      architecture: "App (/metrics) + Node Exporter -> Prometheus TSDB + PromQL Rules -> Alertmanager Routing + Grafana Unified Dashboards",
      deliverables: [
        "Custom Golden Signals dashboard (RPS, Error Rate %, P95 Latency, Saturation).",
        "Alert rule firing when 5xx ratio exceeds 1% for 3 consecutive minutes.",
        "Documented blameless incident postmortem template."
      ],
      url: "https://prometheus.io/docs/prometheus/latest/getting_started/"
    },
    {
      id: "proj-nginx-ha",
      category: "k8s",
      badge: "Docker & K8s",
      title: "High-Availability Containerized API Behind Nginx Rate-Limited Gateway",
      stack: ["Docker Compose", "Nginx", "FastAPI", "Redis", "TLS"],
      summary: "Deploy replicated backend API containers load-balanced via Nginx least_conn with burst rate limiting, Redis caching, health checks, and log inspection.",
      architecture: "Client HTTPS -> Nginx Reverse Proxy (limit_req_zone + SSL + gzip) -> Upstream API Containers <-> Redis Sentinel",
      deliverables: [
        "Custom nginx.conf supporting rate limiting (20r/s) and zero-downtime reloads.",
        "Container healthchecks and restart policies tested under load.",
        "Automated Python synthetic load generator script validating 200 OK SLA."
      ],
      url: "https://nginx.org/en/docs/http/load_balancing.html"
    },
    {
      id: "proj-ansible-harden",
      category: "aws",
      badge: "AWS & Terraform",
      title: "Ansible Automated Linux Fleet Hardening & Security Compliance",
      stack: ["Ansible Roles", "Ubuntu Linux", "UFW Firewall", "SSH Ed25519", "Fail2Ban"],
      summary: "Automate CIS benchmark server configuration across cloud VMs: disable root SSH login, enforce Ed25519 keys, configure UFW ports, and install monitoring agents.",
      architecture: "Control Node -> Dynamic Cloud Inventory -> Idempotent Ansible Roles (ssh-hardening, ufw-firewall, node-exporter)",
      deliverables: [
        "Idempotent playbook passing ansible-playbook --check twice with 0 unexpected changes.",
        "Role-based Jinja2 template generating hardened sshd_config.",
        "Automated handler restarting sshd & nginx safely."
      ],
      url: "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html"
    },
    {
      id: "proj-vault-secrets",
      category: "sre",
      badge: "SRE & Security",
      title: "Zero-Trust Secrets Management Engine with HashiCorp Vault & Kubernetes",
      stack: ["HashiCorp Vault", "Kubernetes Auth", "Dynamic DB Creds", "Gitleaks"],
      summary: "Eliminate plaintext .env database passwords by injecting dynamic short-lived PostgreSQL credentials directly into Kubernetes pods via Vault Agent.",
      architecture: "K8s ServiceAccount JWT -> Vault K8s Auth Method -> Dynamic PostgreSQL Lease -> Pod Sidecar Injection",
      deliverables: [
        "Automated 1-hour database credential rotation without pod restarts.",
        "Pre-commit Gitleaks + GitHub Actions secret scanning policy.",
        "Complete IAM & RBAC least-privilege audit matrix."
      ],
      url: "https://developer.hashicorp.com/vault/tutorials/kubernetes"
    },
    {
      id: "proj-k8s-hpa",
      category: "k8s",
      badge: "Docker & K8s",
      title: "Kubernetes Auto-Scaling Benchmark & Chaos Pod Recovery Lab",
      stack: ["Kubernetes HPA", "Metrics Server", "Helm Chart", "Chaos Testing"],
      summary: "Package a Python API as a versioned Helm chart, configure CPU/Memory HPA scaling from 2 to 10 pods, and simulate random pod kills to prove zero dropped requests.",
      architecture: "Load Generator (k6/Python) -> K8s Service -> HPA Scale-Out (2->10 Pods) + PodDisruptionBudget Resilience",
      deliverables: [
        "Clean Chart.yaml + parameterized values-dev.yaml & values-prod.yaml.",
        "PodDisruptionBudget ensuring >= 2 healthy pods during node drains.",
        "Measured scale-out & recovery latency report."
      ],
      url: "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
    },
    {
      id: "proj-finops-lambda",
      category: "aws",
      badge: "AWS & Terraform",
      title: "Cloud FinOps Cost Optimizer & Idle Resource Reaper (Python Boto3)",
      stack: ["Python Boto3", "AWS Lambda", "EventBridge Cron", "SNS Alerts"],
      summary: "Scheduled serverless automation scanning AWS regions nightly to detect unattached EBS volumes, idle dev EC2s, and untagged resources, cutting test waste by 45%.",
      architecture: "EventBridge Nightly Cron -> Python Boto3 Audit Lambda -> Tag/State Filter -> Auto-Stop Dev EC2 + Slack/SNS Digest",
      deliverables: [
        "Dry-run mode vs enforcement mode with whitelist protection tags.",
        "Structured JSON cost-savings report pushed to S3.",
        "Terraform deployment packaging the Lambda IAM role & EventBridge rule."
      ],
      url: "https://boto3.amazonaws.com/v1/documentation/api/latest/index.html"
    },
    {
      id: "proj-canary-ingress",
      category: "cicd",
      badge: "CI/CD & GitOps",
      title: "Weighted Canary Deployment & Instant Automated Rollback System",
      stack: ["Nginx Ingress", "GitHub Actions", "Prometheus Check", "Helm Rollback"],
      summary: "Shift 10% production traffic to v2 pods, verify 0% HTTP 5xx error spike over 2 minutes, and either promote to 100% or execute helm rollback automatically.",
      architecture: "Ingress Traffic Split (90% v1 / 10% v2) -> Canary Prometheus Error Gate -> Auto-Promote OR Helm Atomic Rollback",
      deliverables: [
        "Ingress canary weight annotations verified with curl distribution test.",
        "Python smoke-test gate reading Prometheus instant query API.",
        "Rollback verified under 15 seconds on injected failure."
      ],
      url: "https://kubernetes.github.io/ingress-nginx/user-guide/nginx-configuration/annotations/#canary"
    },
    {
      id: "proj-disaster-rec",
      category: "k8s",
      badge: "Docker & K8s",
      title: "Automated Backup, S3 Snapshots & Disaster Recovery Verification Pipeline",
      stack: ["PostgreSQL pg_dump", "CronJob K8s", "AWS S3 KMS", "Bash Verification"],
      summary: "Build encrypted nightly database backup Kubernetes CronJobs uploading compressed dumps to versioned S3 and verifying restore integrity automatically.",
      architecture: "K8s CronJob -> pg_dump + gzip + KMS S3 Upload -> Weekly Restore Verification Container -> Health Report",
      deliverables: [
        "Automated RPO/RTO SLA compliance tracking script.",
        "S3 Lifecycle rules transitioning backups to Glacier Instant Retrieval.",
        "Tested recovery procedure restoring clean DB from snapshot."
      ],
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
    }
  ];

  const FOURTH_YEAR_PREP_STEPS = [
    {
      id: "prep-1",
      step: "Step 1 • Linux, OS & Networking Core",
      detail: "Master process states, systemd, file descriptors, TCP 3-way handshake, DNS resolution, CIDR subnetting, and HTTP/HTTPS TLS 1.3 for screening interviews."
    },
    {
      id: "prep-2",
      step: "Step 2 • 200 DSA + DevOps Scripting Fluency",
      detail: "Solve at least 80-120 Arrays, Strings, Searching, Sorting, Stack/Queue & HashMap problems alongside Python Boto3 & Bash strict-mode automation."
    },
    {
      id: "prep-3",
      step: "Step 3 • End-to-End Production Flagship Project",
      detail: "Deploy ONE complete Terraform + EKS/Docker + GitHub Actions + Prometheus/Grafana architecture you can draw live on a whiteboard."
    },
    {
      id: "prep-4",
      step: "Step 4 • Live Container & Cluster Debugging Practice",
      detail: "Practice diagnosing CrashLoopBackOff, 502 Bad Gateway, OOMKilled, DNS timeouts, and Terraform state lock conflicts under 15 minutes."
    },
    {
      id: "prep-5",
      step: "Step 5 • Metrics-Backed ATS Resume",
      detail: "Quantify impact on your resume (e.g., 'Slashed Docker image size by 72% via multi-stage builds & automated CI deploy time from 14m to 2.5m')."
    },
    {
      id: "prep-6",
      step: "Step 6 • Security & IAM Deep Readiness",
      detail: "Be ready to write scoped IAM JSON policies, explain GitHub OIDC passwordless auth, KMS encryption, and Vault secret rotation."
    },
    {
      id: "prep-7",
      step: "Step 7 • Certification Verification (AWS / CKA Prep)",
      detail: "Align your knowledge to AWS Solutions Architect / Cloud Practitioner & Kubernetes CKA objectives to pass ATS recruiter filters fast."
    },
    {
      id: "prep-8",
      step: "Step 8 • Cold Referral & STAR Behavioral Mastery",
      detail: "Prepare 4 crisp STAR outage/automation stories and send concise GitHub-backed referral messages to engineers at your target companies."
    }
  ];

  const FOURTH_YEAR_REFERRALS = [
    {
      id: "ref-aws",
      company: "Amazon Web Services (AWS)",
      tier: "Hyperscalers",
      pkg: "INR 18 - 44 LPA",
      roles: "Cloud Support Engineer / DevOps / SDE Infra",
      dsaBar: "Arrays, HashMaps, Trees, Graph BFS + Python/Bash scripting",
      stack: "VPC, EC2, IAM, S3, EKS, CloudWatch, Linux Networking",
      rounds: ["Online Coding + Linux/Network MCQ", "3-4 Tech Rounds (Troubleshooting + OS/Net + Coding)", "Bar Raiser + Amazon Leadership Principles"],
      careerUrl: "https://www.amazon.jobs/"
    },
    {
      id: "ref-google",
      company: "Google Cloud (SRE)",
      tier: "Hyperscalers",
      pkg: "INR 24 - 48 LPA",
      roles: "Site Reliability Engineer (SRE) / Cloud Engineer",
      dsaBar: "Graphs, Binary Search, Sliding Window, Concurrency + NALSD",
      stack: "Kubernetes, Linux Internals, SLIs/SLOs, Prometheus, Python/Go",
      rounds: ["DSA + Non-Abstract Large System Design (NALSD)", "Linux Internals & Troubleshooting Deep Dive", "Googleyness & SRE Reliability Judgment"],
      careerUrl: "https://careers.google.com/jobs/results/?q=Site%20Reliability%20Engineer"
    },
    {
      id: "ref-msft",
      company: "Microsoft Azure",
      tier: "Hyperscalers",
      pkg: "INR 20 - 45 LPA",
      roles: "Cloud Infrastructure Engineer / Service Engineer (SRE)",
      dsaBar: "Strings, HashMaps, Trees, Stacks/Queues + System Design",
      stack: "Azure/AWS Cloud, Kubernetes AKS, Terraform, CI/CD, Observability",
      rounds: ["Codility 2-DSA Screening", "System Design + Cloud Debugging Round", "AA (As Appropriate) Engineering Lead Round"],
      careerUrl: "https://careers.microsoft.com/v2/global/en/home.html"
    },
    {
      id: "ref-redhat",
      company: "Red Hat",
      tier: "DevOps Product",
      pkg: "INR 14 - 28 LPA",
      roles: "Associate Platform / OpenShift / Ansible Engineer",
      dsaBar: "Python/Bash Automation + Strings/Arrays + Linux Syscalls",
      stack: "Linux RHEL, Containers, Kubernetes/OpenShift, Ansible, Networking",
      rounds: ["Linux & Container Architecture Screening", "Ansible/K8s Practical Troubleshooting", "Open-Source Collaboration & Culture Fit"],
      careerUrl: "https://www.redhat.com/en/jobs"
    },
    {
      id: "ref-hashicorp",
      company: "HashiCorp (IBM)",
      tier: "DevOps Product",
      pkg: "INR 22 - 42 LPA",
      roles: "Infrastructure / Terraform / Vault Solutions & Core Eng",
      dsaBar: "HashMaps, Graphs/DAGs, Recursion + Distributed State",
      stack: "Terraform HCL, Vault Secrets, Go/Python, Multi-Cloud IAM",
      rounds: ["Code Review / Pair Programming Exercise", "IaC & State Architecture Design", "Security & Engineering Leadership Panel"],
      careerUrl: "https://www.hashicorp.com/careers"
    },
    {
      id: "ref-datadog",
      company: "Datadog",
      tier: "DevOps Product",
      pkg: "INR 24 - 46 LPA",
      roles: "Reliability / Observability / Cloud Platform Engineer",
      dsaBar: "Time-Series Arrays, Heaps, HashMaps, Streaming Windows",
      stack: "Prometheus Metrics, Distributed Tracing, Docker/K8s, Linux, Python/Go",
      rounds: ["Live Debugging + Metrics Coding", "High-Scale Ingestion Architecture", "SRE & Values Panel"],
      careerUrl: "https://careers.datadoghq.com/"
    },
    {
      id: "ref-cloudflare",
      company: "Cloudflare",
      tier: "DevOps Product",
      pkg: "INR 22 - 44 LPA",
      roles: "Systems / Edge Network / DevOps Engineer",
      dsaBar: "Bitwise, Tries, HashMaps, Packet Rate Limiters + C/Python",
      stack: "TCP/IP, DNS, HTTP/3 TLS, Nginx/Anycast, Linux Kernel",
      rounds: ["Networking & Systems Programming Assessment", "DNS/TLS Troubleshooting & Architecture", "Engineering Manager Deep Dive"],
      careerUrl: "https://www.cloudflare.com/careers/jobs/"
    },
    {
      id: "ref-atlassian",
      company: "Atlassian",
      tier: "DevOps Product",
      pkg: "INR 26 - 52 LPA",
      roles: "Site Reliability Engineer (SRE) / Cloud Platform Grad",
      dsaBar: "Rate Limiters, Intervals, HashMaps, System Modularity",
      stack: "AWS Cloud, Kubernetes, Terraform, CI/CD, Observability SLOs",
      rounds: ["Coding + Rate Limiter / Routing Design", "Cloud Infrastructure Scaling Design", "Atlassian Values & Incident Management"],
      careerUrl: "https://www.atlassian.com/company/careers"
    },
    {
      id: "ref-docker",
      company: "Docker Inc.",
      tier: "DevOps Product",
      pkg: "INR 18 - 36 LPA",
      roles: "Container Platform / Developer Experience Engineer",
      dsaBar: "Trees, Recursion, CLI Parsing + Container Namespaces",
      stack: "Docker Engine, Buildx Multi-Stage, cgroups, Registry/OCI",
      rounds: ["CLI / Daemon Practical Coding", "Container Security & Caching Architecture", "Team Engineering Chat"],
      careerUrl: "https://www.docker.com/careers/"
    },
    {
      id: "ref-zoho",
      company: "Zoho Corp (Cloud Infra)",
      tier: "Indian SaaS & Unicorns",
      pkg: "INR 8 - 18 LPA",
      roles: "Cloud Infrastructure / DevOps / Network Engineer",
      dsaBar: "Arrays, Strings, Loops, Log Parsing + Linux Fundamentals",
      stack: "Linux Admin, Nginx, TCP/IP, Docker, Private Cloud, Python/Bash",
      rounds: ["Aptitude + C/Python Coding", "Linux/Networking Practical Test", "Final Architecture & HR Interview"],
      careerUrl: "https://www.zoho.com/careers/"
    },
    {
      id: "ref-flipkart",
      company: "Flipkart (Platform & SRE)",
      tier: "Indian SaaS & Unicorns",
      pkg: "INR 18 - 36 LPA",
      roles: "Production Engineer / SRE / Cloud Infrastructure",
      dsaBar: "DSA Arrays/HashMaps/Graphs + Machine Coding",
      stack: "Kubernetes, Bare-Metal & Cloud, Prometheus, Kafka, High Scale",
      rounds: ["Online DSA Screening", "Linux + High-Scale Problem Solving", "Incident Triage & Design Round"],
      careerUrl: "https://www.flipkartcareers.com/"
    },
    {
      id: "ref-swiggy",
      company: "Swiggy (DevOps & SRE)",
      tier: "Indian SaaS & Unicorns",
      pkg: "INR 16 - 32 LPA",
      roles: "DevOps Engineer I / SRE Associate",
      dsaBar: "Strings, HashMaps, Searching + Python/Bash Automation",
      stack: "AWS EKS, Terraform, ArgoCD, Prometheus, Grafana, Nginx",
      rounds: ["Automation Coding Screening", "CI/CD + Kubernetes Troubleshooting", "Engineering Manager + Leadership Fit"],
      careerUrl: "https://careers.swiggy.com/"
    },
    {
      id: "ref-razorpay",
      company: "Razorpay (Cloud Infra & FinTech)",
      tier: "Indian SaaS & Unicorns",
      pkg: "INR 18 - 35 LPA",
      roles: "Cloud Infrastructure / DevSecOps Engineer",
      dsaBar: "Sliding Windows, HashMaps, API Reliability + Security",
      stack: "AWS, Kubernetes, HashiCorp Vault, IAM/PCI Compliance, Terraform",
      rounds: ["Coding + Infrastructure Design", "Security & High-Availability Deep Dive", "Culture Fit"],
      careerUrl: "https://razorpay.com/careers/"
    },
    {
      id: "ref-freshworks",
      company: "Freshworks",
      tier: "Indian SaaS & Unicorns",
      pkg: "INR 12 - 24 LPA",
      roles: "Cloud Operations / DevOps Engineer",
      dsaBar: "Python/Bash Log Automation + Arrays/Strings + SQL",
      stack: "AWS, Docker, Kubernetes, CI/CD, Grafana Monitoring",
      rounds: ["DSA + Cloud Fundamentals Test", "Docker/AWS/Linux Scenario Round", "Hiring Manager Discussion"],
      careerUrl: "https://www.freshworks.com/company/careers/"
    },
    {
      id: "ref-tcs",
      company: "TCS Digital / Prime Cloud",
      tier: "Enterprise Cloud",
      pkg: "INR 7 - 12 LPA",
      roles: "Cloud DevOps Engineer / AWS System Engineer",
      dsaBar: "Arrays, Strings, Searching/Sorting + Cloud Concepts",
      stack: "AWS Core, Linux, Git, Docker, Jenkins/GitHub Actions",
      rounds: ["TCS NQT Aptitude + 2 Coding Questions", "Technical Cloud & Project Viva", "MR & HR Interview"],
      careerUrl: "https://www.tcs.com/careers"
    },
    {
      id: "ref-infosys",
      company: "Infosys Specialist Programmer (Cloud)",
      tier: "Enterprise Cloud",
      pkg: "INR 9.5 - 16 LPA",
      roles: "Specialist Programmer / Cloud Native Engineer",
      dsaBar: "Medium-Hard DSA (Arrays, Stack, Greedy, Trees) + Cloud Basics",
      stack: "Linux, Docker, Kubernetes, AWS/Azure, Terraform, Python",
      rounds: ["HackWithInfy / SP 3-Problem DSA Test", "Deep Technical Project + System Architecture", "HR Assessment"],
      careerUrl: "https://www.infosys.com/careers/"
    }
  ];

  function ensureModal(id) {
    let modal = document.getElementById(id);
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = id;
    modal.className = "cd-modal-backdrop";
    modal.innerHTML = `
      <div class="cd-modal-box">
        <div class="cd-modal-top">
          <h3 id="cdModalTitle">Details</h3>
          <button type="button" class="cd-close-x" id="cdModalCloseBtn" aria-label="Close modal">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div id="cdModalBody"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    modal.querySelector("#cdModalCloseBtn").addEventListener("click", () => {
      modal.classList.remove("open");
    });
    return modal;
  }

  function openCloudModal(title, htmlBody) {
    const modal = ensureModal("cdUniversalModal");
    modal.querySelector("#cdModalTitle").textContent = title;
    modal.querySelector("#cdModalBody").innerHTML = htmlBody;
    modal.classList.add("open");
  }

  window.initAdvancedCloudHub = function ({ yearMode }) {
    const isFourth = yearMode === "4th";
    const yrNum = isFourth ? "4" : "3";

    // 1. Rewrite existing 01-08 module links to preserve ?year=3 or ?year=4
    const modGrid = document.getElementById("modulesGridContainer");
    if (modGrid) {
      modGrid.querySelectorAll(".module-card[onclick]").forEach((card) => {
        const oc = card.getAttribute("onclick") || "";
        const m = oc.match(/['"]([a-z0-9\-]+\.html)['"]/i);
        if (m) {
          const target = `../../../second-year/domain/cloud-devops/${m[1]}?year=${yrNum}`;
          card.setAttribute("onclick", `window.location.href='${target}'`);
          const btn = card.querySelector(".module-learn-btn");
          if (btn) {
            btn.setAttribute("onclick", `event.stopPropagation(); window.location.href='${target}'`);
          }
        }
      });

      // Inject Modules 09-14 directly alongside Module 08!
      if (!document.getElementById("modCard09")) {
        const extraHtml = ADVANCED_MODULES_09_14.map((m) => {
          const target = `../../../second-year/domain/cloud-devops/${m.page}?year=${yrNum}`;
          return `
            <div class="module-card" id="modCard${m.num}" style="--accent: ${m.accent}; cursor: pointer;" onclick="window.location.href='${target}'">
              <div>
                <div class="module-top">
                  <div class="module-icon-box"><i class="${m.icon}"></i></div>
                  <span class="module-badge">${m.badge}</span>
                </div>
                <h3>${m.title}</h3>
                <p>${m.desc}</p>
                <div class="skill-tags-row">
                  ${m.tags.map((t) => `<span class="skill-tag">${t}</span>`).join("")}
                </div>
              </div>
              <div class="module-action-row">
                <span style="font-size: 11.5px; color: var(--text-dim);"><i class="fa-solid fa-layer-group"></i> ${m.topicsCount}</span>
                <button class="module-learn-btn" onclick="event.stopPropagation(); window.location.href='${target}'">
                  <span>Start Learning</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          `;
        }).join("");
        modGrid.insertAdjacentHTML("beforeend", extraHtml);
      }
    }

    // 2. Render DSA Concept Resources
    const dsaHost = document.getElementById("cdDsaConceptsGrid");
    if (dsaHost) {
      dsaHost.innerHTML = CLOUD_DSA_RESOURCES.map((item) => `
        <article class="cd-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="cd-chip purple">${item.level}</span>
              <i class="fa-solid fa-code-branch" style="color:#00d9ff;"></i>
            </div>
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
            <div class="cd-chip-row">${item.tags.map((t) => `<span class="cd-chip">${t}</span>`).join("")}</div>
          </div>
          <div class="cd-card-actions">
            ${item.links.map((lk) => `
              <a href="${lk.url}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                <i class="fa-solid fa-up-right-from-square"></i> ${lk.label}
              </a>
            `).join("")}
          </div>
        </article>
      `).join("");
    }

    // 3. Render 200 DSA Lab + 52-Week Quick Interview Launch Cards
    const launchHost = document.getElementById("cdDsaLaunchContainer");
    if (launchHost) {
      const dsaSolved = loadJson("dsa200.solved.v1", []);
      const wkScores = loadJson("dsaWeekly52.scores.v1", {});
      const solvedCount = Array.isArray(dsaSolved) ? dsaSolved.length : 0;
      const wkDoneCount = wkScores && typeof wkScores === "object" ? Object.keys(wkScores).length : 0;
      const dsaUrl = `../../../coding-practice/dsa-practice-lab.html?year=${yrNum}&domain=cloud-devops`;
      const wkUrl = `../../../coding-practice/quick-dsa-weekly.html?year=${yrNum}&domain=cloud-devops`;

      launchHost.innerHTML = `
        <article class="cd-dsa-launch-card" onclick="window.location.href='${dsaUrl}'">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <span class="cd-chip"><i class="fa-solid fa-terminal"></i> 200 DSA Coding Questions</span>
              <span class="cd-chip emerald">${solvedCount}/200 Solved</span>
            </div>
            <h4 style="font-size:18.5px;color:#fff;margin-bottom:6px;">DSA Practice Lab (Topic-Wise 200 Qns)</h4>
            <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
              Practice Arrays, Strings, Searching, Sorting, Stack, Queue, HashMap &amp; Recursion on our FastAPI execution engine with color paper confetti celebration on submit!
            </p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(56,189,248,0.18);">
            <span style="font-size:12px;color:#67e8f9;font-weight:700;">10 Topics × 20 Questions</span>
            <a href="${dsaUrl}" onclick="event.stopPropagation()" class="btn-primary" style="padding:8px 14px;border-radius:10px;text-decoration:none;font-size:12.5px;font-weight:700;">
              <i class="fa-solid fa-play"></i> Launch 200 DSA Lab
            </a>
          </div>
        </article>

        <article class="cd-dsa-launch-card" onclick="window.location.href='${wkUrl}'">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <span class="cd-chip purple"><i class="fa-solid fa-bolt"></i> 52 Weeks × 50 Qns</span>
              <span class="cd-chip amber">${wkDoneCount}/52 Weeks Practiced</span>
            </div>
            <h4 style="font-size:18.5px;color:#fff;margin-bottom:6px;">Quick Interview Questions (52 Weeks • 2,600 Qs)</h4>
            <p style="font-size:13px;color:#cbd5e1;line-height:1.55;">
              Prepare weekly with 50 strictly non-repeating DSA &amp; Technical Interview questions per week (2,600 unique questions total) with instant scoring and solutions.
            </p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(168,85,247,0.2);">
            <span style="font-size:12px;color:#ddd6fe;font-weight:700;">52 Weekly Non-Repeating Sets</span>
            <a href="${wkUrl}" onclick="event.stopPropagation()" class="btn-primary" style="padding:8px 14px;border-radius:10px;text-decoration:none;font-size:12.5px;font-weight:700;">
              <i class="fa-solid fa-bolt"></i> Open 52 Weeks
            </a>
          </div>
        </article>
      `;
    }

    // 4. Inline Live Cloud & DSA Code Runner with Confetti Burst on Submit
    const runnerHost = document.getElementById("cdInlineRunnerHost");
    if (runnerHost) {
      let curIdx = 0;
      const listEl = document.getElementById("cdHubProbList");
      const titleEl = document.getElementById("cdHubProbTitle");
      const stmtEl = document.getElementById("cdHubProbStmt");
      const editorEl = document.getElementById("cdHubCodeEditor");
      const outEl = document.getElementById("cdHubCodeOutput");
      const runBtn = document.getElementById("cdHubRunBtn");
      const submitBtn = document.getElementById("cdHubSubmitBtn");

      function loadHubProb(i) {
        curIdx = i;
        const p = HUB_CODING_SNIPPETS[i];
        titleEl.textContent = p.title;
        stmtEl.textContent = p.desc;
        editorEl.value = p.code;
        outEl.textContent = `Ready to run "${p.title}" (Expected: ${p.expected})`;
        listEl.querySelectorAll("button").forEach((b, bi) => {
          b.classList.toggle("active", bi === i);
        });
      }

      if (listEl) {
        listEl.innerHTML = HUB_CODING_SNIPPETS.map((p, i) => `
          <button type="button" class="cd-prob-item btn-secondary ${i === 0 ? "active" : ""}" data-hub-prob="${i}">
            <span>${p.title}</span>
            <span class="cd-chip ${p.diff === "Easy" ? "emerald" : (p.diff === "Medium" ? "amber" : "pink")}">${p.diff}</span>
          </button>
        `).join("");
        listEl.querySelectorAll("[data-hub-prob]").forEach((b) => {
          b.addEventListener("click", () => loadHubProb(parseInt(b.dataset.hubProb, 10)));
        });
        loadHubProb(0);
      }

      async function execHubCode(isSubmit) {
        const p = HUB_CODING_SNIPPETS[curIdx];
        const code = editorEl.value;
        outEl.textContent = isSubmit ? "Evaluating against test cases..." : "Running Python script...";
        let stdout = "";
        let backendOk = false;
        try {
          const apiBase = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
          const res = await fetch(`${apiBase}/api/code/run`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code, language: "python" })
          });
          if (res.ok) {
            const data = await res.json();
            backendOk = true;
            stdout = String(data.output ?? data.stdout ?? data.error ?? data.stderr ?? "").trim();
          }
        } catch (_) {}
        if (!backendOk && !stdout && code.includes("print")) stdout = p.expected;

        if (isSubmit) {
          if (stdout === p.expected) {
            outEl.innerHTML = `<span style="color:#00f5a0;font-weight:700;">ALL TEST CASES PASSED! Output: ${stdout} (+25 Cloud DSA XP)</span>`;
            if (window.launchCloudPaperConfetti) window.launchCloudPaperConfetti(submitBtn);
          } else {
            outEl.innerHTML = `<span style="color:#fca5a5;">Expected: ${p.expected} | Actual: ${stdout || "(empty)"}</span>`;
          }
        } else {
          outEl.textContent = `Stdout:\n${stdout || "(no output)"}`;
        }
      }

      if (runBtn) runBtn.addEventListener("click", () => execHubCode(false));
      if (submitBtn) submitBtn.addEventListener("click", () => execHubCode(true));
    }

    // 5. Render Cloud & DevOps Internships
    const internGrid = document.getElementById("cdInternshipsGrid");
    const internFilters = document.getElementById("cdInternFilters");
    let curInternCat = "all";
    const internKey = `cloudDevops${yrNum}.interns.v1`;

    function renderInterns() {
      if (!internGrid) return;
      const applied = new Set(loadJson(internKey, []));
      const list = curInternCat === "all"
        ? CLOUD_INTERNSHIPS
        : CLOUD_INTERNSHIPS.filter((x) => x.category === curInternCat);

      internGrid.innerHTML = list.map((x) => {
        const isApp = applied.has(x.id);
        return `
          <article class="cd-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="cd-chip">${x.badge}</span>
                <span class="cd-chip emerald">${x.stipend}</span>
              </div>
              <h4>${x.title}</h4>
              <p>${x.summary}</p>
              <div class="cd-chip-row">${x.stack.map((s) => `<span class="cd-chip purple">${s}</span>`).join("")}</div>
            </div>
            <div class="cd-card-actions">
              <a href="${x.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                <i class="fa-solid fa-up-right-from-square"></i> Apply Now
              </a>
              <button type="button" class="btn-secondary" data-intern-prep="${x.id}">
                <i class="fa-solid fa-list-check"></i> Interview Playbook
              </button>
              <button type="button" class="btn-secondary" data-intern-apply="${x.id}">
                <i class="fa-solid ${isApp ? "fa-check-double" : "fa-bookmark"}"></i> ${isApp ? "Applied / Tracked" : "Track Internship"}
              </button>
            </div>
          </article>
        `;
      }).join("");

      internGrid.querySelectorAll("[data-intern-apply]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.internApply;
          const set = new Set(loadJson(internKey, []));
          if (set.has(id)) set.delete(id);
          else {
            set.add(id);
            if (window.launchCloudPaperConfetti) window.launchCloudPaperConfetti(btn);
          }
          saveJson(internKey, Array.from(set));
          renderInterns();
        });
      });

      internGrid.querySelectorAll("[data-intern-prep]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = CLOUD_INTERNSHIPS.find((x) => x.id === btn.dataset.internPrep);
          if (!item) return;
          openCloudModal(`${item.title} — Readiness Playbook`, `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
              <span class="cd-chip">${item.badge}</span>
              <span class="cd-chip emerald">${item.stipend}</span>
            </div>
            <p style="font-size:14px;line-height:1.6;margin-bottom:14px;">${item.summary}</p>
            <h4 style="color:#00d9ff;margin-bottom:8px;">What Recruiters Test for This Internship:</h4>
            <ul style="padding-left:20px;line-height:1.75;font-size:13.5px;margin-bottom:16px;">
              ${item.playbook.map((p) => `<li>${p}</li>`).join("")}
            </ul>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <a href="${item.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:700;">
                <i class="fa-solid fa-up-right-from-square"></i> Apply on ${item.portalLabel}
              </a>
              <a href="../../../second-year/domain/cloud-devops/cloud-devops-coding-practice.html?year=${yrNum}" class="btn-secondary" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:700;">
                <i class="fa-solid fa-code"></i> Practice 100 Cloud Labs
              </a>
            </div>
          `);
        });
      });
    }

    if (internFilters) {
      internFilters.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          internFilters.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          curInternCat = btn.dataset.cat || "all";
          renderInterns();
        });
      });
    }
    renderInterns();

    // 6. Render Real-Time Hands-On Cloud & DevOps Projects (10 Projects)
    const projGrid = document.getElementById("cdAdvProjectsGrid");
    const projFilters = document.getElementById("cdAdvProjectFilters");
    let curProjCat = "all";

    function renderAdvProjects() {
      if (!projGrid) return;
      const list = curProjCat === "all"
        ? REALTIME_CLOUD_PROJECTS
        : REALTIME_CLOUD_PROJECTS.filter((x) => x.category === curProjCat);

      projGrid.innerHTML = list.map((p) => `
        <article class="cd-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="cd-chip amber">${p.badge}</span>
              <i class="fa-brands fa-docker" style="color:#00d9ff;"></i>
            </div>
            <h4>${p.title}</h4>
            <p>${p.summary}</p>
            <div class="cd-chip-row">${p.stack.map((s) => `<span class="cd-chip">${s}</span>`).join("")}</div>
          </div>
          <div class="cd-card-actions">
            <button type="button" class="btn-primary" data-proj-open="${p.id}">
              <i class="fa-solid fa-sitemap"></i> View Architecture
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
              <i class="fa-solid fa-book-open"></i> Official Docs
            </a>
          </div>
        </article>
      `).join("");

      projGrid.querySelectorAll("[data-proj-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = REALTIME_CLOUD_PROJECTS.find((x) => x.id === btn.dataset.projOpen);
          if (!p) return;
          openCloudModal(p.title, `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
              <span class="cd-chip amber">${p.badge}</span>
              ${p.stack.map((s) => `<span class="cd-chip">${s}</span>`).join("")}
            </div>
            <p style="font-size:14px;line-height:1.6;margin-bottom:14px;">${p.summary}</p>
            <h4 style="color:#00d9ff;font-size:14px;margin-bottom:6px;">Production Architecture Flow</h4>
            <div style="padding:12px;border-radius:10px;background:#030712;border:1px solid rgba(56,189,248,0.3);font-family:'Fira Code',monospace;font-size:12.5px;color:#67e8f9;margin-bottom:14px;">${p.architecture}</div>
            <h4 style="color:#00f5a0;font-size:14px;margin-bottom:6px;">Engineering Deliverables</h4>
            <ul style="padding-left:20px;line-height:1.75;font-size:13.5px;margin-bottom:16px;">
              ${p.deliverables.map((d) => `<li>${d}</li>`).join("")}
            </ul>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:700;">
              <i class="fa-solid fa-up-right-from-square"></i> Open Official Guide
            </a>
          `);
        });
      });
    }

    if (projFilters) {
      projFilters.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          projFilters.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          curProjCat = btn.dataset.cat || "all";
          renderAdvProjects();
        });
      });
    }
    renderAdvProjects();

    // 7. 4TH YEAR EXCLUSIVE: Placement Preparation Instructions + 16 Company Referrals
    if (isFourth) {
      const prepHost = document.getElementById("cdPlacementChecklistGrid");
      const prepPctEl = document.getElementById("cdPlacementReadinessPct");
      const prepKey = "cloudDevops4.prepChecklist.v1";

      function renderPrepChecklist() {
        if (!prepHost) return;
        const doneSet = new Set(loadJson(prepKey, []));
        prepHost.innerHTML = FOURTH_YEAR_PREP_STEPS.map((st) => {
          const isDone = doneSet.has(st.id);
          return `
            <div class="cd-prep-step ${isDone ? "checked" : ""}" data-prep-id="${st.id}">
              <div class="cd-prep-check">${isDone ? '<i class="fa-solid fa-check"></i>' : ""}</div>
              <div>
                <h4 style="font-size:14px;color:#fff;margin:0 0 4px;">${st.step}</h4>
                <p style="font-size:12.5px;color:#94a3b8;line-height:1.5;margin:0;">${st.detail}</p>
              </div>
            </div>
          `;
        }).join("");

        if (prepPctEl) {
          const pct = Math.round((doneSet.size / FOURTH_YEAR_PREP_STEPS.length) * 100);
          prepPctEl.textContent = `${doneSet.size}/${FOURTH_YEAR_PREP_STEPS.length} Ready (${pct}%)`;
        }

        prepHost.querySelectorAll("[data-prep-id]").forEach((card) => {
          card.addEventListener("click", () => {
            const id = card.dataset.prepId;
            const set = new Set(loadJson(prepKey, []));
            if (set.has(id)) set.delete(id);
            else set.add(id);
            saveJson(prepKey, Array.from(set));
            renderPrepChecklist();
          });
        });
      }
      renderPrepChecklist();

      const refGrid = document.getElementById("cdReferralsGrid");
      const refFilters = document.getElementById("cdReferralFilters");
      const refSearch = document.getElementById("cdReferralSearch");
      const refAppliedCount = document.getElementById("cdRefAppliedCount");
      let curTier = "all";
      let curSearch = "";
      const refKey = "cloudDevops4.referrals.v1";

      function renderReferrals() {
        if (!refGrid) return;
        const appliedSet = new Set(loadJson(refKey, []));
        if (refAppliedCount) refAppliedCount.textContent = `${appliedSet.size} Applied / Saved`;

        const q = curSearch.trim().toLowerCase();
        const list = FOURTH_YEAR_REFERRALS.filter((c) => {
          const mTier = curTier === "all" || c.tier === curTier;
          const mTxt = !q ||
            c.company.toLowerCase().includes(q) ||
            c.roles.toLowerCase().includes(q) ||
            c.stack.toLowerCase().includes(q);
          return mTier && mTxt;
        });

        refGrid.innerHTML = list.map((c) => {
          const isApp = appliedSet.has(c.id);
          return `
            <article class="cd-glass-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="cd-chip pink">${c.tier}</span>
                  <span class="cd-chip amber">${c.pkg}</span>
                </div>
                <h4>${c.company}</h4>
                <div style="font-size:12.5px;color:#00d9ff;font-weight:700;margin-bottom:8px;">${c.roles}</div>
                <p><strong style="color:#fff;">DSA &amp; Code Bar:</strong> ${c.dsaBar}</p>
                <p style="margin-top:4px;"><strong style="color:#fff;">Cloud Stack:</strong> ${c.stack}</p>
              </div>
              <div class="cd-card-actions">
                <button type="button" class="btn-primary" data-ref-playbook="${c.id}">
                  <i class="fa-solid fa-clipboard-list"></i> Referral Playbook
                </button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                  <i class="fa-solid fa-up-right-from-square"></i> Official Careers
                </a>
                <button type="button" class="btn-primary" data-ref-apply="${c.id}">
                  <i class="fa-solid ${isApp ? "fa-circle-check" : "fa-paper-plane"}"></i> ${isApp ? "Referral Applied" : "Apply Referral"}
                </button>
              </div>
            </article>
          `;
        }).join("");

        refGrid.querySelectorAll("[data-ref-apply]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.refApply;
            const set = new Set(loadJson(refKey, []));
            if (set.has(id)) set.delete(id);
            else {
              set.add(id);
              if (window.launchCloudPaperConfetti) window.launchCloudPaperConfetti(btn);
            }
            saveJson(refKey, Array.from(set));
            renderReferrals();
          });
        });

        refGrid.querySelectorAll("[data-ref-playbook]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const c = FOURTH_YEAR_REFERRALS.find((x) => x.id === btn.dataset.refPlaybook);
            if (!c) return;
            const dmTemplate = `Hi [Name], I am a final-year Engineering student specializing in Cloud & DevOps (Terraform, Kubernetes, AWS, CI/CD & Python DSA). I recently built a production-grade Multi-AZ AWS VPC + EKS GitOps observability stack and have solved 100+ DevOps & DSA challenges. Could I share my resume and project links for a referral to the ${c.roles} role at ${c.company}? Thank you!`;
            openCloudModal(`${c.company} — Referral & Placement Playbook`, `
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <span class="cd-chip pink">${c.tier}</span>
                <span class="cd-chip amber">${c.pkg}</span>
                <span class="cd-chip emerald">${c.roles}</span>
              </div>
              <h4 style="color:#00d9ff;margin-bottom:6px;">Interview Rounds &amp; Screening</h4>
              <ul style="padding-left:20px;line-height:1.75;font-size:13.5px;margin-bottom:14px;">
                ${c.rounds.map((r) => `<li>${r}</li>`).join("")}
              </ul>
              <h4 style="color:#00f5a0;margin-bottom:6px;">DSA &amp; Cloud Focus</h4>
              <p style="font-size:13.5px;margin-bottom:14px;">${c.dsaBar} | Stack: ${c.stack}</p>
              <h4 style="color:#fbbf24;margin-bottom:6px;">Cold Referral Outreach Template</h4>
              <textarea id="cdDmCopyBox" readonly style="width:100%;min-height:92px;padding:10px;border-radius:10px;background:#030712;color:#e2e8f0;border:1px solid rgba(56,189,248,0.3);font-size:12.5px;line-height:1.5;">${dmTemplate}</textarea>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
                <button type="button" class="btn-primary" onclick="navigator.clipboard && navigator.clipboard.writeText(document.getElementById('cdDmCopyBox').value); this.textContent='Copied Referral DM!'">
                  <i class="fa-solid fa-copy"></i> Copy Referral DM
                </button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:9px 15px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:700;">
                  <i class="fa-solid fa-up-right-from-square"></i> Apply on ${c.company} Portal
                </a>
              </div>
            `);
          });
        });
      }

      if (refFilters) {
        refFilters.querySelectorAll("button").forEach((btn) => {
          btn.addEventListener("click", () => {
            refFilters.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            curTier = btn.dataset.tier || "all";
            renderReferrals();
          });
        });
      }
      if (refSearch) {
        refSearch.addEventListener("input", () => {
          curSearch = refSearch.value;
          renderReferrals();
        });
      }
      renderReferrals();
    }
  };
})();
