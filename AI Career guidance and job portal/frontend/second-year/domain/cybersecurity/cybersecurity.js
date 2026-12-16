/**
 * Cyber Security Learning Portal - Interactive Engine
 * Handles modal workflows, challenge testing, search filtering, labs, tools, and local storage state.
 */

const CYBER_BASE = window.CYBER_BASE || "";

document.addEventListener("DOMContentLoaded", () => {
    initPortal();
});

function initPortal() {
    renderModules();
    renderTimeline();
    setupSearch();
    setupNotifications();
    setupModals();
    loadProgressState();
}

/* ==========================================================================
   RENDER LEARNING MODULES
   ========================================================================== */
function renderModules(filterText = "") {
    const container = document.getElementById("modulesGrid");
    if (!container || !window.CYBER_DATA) return;

    const query = filterText.toLowerCase().trim();
    const modules = window.CYBER_DATA.modules.filter(m => {
        if (!query) return true;
        const inTitle = m.title.toLowerCase().includes(query);
        const inTopics = m.topics.some(t => t.toLowerCase().includes(query));
        const inDesc = m.description.toLowerCase().includes(query);
        return inTitle || inTopics || inDesc;
    });

    if (modules.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-dim);">
                <i class="fa-solid fa-magnifying-glass" style="font-size: 28px; margin-bottom: 10px; color: var(--primary-cyan);"></i>
                <p>No cyber security modules found matching "${filterText}".</p>
            </div>
        `;
        return;
    }

    container.innerHTML = modules.map(m => `
        <div class="module-card" onclick="openModuleModal(${m.id})">
            <div class="module-card-top">
                <span class="module-number">${m.num}</span>
                <div class="module-icon-pill ${m.colorClass}">
                    <i class="fa-solid ${m.icon}"></i>
                </div>
            </div>
            <h4 class="module-card-title">${m.title}</h4>
            <ul class="module-topics-list">
                ${m.topics.map(t => `<li>${t}</li>`).join("")}
            </ul>
            <div class="module-card-footer">
                <span class="level-tag ${m.levelColor}">${m.level}</span>
                <span class="module-status-indicator ${m.status}">
                    ${m.status === 'completed' ? '<i class="fa-solid fa-circle-check"></i> Done' : 
                      m.status === 'in-progress' ? '<i class="fa-solid fa-spinner fa-spin"></i> Active' : 
                      '<i class="fa-solid fa-lock"></i> Locked'}
                </span>
            </div>
        </div>
    `).join("");
}

/* ==========================================================================
   RENDER TIMELINE
   ========================================================================== */
function renderTimeline() {
    const container = document.getElementById("pathTimeline");
    if (!container || !window.CYBER_DATA) return;

    container.innerHTML = window.CYBER_DATA.learningPath.map(item => `
        <div class="timeline-item ${item.status}">
            <div class="timeline-node">
                ${item.status === 'completed' ? '<i class="fa-solid fa-check"></i>' : 
                  item.status === 'current' ? '<i class="fa-solid fa-circle-dot"></i>' : 
                  '<i class="fa-solid fa-lock"></i>'}
            </div>
            <div class="timeline-content">
                <div class="timeline-header-row">
                    <span class="timeline-title">${item.step}. ${item.title}</span>
                    ${item.status === 'current' ? '<span class="current-status-pill">Current</span>' : ''}
                </div>
                <span class="timeline-weeks">(${item.weeks})</span>
                <p class="timeline-desc">${item.details}</p>
            </div>
        </div>
    `).join("");
}

/* ==========================================================================
   MODULE DETAILS MODAL
   ========================================================================== */
window.openModuleModal = function(moduleId) {
    const module = window.CYBER_DATA.modules.find(m => m.id === moduleId);
    if (!module) return;

    const modal = document.getElementById("universalModal");
    const title = document.getElementById("modalTitle");
    const sub = document.getElementById("modalSub");
    const icon = document.getElementById("modalIcon");
    const body = document.getElementById("modalBody");
    const actionBtn = document.getElementById("modalActionBtn");

    icon.className = `modal-header-icon ${module.colorClass}`;
    icon.innerHTML = `<i class="fa-solid ${module.icon}"></i>`;
    title.textContent = `Module ${module.num}: ${module.title}`;
    sub.textContent = `${module.level} Level • Estimated Duration: ${module.duration}`;

    body.innerHTML = `
        <div style="background: rgba(14, 22, 54, 0.5); padding: 16px; border-radius: 12px; border: 1px solid rgba(56, 189, 248, 0.15);">
            <p style="font-size: 13.5px; color: var(--text-main); line-height: 1.6;">${module.description}</p>
        </div>

        <div style="margin-top: 10px;">
            <h4 style="font-size: 15px; color: var(--primary-cyan); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                <i class="fa-solid fa-book-open"></i> Detailed 2nd-Year Syllabus & Core Concepts
            </h4>
            <div style="display: flex; flex-direction: column; gap: 14px;">
                ${module.syllabus.map(s => `
                    <div style="background: rgba(10, 16, 40, 0.7); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 10px; padding: 14px;">
                        <h5 style="color: var(--text-white); font-size: 13px; font-weight: 600; margin-bottom: 8px;">${s.heading}</h5>
                        <ul style="padding-left: 18px; color: var(--text-muted); font-size: 12px; display: flex; flex-direction: column; gap: 6px;">
                            ${s.points.map(p => `<li>${p}</li>`).join("")}
                        </ul>
                    </div>
                `).join("")}
            </div>
        </div>

        <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px; padding: 14px; margin-top: 6px;">
            <h5 style="color: #34d399; font-size: 13px; margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                <i class="fa-solid fa-laptop-code"></i> Practical Lab & Action Items:
            </h5>
            <p style="font-size: 12px; color: var(--text-main); line-height: 1.5;">${module.handsOnNotes}</p>
        </div>

        <div style="margin-top: 6px;">
            <h5 style="font-size: 13px; color: var(--text-white); margin-bottom: 10px;">Recommended Free Official Documentation:</h5>
            <div style="display: flex; flex-direction: column; gap: 6px;">
                ${module.recommendedReading.map(r => `
                    <a href="${r.url}" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(56, 189, 248, 0.15); border-radius: 8px; color: var(--primary-blue); font-size: 12px; text-decoration: none; transition: var(--transition);">
                        <span><i class="fa-solid fa-arrow-up-right-from-square" style="margin-right: 8px; font-size: 11px;"></i> ${r.title}</span>
                        <i class="fa-solid fa-angle-right" style="color: var(--text-dim);"></i>
                    </a>
                `).join("")}
            </div>
        </div>
    `;

    actionBtn.innerHTML = module.status === 'completed' 
        ? '<i class="fa-solid fa-circle-check"></i> Completed' 
        : '<i class="fa-solid fa-check-double"></i> Mark Module Complete';
    
    actionBtn.onclick = () => {
        toggleModuleCompletion(module.id);
        closeModal();
    };

    modal.classList.add("active");
};

/* ==========================================================================
   PRACTICE CHALLENGES MODAL
   ========================================================================== */
window.openChallengesModal = function() {
    const modal = document.getElementById("universalModal");
    const title = document.getElementById("modalTitle");
    const sub = document.getElementById("modalSub");
    const icon = document.getElementById("modalIcon");
    const body = document.getElementById("modalBody");
    const actionBtn = document.getElementById("modalActionBtn");

    icon.className = "modal-header-icon cyan";
    icon.innerHTML = '<i class="fa-solid fa-code"></i>';
    title.textContent = "Cyber Security Practice Challenges";
    sub.textContent = "50+ Coding, CTF, and Security Verification Challenges";

    const ch = window.CYBER_DATA.challenges;

    body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 16px;">
            <p style="font-size: 13px; color: var(--text-muted);">
                Test your practical cybersecurity defense and scripting knowledge. Solve the challenge below and submit the flag or correct command.
            </p>

            ${ch.map((c, idx) => `
                <div style="background: rgba(10, 16, 40, 0.85); border: 1px solid rgba(56, 189, 248, 0.2); border-radius: 12px; padding: 18px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <h4 style="font-size: 14px; color: var(--text-white); font-weight: 700;">Challenge #${idx + 1}: ${c.title}</h4>
                        <div style="display: flex; gap: 8px;">
                            <span style="font-size: 11px; padding: 2px 8px; border-radius: 10px; background: rgba(56, 189, 248, 0.15); color: var(--primary-cyan);">${c.category}</span>
                            <span style="font-size: 11px; padding: 2px 8px; border-radius: 10px; background: rgba(168, 85, 247, 0.15); color: #c084fc;">+${c.points} Pts</span>
                        </div>
                    </div>
                    <p style="font-size: 12.5px; color: var(--text-main); margin-bottom: 10px; line-height: 1.4;">${c.description}</p>
                    
                    <div style="background: #050814; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; padding: 12px; font-family: var(--font-mono); font-size: 11.5px; color: #38bdf8; overflow-x: auto; margin-bottom: 12px; white-space: pre-wrap;">${c.initialCode}</div>

                    <div style="display: flex; gap: 10px; align-items: center;">
                        <input type="text" id="flagInput_${c.id}" placeholder="Enter flag or solution..." style="flex: 1; background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 8px; padding: 8px 12px; color: #fff; font-size: 12px; font-family: var(--font-mono); outline: none;">
                        <button onclick="verifyFlag('${c.id}')" style="padding: 8px 16px; background: #2563eb; color: #fff; border: none; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; transition: var(--transition);">Submit Flag</button>
                    </div>
                    <div id="result_${c.id}" style="margin-top: 8px; font-size: 12px;"></div>
                </div>
            `).join("")}
        </div>
    `;

    actionBtn.style.display = "none";
    modal.classList.add("active");
};

window.verifyFlag = function(challengeId) {
    const ch = window.CYBER_DATA.challenges.find(c => c.id === challengeId);
    if (!ch) return;

    const input = document.getElementById(`flagInput_${challengeId}`);
    const result = document.getElementById(`result_${challengeId}`);
    if (!input || !result) return;

    const val = input.value.trim();
    if (val.toLowerCase() === ch.flag.toLowerCase()) {
        result.innerHTML = `<span style="color: #34d399; font-weight: 600;"><i class="fa-solid fa-circle-check"></i> Correct Flag! (+${ch.points} Pts Awarded)</span>`;
        input.style.borderColor = "#10b981";
        incrementSolvedCount();
    } else {
        result.innerHTML = `<span style="color: #ef4444; font-weight: 500;"><i class="fa-solid fa-circle-xmark"></i> Incorrect answer. Hint: ${ch.hint}</span>`;
        input.style.borderColor = "#ef4444";
    }
};

/* ==========================================================================
   HANDS-ON LABS MODAL
   ========================================================================== */
window.openLabsModal = function() {
    const modal = document.getElementById("universalModal");
    const title = document.getElementById("modalTitle");
    const sub = document.getElementById("modalSub");
    const icon = document.getElementById("modalIcon");
    const body = document.getElementById("modalBody");
    const actionBtn = document.getElementById("modalActionBtn");

    icon.className = "modal-header-icon purple";
    icon.innerHTML = '<i class="fa-solid fa-flask"></i>';
    title.textContent = "Hands-on Cyber Security Labs";
    sub.textContent = "10 Guided Real-World Packet, Scanning, and Web Exploit Labs";

    const labs = window.CYBER_DATA.labs;

    body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 16px;">
            <p style="font-size: 13px; color: var(--text-muted);">
                Follow these structured step-by-step simulations created for 2nd-year engineering laboratory curriculum and self-paced security discovery.
            </p>

            ${labs.map((lab, i) => `
                <div style="background: rgba(10, 16, 40, 0.85); border: 1px solid rgba(168, 85, 247, 0.25); border-radius: 12px; padding: 18px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <h4 style="font-size: 14.5px; color: var(--text-white); font-weight: 700;">Lab 0${i + 1}: ${lab.title}</h4>
                        <div style="display: flex; gap: 8px;">
                            <span style="font-size: 11px; padding: 2px 8px; border-radius: 10px; background: rgba(56, 189, 248, 0.15); color: var(--primary-cyan);">${lab.category}</span>
                            <span style="font-size: 11px; padding: 2px 8px; border-radius: 10px; background: rgba(16, 185, 129, 0.15); color: #34d399;">⏱️ ${lab.duration}</span>
                        </div>
                    </div>
                    <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 12px;">${lab.description}</p>
                    
                    <h5 style="font-size: 12.5px; color: var(--primary-cyan); margin-bottom: 8px;"><i class="fa-solid fa-list-ol"></i> Step-by-Step Procedure:</h5>
                    <ol style="padding-left: 20px; font-size: 12px; color: var(--text-main); display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px;">
                        ${lab.steps.map(s => `<li>${s}</li>`).join("")}
                    </ol>

                    <div style="background: rgba(0, 229, 255, 0.06); border-left: 3px solid var(--primary-cyan); padding: 10px 14px; border-radius: 0 8px 8px 0; font-size: 12px; color: var(--text-white);">
                        <strong>Key Security Takeaway:</strong> ${lab.keyTakeaway}
                    </div>
                </div>
            `).join("")}
        </div>
    `;

    actionBtn.style.display = "none";
    modal.classList.add("active");
};

/* ==========================================================================
   PROJECTS LAB MODAL
   ========================================================================== */
window.openProjectsModal = function(projectId = null) {
    const modal = document.getElementById("universalModal");
    const title = document.getElementById("modalTitle");
    const sub = document.getElementById("modalSub");
    const icon = document.getElementById("modalIcon");
    const body = document.getElementById("modalBody");
    const actionBtn = document.getElementById("modalActionBtn");

    icon.className = "modal-header-icon indigo";
    icon.innerHTML = '<i class="fa-solid fa-folder-open"></i>';
    title.textContent = "Cyber Security Projects Lab";
    sub.textContent = "5 Production-Grade Security Tools for Your 2nd-Year Portfolio";

    const projects = window.CYBER_DATA.projects;
    const selected = projectId ? projects.find(p => p.id === projectId) : null;

    if (selected) {
        body.innerHTML = `
            <div style="background: rgba(10, 16, 40, 0.85); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 12px; padding: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <h3 style="font-size: 18px; color: var(--text-white); font-weight: 700;">${selected.title}</h3>
                    <span style="font-size: 11px; padding: 3px 10px; border-radius: 12px; background: rgba(56, 189, 248, 0.2); color: var(--primary-cyan); font-weight: 600;">${selected.badge}</span>
                </div>
                <p style="font-size: 12.5px; color: var(--primary-blue); font-family: var(--font-mono); margin-bottom: 12px;">Tech Stack: ${selected.tech}</p>
                <p style="font-size: 13.5px; color: var(--text-main); line-height: 1.6; margin-bottom: 18px;">${selected.description}</p>

                <h4 style="font-size: 14px; color: var(--primary-cyan); margin-bottom: 10px;"><i class="fa-solid fa-cube"></i> Key Architecture Features:</h4>
                <ul style="padding-left: 20px; font-size: 12.5px; color: var(--text-muted); display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px;">
                    ${selected.features.map(f => `<li>${f}</li>`).join("")}
                </ul>

                <a href="${selected.githubTemplate}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; background: linear-gradient(90deg, #2563eb, #3b82f6); color: #fff; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 600;">
                    <i class="fa-brands fa-github"></i> Explore Reference Implementation on GitHub
                </a>
            </div>
        `;
    } else {
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 14px;">
                <p style="font-size: 13px; color: var(--text-muted);">
                    Recruiters from TCS, Zoho, and Big 4 prioritize candidates with hands-on tool development. These 5 projects demonstrate real defensive and offensive competencies.
                </p>
                ${projects.map((p, idx) => `
                    <div onclick="openProjectsModal('${p.id}')" style="background: rgba(10, 16, 40, 0.8); border: 1px solid rgba(56, 189, 248, 0.15); border-radius: 10px; padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; transition: var(--transition);">
                        <div>
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 4px;">
                                <span style="font-weight: 700; color: var(--primary-cyan);">0${idx + 1}.</span>
                                <h4 style="font-size: 14px; color: var(--text-white);">${p.title}</h4>
                                <span style="font-size: 10px; padding: 2px 8px; border-radius: 8px; background: rgba(255, 255, 255, 0.06); color: #c084fc;">${p.badge}</span>
                            </div>
                            <p style="font-size: 11.5px; color: var(--text-dim); font-family: var(--font-mono);">${p.tech}</p>
                        </div>
                        <i class="fa-solid fa-angle-right" style="color: var(--text-dim);"></i>
                    </div>
                `).join("")}
            </div>
        `;
    }

    actionBtn.style.display = "none";
    modal.classList.add("active");
};

/* ==========================================================================
   QUICK TOOLS MODAL
   ========================================================================== */
window.openQuickToolModal = function(toolId) {
    const modal = document.getElementById("universalModal");
    const title = document.getElementById("modalTitle");
    const sub = document.getElementById("modalSub");
    const icon = document.getElementById("modalIcon");
    const body = document.getElementById("modalBody");
    const actionBtn = document.getElementById("modalActionBtn");

    icon.className = "modal-header-icon cyan";
    icon.innerHTML = '<i class="fa-solid fa-screwdriver-wrench"></i>';

    if (toolId === 'kali') {
        title.textContent = "Kali Linux Essential Commands";
        sub.textContent = "Quick reference guide for terminal security commands";
        const kali = window.CYBER_DATA.tools.find(t => t.id === 'kali');
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                ${kali.commands.map(c => `
                    <div style="background: rgba(10, 16, 40, 0.85); border: 1px solid rgba(56, 189, 248, 0.15); border-radius: 8px; padding: 12px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <code style="font-family: var(--font-mono); font-size: 12.5px; color: #38bdf8; display: block; margin-bottom: 4px;">${c.cmd}</code>
                            <span style="font-size: 11.5px; color: var(--text-muted);">${c.desc}</span>
                        </div>
                        <button onclick="navigator.clipboard.writeText('${c.cmd}'); alert('Copied command!');" style="padding: 5px 10px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 6px; color: #fff; font-size: 11px; cursor: pointer;">Copy</button>
                    </div>
                `).join("")}
            </div>
        `;
    } else if (toolId === 'wireshark') {
        title.textContent = "Wireshark Display Filter Generator";
        sub.textContent = "Instant display filters for packet analysis and CTFs";
        const ws = window.CYBER_DATA.tools.find(t => t.id === 'wireshark');
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                ${ws.filters.map(f => `
                    <div style="background: rgba(10, 16, 40, 0.85); border: 1px solid rgba(56, 189, 248, 0.15); border-radius: 8px; padding: 12px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span style="font-size: 12.5px; color: var(--text-white); font-weight: 600; display: block; margin-bottom: 4px;">${f.name}</span>
                            <code style="font-family: var(--font-mono); font-size: 12px; color: var(--primary-cyan);">${f.filter}</code>
                        </div>
                        <button onclick="navigator.clipboard.writeText('${f.filter.replace(/"/g, '&quot;')}'); alert('Copied filter!');" style="padding: 5px 10px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 6px; color: #fff; font-size: 11px; cursor: pointer;">Copy</button>
                    </div>
                `).join("")}
            </div>
        `;
    } else if (toolId === 'hashcat' || toolId === 'hasher') {
        title.textContent = "Cryptographic Hash Generator & Identifier";
        sub.textContent = "Generate SHA-256 digests and audit hash types";
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 14px;">
                <label style="font-size: 12px; color: var(--text-muted);">Enter plain text or string to hash:</label>
                <input type="text" id="hashInputText" placeholder="e.g. Password123!" style="background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 8px; padding: 10px 14px; color: #fff; font-size: 13px; font-family: var(--font-mono); outline: none;">
                <button onclick="generateLiveHash()" style="padding: 9px 18px; background: linear-gradient(90deg, #2563eb, #00e5ff); color: #fff; border: none; border-radius: 8px; font-weight: 600; font-size: 12.5px; cursor: pointer;">Calculate Hashes</button>

                <div id="hashResults" style="display: flex; flex-direction: column; gap: 10px; margin-top: 10px;"></div>
            </div>
        `;
    } else {
        // Online compiler / sandbox
        title.textContent = "Security Scripting Sandbox";
        sub.textContent = "Interactive in-browser Python security testing environment";
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 12px;">
                <p style="font-size: 12.5px; color: var(--text-muted);">Run quick security code snippets such as Base64 encodings, port check calculations, or Caesar shifts.</p>
                <textarea id="sandboxCode" rows="8" style="width: 100%; background: #050814; border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 8px; padding: 12px; color: #38bdf8; font-family: var(--font-mono); font-size: 12px; outline: none; resize: vertical;">// JavaScript In-Browser Security Playground
const plainText = "Confidential_BTech_Data_2024";
const base64Encoded = btoa(plainText);
console.log("Original Text: ", plainText);
console.log("Base64 Encoded: ", base64Encoded);
console.log("Base64 Decoded: ", atob(base64Encoded));</textarea>
                <button onclick="runSandboxCode()" style="align-self: flex-start; padding: 8px 18px; background: #2563eb; color: #fff; border: none; border-radius: 8px; font-weight: 600; font-size: 12px; cursor: pointer;">Run Script</button>
                <div id="sandboxOutput" style="background: #02040a; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; padding: 12px; font-family: var(--font-mono); font-size: 12px; color: #34d399; min-height: 60px;">Output will appear here...</div>
            </div>
        `;
    }

    actionBtn.style.display = "none";
    modal.classList.add("active");
};

window.generateLiveHash = async function() {
    const input = document.getElementById("hashInputText").value;
    const container = document.getElementById("hashResults");
    if (!input) {
        container.innerHTML = `<span style="color: #ef4444; font-size: 12px;">Please enter some text to hash.</span>`;
        return;
    }

    const msgBuffer = new TextEncoder().encode(input);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const sha256Hex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    container.innerHTML = `
        <div style="background: rgba(10, 16, 40, 0.9); border: 1px solid rgba(0, 229, 255, 0.3); border-radius: 8px; padding: 12px;">
            <span style="font-size: 11px; color: var(--text-dim); text-transform: uppercase; font-weight: 700;">SHA-256 (Standard Enterprise Cryptographic Hash):</span>
            <code style="display: block; font-family: var(--font-mono); font-size: 12px; color: #38bdf8; word-break: break-all; margin-top: 4px;">${sha256Hex}</code>
        </div>
        <div style="background: rgba(10, 16, 40, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; padding: 12px;">
            <span style="font-size: 11px; color: var(--text-dim); text-transform: uppercase; font-weight: 700;">Base64 Representation:</span>
            <code style="display: block; font-family: var(--font-mono); font-size: 12px; color: #c084fc; word-break: break-all; margin-top: 4px;">${btoa(input)}</code>
        </div>
    `;
};

window.runSandboxCode = function() {
    const code = document.getElementById("sandboxCode").value;
    const output = document.getElementById("sandboxOutput");
    const logs = [];
    const origLog = console.log;

    console.log = function(...args) {
        logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '));
        origLog.apply(console, args);
    };

    try {
        new Function(code)();
        output.innerHTML = logs.map(l => `<div>&gt; ${l}</div>`).join('') || "Script executed with no console output.";
    } catch (err) {
        output.innerHTML = `<span style="color: #ef4444;">Error: ${err.message}</span>`;
    } finally {
        console.log = origLog;
    }
};

/* ==========================================================================
   CAREER PREP & INTERVIEWS MODAL
   ========================================================================== */
window.openCareerModal = function() {
    const modal = document.getElementById("universalModal");
    const title = document.getElementById("modalTitle");
    const sub = document.getElementById("modalSub");
    const icon = document.getElementById("modalIcon");
    const body = document.getElementById("modalBody");
    const actionBtn = document.getElementById("modalActionBtn");

    icon.className = "modal-header-icon blue";
    icon.innerHTML = '<i class="fa-solid fa-briefcase"></i>';
    title.textContent = "Career & Campus Placement Blueprint";
    sub.textContent = "Target Companies, Packages, and Real Security Interview Q&As for 2nd Year Students";

    const prep = window.CYBER_DATA.careerPrep;

    body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 18px;">
            <div>
                <h4 style="font-size: 15px; color: var(--primary-cyan); margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-building"></i> Top Indian Recruiters Hiring 2nd/3rd Year Cyber Security Students:
                </h4>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                    ${prep.targetCompanies.map(c => `
                        <div style="background: rgba(10, 16, 40, 0.85); border: 1px solid rgba(56, 189, 248, 0.15); border-radius: 10px; padding: 14px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                <h5 style="font-size: 13.5px; color: var(--text-white); font-weight: 700;">${c.name}</h5>
                                <span style="font-size: 11.5px; color: #34d399; font-weight: 600;">💰 ${c.package}</span>
                            </div>
                            <p style="font-size: 12px; color: var(--primary-cyan); margin-bottom: 4px;">Target Roles: ${c.roles}</p>
                            <p style="font-size: 11.5px; color: var(--text-dim);"><i class="fa-solid fa-list-check"></i> Process: ${c.process}</p>
                        </div>
                    `).join("")}
                </div>
            </div>

            <div>
                <h4 style="font-size: 15px; color: #c084fc; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-comments"></i> Real Technical Campus Interview Questions & Answers:
                </h4>
                <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${prep.interviewQuestions.map((iq, i) => `
                        <div style="background: rgba(10, 16, 40, 0.7); border: 1px solid rgba(168, 85, 247, 0.2); border-radius: 10px; padding: 14px;">
                            <h5 style="color: var(--text-white); font-size: 13px; font-weight: 600; margin-bottom: 6px;">Q${i + 1}: ${iq.q}</h5>
                            <p style="color: var(--text-muted); font-size: 12px; line-height: 1.5;">${iq.a}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    actionBtn.style.display = "none";
    modal.classList.add("active");
};

/* ==========================================================================
   APTITUDE PRACTICE & PLACEMENT MODAL
   ========================================================================== */
window.openAptitudeModal = function(trackId = null) {
    const modal = document.getElementById("universalModal");
    const title = document.getElementById("modalTitle");
    const sub = document.getElementById("modalSub");
    const icon = document.getElementById("modalIcon");
    const body = document.getElementById("modalBody");
    const actionBtn = document.getElementById("modalActionBtn");

    icon.className = "modal-header-icon purple";
    icon.innerHTML = '<i class="fa-solid fa-brain"></i>';
    title.textContent = "Aptitude Practice & Placement Arena";
    sub.textContent = "Quantitative, Logical Reasoning & Company Placement Tests for 2nd Year";

    const apt = window.CYBER_DATA.aptitude;
    const questions = apt.sampleQuestions;

    body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 18px;">
            <!-- Top Banner CTA to 3000+ Question Bank -->
            <div style="background: linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(37, 99, 235, 0.25)); border: 1px solid rgba(168, 85, 247, 0.4); border-radius: 12px; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
                <div>
                    <h4 style="font-size: 15px; color: #fff; font-weight: 700; margin-bottom: 4px;">Complete 3,000+ Question Aptitude Arena</h4>
                    <p style="font-size: 12px; color: var(--text-muted);">Timed mocks, company-specific rounds (TCS, Infosys, Zoho), streak & XP tracking.</p>
                </div>
                <a href="${CYBER_BASE}../fullstack/aptitude-practice.html" target="_blank" style="padding: 9px 18px; background: linear-gradient(90deg, #7c3aed, #2563eb); color: #fff; border-radius: 8px; text-decoration: none; font-size: 12.5px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 0 15px rgba(124, 58, 237, 0.4);">
                    <span>Launch Full Arena (3,000+ Qs)</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>

            <!-- Interactive In-Portal Drill Questions -->
            <div>
                <h4 style="font-size: 14.5px; color: var(--primary-cyan); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-list-check"></i> High-Frequency Campus Aptitude Questions:
                </h4>
                <div style="display: flex; flex-direction: column; gap: 14px;">
                    ${questions.map((q, idx) => `
                        <div style="background: rgba(10, 16, 40, 0.85); border: 1px solid rgba(56, 189, 248, 0.18); border-radius: 12px; padding: 16px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
                                <span style="font-size: 11px; padding: 2px 8px; border-radius: 8px; background: rgba(56, 189, 248, 0.15); color: var(--primary-cyan); font-weight: 600;">${q.category}</span>
                                <span style="font-size: 11px; padding: 2px 8px; border-radius: 8px; background: rgba(168, 85, 247, 0.15); color: #c084fc; font-weight: 600;">🎯 ${q.company}</span>
                            </div>
                            <h5 style="font-size: 13.5px; color: var(--text-white); font-weight: 600; margin-bottom: 12px; line-height: 1.4;">Q${idx + 1}: ${q.q}</h5>
                            
                            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 10px;" id="options_grid_${q.id}">
                                ${q.options.map((opt, optIdx) => `
                                    <button onclick="checkAptitudeAnswer('${q.id}', ${optIdx}, ${q.correct})" id="opt_btn_${q.id}_${optIdx}" style="padding: 10px 12px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 8px; color: var(--text-main); font-size: 12px; text-align: left; cursor: pointer; transition: var(--transition);">
                                        ${opt}
                                    </button>
                                `).join("")}
                            </div>

                            <div id="apt_feedback_${q.id}" style="display: none; padding: 10px 14px; border-radius: 8px; margin-top: 8px; font-size: 12px;"></div>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    actionBtn.style.display = "none";
    modal.classList.add("active");
};

window.checkAptitudeAnswer = function(questionId, selectedIdx, correctIdx) {
    const q = window.CYBER_DATA.aptitude.sampleQuestions.find(item => item.id === questionId);
    if (!q) return;

    const feedback = document.getElementById(`apt_feedback_${questionId}`);
    const selectedBtn = document.getElementById(`opt_btn_${questionId}_${selectedIdx}`);
    const correctBtn = document.getElementById(`opt_btn_${questionId}_${correctIdx}`);

    // Disable all options for this question
    q.options.forEach((_, idx) => {
        const btn = document.getElementById(`opt_btn_${questionId}_${idx}`);
        if (btn) btn.disabled = true;
    });

    if (selectedIdx === correctIdx) {
        if (selectedBtn) {
            selectedBtn.style.background = "rgba(16, 185, 129, 0.25)";
            selectedBtn.style.borderColor = "#10b981";
            selectedBtn.style.color = "#34d399";
        }
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.background = "rgba(16, 185, 129, 0.12)";
            feedback.style.border = "1px solid rgba(16, 185, 129, 0.3)";
            feedback.innerHTML = `
                <div style="color: #34d399; font-weight: 700; margin-bottom: 4px;"><i class="fa-solid fa-circle-check"></i> Correct Answer!</div>
                <div style="color: var(--text-muted); line-height: 1.5;">${q.explanation}</div>
            `;
        }
        incrementSolvedCount();
    } else {
        if (selectedBtn) {
            selectedBtn.style.background = "rgba(239, 68, 68, 0.25)";
            selectedBtn.style.borderColor = "#ef4444";
            selectedBtn.style.color = "#f87171";
        }
        if (correctBtn) {
            correctBtn.style.background = "rgba(16, 185, 129, 0.25)";
            correctBtn.style.borderColor = "#10b981";
            correctBtn.style.color = "#34d399";
        }
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.background = "rgba(239, 68, 68, 0.1)";
            feedback.style.border = "1px solid rgba(239, 68, 68, 0.3)";
            feedback.innerHTML = `
                <div style="color: #ef4444; font-weight: 700; margin-bottom: 4px;"><i class="fa-solid fa-circle-xmark"></i> Incorrect! Correct was ${q.options[correctIdx]}</div>
                <div style="color: var(--text-muted); line-height: 1.5;"><strong>Explanation:</strong> ${q.explanation}</div>
            `;
        }
    }
};

/* ==========================================================================
   STATE & PROGRESS TRACKING (LOCALSTORAGE)
   ========================================================================== */
function loadProgressState() {
    const saved = localStorage.getItem("cyber_portal_progress");
    let completedModules = [1, 2, 3, 4]; // Default state from mock
    let solvedChallenges = 11;

    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            completedModules = parsed.completedModules || completedModules;
            solvedChallenges = parsed.solvedChallenges || solvedChallenges;
        } catch (e) {
            console.error(e);
        }
    }

    // Update modules status in memory
    window.CYBER_DATA.modules.forEach(m => {
        if (completedModules.includes(m.id)) {
            m.status = "completed";
        }
    });

    const percent = Math.round((completedModules.length / window.CYBER_DATA.modules.length) * 100);
    
    // Update visual circle and progress bars
    const circ = document.getElementById("progressCircle");
    const percentEl = document.getElementById("progressPercent");
    const modCountEl = document.getElementById("completedModulesCount");
    const chalCountEl = document.getElementById("challengesSolvedCount");
    const heroBar = document.getElementById("pathProgressFill");
    const heroText = document.getElementById("pathProgressText");

    if (circ) {
        // Circumference is 251.2
        const offset = 251.2 - (251.2 * percent / 100);
        circ.style.strokeDashoffset = offset;
    }
    if (percentEl) percentEl.textContent = `${percent}%`;
    if (modCountEl) modCountEl.textContent = completedModules.length;
    if (chalCountEl) chalCountEl.textContent = solvedChallenges;
    if (heroBar) heroBar.style.width = `${percent}%`;
    if (heroText) heroText.textContent = `${percent}% Overall Progress`;
}

function toggleModuleCompletion(moduleId) {
    const saved = localStorage.getItem("cyber_portal_progress");
    let state = { completedModules: [1, 2, 3, 4], solvedChallenges: 11 };
    if (saved) {
        try { state = JSON.parse(saved); } catch(e){}
    }

    if (state.completedModules.includes(moduleId)) {
        state.completedModules = state.completedModules.filter(id => id !== moduleId);
    } else {
        state.completedModules.push(moduleId);
    }

    localStorage.setItem("cyber_portal_progress", JSON.stringify(state));
    loadProgressState();
    renderModules();
    renderTimeline();
}

function incrementSolvedCount() {
    const saved = localStorage.getItem("cyber_portal_progress");
    let state = { completedModules: [1, 2, 3, 4], solvedChallenges: 11 };
    if (saved) {
        try { state = JSON.parse(saved); } catch(e){}
    }
    state.solvedChallenges += 1;
    localStorage.setItem("cyber_portal_progress", JSON.stringify(state));
    loadProgressState();
}

/* ==========================================================================
   SEARCH & NOTIFICATIONS
   ========================================================================== */
function setupSearch() {
    const input = document.getElementById("globalSearchInput");
    if (!input) return;

    input.addEventListener("input", (e) => {
        renderModules(e.target.value);
    });
}

function setupNotifications() {
    const btn = document.getElementById("notificationBtn");
    const dropdown = document.getElementById("notificationsDropdown");
    if (!btn || !dropdown) return;

    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target) && e.target !== btn) {
            dropdown.classList.remove("show");
        }
    });
}

function setupModals() {
    const modal = document.getElementById("universalModal");
    const closeBtn = document.getElementById("modalCloseBtn");
    const cancelBtn = document.getElementById("modalCancelBtn");

    if (closeBtn) closeBtn.onclick = closeModal;
    if (cancelBtn) cancelBtn.onclick = closeModal;

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }
}

window.closeModal = function() {
    const modal = document.getElementById("universalModal");
    if (modal) modal.classList.remove("active");
};
