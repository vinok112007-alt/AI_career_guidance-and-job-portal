/**
 * =========================================================
 * DATA SCIENCE & ANALYTICS RESOURCES CONTROLLER
 * Manages video lectures, online notes, official documentation,
 * and downloadable PDF cheatsheets
 * =========================================================
 */

let activeCategory = 'all';

document.addEventListener("DOMContentLoaded", () => {
    renderResources();
});

function renderResources() {
    const grid = document.getElementById("resourceCardsGrid");
    if (!grid || !window.DATA_SCIENCE_MASTER || !window.DATA_SCIENCE_MASTER.curatedResources) return;

    const resources = window.DATA_SCIENCE_MASTER.curatedResources;
    const bookmarks = JSON.parse(localStorage.getItem("datascience_bookmarks") || "[]");

    // Also include in-app notes modules
    const notesModules = [
        { id: "note-py", title: "Python for Data Science Complete Study Notes", type: "notes", category: "Python & Data Analysis", noteKey: "python", author: "AI Career Portal", duration: "15 min read", description: "Comprehensive notes on Python data structures, list comprehensions, lambda functions, and file I/O with copyable code snippets." },
        { id: "note-stat", title: "Applied Statistics & Hypothesis Testing Notes", type: "notes", category: "Statistics & Mathematics", noteKey: "stats", author: "AI Career Portal", duration: "20 min read", description: "In-depth notes on descriptive statistics, Central Limit Theorem, Z-test, T-test, ANOVA, and p-value calculation." },
        { id: "note-pd", title: "Pandas & NumPy Data Wrangling Guide", type: "notes", category: "Pandas & NumPy", noteKey: "pandas", author: "AI Career Portal", duration: "18 min read", description: "Essential notes on DataFrame indexing (.loc vs .iloc), handling missing values, GroupBy aggregations, and pivot tables." },
        { id: "note-eda", title: "Exploratory Data Analysis (EDA) & Seaborn Visualization", type: "notes", category: "Visual Storytelling", noteKey: "eda", author: "AI Career Portal", duration: "12 min read", description: "Step-by-step EDA workflow with Seaborn correlation heatmaps, distribution plots, and outlier boxplots." },
        { id: "note-sql", title: "Advanced SQL Window Functions & CTEs Reference Notes", type: "notes", category: "SQL & Relational Databases", noteKey: "sql", author: "AI Career Portal", duration: "25 min read", description: "Complete interview guide for ROW_NUMBER, DENSE_RANK, LAG, LEAD, and recursive CTEs." },
        { id: "note-bi", title: "Power BI & DAX Business Intelligence Guide", type: "notes", category: "Business Intelligence", noteKey: "bi", author: "AI Career Portal", duration: "15 min read", description: "Dimensional modeling (Star Schema), Power Query ETL, and core DAX measures (CALCULATE, SUMX, SPLY)." },
        { id: "note-ml", title: "Machine Learning Algorithms & Metrics Notes", type: "notes", category: "Machine Learning", noteKey: "ml", author: "AI Career Portal", duration: "22 min read", description: "Supervised and unsupervised learning, Decision Trees, Random Forests, K-Means, and ROC-AUC curve evaluation." },
        { id: "note-big", title: "Modern Data Stack & PySpark Architecture Notes", type: "notes", category: "Big Data & Cloud", noteKey: "bigdata", author: "AI Career Portal", duration: "14 min read", description: "ETL vs ELT pipelines, cloud data warehouses (Snowflake/BigQuery), and distributed PySpark DataFrames." }
    ];

    const allItems = [...resources, ...notesModules];

    grid.innerHTML = allItems.map(item => {
        const isBookmarked = bookmarks.includes(item.id);
        const typeClass = item.type === 'video' ? 'type-video' : (item.type === 'docs' ? 'type-docs' : (item.type === 'pdf' ? 'type-pdf' : (item.type === 'notes' ? 'type-docs' : 'type-reference')));
        const typeLabel = item.type === 'video' ? 'Video Lecture' : (item.type === 'docs' ? 'Official Documentation' : (item.type === 'pdf' ? 'PDF Cheatsheet' : (item.type === 'notes' ? 'In-App Notes' : 'Reference Guide')));

        let actionHtml = '';
        if (item.type === 'video') {
            actionHtml = `
                <div style="display: flex; gap: 8px;">
                    <button onclick="playYouTubeVideo('${item.youtubeId}', '${item.title}')" class="card-footer-btn" style="flex: 1; justify-content: center; background: rgba(239, 68, 68, 0.15); color: #f87171; border-color: rgba(239, 68, 68, 0.3);">
                        <i class="fa-solid fa-play"></i> Watch in App
                    </button>
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="card-footer-btn" style="padding: 10px 14px; text-decoration: none;" title="Open in YouTube">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
            `;
        } else if (item.type === 'notes') {
            actionHtml = `
                <button onclick="openModuleNotes('${item.noteKey}')" class="card-footer-btn" style="width: 100%; justify-content: center;">
                    <i class="fa-solid fa-book-open"></i> Read Full Notes Reader
                </button>
            `;
        } else {
            actionHtml = `
                <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="card-footer-btn" style="text-decoration: none; justify-content: center;">
                    <span>Open ${item.type === 'pdf' ? 'PDF Cheatsheet' : 'Documentation'}</span>
                    <i class="fa-solid fa-arrow-up-right-from-square" style="margin-left: 8px;"></i>
                </a>
            `;
        }

        return `
            <div class="resource-card" data-type="${item.type}" data-text="${(item.title + ' ' + item.category + ' ' + item.description).toLowerCase()}">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <span class="resource-type-badge ${typeClass}">
                            <i class="${item.type === 'video' ? 'fa-solid fa-video' : (item.type === 'pdf' ? 'fa-solid fa-file-pdf' : 'fa-solid fa-book')}"></i>
                            ${typeLabel}
                        </span>
                        <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark('${item.id}', this)">
                            <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
                        </button>
                    </div>

                    <h3 style="font-size: 17px; font-weight: 700; color: #fff; margin-bottom: 6px; font-family: 'Outfit', sans-serif;">
                        ${item.title}
                    </h3>
                    <div style="display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--emerald); margin-bottom: 10px;">
                        <span><i class="fa-solid fa-user"></i> ${item.author}</span>
                        <span>•</span>
                        <span><i class="fa-solid fa-clock"></i> ${item.duration}</span>
                    </div>
                    <p style="font-size: 13.5px; color: var(--text-dim); line-height: 1.5;">
                        ${item.description}
                    </p>
                </div>

                <div>
                    ${actionHtml}
                </div>
            </div>
        `;
    }).join('');
}

function setResourceCategory(btn, category) {
    document.querySelectorAll(".resource-tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = category;
    filterResourceCards();
}

function filterResourceCards() {
    const search = document.getElementById("resourceSearchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".resource-card");

    cards.forEach(card => {
        const type = card.dataset.type;
        const text = card.dataset.text;

        const matchCat = activeCategory === 'all' || type === activeCategory;
        const matchSearch = text.includes(search);

        if (matchCat && matchSearch) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function toggleBookmark(id, btn) {
    let bookmarks = JSON.parse(localStorage.getItem("datascience_bookmarks") || "[]");
    if (bookmarks.includes(id)) {
        bookmarks = bookmarks.filter(b => b !== id);
        btn.classList.remove("active");
        btn.innerHTML = `<i class="fa-regular fa-bookmark"></i>`;
        showToast("Removed from bookmarks.");
    } else {
        bookmarks.push(id);
        btn.classList.add("active");
        btn.innerHTML = `<i class="fa-solid fa-bookmark"></i>`;
        showToast("Added to your bookmarks!");
    }
    localStorage.setItem("datascience_bookmarks", JSON.stringify(bookmarks));
}

function openNotesModalQuick(key) {
    openModuleNotes(key || 'python');
}
