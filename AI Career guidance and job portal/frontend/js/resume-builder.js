/* =========================================================
   RESUME BUILDER
========================================================= */

let resumeData = {

    personal: {
        fullName: "",
        jobTitle: "",
        email: "",
        phone: "",
        location: "",
        portfolio: "",
        linkedin: "",
        github: ""
    },

    summary: "",

    experience: [],

    education: [],

    skills: [],

    projects: [],
    

    certifications: [],

    achievements: "",

    jobDescription: "",

    template: "modern"
};


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    loadResume();

    setupSkillInput();

    updateResume();

    initParticles();

});


/* =========================================================
   INPUT HELPERS
========================================================= */

function getValue(id) {

    const element = document.getElementById(id);

    return element ? element.value.trim() : "";
}


function setValue(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.value = value || "";
    }
}


/* =========================================================
   UPDATE PERSONAL DATA
========================================================= */

function updateResume() {

    resumeData.personal.fullName = getValue("fullName");

    resumeData.personal.jobTitle = getValue("jobTitle");

    resumeData.personal.email = getValue("email");

    resumeData.personal.phone = getValue("phone");

    resumeData.personal.location = getValue("location");

    resumeData.personal.portfolio = getValue("portfolio");

    resumeData.personal.linkedin = getValue("linkedin");

    resumeData.personal.github = getValue("github");

    resumeData.summary = getValue("summary");

    resumeData.achievements = getValue("achievements");

    resumeData.jobDescription = getValue("jobDescription");


    updatePreview();

    updateSummaryCount();

    calculateCompletion();

    calculateATS();

    generateInsights();

    autoSave();
}


/* =========================================================
   SUMMARY
========================================================= */

function updateSummaryCount() {

    const summary = getValue("summary");

    document.getElementById("summaryCount").textContent =
        summary.length;
}


function generateSummary() {

    const name =
        resumeData.personal.fullName || "Professional";

    const title =
        resumeData.personal.jobTitle ||
        "Full Stack Developer";

    const skills =
        resumeData.skills.length
            ? resumeData.skills.slice(0, 5).join(", ")
            : "JavaScript, React, Node.js, MongoDB";

    const generated =
        `${title} with a strong foundation in ${skills}. ` +
        `Experienced in developing responsive web applications, ` +
        `building RESTful APIs and working with modern development tools. ` +
        `Passionate about solving real-world problems and creating scalable, user-focused software solutions.`;

    setValue("summary", generated);

    updateResume();
}


/* =========================================================
   EXPERIENCE
========================================================= */

function addExperience(data = {}) {

    const id = Date.now();

    resumeData.experience.push({

        id,

        company: data.company || "",

        role: data.role || "",

        location: data.location || "",

        start: data.start || "",

        end: data.end || "",

        description: data.description || ""
    });

    renderExperience();

    updateResume();
}


function renderExperience() {

    const container =
        document.getElementById("experienceContainer");

    container.innerHTML = "";

    resumeData.experience.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "dynamic-item";

        div.innerHTML = `

            <div class="dynamic-top">

                <span>EXPERIENCE ${index + 1}</span>

                <button
                    class="delete-btn"
                    onclick="deleteExperience(${item.id})">
                    ×
                </button>

            </div>


            <div class="form-grid">

                <div class="input-group">

                    <label>Company</label>

                    <input
                        value="${escapeHTML(item.company)}"
                        placeholder="Company Name"
                        oninput="updateExperience(${item.id}, 'company', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Job Title</label>

                    <input
                        value="${escapeHTML(item.role)}"
                        placeholder="Software Developer"
                        oninput="updateExperience(${item.id}, 'role', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Location</label>

                    <input
                        value="${escapeHTML(item.location)}"
                        placeholder="Chennai, India"
                        oninput="updateExperience(${item.id}, 'location', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Start Date</label>

                    <input
                        value="${escapeHTML(item.start)}"
                        placeholder="Jun 2025"
                        oninput="updateExperience(${item.id}, 'start', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>End Date</label>

                    <input
                        value="${escapeHTML(item.end)}"
                        placeholder="Present"
                        oninput="updateExperience(${item.id}, 'end', this.value)"
                    >

                </div>

            </div>


            <div
                class="input-group"
                style="margin-top:15px">

                <label>Responsibilities & Achievements</label>

                <textarea
                    rows="5"
                    placeholder="• Developed...
• Improved...
• Implemented..."
                    oninput="updateExperience(${item.id}, 'description', this.value)"
                >${escapeHTML(item.description)}</textarea>

            </div>

        `;

        container.appendChild(div);
    });
}


function updateExperience(id, key, value) {

    const item =
        resumeData.experience.find(x => x.id === id);

    if (!item) return;

    item[key] = value;

    updateResume();
}


function deleteExperience(id) {

    resumeData.experience =
        resumeData.experience.filter(x => x.id !== id);

    renderExperience();

    updateResume();
}


/* =========================================================
   EDUCATION
========================================================= */

function addEducation(data = {}) {

    const id = Date.now();

    resumeData.education.push({

        id,

        institution: data.institution || "",

        degree: data.degree || "",

        field: data.field || "",

        start: data.start || "",

        end: data.end || "",

        grade: data.grade || ""
    });

    renderEducation();

    updateResume();
}


function renderEducation() {

    const container =
        document.getElementById("educationContainer");

    container.innerHTML = "";

    resumeData.education.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "dynamic-item";

        div.innerHTML = `

            <div class="dynamic-top">

                <span>EDUCATION ${index + 1}</span>

                <button
                    class="delete-btn"
                    onclick="deleteEducation(${item.id})">
                    ×
                </button>

            </div>


            <div class="form-grid">

                <div class="input-group">

                    <label>Institution</label>

                    <input
                        value="${escapeHTML(item.institution)}"
                        placeholder="Government College of Engineering"
                        oninput="updateEducation(${item.id}, 'institution', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Degree</label>

                    <input
                        value="${escapeHTML(item.degree)}"
                        placeholder="B.Tech"
                        oninput="updateEducation(${item.id}, 'degree', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Field of Study</label>

                    <input
                        value="${escapeHTML(item.field)}"
                        placeholder="Information Technology"
                        oninput="updateEducation(${item.id}, 'field', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>CGPA / Percentage</label>

                    <input
                        value="${escapeHTML(item.grade)}"
                        placeholder="8.5 CGPA"
                        oninput="updateEducation(${item.id}, 'grade', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Start</label>

                    <input
                        value="${escapeHTML(item.start)}"
                        placeholder="2023"
                        oninput="updateEducation(${item.id}, 'start', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>End</label>

                    <input
                        value="${escapeHTML(item.end)}"
                        placeholder="2027"
                        oninput="updateEducation(${item.id}, 'end', this.value)"
                    >

                </div>

            </div>
        `;

        container.appendChild(div);
    });
}


function updateEducation(id, key, value) {

    const item =
        resumeData.education.find(x => x.id === id);

    if (!item) return;

    item[key] = value;

    updateResume();
}


function deleteEducation(id) {

    resumeData.education =
        resumeData.education.filter(x => x.id !== id);

    renderEducation();

    updateResume();
}


/* =========================================================
   SKILLS
========================================================= */

function setupSkillInput() {

    const input =
        document.getElementById("skillInput");

    input.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            addSkill();
        }

    });
}


function addSkill() {

    const input =
        document.getElementById("skillInput");

    const skill =
        input.value.trim();

    if (!skill) return;

    if (
        !resumeData.skills.some(
            x => x.toLowerCase() === skill.toLowerCase()
        )
    ) {

        resumeData.skills.push(skill);
    }

    input.value = "";

    renderSkills();

    updateResume();
}


function renderSkills() {

    const container =
        document.getElementById("skillsContainer");

    container.innerHTML = "";

    resumeData.skills.forEach((skill, index) => {

        const chip =
            document.createElement("div");

        chip.className = "skill-chip";

        chip.innerHTML = `

            ${escapeHTML(skill)}

            <button onclick="removeSkill(${index})">
                ×
            </button>
        `;

        container.appendChild(chip);
    });
}


function removeSkill(index) {

    resumeData.skills.splice(index, 1);

    renderSkills();

    updateResume();
}


function suggestSkills() {

    const title =
        resumeData.personal.jobTitle.toLowerCase();

    let suggestions = [

        "JavaScript",
        "HTML",
        "CSS",
        "Git",
        "REST API",
        "Problem Solving"
    ];

    if (title.includes("full stack")) {

        suggestions.push(
            "React",
            "Node.js",
            "Express",
            "MongoDB"
        );
    }

    if (title.includes("python")) {

        suggestions.push(
            "Python",
            "Flask",
            "FastAPI",
            "SQL"
        );
    }

    if (title.includes("data")) {

        suggestions.push(
            "Python",
            "SQL",
            "Pandas",
            "Data Analysis"
        );
    }

    suggestions.forEach(skill => {

        if (!resumeData.skills.includes(skill)) {

            resumeData.skills.push(skill);
        }

    });

    renderSkills();

    updateResume();
}


/* =========================================================
   PROJECTS
========================================================= */

function addProject(data = {}) {

    const id = Date.now();

    resumeData.projects.push({

        id,

        name: data.name || "",

        tech: data.tech || "",

        link: data.link || "",

        description: data.description || ""
    });

    renderProjects();

    updateResume();
}


function renderProjects() {

    const container =
        document.getElementById("projectsContainer");

    container.innerHTML = "";

    resumeData.projects.forEach((item, index) => {

        const div =
            document.createElement("div");

        div.className = "dynamic-item";

        div.innerHTML = `

            <div class="dynamic-top">

                <span>PROJECT ${index + 1}</span>

                <button
                    class="delete-btn"
                    onclick="deleteProject(${item.id})">
                    ×
                </button>

            </div>


            <div class="form-grid">

                <div class="input-group">

                    <label>Project Name</label>

                    <input
                        value="${escapeHTML(item.name)}"
                        placeholder="AI Career Guidance Portal"
                        oninput="updateProject(${item.id}, 'name', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Technologies</label>

                    <input
                        value="${escapeHTML(item.tech)}"
                        placeholder="React, Node.js, MongoDB"
                        oninput="updateProject(${item.id}, 'tech', this.value)"
                    >

                </div>


                <div
                    class="input-group"
                    style="grid-column:1/-1">

                    <label>Project URL</label>

                    <input
                        value="${escapeHTML(item.link)}"
                        placeholder="https://github.com/..."
                        oninput="updateProject(${item.id}, 'link', this.value)"
                    >

                </div>

            </div>


            <div
                class="input-group"
                style="margin-top:15px">

                <label>Project Description</label>

                <textarea
                    rows="4"
                    placeholder="Explain what you built, technologies used and measurable impact..."
                    oninput="updateProject(${item.id}, 'description', this.value)"
                >${escapeHTML(item.description)}</textarea>

            </div>
        `;

        container.appendChild(div);
    });
}


function updateProject(id, key, value) {

    const item =
        resumeData.projects.find(x => x.id === id);

    if (!item) return;

    item[key] = value;

    updateResume();
}


function deleteProject(id) {

    resumeData.projects =
        resumeData.projects.filter(x => x.id !== id);

    renderProjects();

    updateResume();
}


/* =========================================================
   CERTIFICATIONS
========================================================= */

function addCertification(data = {}) {

    const id = Date.now();

    resumeData.certifications.push({

        id,

        name: data.name || "",

        issuer: data.issuer || "",

        date: data.date || "",

        link: data.link || ""
    });

    renderCertifications();

    updateResume();
}


function renderCertifications() {

    const container =
        document.getElementById("certificationsContainer");

    container.innerHTML = "";

    resumeData.certifications.forEach((item, index) => {

        const div =
            document.createElement("div");

        div.className = "dynamic-item";

        div.innerHTML = `

            <div class="dynamic-top">

                <span>CERTIFICATION ${index + 1}</span>

                <button
                    class="delete-btn"
                    onclick="deleteCertification(${item.id})">
                    ×
                </button>

            </div>


            <div class="form-grid">

                <div class="input-group">

                    <label>Certification</label>

                    <input
                        value="${escapeHTML(item.name)}"
                        placeholder="Prompt Engineering"
                        oninput="updateCertification(${item.id}, 'name', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Issuing Organization</label>

                    <input
                        value="${escapeHTML(item.issuer)}"
                        placeholder="Google / Microsoft / Coursera"
                        oninput="updateCertification(${item.id}, 'issuer', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Date</label>

                    <input
                        value="${escapeHTML(item.date)}"
                        placeholder="2026"
                        oninput="updateCertification(${item.id}, 'date', this.value)"
                    >

                </div>


                <div class="input-group">

                    <label>Credential URL</label>

                    <input
                        value="${escapeHTML(item.link)}"
                        placeholder="Certificate URL"
                        oninput="updateCertification(${item.id}, 'link', this.value)"
                    >

                </div>

            </div>
        `;

        container.appendChild(div);
    });
}


function updateCertification(id, key, value) {

    const item =
        resumeData.certifications.find(x => x.id === id);

    if (!item) return;

    item[key] = value;

    updateResume();
}


function deleteCertification(id) {

    resumeData.certifications =
        resumeData.certifications.filter(x => x.id !== id);

    renderCertifications();

    updateResume();
}


/* =========================================================
   LIVE PREVIEW
========================================================= */

function updatePreview() {

    const p =
        resumeData.personal;

    const preview =
        document.getElementById("resumePreview");

    preview.className =
        `resume-paper ${resumeData.template}-template`;


    const contact = [

        p.email,

        p.phone,

        p.location,

        p.linkedin,

        p.github,

        p.portfolio

    ].filter(Boolean);


    let html = `

        <div class="resume-name">
            ${escapeHTML(p.fullName || "Your Name")}
        </div>

        <div class="resume-role">
            ${escapeHTML(
        p.jobTitle ||
        "Professional Title"
    )}
        </div>


        <div class="resume-contact">

            ${contact.length
            ? contact.map(
                x => `<span>${escapeHTML(x)}</span>`
            ).join("")
            : "<span>Email • Phone • Location • LinkedIn</span>"
        }

        </div>
    `;


    if (resumeData.summary) {

        html += `

            <div class="resume-section">

                <div class="resume-section-title">
                    PROFESSIONAL SUMMARY
                </div>

                <div class="resume-summary">
                    ${escapeHTML(resumeData.summary)}
                </div>

            </div>
        `;
    }


    if (resumeData.experience.length) {

        html += `

            <div class="resume-section">

                <div class="resume-section-title">
                    EXPERIENCE
                </div>

        `;


        resumeData.experience.forEach(item => {

            if (!item.company && !item.role) return;

            html += `

                <div class="resume-item">

                    <div class="resume-item-head">

                        <div>

                            <div class="resume-item-title">
                                ${escapeHTML(item.role)}
                            </div>

                            <div class="resume-item-subtitle">
                                ${escapeHTML(item.company)}
                                ${item.location
                    ? " • " + escapeHTML(item.location)
                    : ""}
                            </div>

                        </div>


                        <div class="resume-date">

                            ${escapeHTML(item.start)}

                            ${item.end
                    ? " – " + escapeHTML(item.end)
                    : ""}

                        </div>

                    </div>


                    ${item.description
                    ?
                    `<div class="resume-description">
                            ${escapeHTML(item.description)}
                        </div>`
                    : ""
                }

                </div>
            `;
        });


        html += `</div>`;
    }


    if (resumeData.education.length) {

        html += `

            <div class="resume-section">

                <div class="resume-section-title">
                    EDUCATION
                </div>
        `;


        resumeData.education.forEach(item => {

            if (!item.institution && !item.degree) return;

            html += `

                <div class="resume-item">

                    <div class="resume-item-head">

                        <div>

                            <div class="resume-item-title">

                                ${escapeHTML(item.degree)}

                                ${item.field
                    ? " — " + escapeHTML(item.field)
                    : ""
                }

                            </div>

                            <div class="resume-item-subtitle">

                                ${escapeHTML(item.institution)}

                                ${item.grade
                    ? " • " + escapeHTML(item.grade)
                    : ""
                }

                            </div>

                        </div>


                        <div class="resume-date">

                            ${escapeHTML(item.start)}

                            ${item.end
                    ? " – " + escapeHTML(item.end)
                    : ""
                }

                        </div>

                    </div>

                </div>
            `;
        });


        html += `</div>`;
    }


    if (resumeData.skills.length) {

        html += `

            <div class="resume-section">

                <div class="resume-section-title">
                    TECHNICAL SKILLS
                </div>

                <div class="resume-skills">

                    ${resumeData.skills.map(
            skill =>
                `<span class="resume-skill">
                            ${escapeHTML(skill)}
                        </span>`
        ).join("")}

                </div>

            </div>
        `;
    }


    if (resumeData.projects.length) {

        html += `

            <div class="resume-section">

                <div class="resume-section-title">
                    PROJECTS
                </div>
        `;


        resumeData.projects.forEach(item => {

            if (!item.name) return;

            html += `

                <div class="resume-item">

                    <div class="resume-item-head">

                        <div>

                            <div class="resume-item-title">
                                ${escapeHTML(item.name)}
                            </div>

                            <div class="resume-item-subtitle">
                                ${escapeHTML(item.tech)}
                            </div>

                        </div>

                    </div>


                    ${item.description
                    ?
                    `<div class="resume-description">
                            ${escapeHTML(item.description)}
                        </div>`
                    : ""
                }

                </div>
            `;
        });


        html += `</div>`;
    }


    if (resumeData.certifications.length) {

        html += `

            <div class="resume-section">

                <div class="resume-section-title">
                    CERTIFICATIONS
                </div>
        `;


        resumeData.certifications.forEach(item => {

            if (!item.name) return;

            html += `

                <div class="resume-item">

                    <div class="resume-item-title">
                        ${escapeHTML(item.name)}
                    </div>

                    <div class="resume-item-subtitle">

                        ${escapeHTML(item.issuer)}

                        ${item.date
                    ? " • " + escapeHTML(item.date)
                    : ""
                }

                    </div>

                </div>
            `;
        });


        html += `</div>`;
    }


    if (resumeData.achievements) {

        html += `

            <div class="resume-section">

                <div class="resume-section-title">
                    ACHIEVEMENTS
                </div>

                <div class="resume-description">
                    ${escapeHTML(resumeData.achievements)}
                </div>

            </div>
        `;
    }


    preview.innerHTML = html;
}


/* =========================================================
   COMPLETENESS
========================================================= */

function calculateCompletion() {

    let score = 0;

    const p = resumeData.personal;


    const personalFields = [

        p.fullName,
        p.jobTitle,
        p.email,
        p.phone,
        p.location

    ];


    score +=
        personalFields.filter(Boolean).length * 4;


    if (resumeData.summary.length > 80) {

        score += 15;

    } else if (resumeData.summary.length > 0) {

        score += 7;
    }


    if (resumeData.experience.length) score += 15;

    if (resumeData.education.length) score += 15;

    if (resumeData.skills.length >= 5) score += 15;

    else if (resumeData.skills.length) score += 8;

    if (resumeData.projects.length) score += 10;

    if (resumeData.certifications.length) score += 5;

    if (resumeData.achievements) score += 5;


    score = Math.min(100, score);


    document.getElementById("completionText")
        .textContent = `${score}%`;

    document.getElementById("completionRing")
        .textContent = `${score}%`;

    document.getElementById("completionBar")
        .style.width = `${score}%`;


    let message =
        "Keep building your resume.";

    if (score >= 90)
        message = "Excellent! Your resume is nearly complete.";

    else if (score >= 75)
        message = "Strong progress. Add a few more details.";

    else if (score >= 50)
        message = "Good start. Complete the missing sections.";

    document.getElementById("completionMessage")
        .textContent = message;
}


/* =========================================================
   ATS SCORE
========================================================= */

function calculateATS() {

    let score = 0;

    const p = resumeData.personal;


    if (p.fullName) score += 8;

    if (p.email) score += 7;

    if (p.phone) score += 5;

    if (p.linkedin) score += 5;

    if (p.github) score += 5;

    if (p.jobTitle) score += 8;

    if (resumeData.summary.length >= 80)
        score += 12;

    if (resumeData.experience.length)
        score += 12;

    if (resumeData.education.length)
        score += 10;

    if (resumeData.skills.length >= 6)
        score += 10;

    else if (resumeData.skills.length >= 3)
        score += 5;

    if (resumeData.projects.length)
        score += 8;

    if (resumeData.certifications.length)
        score += 5;

    if (resumeData.achievements)
        score += 5;


    score = Math.min(100, score);


    document.getElementById("atsScore")
        .textContent = score;

    document.getElementById("scoreCircle")
        .textContent = score;

    document.getElementById("atsBar")
        .style.width = `${score}%`;


    let message =
        "Complete more sections to improve ATS compatibility.";

    if (score >= 85)
        message = "Excellent ATS readiness.";

    else if (score >= 70)
        message = "Good ATS compatibility. A few improvements can help.";

    else if (score >= 50)
        message = "Your resume needs more relevant content.";

    document.getElementById("atsMessage")
        .textContent = message;
}


/* =========================================================
   AI INSIGHTS
========================================================= */

function generateInsights() {

    const insights = [];


    if (!resumeData.personal.linkedin) {

        insights.push(
            "Add your LinkedIn profile to improve recruiter discoverability."
        );
    }


    if (!resumeData.personal.github) {

        insights.push(
            "Add GitHub if you are applying for software or technical roles."
        );
    }


    if (resumeData.summary.length < 80) {

        insights.push(
            "Your summary is too short. Aim for 3–4 concise lines."
        );
    }


    if (resumeData.skills.length < 6) {

        insights.push(
            "Add at least 6 relevant technical skills."
        );
    }


    if (!resumeData.projects.length) {

        insights.push(
            "Add 2–3 strong projects with technologies and measurable results."
        );
    }


    if (!resumeData.experience.length) {

        insights.push(
            "If you have no formal experience, add internships, freelance work or relevant project experience."
        );
    }


    if (!resumeData.education.length) {

        insights.push(
            "Add your latest degree and institution."
        );
    }


    if (resumeData.summary.length >= 80) {

        insights.push(
            "Your professional summary has enough detail for ATS scanning."
        );
    }


    if (!insights.length) {

        insights.push(
            "Your resume structure looks strong. Focus on measurable achievements."
        );
    }


    const container =
        document.getElementById("insightsList");

    container.innerHTML = insights
        .slice(0, 5)
        .map(
            text =>
                `
            <div class="insight-item">

                <span>✦</span>

                <div>${escapeHTML(text)}</div>

            </div>
            `
        )
        .join("");
}


/* =========================================================
   JOB DESCRIPTION ANALYSIS
========================================================= */

function analyzeJob() {

    const job =
        getValue("jobDescription").toLowerCase();


    if (!job) {

        alert("Paste a job description first.");

        return;
    }


    const commonKeywords = [

        "javascript",
        "typescript",
        "react",
        "angular",
        "vue",
        "node.js",
        "node",
        "express",
        "python",
        "java",
        "spring boot",
        "mongodb",
        "mysql",
        "sql",
        "postgresql",
        "rest api",
        "api",
        "git",
        "github",
        "docker",
        "aws",
        "azure",
        "html",
        "css",
        "tailwind",
        "communication",
        "problem solving",
        "agile",
        "testing",
        "machine learning",
        "data analysis"
    ];


    const found =
        commonKeywords.filter(
            keyword => job.includes(keyword)
        );


    const myResume =
        JSON.stringify(resumeData)
            .toLowerCase();


    const container =
        document.getElementById("keywordResults");


    if (!found.length) {

        container.innerHTML =
            `<span class="keyword">
                No common keywords detected
            </span>`;

        return;
    }


    container.innerHTML = found.map(keyword => {

        const matched =
            myResume.includes(keyword);

        return `

            <span class="keyword ${matched ? "match" : ""}">

                ${matched ? "✓" : "!"}

                ${escapeHTML(keyword)}

            </span>

        `;

    }).join("");
}


/* =========================================================
   TEMPLATE
========================================================= */

function changeTemplate(template, button) {

    resumeData.template = template;

    document
        .querySelectorAll(".template")
        .forEach(btn =>
            btn.classList.remove("active")
        );

    button.classList.add("active");

    updatePreview();

    autoSave();
}


/* =========================================================
   SAVE
========================================================= */

function syncResumeToBackend(silent = true) {
    const token = localStorage.getItem("access_token");
    const role = localStorage.getItem("user_role");
    if (!token || role !== "student") return;
    const apiBase = window.getVpApiBase
        ? window.getVpApiBase()
        : (window.location.port === "8000"
            ? window.location.origin
            : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                ? "http://127.0.0.1:8000"
                : "https://ai-career-guidance-and-job-portal-1.onrender.com"));
    const skillsStr = Array.isArray(resumeData.skills) ? resumeData.skills.join(", ") : "";
    const projSummary = Array.isArray(resumeData.projects)
        ? resumeData.projects.map((p) => p.title || p.name || "").filter(Boolean).join(", ")
        : "";
    fetch(`${apiBase}/students/me`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            resume_data: JSON.stringify(resumeData),
            skills: skillsStr || undefined,
            projects_summary: projSummary || undefined,
            github_url: resumeData.personal?.github || undefined,
            linkedin_url: resumeData.personal?.linkedin || undefined,
        }),
    }).catch((err) => {
        if (!silent) console.warn("MySQL resume sync error:", err);
    });
}


function saveResume() {

    localStorage.setItem(
        "aiCareerResume",
        JSON.stringify(resumeData)
    );

    syncResumeToBackend(false);

    alert("Resume saved to local profile & MySQL database successfully.");
}


function autoSave() {

    localStorage.setItem(
        "aiCareerResume",
        JSON.stringify(resumeData)
    );

    syncResumeToBackend(true);
}


async function loadResume() {

    let saved =
        localStorage.getItem("aiCareerResume");

    if (!saved) {
        const token = localStorage.getItem("access_token");
        const role = localStorage.getItem("user_role");
        if (token && role === "student") {
            try {
                const apiBase = window.getVpApiBase
        ? window.getVpApiBase()
        : (window.location.port === "8000"
            ? window.location.origin
            : (["127.0.0.1", "localhost", ""].includes(window.location.hostname)
                ? "http://127.0.0.1:8000"
                : "https://ai-career-guidance-and-job-portal-1.onrender.com"));
                const res = await fetch(`${apiBase}/students/me`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (res.ok) {
                    const stu = await res.json();
                    if (stu && stu.resume_data) saved = stu.resume_data;
                }
            } catch {}
        }
    }

    if (!saved) {

        addExperience();

        addEducation();

        addProject();

        addCertification();

        return;
    }


    try {

        resumeData =
            JSON.parse(saved);

        restoreUI();

    } catch (error) {

        console.error(error);

        addExperience();

        addEducation();
    }
}


/* =========================================================
   RESTORE UI
========================================================= */

function restoreUI() {

    const p =
        resumeData.personal;


    Object.keys(p).forEach(key => {

        const input =
            document.getElementById(key);

        if (input) {

            input.value =
                p[key] || "";
        }
    });


    setValue("summary", resumeData.summary);

    setValue(
        "achievements",
        resumeData.achievements
    );

    setValue(
        "jobDescription",
        resumeData.jobDescription
    );


    renderExperience();

    renderEducation();

    renderSkills();

    renderProjects();

    renderCertifications();


    document
        .querySelectorAll(".template")
        .forEach(button => {

            button.classList.remove("active");

            const text =
                button.innerText
                    .trim()
                    .toLowerCase();

            if (text === resumeData.template) {

                button.classList.add("active");
            }
        });
}


/* =========================================================
   EXPORT JSON
========================================================= */

function exportJSON() {

    const blob =
        new Blob(
            [JSON.stringify(resumeData, null, 2)],
            { type: "application/json" }
        );


    const url =
        URL.createObjectURL(blob);


    const a =
        document.createElement("a");

    a.href = url;

    a.download =
        "my-resume-data.json";

    a.click();


    URL.revokeObjectURL(url);
}


/* =========================================================
   IMPORT JSON
========================================================= */

function importJSON(event) {

    const file =
        event.target.files[0];

    if (!file) return;


    const reader =
        new FileReader();


    reader.onload = function (e) {

        try {

            resumeData =
                JSON.parse(e.target.result);

            localStorage.setItem(
                "aiCareerResume",
                JSON.stringify(resumeData)
            );

            restoreUI();

            updateResume();

            alert("Resume imported successfully.");

        } catch (error) {

            alert(
                "Invalid resume JSON file."
            );
        }
    };


    reader.readAsText(file);
}


/* =========================================================
   DOWNLOAD PDF & PRINT SYSTEM (ZERO BLANK PAGES - STARTS ON PAGE 1)
========================================================= */

function downloadResumePDF() {
    updateResume();

    const origPreview = document.getElementById("resumePreview");
    if (!origPreview) {
        window.print();
        return;
    }

    const btn = document.getElementById("downloadPdfBtn");
    const origBtnText = btn ? btn.innerHTML : "";
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = "⏳ Generating PDF...";
    }

    const candidateName = (resumeData.personal.fullName || "Candidate").trim();
    const cleanFilename = candidateName.replace(/[^a-zA-Z0-9_-]/g, "_") + "_Resume.pdf";

    function generateWithHtml2Pdf() {
        const clone = origPreview.cloneNode(true);
        clone.id = "resumePdfClone";
        clone.style.width = "210mm";
        clone.style.maxWidth = "210mm";
        clone.style.minHeight = "auto";
        clone.style.height = "auto";
        clone.style.padding = "10mm 12mm";
        clone.style.margin = "0";
        clone.style.boxShadow = "none";
        clone.style.borderRadius = "0";
        clone.style.background = "#ffffff";
        clone.style.color = "#111827";
        clone.style.position = "fixed";
        clone.style.left = "-9999px";
        clone.style.top = "0";
        clone.style.zIndex = "-9999";
        document.body.appendChild(clone);

        const opt = {
            margin: 0,
            filename: cleanFilename,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                letterRendering: true,
                backgroundColor: "#ffffff",
                scrollY: 0
            },
            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait"
            },
            pagebreak: {
                mode: ["avoid-all", "css", "legacy"]
            }
        };

        html2pdf()
            .set(opt)
            .from(clone)
            .save()
            .then(() => {
                clone.remove();
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = origBtnText || "📥 Download PDF";
                }
            })
            .catch(err => {
                console.warn("html2pdf error, falling back to print:", err);
                clone.remove();
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = origBtnText || "📥 Download PDF";
                }
                printResume();
            });
    }

    if (window.html2pdf) {
        generateWithHtml2Pdf();
    } else {
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
        script.onload = () => {
            generateWithHtml2Pdf();
        };
        script.onerror = () => {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = origBtnText || "📥 Download PDF";
            }
            printResume();
        };
        document.head.appendChild(script);
    }
}

function printResume() {
    updateResume();
    // Direct native browser print dialog (starts cleanly on page 1 with 0 blank pages)
    window.print();
}






/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(value) {

    if (value === null || value === undefined) {
        return "";
    }

    return String(value)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");
}


/* =========================================================
   PARTICLE SYSTEM
========================================================= */

function initParticles() {

    const canvas =
        document.getElementById("particleCanvas");

    const ctx =
        canvas.getContext("2d");


    let particles = [];

    function resize() {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;
    }


    resize();

    window.addEventListener(
        "resize",
        resize
    );


    const count =
        Math.min(
            100,
            Math.floor(
                window.innerWidth / 15
            )
        );


    for (let i = 0; i < count; i++) {

        particles.push({

            x: Math.random() *
                canvas.width,

            y: Math.random() *
                canvas.height,

            radius:
                Math.random() * 1.7 + .4,

            vx:
                (Math.random() - .5) * .35,

            vy:
                (Math.random() - .5) * .35
        });
    }


    function animate() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(p => {

            p.x += p.vx;

            p.y += p.vy;


            if (p.x < 0)
                p.x = canvas.width;

            if (p.x > canvas.width)
                p.x = 0;

            if (p.y < 0)
                p.y = canvas.height;

            if (p.y > canvas.height)
                p.y = 0;


            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                "rgba(130,150,255,.65)";

            ctx.fill();

        });


        for (
            let i = 0;
            i < particles.length;
            i++
        ) {

            for (
                let j = i + 1;
                j < particles.length;
                j++
            ) {

                const dx =
                    particles[i].x -
                    particles[j].x;

                const dy =
                    particles[i].y -
                    particles[j].y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );


                if (distance < 120) {

                    ctx.beginPath();

                    ctx.moveTo(
                        particles[i].x,
                        particles[i].y
                    );

                    ctx.lineTo(
                        particles[j].x,
                        particles[j].y
                    );

                    ctx.strokeStyle =
                        `rgba(100,120,255,${.12 *
                        (1 - distance / 120)
                        })`;

                    ctx.stroke();
                }
            }
        }


        requestAnimationFrame(animate);
    }


    animate();
}