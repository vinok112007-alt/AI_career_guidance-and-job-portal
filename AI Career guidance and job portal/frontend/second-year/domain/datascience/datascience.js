/**
 * =========================================================
 * DATA SCIENCE & DATA ANALYTICS DASHBOARD JS
 * Core interactive controller for the main domain dashboard
 * =========================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    initUserProgress();
    checkStreak();
});

// User progress initialization
function initUserProgress() {
    const savedXP = localStorage.getItem("datascience_xp") || "1450";
    const savedStreak = localStorage.getItem("datascience_streak") || "14";
    const completedWeeks = JSON.parse(localStorage.getItem("datascience_completed_weeks") || "[]");

    const xpEl = document.getElementById("xpDisplay");
    const streakEl = document.getElementById("streakDisplay");
    const progressPercentEl = document.getElementById("domainProgressPercent");
    const progressBarEl = document.getElementById("domainProgressBar");

    if (xpEl) xpEl.textContent = `${Number(savedXP).toLocaleString()} XP`;
    if (streakEl) streakEl.textContent = `${savedStreak} Day Streak`;

    const totalWeeks = 52;
    const percent = Math.min(100, Math.round((completedWeeks.length / totalWeeks) * 100)) || 18;
    if (progressPercentEl) progressPercentEl.textContent = `${percent}% Completed`;
    if (progressBarEl) progressBarEl.style.width = `${percent}%`;
}

function checkStreak() {
    const lastVisit = localStorage.getItem("datascience_last_visit");
    const today = new Date().toDateString();

    if (lastVisit !== today) {
        let streak = parseInt(localStorage.getItem("datascience_streak") || "14", 10);
        streak += 1;
        localStorage.setItem("datascience_streak", streak.toString());
        localStorage.setItem("datascience_last_visit", today);
        const streakEl = document.getElementById("streakDisplay");
        if (streakEl) streakEl.textContent = `${streak} Day Streak`;
    }
}

// Show Toast
function showToast(message) {
    const toast = document.getElementById("toastNotice");
    const msg = document.getElementById("toastNoticeMsg");
    if (!toast || !msg) return;

    msg.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

// Continue Learning button
function continueCurrentLearning() {
    const completedWeeks = JSON.parse(localStorage.getItem("datascience_completed_weeks") || "[]");
    let nextWeek = 1;
    for (let w = 1; w <= 52; w++) {
        if (!completedWeeks.includes(w)) {
            nextWeek = w;
            break;
        }
    }
    showToast(`Resuming Week ${nextWeek} Learning Path...`);
    setTimeout(() => {
        const dsBase = window.DS_BASE || "";
        window.location.href = `${dsBase}datascience-weekly-planner.html?week=${nextWeek}`;
    }, 700);
}

// In-App Lecture Notes Content Library (Rich, Authentic, Code-complete)
const MODULE_NOTES = {
    python: {
        title: "Python for Data Science & Analytical Scripting",
        category: "Programming Foundation",
        officialDoc: "https://docs.python.org/3/tutorial/",
        video: { id: "r-uOLxNrNk8", title: "Data Analysis with Python Full Course" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. Core Data Structures for Analytics</h3>
                <p>Python's built-in sequence types (Lists, Tuples, Dictionaries, Sets) form the bedrock of data wrangling before moving to Pandas.</p>
                
                <table style="width: 100%; border-collapse: collapse; margin: 15px 0; background: rgba(5, 10, 22, 0.6); border-radius: 8px; overflow: hidden;">
                    <thead>
                        <tr style="border-bottom: 1px solid var(--border-card); text-align: left;">
                            <th style="padding: 10px; color: var(--cyan);">Structure</th>
                            <th style="padding: 10px; color: var(--cyan);">Mutability</th>
                            <th style="padding: 10px; color: var(--cyan);">Order</th>
                            <th style="padding: 10px; color: var(--cyan);">Lookup Complexity</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);"><td style="padding: 10px;">List</td><td style="padding: 10px; color:#34d399;">Mutable</td><td style="padding: 10px;">Ordered</td><td style="padding: 10px;">O(n) search</td></tr>
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);"><td style="padding: 10px;">Tuple</td><td style="padding: 10px; color:#f87171;">Immutable</td><td style="padding: 10px;">Ordered</td><td style="padding: 10px;">O(n) search</td></tr>
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);"><td style="padding: 10px;">Dictionary</td><td style="padding: 10px; color:#34d399;">Mutable</td><td style="padding: 10px;">Insertion-ordered</td><td style="padding: 10px; color:#38bdf8;">O(1) average hash lookup</td></tr>
                        <tr><td style="padding: 10px;">Set</td><td style="padding: 10px; color:#34d399;">Mutable</td><td style="padding: 10px;">Unordered</td><td style="padding: 10px; color:#38bdf8;">O(1) average hash lookup</td></tr>
                    </tbody>
                </table>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. Comprehensions & Vectorized Thinking</h3>
                <p>List and dictionary comprehensions are evaluated in optimized C loops inside CPython, making them faster and far more readable than nested append loops.</p>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
# List comprehension with conditional filter
salaries = [45000, 62000, 78000, 95000, 110000]
high_earners = [s * 1.10 for s in salaries if s >= 70000]
# Output: [85800.0, 104500.0, 121000.0]

# Dictionary comprehension for frequency counting
words = ['sql', 'python', 'sql', 'tableau', 'python', 'python']
word_counts = {w: words.count(w) for w in set(words)}
# Output: {'tableau': 1, 'sql': 2, 'python': 3}
                </div>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">3. Lambda Functions & Generators</h3>
                <p>Generators yield one item at a time using <code>yield</code>, using O(1) memory to stream multi-gigabyte log or CSV files without memory crashes.</p>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
# Memory-efficient log file reader
def stream_large_dataset(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        for line in f:
            yield line.strip().split(',')
                </div>
            </div>
        `
    },
    stats: {
        title: "Applied Statistics, Probability & Hypothesis Testing",
        category: "Mathematics for Data Science",
        officialDoc: "https://www.statlect.com/",
        video: { id: "qBigTkBLU6g", title: "StatQuest: Statistics Fundamentals" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. Descriptive Statistics vs Inferential Statistics</h3>
                <p><strong>Descriptive:</strong> Summarizes known sample data (Mean, Median, Standard Deviation, IQR).</p>
                <p><strong>Inferential:</strong> Uses sample data to draw conclusions and test hypotheses about an unknown general population.</p>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. Central Limit Theorem (CLT)</h3>
                <p>The Central Limit Theorem states that as sample size \( n \geq 30 \), the distribution of the sample mean approaches a Normal Distribution, regardless of the underlying population's shape. This justifies Z-tests and T-tests on real business metrics.</p>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">3. Hypothesis Testing Pipeline</h3>
                <ol style="margin-left: 20px; line-height: 1.8;">
                    <li><strong>Null Hypothesis (H0):</strong> Default assumption of no effect or no difference (e.g., Conversion_A = Conversion_B).</li>
                    <li><strong>Alternative Hypothesis (H1):</strong> The research claim to prove (Conversion_B > Conversion_A).</li>
                    <li><strong>Significance Level (α):</strong> Risk threshold for Type I error (typically α = 0.05).</li>
                    <li><strong>Calculate p-value:</strong> Probability of observing our data assuming H0 is true. If \( p < \alpha \), reject H0!</li>
                </ol>

                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
from scipy import stats

# Two-sample independent T-Test (A/B Test)
group_a = [12.4, 14.1, 13.8, 15.2, 11.9, 13.5]
group_b = [16.2, 17.5, 15.8, 16.9, 18.1, 17.0]

t_stat, p_val = stats.ttest_ind(group_a, group_b)
print(f"T-statistic: {t_stat:.3f}, p-value: {p_val:.5f}")
# If p_val < 0.05, we reject H0 and confirm significant improvement
                </div>
            </div>
        `
    },
    pandas: {
        title: "Data Wrangling & Cleaning with Pandas and NumPy",
        category: "Data Manipulation",
        officialDoc: "https://pandas.pydata.org/docs/user_guide/index.html",
        video: { id: "vmEHCJofslg", title: "Keith Galli: Pandas Data Science Masterclass" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. Data Selection: .loc vs .iloc</h3>
                <ul style="margin-left: 20px; line-height: 1.8;">
                    <li><code>.loc[row_label, col_label]</code>: Label-based indexing (inclusive of end).</li>
                    <li><code>.iloc[row_idx, col_idx]</code>: 0-based integer position indexing (exclusive of stop index).</li>
                </ul>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. Handling Missing Values</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
import pandas as pd
import numpy as np

df = pd.read_csv('sales_data.csv')

# 1. Inspect missingness
print(df.isna().sum())

# 2. Impute numerical columns using median grouped by category
df['salary'] = df.groupby('dept')['salary'].transform(lambda x: x.fillna(x.median()))

# 3. Categorical imputation using mode
df['city'] = df['city'].fillna(df['city'].mode()[0])
                </div>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">3. GroupBy & Pivot Tables</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
# Multi-metric aggregation
summary = df.groupby('dept').agg(
    total_revenue=('amount', 'sum'),
    avg_ticket=('amount', 'mean'),
    customer_count=('customer_id', 'nunique')
).reset_index()

# Pivot table: Monthly revenue by region
pivot = df.pivot_table(
    index='region', 
    columns='order_month', 
    values='amount', 
    aggfunc='sum', 
    fill_value=0
)
                </div>
            </div>
        `
    },
    eda: {
        title: "Exploratory Data Analysis (EDA) & Data Visualization",
        category: "Visual Storytelling",
        officialDoc: "https://seaborn.pydata.org/",
        video: { id: "e60ItwlZT4A", title: "Complete Exploratory Data Analysis & Viz" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. The 4-Step EDA Framework</h3>
                <ol style="margin-left: 20px; line-height: 1.8;">
                    <li><strong>Structure Investigation:</strong> Shape, data types, missing value ratios, and cardinality.</li>
                    <li><strong>Univariate Analysis:</strong> Distribution shapes, skewness, outliers (Histograms & Boxplots).</li>
                    <li><strong>Bivariate Analysis:</strong> Correlations, scatter relationships, categorical bar comparisons.</li>
                    <li><strong>Multivariate Analysis:</strong> Heatmaps, pairplots, and cohort cross-tabs.</li>
                </ol>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. Seaborn Visualization Code Template</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
import matplotlib.pyplot as plt
import seaborn as sns

# Correlation Heatmap
plt.figure(figsize=(10, 6))
sns.heatmap(df.corr(numeric_only=True), annot=True, cmap='coolwarm', fmt='.2f')
plt.title('Feature Correlation Matrix')
plt.tight_layout()
plt.show()

# Boxplot for Outlier Detection across Groups
plt.figure(figsize=(9, 5))
sns.boxplot(x='department', y='salary', data=df, palette='Set2')
plt.title('Salary Distribution by Department')
plt.show()
                </div>
            </div>
        `
    },
    sql: {
        title: "Advanced SQL for Data Analytics & Warehouses",
        category: "Database Mastery",
        officialDoc: "https://mode.com/sql-tutorial/",
        video: { id: "7S_tz1z_5bA", title: "Alex The Analyst: SQL Full Course" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. Window Functions vs GROUP BY</h3>
                <p>Unlike <code>GROUP BY</code> which collapses rows, SQL Window Functions compute aggregates across partitions while preserving individual row records.</p>
                
                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. Top 3 Salaries by Department using DENSE_RANK()</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
WITH ranked_employees AS (
    SELECT emp_id, first_name, dept_id, salary,
           DENSE_RANK() OVER (
               PARTITION BY dept_id 
               ORDER BY salary DESC
           ) AS rank_in_dept
    FROM employees
)
SELECT * 
FROM ranked_employees 
WHERE rank_in_dept <= 3;
                </div>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">3. Month-over-Month Revenue Growth with LAG()</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
WITH monthly_sales AS (
    SELECT DATE_TRUNC('month', order_date) AS order_month,
           SUM(total_amount) AS revenue
    FROM orders
    GROUP BY 1
)
SELECT order_month, revenue,
       LAG(revenue, 1) OVER (ORDER BY order_month) AS prev_month_revenue,
       ROUND(((revenue - LAG(revenue, 1) OVER (ORDER BY order_month)) / 
              LAG(revenue, 1) OVER (ORDER BY order_month)) * 100, 2) AS mom_growth_pct
FROM monthly_sales;
                </div>
            </div>
        `
    },
    bi: {
        title: "Power BI, DAX & Executive Business Dashboards",
        category: "Business Intelligence",
        officialDoc: "https://learn.microsoft.com/en-us/power-bi/",
        video: { id: "e60ItwlZT4A", title: "Power BI Desktop Beginner to Pro Tutorial" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. Dimensional Modeling: Star Schema</h3>
                <p>Always structure your BI data model in a Star Schema: One central <strong>Fact Table</strong> (transactions, orders, numerical metrics) linked to multiple <strong>Dimension Tables</strong> (Dim_Customer, Dim_Product, Dim_Date) with 1-to-many relationships.</p>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. Core DAX Formulas for Placement Interviews</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
-- Measure: Total Revenue
Total Revenue = SUM(Fact_Sales[SalesAmount])

-- Measure: Year-over-Year (YoY) Sales using CALCULATE
Sales SPLY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[Date]))

YoY Sales Growth % = 
DIVIDE([Total Revenue] - [Sales SPLY], [Sales SPLY], 0)

-- Iterative Measure: Weighted Margin
Total Profit = SUMX(Fact_Sales, Fact_Sales[Quantity] * (Fact_Sales[UnitPrice] - Fact_Sales[UnitCost]))
                </div>
            </div>
        `
    },
    ml: {
        title: "Machine Learning Algorithms & Predictive Analytics",
        category: "Predictive Modeling",
        officialDoc: "https://scikit-learn.org/stable/",
        video: { id: "qBigTkBLU6g", title: "Machine Learning Fundamentals" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. Supervised Learning: Regression vs Classification</h3>
                <p><strong>Regression:</strong> Predicting continuous targets (Price, Revenue, Temperature) evaluated by RMSE, MAE, R².</p>
                <p><strong>Classification:</strong> Predicting discrete classes (Churn vs Stay, Fraud vs Legitimate) evaluated by Precision, Recall, F1, ROC-AUC.</p>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. Scikit-Learn Pipeline Implementation</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, roc_auc_score

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

clf = RandomForestClassifier(n_estimators=100, max_depth=6, random_state=42)
clf.fit(X_train_scaled, y_train)

preds = clf.predict(X_test_scaled)
print(classification_report(y_test, preds))
print("ROC-AUC:", roc_auc_score(y_test, clf.predict_proba(X_test_scaled)[:, 1]))
                </div>
            </div>
        `
    },
    bigdata: {
        title: "Big Data Architecture, Modern Data Stack & PySpark",
        category: "Modern Analytics Stack",
        officialDoc: "https://spark.apache.org/docs/latest/api/python/",
        video: { id: "r-uOLxNrNk8", title: "Big Data & Distributed Analytics" },
        content: `
            <div style="font-size: 15px; color: var(--text-light); margin-bottom: 20px;">
                <h3 style="color: var(--emerald); margin-bottom: 8px;">1. ETL vs ELT Architecture</h3>
                <p><strong>ETL (Extract, Transform, Load):</strong> Data is transformed before landing in the warehouse. Traditional on-premise approach.</p>
                <p><strong>ELT (Extract, Load, Transform):</strong> Raw data is immediately dumped into cloud data warehouses (Snowflake, BigQuery) and transformed using SQL/dbt at lightning speed with cloud compute scalability.</p>

                <h3 style="color: var(--emerald); margin-top: 24px; margin-bottom: 8px;">2. PySpark DataFrame Basics</h3>
                <div class="code-block">
                    <button class="code-copy-btn" onclick="copySnippet(this)">Copy</button>
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, avg

spark = SparkSession.builder.appName("AnalyticsEngine").getOrCreate()

# Reading a distributed multi-part Parquet dataset
df_spark = spark.read.parquet("s3://analytics-bucket/web_events/")

# PySpark aggregation executed across worker nodes
result = df_spark.filter(col("country") == "India") \\
                 .groupBy("device_type") \\
                 .agg(avg("duration_sec").alias("avg_duration"))

result.show(5)
                </div>
            </div>
        `
    }
};

// Open Module Notes Modal
function openModuleNotes(key) {
    const data = MODULE_NOTES[key];
    if (!data) return;

    document.getElementById("notesModalTitle").textContent = data.title;
    const body = document.getElementById("notesModalBody");

    body.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border-card);">
            <span style="font-size: 12px; padding: 4px 10px; border-radius: 12px; background: rgba(0, 245, 160, 0.15); color: var(--emerald); font-weight: 700;">
                ${data.category}
            </span>
            <div style="display: flex; gap: 10px;">
                <button onclick="playYouTubeVideo('${data.video.id}', '${data.video.title}')" style="background: rgba(255, 0, 0, 0.15); border: 1px solid rgba(255, 0, 0, 0.3); color: #ff6b6b; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px;">
                    <i class="fa-solid fa-play"></i> Watch Video Lecture
                </button>
                <a href="${data.officialDoc}" target="_blank" rel="noopener noreferrer" style="background: rgba(0, 217, 255, 0.15); border: 1px solid rgba(0, 217, 255, 0.3); color: var(--cyan); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; text-decoration: none; display: flex; align-items: center; gap: 6px;">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Official Docs
                </a>
            </div>
        </div>
        ${data.content}
    `;

    document.getElementById("notesModalOverlay").classList.add("open");
}

// Video Player Modal
function playYouTubeVideo(youtubeId, title) {
    const modal = document.getElementById("videoModalOverlay");
    const iframe = document.getElementById("videoIframe");
    const titleEl = document.getElementById("videoModalTitle");
    const directLink = document.getElementById("videoDirectLink");

    titleEl.textContent = title || "Video Lecture";
    iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`;
    directLink.href = `https://www.youtube.com/watch?v=${youtubeId}`;

    modal.classList.add("open");
}

function closeVideoModal() {
    const modal = document.getElementById("videoModalOverlay");
    const iframe = document.getElementById("videoIframe");
    iframe.src = "";
    modal.classList.remove("open");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("open");
}

function closeModalOnBackdrop(event, id) {
    if (event.target.id === id) {
        if (id === "videoModalOverlay") {
            closeVideoModal();
        } else {
            closeModal(id);
        }
    }
}

// Copy Code Snippet helper
function copySnippet(btn) {
    const codeBlock = btn.parentElement;
    const text = codeBlock.innerText.replace("Copy", "").trim();
    navigator.clipboard.writeText(text).then(() => {
        const origText = btn.textContent;
        btn.textContent = "Copied!";
        btn.style.background = "var(--emerald)";
        btn.style.color = "#060b18";
        setTimeout(() => {
            btn.textContent = origText;
            btn.style.background = "";
            btn.style.color = "";
        }, 2000);
    });
}
