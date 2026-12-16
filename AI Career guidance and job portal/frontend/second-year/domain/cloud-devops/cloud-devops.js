/**
 * ====================================================================
 * CLOUD & DEVOPS ENGINEERING DOMAIN CONTROLLER
 * 100% Working Interactive Features: Tabs, Terminal, Cost Calc, Roadmap
 * ====================================================================
 */

// Global State
let activeTab = 'modules';
let soundEnabled = true;
let terminalHistory = [];
let terminalHistoryIdx = -1;

// Web Audio API Synthesizer (Zero Dependencies)
const audioCtx = (window.AudioContext || window.webkitAudioContext) ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playTone(freq, type = 'sine', duration = 0.1, gainValue = 0.08) {
    if (!soundEnabled || !audioCtx) return;
    try {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(gainValue, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.warn("Audio error:", e);
    }
}

function playSuccessChime() {
    playTone(523.25, 'triangle', 0.1, 0.1);
    setTimeout(() => playTone(659.25, 'triangle', 0.1, 0.1), 80);
    setTimeout(() => playTone(783.99, 'triangle', 0.2, 0.1), 160);
}

// DOM Initialization
document.addEventListener("DOMContentLoaded", () => {
    renderModules();
    renderWeeklyRoadmap();
    renderResources();
    renderProjects();
    renderInterviewQuestions();
    initCostCalculator();
    initTerminal();
    updateProgressStats();
});

/* =========================================================
   1. TAB SWITCHING
   ========================================================= */
function switchTab(tabId) {
    playTone(480, 'sine', 0.06, 0.05);
    activeTab = tabId;

    document.querySelectorAll(".domain-tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tabId);
    });

    const views = ['modules', 'roadmap', 'terminal', 'resources', 'projects', 'cost-calc', 'interview'];
    views.forEach(v => {
        const el = document.getElementById(`tabView_${v}`);
        if (el) el.style.display = (v === tabId) ? 'block' : 'none';
    });

    if (tabId === 'terminal') {
        const input = document.getElementById("terminalInput");
        if (input) setTimeout(() => input.focus(), 100);
    }
}

/* =========================================================
   2. RENDER 8 CORE MODULES
   ========================================================= */
const MODULE_PAGE_MAP = {
    'mod-1': 'linux-fundamentals.html',
    'mod-2': 'gitops-fundamentals.html',
    'mod-3': 'docker-fundamentals.html',
    'mod-4': 'kubernetes-fundamentals.html',
    'mod-5': 'aws-cloud-fundamentals.html',
    'mod-6': 'terraform-fundamentals.html',
    'mod-7': 'cicd-pipeline-fundamentals.html',
    'mod-8': 'sre-observability-fundamentals.html'
};

function renderModules() {
    const container = document.getElementById("modulesGridContainer");
    if (!container || !window.CLOUD_DEVOPS_DATA) return;

    // If static HTML cards already exist, retain them for instant 0ms access
    if (container.children && container.children.length >= 8) {
        return;
    }

    const modules = window.CLOUD_DEVOPS_DATA.modules || [];
    container.innerHTML = modules.map(m => {
        const targetPage = MODULE_PAGE_MAP[m.id] || 'linux-fundamentals.html';
        return `
            <div class="module-card" style="--accent: ${m.accentColor}; cursor: pointer;" onclick="window.location.href='${targetPage}'">
                <div>
                    <div class="module-top">
                        <div class="module-icon-box">
                            <i class="${m.icon}"></i>
                        </div>
                        <span class="module-badge">${m.badge}</span>
                    </div>
                    <h3>${m.number}. ${m.title}</h3>
                    <p>${m.shortDesc}</p>
                    <div class="skill-tags-row">
                        ${m.keySkills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                    </div>
                </div>
                <div class="module-action-row">
                    <span style="font-size: 11.5px; color: var(--text-dim);">
                        <i class="fa-solid fa-layer-group"></i> ${m.topicsCount} Key Topics
                    </span>
                    <button class="module-learn-btn" onclick="event.stopPropagation(); window.location.href='${targetPage}'">
                        <span>Start Learning</span>
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function openModuleDetail(modId) {
    const targetPage = MODULE_PAGE_MAP[modId] || 'linux-fundamentals.html';
    window.location.href = targetPage;
}
window.openModuleDetail = openModuleDetail;

/* =========================================================
   3. WEEKLY ROADMAP CHECKLIST & PROGRESS
   ========================================================= */
function getCompletedWeeks() {
    return JSON.parse(localStorage.getItem("cloud_devops_completed_weeks") || "[]");
}

function renderWeeklyRoadmap() {
    const container = document.getElementById("roadmapWeeksContainer");
    if (!container || !window.CLOUD_DEVOPS_DATA) return;

    const weeks = window.CLOUD_DEVOPS_DATA.weeks || [];
    const completed = getCompletedWeeks();

    container.innerHTML = weeks.map(w => {
        const isDone = completed.includes(w.week);
        return `
            <div class="module-card" style="margin-bottom: 16px; padding: 20px; border-left: 4px solid ${isDone ? 'var(--emerald)' : 'var(--cyan)'};">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; flex-wrap: wrap;">
                    <div style="flex: 1; min-width: 260px;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px;">
                            <span style="font-size: 11px; padding: 3px 8px; border-radius: 6px; background: rgba(0,217,255,0.15); color: var(--cyan); font-weight: 700;">Week ${w.week}</span>
                            <span style="font-size: 11px; color: var(--text-dim);">${w.quarter} • ${w.module}</span>
                        </div>
                        <h4 style="font-size: 16px; color: #fff; font-weight: 700; margin-bottom: 6px;">${w.title}</h4>
                        <p style="font-size: 13px; color: var(--text-sub); line-height: 1.5; margin-bottom: 10px;">${w.objectives}</p>
                        <div style="background: rgba(4, 9, 22, 0.8); border: 1px solid rgba(56, 189, 248, 0.2); border-radius: 8px; padding: 8px 12px; font-family: 'Fira Code', monospace; font-size: 12px; color: #67e8f9; margin-bottom: 8px;">
                            <i class="fa-solid fa-terminal" style="color: var(--emerald); margin-right: 6px;"></i> ${w.commandToLearn}
                        </div>
                        <div style="font-size: 12px; color: #fde68a;">
                            <i class="fa-solid fa-flask" style="color: #f59e0b; margin-right: 4px;"></i> <strong>Lab Mission:</strong> ${w.lab}
                        </div>
                    </div>
                    <button onclick="toggleWeekCompleted(${w.week}, this)" style="padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: 700; cursor: pointer; border: 1px solid ${isDone ? 'var(--emerald)' : 'rgba(255,255,255,0.2)'}; background: ${isDone ? 'rgba(0, 245, 160, 0.18)' : 'rgba(255,255,255,0.06)'}; color: ${isDone ? 'var(--emerald)' : 'var(--text-dim)'};">
                        <i class="fa-solid ${isDone ? 'fa-circle-check' : 'fa-circle'}"></i> ${isDone ? 'Completed (+20 XP)' : 'Mark as Done'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function toggleWeekCompleted(weekNum, btn) {
    let completed = getCompletedWeeks();
    let xp = parseInt(localStorage.getItem("cloud_devops_xp") || "1200", 10);

    if (completed.includes(weekNum)) {
        completed = completed.filter(w => w !== weekNum);
        showToast(`Week ${weekNum} unmarked.`);
    } else {
        completed.push(weekNum);
        xp += 20;
        localStorage.setItem("cloud_devops_xp", xp.toString());
        playSuccessChime();
        showToast(`Week ${weekNum} Completed! (+20 XP)`);
    }

    localStorage.setItem("cloud_devops_completed_weeks", JSON.stringify(completed));
    renderWeeklyRoadmap();
    updateProgressStats();
}

function updateProgressStats() {
    const completed = getCompletedWeeks();
    const total = 52;
    const pct = Math.round((completed.length / total) * 100);
    const xp = parseInt(localStorage.getItem("cloud_devops_xp") || "1200", 10);

    const countEl = document.getElementById("statCompletedWeeks");
    const pctEl = document.getElementById("statProgressPct");
    const xpEl = document.getElementById("xpDisplay");
    const barEl = document.getElementById("progressBarFill");

    if (countEl) countEl.textContent = `${completed.length} / ${total}`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (xpEl) xpEl.textContent = `${xp} XP`;
    if (barEl) barEl.style.width = `${pct}%`;
}

/* =========================================================
   4. SIMULATED CLOUD & DEVOPS TERMINAL
   ========================================================= */
function initTerminal() {
    const input = document.getElementById("terminalInput");
    if (!input) return;

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const cmd = input.value.trim();
            if (cmd) executeTerminalCommand(cmd);
            input.value = "";
        }
    });

    renderTerminalChips();
}

function renderTerminalChips() {
    const container = document.getElementById("terminalQuickChips");
    if (!container || !window.CLOUD_DEVOPS_DATA) return;

    const challenges = window.CLOUD_DEVOPS_DATA.terminalChallenges || [];
    container.innerHTML = challenges.map(c => `
        <span class="cmd-chip" onclick="runCommandInTerminal('${c.expectedCommand}')">
            <i class="fa-solid fa-play" style="font-size: 9px; opacity: 0.7;"></i> ${c.expectedCommand}
        </span>
    `).join('') + `
        <span class="cmd-chip" onclick="runCommandInTerminal('clear')">clear</span>
        <span class="cmd-chip" onclick="runCommandInTerminal('help')">help</span>
    `;
}

function runCommandInTerminal(cmd) {
    const input = document.getElementById("terminalInput");
    if (input) input.value = cmd;
    executeTerminalCommand(cmd);
}

function executeTerminalCommand(cmd) {
    const outputBox = document.getElementById("terminalOutput");
    if (!outputBox) return;

    playTone(550, 'sine', 0.05, 0.05);

    if (cmd.toLowerCase() === "clear") {
        outputBox.innerHTML = `<div style="color: var(--text-dim); margin-bottom: 8px;">Cloud cluster terminal cleared. Type commands or click chips below.</div>`;
        return;
    }

    let response = "";
    const cleanCmd = cmd.toLowerCase().trim();

    if (cleanCmd === "help") {
        response = `Available simulated commands:
  • docker ps                  - List running containers
  • docker images              - List locally cached images
  • kubectl get pods -A        - Inspect pods across all namespaces
  • kubectl get nodes          - List cluster worker and master nodes
  • kubectl get svc            - List cluster networking services
  • terraform plan             - Generate execution preview
  • terraform apply            - Provision simulated resources
  • curl -I localhost:8080/health - Test HTTP API health endpoint
  • git status                 - Show working tree status
  • uptime                     - System load average and uptime
  • free -m                    - Inspect memory usage
  • clear                      - Clear terminal output`;
    } else if (cleanCmd.startsWith("docker ps")) {
        response = `CONTAINER ID   IMAGE          COMMAND                  CREATED         STATUS         PORTS                  NAMES
a1b2c3d4e5f6   nginx:alpine   "/docker-entrypoint.…"   4 minutes ago   Up 4 minutes   0.0.0.0:80->80/tcp     web-frontend
9876543210ab   redis:7-alpine "docker-entrypoint.s…"   7 minutes ago   Up 7 minutes   0.0.0.0:6379->6379/tcp cache-service
4f5e6d7c8b9a   postgres:16    "docker-entrypoint.s…"   10 minutes ago  Up 10 minutes  0.0.0.0:5432->5432/tcp main-db`;
    } else if (cleanCmd.startsWith("docker images")) {
        response = `REPOSITORY   TAG       IMAGE ID       CREATED        SIZE
myapp        1.0       7c8d9e0f1a2b   2 hours ago    34.2MB
nginx        alpine    9a8b7c6d5e4f   2 weeks ago    23.5MB
redis        7-alpine  1b2c3d4e5f6a   3 weeks ago    38.1MB
postgres     16        4a5b6c7d8e9f   1 month ago    379MB`;
    } else if (cleanCmd.startsWith("kubectl get pods")) {
        response = `NAMESPACE     NAME                               READY   STATUS    RESTARTS   AGE
production    api-deployment-7b8994f796-2k7p9    1/1     Running   0          18m
production    api-deployment-7b8994f796-4m5n6    1/1     Running   0          18m
production    web-deployment-5c468499bf-8x9y0    1/1     Running   0          24m
kube-system   coredns-5dd5756b68-7v8w9           1/1     Running   0          42d
kube-system   aws-node-9v8x7                     1/1     Running   0          42d`;
    } else if (cleanCmd.startsWith("kubectl get nodes")) {
        response = `NAME                                            STATUS   ROLES    AGE   VERSION
ip-10-0-1-142.ap-south-1.compute.internal       Ready    <none>   42d   v1.29.2-eks
ip-10-0-2-88.ap-south-1.compute.internal        Ready    <none>   42d   v1.29.2-eks
ip-10-0-3-205.ap-south-1.compute.internal       Ready    <none>   42d   v1.29.2-eks`;
    } else if (cleanCmd.startsWith("terraform plan")) {
        response = `Terraform will perform the following actions:

  # module.vpc.aws_vpc.main will be created
  + resource "aws_vpc" "main" {
      + cidr_block           = "10.0.0.0/16"
      + enable_dns_hostnames = true
      + tags                 = { "Environment" = "production" }
    }

Plan: 6 to add, 0 to change, 0 to destroy.`;
    } else if (cleanCmd.startsWith("curl")) {
        response = `HTTP/1.1 200 OK
Server: nginx/1.25.4
Content-Type: application/json
X-Cluster-Region: ap-south-1
Response-Time: 1.4ms

{"status":"healthy","database":"connected","nodes_active":3}`;
    } else if (cleanCmd === "git status") {
        response = `On branch main
Your branch is up to date with 'origin/main'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   k8s/deployment.yaml
	new file:   terraform/vpc.tf`;
    } else if (cleanCmd === "uptime") {
        response = ` 14:25:00 up 42 days,  3:14,  2 users,  load average: 0.18, 0.24, 0.20`;
    } else if (cleanCmd.startsWith("free")) {
        response = `               total        used        free      shared  buff/cache   available
Mem:           15984        4820        7210         128        3954       10814
Swap:           4096           0        4096`;
    } else {
        response = `bash: command not found: ${cmd}. Type 'help' to view available simulated commands.`;
    }

    outputBox.innerHTML += `
        <div style="margin-top: 8px;">
            <span style="color: var(--emerald); font-weight: 700;">devops@cloud-cluster:~$</span> 
            <span style="color: #fff;">${cmd}</span>
        </div>
        <div style="color: #cbd5e1; white-space: pre-wrap; margin-top: 4px; margin-bottom: 8px;">${response}</div>
    `;

    outputBox.scrollTop = outputBox.scrollHeight;
}

/* =========================================================
   5. CLOUD ARCHITECTURE COST ESTIMATOR TOOL
   ========================================================= */
function initCostCalculator() {
    const ec2Input = document.getElementById("calcEC2");
    const s3Input = document.getElementById("calcS3");
    const eksInput = document.getElementById("calcEKS");
    const rdsInput = document.getElementById("calcRDS");

    if (ec2Input) ec2Input.addEventListener("input", updateCostEstimate);
    if (s3Input) s3Input.addEventListener("input", updateCostEstimate);
    if (eksInput) eksInput.addEventListener("input", updateCostEstimate);
    if (rdsInput) rdsInput.addEventListener("input", updateCostEstimate);

    updateCostEstimate();
}

function updateCostEstimate() {
    const ec2 = parseInt(document.getElementById("calcEC2")?.value || "2", 10);
    const s3 = parseInt(document.getElementById("calcS3")?.value || "50", 10);
    const eks = parseInt(document.getElementById("calcEKS")?.value || "2", 10);
    const rds = document.getElementById("calcRDS")?.value || "small";

    document.getElementById("valEC2").textContent = `${ec2} Instances`;
    document.getElementById("valS3").textContent = `${s3} GB`;
    document.getElementById("valEKS").textContent = `${eks} Worker Nodes`;

    // AWS pricing estimation
    // EC2 t3.medium: ~$30/mo
    // S3 Standard: $0.023/GB
    // EKS Cluster fee: $73/mo + nodes ($30/node)
    // RDS: db.t3.micro: $18, db.t3.small: $35, db.t3.medium: $70
    let rdsCost = 35;
    if (rds === "micro") rdsCost = 18;
    if (rds === "medium") rdsCost = 70;

    const monthlyUSD = Math.round((ec2 * 30.5) + (s3 * 0.023) + (eks > 0 ? (73 + eks * 30.5) : 0) + rdsCost);
    const monthlyINR = Math.round(monthlyUSD * 86.5);

    document.getElementById("costEstimateUSD").textContent = `$${monthlyUSD} / mo`;
    document.getElementById("costEstimateINR").textContent = `≈ ₹${monthlyINR.toLocaleString('en-IN')} / month`;
}

/* =========================================================
   6. VERIFIED RESOURCES VAULT
   ========================================================= */
let activeResourceFilter = 'all';

function renderResources() {
    const container = document.getElementById("resourcesGridContainer");
    if (!container || !window.CLOUD_DEVOPS_DATA) return;

    const resources = window.CLOUD_DEVOPS_DATA.resources || [];
    const search = (document.getElementById("resourceSearchInput")?.value || "").toLowerCase();

    const filtered = resources.filter(r => {
        const matchCat = activeResourceFilter === 'all' || r.category.toLowerCase().includes(activeResourceFilter.toLowerCase());
        const matchSearch = !search || (r.title + ' ' + r.description + ' ' + r.provider).toLowerCase().includes(search);
        return matchCat && matchSearch;
    });

    container.innerHTML = filtered.map(r => `
        <div class="module-card" style="padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <span class="badge-tag badge-category" style="font-size: 11px;">${r.category}</span>
                <span style="font-size: 11px; color: var(--emerald); font-weight: 700;"><i class="fa-solid fa-lock-open"></i> 100% Free</span>
            </div>
            <h4 style="font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 6px;">${r.title}</h4>
            <p style="font-size: 12.5px; color: var(--text-dim); line-height: 1.5; margin-bottom: 16px;">${r.description}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 12px;">
                <span style="font-size: 11.5px; color: var(--text-muted);"><i class="fa-solid fa-building"></i> ${r.provider}</span>
                <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="blink-glow-btn" style="padding: 6px 14px; font-size: 12px; text-decoration: none;">
                    <span>Open Official Resource</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        </div>
    `).join('');
}

function filterResources(btn, cat) {
    playTone(400, 'sine', 0.05, 0.04);
    document.querySelectorAll(".res-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    activeResourceFilter = cat;
    renderResources();
}

function handleResourceSearch() {
    renderResources();
}

/* =========================================================
   7. PORTFOLIO PROJECTS
   ========================================================= */
function renderProjects() {
    const container = document.getElementById("projectsContainer");
    if (!container || !window.CLOUD_DEVOPS_DATA) return;

    const projects = window.CLOUD_DEVOPS_DATA.projects || [];
    container.innerHTML = projects.map(p => `
        <div class="module-card" style="margin-bottom: 22px; padding: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 10px;">
                <span style="font-size: 12px; font-weight: 700; color: var(--cyan); text-transform: uppercase;">
                    <i class="fa-solid fa-certificate"></i> ${p.badge}
                </span>
                <span class="badge-tag badge-diff-intermediate">${p.difficulty}</span>
            </div>
            <h3 style="font-size: 18px; color: #fff; font-weight: 700; margin-bottom: 10px;">${p.title}</h3>
            <p style="font-size: 14px; color: var(--text-sub); line-height: 1.6; margin-bottom: 16px;">${p.description}</p>
            
            <div style="margin-bottom: 16px;">
                <strong style="font-size: 12px; color: var(--emerald); text-transform: uppercase; display: block; margin-bottom: 6px;">Key Deliverables:</strong>
                <ul style="padding-left: 20px; font-size: 13px; color: var(--text-dim); line-height: 1.6;">
                    ${p.deliverables.map(d => `<li>${d}</li>`).join('')}
                </ul>
            </div>

            <div style="background: rgba(0, 217, 255, 0.08); border: 1px dashed rgba(0, 217, 255, 0.3); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px;">
                <strong style="font-size: 12px; color: var(--cyan); display: block; margin-bottom: 4px;">
                    <i class="fa-solid fa-file-lines"></i> Production Resume Bullet Point:
                </strong>
                <span style="font-size: 13px; color: #e2e8f0; font-style: italic;">"${p.resumeBullet}"</span>
            </div>

            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                ${p.techStack.map(t => `<span class="skill-tag" style="background: rgba(255,255,255,0.06); color: #fff;">${t}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

/* =========================================================
   8. CLOUD & DEVOPS INTERVIEW Q&AS
   ========================================================= */
function renderInterviewQuestions() {
    const container = document.getElementById("interviewContainer");
    if (!container || !window.CLOUD_DEVOPS_DATA) return;

    const questions = window.CLOUD_DEVOPS_DATA.interviewQuestions || [];
    container.innerHTML = questions.map((q, idx) => `
        <div class="module-card" style="margin-bottom: 20px; padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                <div style="display: flex; gap: 8px;">
                    <span class="badge-tag badge-category">${q.category}</span>
                    <span class="badge-tag badge-role">${q.role}</span>
                    <span class="badge-tag badge-diff-intermediate">${q.difficulty}</span>
                </div>
                <div>
                    ${(q.companies || []).map(c => `<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 4px; background: rgba(255,255,255,0.06); color: var(--text-dim); margin-left: 4px;">${c}</span>`).join('')}
                </div>
            </div>
            <h4 style="font-size: 17px; color: #fff; font-weight: 700; line-height: 1.5; margin-bottom: 14px;">${q.question}</h4>
            <button class="toggle-answer-btn" onclick="toggleCdAnswer(${idx}, this)">
                <i class="fa-solid fa-eye"></i> Show Model Answer &amp; Rubric
            </button>
            <div id="cdAnsBox_${idx}" style="display: none; margin-top: 18px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,0.08);">
                <div style="font-size: 14px; color: #e2e8f0; line-height: 1.7; white-space: pre-wrap;">${q.answer}</div>
                ${q.tips ? `
                    <div style="background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 10px; padding: 12px 16px; margin-top: 14px; font-size: 13px; color: #fde68a;">
                        <i class="fa-solid fa-lightbulb" style="color: #fbbf24; margin-right: 6px;"></i>
                        <strong>Interviewer Pro-Tip:</strong> ${q.tips}
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function toggleCdAnswer(idx, btn) {
    const box = document.getElementById(`cdAnsBox_${idx}`);
    if (!box) return;
    if (box.style.display === "block") {
        box.style.display = "none";
        btn.innerHTML = `<i class="fa-solid fa-eye"></i> Show Model Answer &amp; Rubric`;
    } else {
        playTone(550, 'sine', 0.08, 0.05);
        box.style.display = "block";
        btn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> Hide Model Answer`;
    }
}

/* =========================================================
   9. TOAST NOTIFICATIONS
   ========================================================= */
function showToast(msg) {
    const toast = document.getElementById("toastNotice");
    const m = document.getElementById("toastNoticeMsg");
    if (!toast || !m) return;
    m.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
}

function toggleSidebar() {
    const sb = document.getElementById("appSidebar");
    if (sb) sb.classList.toggle("mobile-open");
}
