/**
 * ====================================================================
 * DATA SCIENCE & DATA ANALYTICS INTERVIEW LAB - COMPREHENSIVE DATASET
 * 100% Real Questions, Industry Rubrics, Code Snippets & Interview Tips
 * ====================================================================
 */

window.DS_INTERVIEW_DATA = {
    metadata: {
        totalQuestions: 65,
        version: "2.0.0",
        lastUpdated: "2026-10-26"
    },
    
    // Sample relational tables for the interactive SQL Sandbox
    sandboxTables: {
        employees: {
            name: "employees",
            columns: ["emp_id", "name", "dept_id", "salary", "join_date"],
            rows: [
                { emp_id: 101, name: "Aarav Sharma", dept_id: 1, salary: 1450000, join_date: "2022-03-15" },
                { emp_id: 102, name: "Priya Nair", dept_id: 1, salary: 1850000, join_date: "2021-06-20" },
                { emp_id: 103, name: "Karthik Raja", dept_id: 2, salary: 950000, join_date: "2023-01-10" },
                { emp_id: 104, name: "Sneha Patel", dept_id: 2, salary: 1250000, join_date: "2022-09-01" },
                { emp_id: 105, name: "Vikram Sen", dept_id: 3, salary: 2100000, join_date: "2020-11-12" },
                { emp_id: 106, name: "Divya Krishnan", dept_id: 1, salary: 1850000, join_date: "2023-04-18" },
                { emp_id: 107, name: "Rohit Verma", dept_id: 3, salary: 1750000, join_date: "2021-08-05" }
            ]
        },
        orders: {
            name: "orders",
            columns: ["order_id", "customer_id", "order_date", "amount", "status"],
            rows: [
                { order_id: 5001, customer_id: "C101", order_date: "2024-01-10", amount: 4500, status: "Completed" },
                { order_id: 5002, customer_id: "C102", order_date: "2024-01-11", amount: 1200, status: "Completed" },
                { order_id: 5003, customer_id: "C101", order_date: "2024-01-15", amount: 8900, status: "Completed" },
                { order_id: 5004, customer_id: "C103", order_date: "2024-01-18", amount: 3200, status: "Cancelled" },
                { order_id: 5005, customer_id: "C102", order_date: "2024-01-20", amount: 6700, status: "Completed" },
                { order_id: 5006, customer_id: "C101", order_date: "2024-02-02", amount: 11500, status: "Completed" },
                { order_id: 5007, customer_id: "C104", order_date: "2024-02-05", amount: 2400, status: "Completed" }
            ]
        },
        user_events: {
            name: "user_events",
            columns: ["event_id", "user_id", "event_type", "event_timestamp"],
            rows: [
                { event_id: 1, user_id: "U01", event_type: "login", event_timestamp: "2024-03-01 09:12:00" },
                { event_id: 2, user_id: "U01", event_type: "search", event_timestamp: "2024-03-01 09:14:20" },
                { event_id: 3, user_id: "U02", event_type: "login", event_timestamp: "2024-03-01 09:30:10" },
                { event_id: 4, user_id: "U01", event_type: "add_to_cart", event_timestamp: "2024-03-01 09:35:45" },
                { event_id: 5, user_id: "U02", event_type: "checkout", event_timestamp: "2024-03-01 10:05:00" }
            ]
        }
    },

    // Sandbox practical questions with runnable verification
    sandboxChallenges: [
        {
            id: "sb-1",
            title: "Find 2nd Highest Salary in Employees Table",
            table: "employees",
            difficulty: "Intermediate",
            task: "Write a SQL query to return the employee with the second highest distinct salary across all departments.",
            solution: "SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;",
            alternativeSolution: "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
            hint: "Use ORDER BY salary DESC LIMIT 1 OFFSET 1 or DENSE_RANK() OVER (ORDER BY salary DESC)."
        },
        {
            id: "sb-2",
            title: "Identify Top Spender Customers with Completed Orders",
            table: "orders",
            difficulty: "Beginner",
            task: "Calculate the total spent per customer for 'Completed' orders, sorted in descending order of total revenue.",
            solution: "SELECT customer_id, SUM(amount) AS total_spent FROM orders WHERE status = 'Completed' GROUP BY customer_id ORDER BY total_spent DESC;",
            hint: "Filter with WHERE status = 'Completed', group by customer_id, and aggregate SUM(amount)."
        },
        {
            id: "sb-3",
            title: "Count Distinct Event Types per User",
            table: "user_events",
            difficulty: "Intermediate",
            task: "List all users and the number of unique event types each has performed.",
            solution: "SELECT user_id, COUNT(DISTINCT event_type) AS unique_events FROM user_events GROUP BY user_id ORDER BY unique_events DESC;",
            hint: "Use COUNT(DISTINCT event_type) grouped by user_id."
        }
    ],

    // Flashcards for speed drills
    flashcards: [
        {
            id: "fc-1",
            category: "Machine Learning",
            question: "What is the difference between L1 (Lasso) and L2 (Ridge) Regularization?",
            answer: "L1 adds the absolute value of coefficients (|w|) to the loss, driving non-essential coefficients to exactly 0 (builtin feature selection / sparsity). L2 adds the squared magnitude (w²), shrinking coefficients asymptotically close to 0 but rarely setting them to absolute 0, effectively handling multicollinearity.",
            keyFormula: "Loss_L1 = MSE + λ ∑|w_j|  |  Loss_L2 = MSE + λ ∑w_j²"
        },
        {
            id: "fc-2",
            category: "Statistics",
            question: "What does a p-value of 0.03 strictly mean in hypothesis testing?",
            answer: "Under the assumption that the Null Hypothesis (H₀) is true, there is a 3% probability of observing a test statistic as extreme as, or more extreme than, the one calculated from our sample data. It is NOT the probability that H₀ is true.",
            keyFormula: "p < α (0.05) ⇒ Reject Null Hypothesis"
        },
        {
            id: "fc-3",
            category: "SQL",
            question: "What is the difference between RANK(), DENSE_RANK(), and ROW_NUMBER()?",
            answer: "For values [100, 100, 90]:\n• ROW_NUMBER assigns sequential unique integers: 1, 2, 3.\n• RANK assigns same rank for ties, then skips the next rank: 1, 1, 3.\n• DENSE_RANK assigns same rank for ties without skipping: 1, 1, 2.",
            keyFormula: "DENSE_RANK() maintains continuous ranking integers."
        },
        {
            id: "fc-4",
            category: "Machine Learning",
            question: "When should you use ROC-AUC vs PR-AUC (Precision-Recall Curve)?",
            answer: "Use PR-AUC when dealing with heavily imbalanced datasets (e.g., fraud detection at 0.1% positive rate), because ROC-AUC uses False Positive Rate which is diluted by massive True Negatives. Use ROC-AUC when both classes are relatively balanced or equally critical.",
            keyFormula: "PR-AUC focuses strictly on Minority (Positive) Class precision & recall."
        },
        {
            id: "fc-5",
            category: "Business Analytics",
            question: "What is the formula for Customer Lifetime Value (CLV or LTV)?",
            answer: "CLV = (Average Purchase Value × Purchase Frequency × Average Customer Lifespan) OR in SaaS: CLV = (ARPU × Gross Margin %) / Churn Rate.",
            keyFormula: "Healthy SaaS Benchmark: LTV / CAC > 3.0"
        },
        {
            id: "fc-6",
            category: "Deep Learning",
            question: "Why does the Exploding / Vanishing Gradient problem happen in Deep Neural Networks?",
            answer: "During backpropagation through many layers, gradients are computed via the chain rule (multiplying Jacobian matrices). If activation derivatives are < 1 (like Sigmoid where max derivative is 0.25), gradients decay exponentially to 0 (vanishing). If weights > 1, gradients explode exponentially.",
            keyFormula: "Remedy: ReLU, He/Xavier Weight Initialization, Layer/Batch Normalization, Residual Skip Connections (ResNet)."
        }
    ],

    // Complete Question Bank (65 Real Questions)
    questions: [
        // ==========================================
        // 1. SQL SCENARIOS & ADVANCED WINDOW QUERIES
        // ==========================================
        {
            id: "sql-01",
            category: "SQL Scenarios",
            role: "Data Analyst / Data Scientist",
            difficulty: "Intermediate",
            companies: ["Amazon", "TCS", "Flipkart", "Infosys"],
            question: "How do you eliminate duplicate rows from a production table in SQL without dropping the table?",
            answer: "The industry standard pattern uses a Common Table Expression (CTE) combined with the `ROW_NUMBER()` window function:\n\n```sql\nWITH CTE_Duplicates AS (\n    SELECT \n        emp_id,\n        email,\n        ROW_NUMBER() OVER (\n            PARTITION BY email \n            ORDER BY created_at ASC\n        ) AS row_num\n    FROM users\n)\nDELETE FROM CTE_Duplicates \nWHERE row_num > 1;\n```\n\n**How it works:**\n1. `PARTITION BY email` groups identical records into isolated buckets.\n2. `ORDER BY created_at ASC` ensures the earliest original record receives `row_num = 1`.\n3. The outer query deletes all rows where `row_num > 1`, retaining exactly one unique record.",
            tips: "Interviewers look for window function mastery (`ROW_NUMBER()` vs `RANK()`). Never suggest using temporary tables or cursor loops in production systems.",
            rubric: [
                "Identified Common Table Expression (CTE) syntax",
                "Applied ROW_NUMBER() with PARTITION BY unique columns",
                "Specified ORDER BY to preserve the earliest or latest record",
                "Deleted where row_num > 1"
            ],
            keywords: ["row_number", "partition by", "cte", "common table expression", "order by", "duplicate", "delete"]
        },
        {
            id: "sql-02",
            category: "SQL Scenarios",
            role: "Data Analyst / BI Engineer",
            difficulty: "Intermediate",
            companies: ["Google", "Meta", "Uber"],
            question: "Write an SQL query to calculate the 7-day Rolling (Moving) Average of daily active revenue.",
            answer: "To calculate a moving average over a sliding date window, use the `AVG()` analytic function with physical window frame specification:\n\n```sql\nSELECT \n    order_date,\n    daily_revenue,\n    AVG(daily_revenue) OVER (\n        ORDER BY order_date\n        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n    ) AS rolling_7day_avg\nFROM (\n    SELECT \n        CAST(created_at AS DATE) AS order_date,\n        SUM(amount) AS daily_revenue\n    FROM orders\n    GROUP BY CAST(created_at AS DATE)\n) daily_summary\nORDER BY order_date ASC;\n```\n\n**Key Concept:** `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` defines a sliding window of exactly 7 continuous days (the current day + the preceding 6 days).",
            tips: "Be prepared to explain the difference between `ROWS` (physical line count) and `RANGE` (logical calendar offset based on value differences).",
            rubric: [
                "Aggregated revenue at daily level first",
                "Used AVG() analytic window function",
                "Explicitly framed window with ROWS BETWEEN 6 PRECEDING AND CURRENT ROW",
                "Preserved chronological ordering"
            ],
            keywords: ["rows between", "preceding", "current row", "window", "avg", "moving average", "rolling"]
        },
        {
            id: "sql-03",
            category: "SQL Scenarios",
            role: "Data Analyst",
            difficulty: "Advanced",
            companies: ["Netflix", "Spotify", "Swiggy"],
            question: "How would you write a cohort retention query in SQL to calculate Month-over-Month user retention rate?",
            answer: "Cohort retention analysis requires 3 stages: finding each user's acquisition cohort month, measuring activity in subsequent calendar months, and aggregating into retention percentages:\n\n```sql\nWITH user_cohorts AS (\n    -- Step 1: Assign each user to their acquisition cohort month\n    SELECT \n        user_id,\n        DATE_TRUNC('month', MIN(signup_date)) AS cohort_month\n    FROM user_activity\n    GROUP BY user_id\n),\nactivity_months AS (\n    -- Step 2: Track active usage months per user\n    SELECT DISTINCT\n        user_id,\n        DATE_TRUNC('month', activity_date) AS activity_month\n    FROM user_activity\n),\ncohort_size AS (\n    -- Step 3: Total original users per cohort\n    SELECT cohort_month, COUNT(user_id) AS total_users\n    FROM user_cohorts\n    GROUP BY cohort_month\n)\nSELECT \n    c.cohort_month,\n    EXTRACT(MONTH FROM AGE(a.activity_month, c.cohort_month)) AS month_number,\n    COUNT(DISTINCT a.user_id) AS active_users,\n    ROUND(COUNT(DISTINCT a.user_id) * 100.0 / cs.total_users, 2) AS retention_rate_pct\nFROM user_cohorts c\nJOIN activity_months a ON c.user_id = a.user_id\nJOIN cohort_size cs ON c.cohort_month = cs.cohort_month\nGROUP BY c.cohort_month, month_number, cs.total_users\nORDER BY c.cohort_month, month_number;\n```",
            tips: "Cohort analysis is asked in almost every FAANG product analytics interview. Mention tracking 'Month 0', 'Month 1', 'Month 3' retention curves.",
            rubric: [
                "Identified acquisition cohort date via MIN()",
                "Extracted month difference / relative month index",
                "Computed cohort baseline denominator",
                "Output percentage retention per cohort stage"
            ],
            keywords: ["cohort", "date_trunc", "min", "retention", "month", "active_users", "group by"]
        },
        {
            id: "sql-04",
            category: "SQL Scenarios",
            role: "Data Engineer / Analyst",
            difficulty: "Intermediate",
            companies: ["Microsoft", "Oracle", "Cognizant"],
            question: "Explain the difference between UNION and UNION ALL, and their performance implications on query execution plans.",
            answer: "**1. Functional Difference:**\n• `UNION`: Combines rows from two queries and performs an implicit deduplication (`DISTINCT`), returning only unique rows.\n• `UNION ALL`: Concatenates result sets directly without filtering out duplicates.\n\n**2. Performance Implication:**\n• `UNION` incurs an expensive sorting / hash aggregation step (`Sort (Unique)` or `Hash Aggregate`) in the query plan to identify duplicate tuples. If operating on 10M+ records, this will spill to disk (TempDB/Workfile) and drastically degrade query throughput.\n• `UNION ALL` performs a lightweight streaming append with O(1) overhead per row.\n\n**Best Practice:** Always use `UNION ALL` unless duplicate elimination is explicitly demanded by business logic.",
            tips: "If you know the two datasets are guaranteed disjoint (e.g. historical archive table vs current month partition), always use `UNION ALL`.",
            rubric: [
                "Distinguished deduplication behavior",
                "Explained sorting / hashing overhead of UNION",
                "Highlighted memory spill / TempDB impact",
                "Stated best practice recommendation"
            ],
            keywords: ["union", "union all", "duplicate", "sort", "distinct", "performance", "hash aggregate"]
        },
        {
            id: "sql-05",
            category: "SQL Scenarios",
            role: "Data Analyst / Scientist",
            difficulty: "Advanced",
            companies: ["Amazon", "Uber", "Walmart Labs"],
            question: "Solve the 'Gaps and Islands' problem in SQL: Detect consecutive active days for users.",
            answer: "The classic 'Gaps and Islands' problem identifies unbroken streaks of consecutive events. The most elegant solution subtracts `ROW_NUMBER()` from the event date to generate an invariant grouping key:\n\n```sql\nWITH ranked_logins AS (\n    SELECT \n        user_id,\n        login_date,\n        -- Subtract row_number (days) from calendar date\n        login_date - CAST(ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS INT) AS streak_group\n    FROM (\n        SELECT DISTINCT user_id, CAST(login_time AS DATE) AS login_date\n        FROM user_logins\n    ) distinct_dates\n)\nSELECT \n    user_id,\n    MIN(login_date) AS streak_start,\n    MAX(login_date) AS streak_end,\n    COUNT(*) AS consecutive_days\nFROM ranked_logins\nGROUP BY user_id, streak_group\nHAVING COUNT(*) >= 3\nORDER BY consecutive_days DESC;\n```\n\n**Mathematical Intuition:** If dates are consecutive (e.g. Day 10, Day 11, Day 12) and row numbers are consecutive (1, 2, 3), their difference (Day 10 - 1 = Day 9, Day 11 - 2 = Day 9, Day 12 - 3 = Day 9) remains identical, forming an 'Island'.",
            tips: "This is a signature senior SQL problem. Drawing the date minus row_number table on a whiteboard instantly proves mastery.",
            rubric: [
                "Recognized the Gaps and Islands pattern",
                "Deduplicated calendar dates per user",
                "Subtracted ROW_NUMBER() from date to create constant group key",
                "Aggregated with MIN(), MAX(), and COUNT(*)"
            ],
            keywords: ["gaps and islands", "consecutive", "row_number", "streak", "partition by", "group by"]
        },

        // ==========================================
        // 2. PYTHON, NUMPY & PANDAS DATA WRANGLING
        // ==========================================
        {
            id: "py-01",
            category: "Python & Pandas",
            role: "Data Analyst / Scientist",
            difficulty: "Intermediate",
            companies: ["Google", "Amazon", "Accenture"],
            question: "Why is vectorized computation in NumPy/Pandas exponentially faster than Python for-loops?",
            answer: "**1. C-Level Execution & SIMD:**\nNumPy arrays are contiguous blocks of memory typed with fixed C datatypes (e.g. `int64`, `float64`). Vectorized operations execute in compiled C code utilizing CPU SIMD (Single Instruction, Multiple Data) instructions, processing multiple array elements in a single clock cycle.\n\n**2. Elimination of Dynamic Type Checking:**\nIn a Python `for` loop, Python's dynamic runtime checks each object's type, reference counter, and memory pointer on every single iteration. Vectorized NumPy arrays bypass the Python interpreter overhead.\n\n**3. Cache Locality:**\nContiguous memory layout guarantees high L1/L2 CPU cache hit rates, whereas standard Python lists store references (pointers) to heap-allocated objects scattered randomly in RAM.\n\n```python\nimport numpy as np, time\na = np.random.rand(1_000_000)\n\n# Python loop: ~120 ms\nt0 = time.time(); s = [x * 2 for x in a]; t_loop = time.time() - t0\n\n# Vectorized: ~0.8 ms (150x faster!)\nt0 = time.time(); s_vec = a * 2; t_vec = time.time() - t0\n```",
            tips: "Mention 'SIMD instructions' and 'CPU cache locality' to stand out from typical junior answers.",
            rubric: [
                "Contiguous memory layout in C vs pointers",
                "CPU SIMD (Single Instruction Multiple Data)",
                "Elimination of Python interpreter dynamic type checks",
                "Provided comparative performance intuition"
            ],
            keywords: ["vectorization", "c-level", "simd", "cache locality", "dynamic typing", "numpy", "contiguous"]
        },
        {
            id: "py-02",
            category: "Python & Pandas",
            role: "Data Scientist / MLE",
            difficulty: "Advanced",
            companies: ["Meta", "Uber", "Target"],
            question: "How do you optimize DataFrame memory consumption when loading a 15GB CSV file on an 8GB RAM machine?",
            answer: "To handle large datasets exceeding physical RAM without crashing with `MemoryError`:\n\n**1. Chunked Ingestion:**\nRead the file iteratively in batches using `chunksize`:\n```python\nimport pandas as pd\nchunks = []\nfor chunk in pd.read_csv('massive_data.csv', chunksize=100_000):\n    # filter or aggregate chunk immediately\n    summary = chunk.groupby('category')['revenue'].sum()\n    chunks.append(summary)\nfinal_df = pd.concat(chunks).groupby('category').sum()\n```\n\n**2. Downcasting Numeric Types:**\nBy default, Pandas allocates `int64` and `float64` (8 bytes per value). Downcasting to `int16`, `int32`, or `float32` slashes memory by up to 75%:\n```python\ndf['age'] = pd.to_numeric(df['age'], downcast='unsigned')\ndf['fare'] = pd.to_numeric(df['fare'], downcast='float')\n```\n\n**3. Category Dtype for Low-Cardinality Strings:**\nConvert repeated strings (e.g., country, gender, status) to `category`, storing unique values in an integer lookup table:\n```python\ndf['status'] = df['status'].astype('category')\n```\n\n**4. Modern Alternatives:** Mention `Polars` (Rust multi-threaded streaming engine) or `DuckDB` / `PySpark` for out-of-core queries.",
            tips: "Always suggest `pd.read_csv(..., usecols=['col1', 'col2'])` as the easiest first step to never load unneeded columns.",
            rubric: [
                "Use chunksize for streaming batch ingestion",
                "Downcast numeric datatypes (float64 -> float32)",
                "Convert low cardinality strings to category dtype",
                "Specify usecols to prune columns at read time"
            ],
            keywords: ["chunksize", "downcast", "category", "memory", "usecols", "duckdb", "polars"]
        },
        {
            id: "py-03",
            category: "Python & Pandas",
            role: "Data Analyst",
            difficulty: "Intermediate",
            companies: ["TCS", "Infosys", "Wipro"],
            question: "What is the difference between df.merge(), df.join(), and pd.concat() in Pandas?",
            answer: "**1. `pd.merge()` (Database-style Joins):**\n• Most flexible. Joins two DataFrames on any arbitrary common column(s) or index.\n• Supports `how='inner' | 'left' | 'right' | 'outer' | 'cross'`.\n```python\nmerged = pd.merge(orders, customers, on='customer_id', how='left')\n```\n\n**2. `df.join()` (Index-based Join):**\n• Convenience method built on top of `merge`. Joins on index by default, or DataFrame column to another DataFrame's index.\n```python\njoined = orders.set_index('cust_id').join(customers.set_index('cust_id'))\n```\n\n**3. `pd.concat()` (Stacking / Stitching):**\n• Appends DataFrames vertically (`axis=0`, like SQL `UNION ALL`) or side-by-side horizontally (`axis=1`).\n• Does not look for common values—it aligns purely along indices.\n```python\nstacked = pd.concat([df_2023, df_2024], axis=0, ignore_index=True)\n```",
            tips: "Interviewers frequently test if candidates understand that `pd.concat` is for stacking, while `merge` is for relational key joins.",
            rubric: [
                "Explained pd.merge() for key-based relational joins",
                "Explained df.join() for index-based joins",
                "Explained pd.concat() for axis=0/axis=1 concatenation",
                "Highlighted how/axis parameter differences"
            ],
            keywords: ["merge", "join", "concat", "axis", "inner", "left", "index"]
        },
        {
            id: "py-04",
            category: "Python & Pandas",
            role: "Data Scientist",
            difficulty: "Intermediate",
            companies: ["Amazon", "Microsoft", "Paytm"],
            question: "How do you detect and impute missing data (MCAR vs MAR vs MNAR)?",
            answer: "**Missing Data Mechanisms:**\n1. **MCAR (Missing Completely at Random):** Missingness has zero correlation with any observed or unobserved variable (e.g. sensor battery died randomly). Safe to drop or use simple mean/median imputation.\n2. **MAR (Missing at Random):** Missingness is systematically related to other observed features (e.g. men are less likely to report depression score, but within gender it is random). Requires conditional imputation (KNN, Iterative MICE, or GroupBy median).\n3. **MNAR (Missing Not at Random):** Missingness directly relates to the unobserved value itself (e.g. ultra-rich individuals refuse to disclose income). Must create an explicit indicator column `is_missing=1`.\n\n**Python Code:**\n```python\nfrom sklearn.impute import KNNImputer\nimport numpy as np\n\n# Flag missingness pattern\ndf['income_was_missing'] = df['income'].isna().astype(int)\n\n# Multi-variate imputation\nimputer = KNNImputer(n_neighbors=5)\ndf[['age', 'experience', 'income']] = imputer.fit_transform(df[['age', 'experience', 'income']])\n```",
            tips: "Senior candidates never just say 'drop nulls' or 'fill with mean'. Categorizing missingness into MCAR, MAR, and MNAR shows true statistical maturity.",
            rubric: [
                "Defined MCAR, MAR, and MNAR mechanisms",
                "Avoided naive unconditional mean imputation",
                "Advocated creating missing indicator flag",
                "Demonstrated advanced imputation (KNN / MICE)"
            ],
            keywords: ["mcar", "mar", "mnar", "knnimputer", "imputation", "missing indicator", "median"]
        },

        // ==========================================
        // 3. STATISTICS, PROBABILITY & A/B TESTING
        // ==========================================
        {
            id: "stat-01",
            category: "Statistics & A/B Testing",
            role: "Data Scientist / Product Analyst",
            difficulty: "Intermediate",
            companies: ["Meta", "Google", "Netflix", "LinkedIn"],
            question: "Walk through end-to-end design of an A/B test for a new checkout button color on an e-commerce platform.",
            answer: "**Phase 1: Hypothesis & Metrics Definition**\n• Null Hypothesis (H₀): Button color has no effect on checkout conversion rate ($CR_{treatment} = CR_{control}$).\n• Alternative Hypothesis (H₁): New button increases conversion rate by at least 1.5% absolute ($MDE = 0.015$).\n• Primary Metric: Checkout completion rate (Binary: converted/not converted).\n• Guardrail Metrics: Cart abandonment rate, average order value (AOV), page load latency.\n\n**Phase 2: Power Analysis (Sample Size Calculation)**\nUsing standard parameters: $\\alpha = 0.05$ (5% Type I error risk), Statistical Power $1-\\beta = 0.80$ (80% probability to detect real effect), baseline $CR = 10%$, $MDE = 1.5%$. Use two-proportion z-test sample formula:\n$$n = \\frac{2(Z_{\\alpha/2} + Z_\\beta)^2 \\cdot p(1-p)}{(MDE)^2} \\approx 22,000 \\text{ users per variant}$$\n\n**Phase 3: Execution & Sanity Check**\n• Randomization unit: User ID (hash-based split to ensure deterministic assignment).\n• Minimum Duration: Run for 2 full business cycles (14 days) to capture weekday vs weekend seasonality.\n• Sample Ratio Mismatch (SRM) Check: Perform a Chi-Square goodness-of-fit test on observed vs expected traffic (50/50). If $p < 0.001$, abort test due to telemetry/routing bias.\n\n**Phase 4: Decision & Statistical Evaluation**\nCalculate p-value using two-tailed Z-test. If $p < 0.05$ and guardrail metrics are unhampered, recommend shipping treatment.",
            tips: "Always mention 'Guardrail Metrics' (preventing hidden regressions) and 'Sample Ratio Mismatch (SRM)'. This marks you as an expert.",
            rubric: [
                "Formulated clear H0 and H1 hypotheses",
                "Defined primary, secondary, and guardrail metrics",
                "Calculated sample size via power analysis (alpha=0.05, power=0.80)",
                "Specified minimum duration (seasonality cycles) & SRM validation"
            ],
            keywords: ["sample size", "power analysis", "mde", "srm", "sample ratio mismatch", "guardrail metrics", "chi-square"]
        },
        {
            id: "stat-02",
            category: "Statistics & A/B Testing",
            role: "Data Analyst / Scientist",
            difficulty: "Intermediate",
            companies: ["Amazon", "Microsoft", "TCS"],
            question: "What is the Central Limit Theorem (CLT), and why is it fundamental to modern data analytics?",
            answer: "**The Theorem:**\nGiven an independent and identically distributed (i.i.d.) random variable from **any** underlying population distribution with finite mean $\\mu$ and variance $\\sigma^2$, as sample size $n$ becomes sufficiently large (typically $n \\ge 30$), the sampling distribution of the sample mean $\\bar{X}$ approaches a **Normal Gaussian Distribution**:\n$$\\bar{X} \\sim \\mathcal{N}\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$$\n\n**Why it is fundamental to Data Science:**\n1. **Works with Non-Normal Data:** In real life, web clickstreams, purchase values, and user wait times are heavily skewed (Pareto/Power-law). CLT proves that sample averages of these skewed distributions are normally distributed.\n2. **Enables Parametric Hypothesis Testing:** Justifies the use of Z-tests, Student's t-tests, and calculating standard confidence intervals ($CI = \\bar{X} \\pm 1.96 \\cdot \\frac{s}{\\sqrt{n}}$) without needing to know the population distribution.",
            tips: "Clarify that CLT applies to the *sampling distribution of the sample mean*, NOT the raw sample data itself.",
            rubric: [
                "Stated theorem for i.i.d. variables with finite variance",
                "Specified that sampling distribution of sample mean becomes Normal",
                "Mentioned rule of thumb sample size (n >= 30)",
                "Connected to confidence intervals and hypothesis testing"
            ],
            keywords: ["central limit theorem", "normal distribution", "sample mean", "standard error", "i.i.d", "skewed"]
        },
        {
            id: "stat-03",
            category: "Statistics & A/B Testing",
            role: "Data Scientist",
            difficulty: "Advanced",
            companies: ["Google", "Meta", "Uber"],
            question: "What is the Multiple Testing Problem (Peeking problem), and how do you resolve it?",
            answer: "**The Problem:**\nWhen testing multiple hypotheses simultaneously or peeking at test results continuously every day:\n• For 1 test at $\\alpha = 0.05$: False positive probability is $5%$.\n• For $k = 20$ independent tests: Probability of at least one false positive is:\n$$P(\\text{At least 1 false positive}) = 1 - (1 - 0.05)^{20} = 1 - 0.358 = 64.2%!$$\nPeeking at p-values daily inflates the false discovery rate exponentially.\n\n**Industry Solutions:**\n1. **Bonferroni Correction:** Divide significance threshold by number of tests: $\\alpha_{new} = \\frac{\\alpha}{k}$. Simple, but overly conservative.\n2. **Benjamini-Hochberg (FDR - False Discovery Rate):** Controls the proportion of false positives among rejected hypotheses, providing superior statistical power.\n3. **Sequential Testing (mSPRT):** Allows continuous monitoring and early stopping for high-performing variations without inflating Type I error.",
            tips: "Mentioning Benjamini-Hochberg or Sequential Testing (mSPRT used by Optimizely and Netflix) will score maximum marks.",
            rubric: [
                "Explained inflation of family-wise error rate",
                "Quantified formula 1 - (1 - alpha)^k",
                "Proposed Bonferroni correction",
                "Discussed Benjamini-Hochberg (FDR) or Sequential Testing (mSPRT)"
            ],
            keywords: ["multiple testing", "family-wise error", "bonferroni", "benjamini-hochberg", "peeking", "false discovery rate"]
        },

        // ==========================================
        // 4. MACHINE LEARNING & DEEP LEARNING
        // ==========================================
        {
            id: "ml-01",
            category: "Machine Learning",
            role: "Data Scientist / MLE",
            difficulty: "Intermediate",
            companies: ["Amazon", "Google", "Flipkart", "TCS"],
            question: "How do you handle severe class imbalance in classification problems (e.g. 99.8% Legitimate vs 0.2% Fraud)?",
            answer: "A naive model predicting 'Legitimate' 100% of the time achieves 99.8% accuracy but is useless in production. Comprehensive solution strategy:\n\n**1. Metric Alignment (Never Use Accuracy!):**\n• Evaluate with **PR-AUC (Precision-Recall Area Under Curve)**, **F1-Score**, or **Recall@Precision=90%**.\n• Set probability decision threshold using business cost matrix (cost of false negative vs false positive).\n\n**2. Algorithmic Adjustments:**\n• **Class Weighting:** Penalize mistakes on minority class proportional to inverse frequency: `class_weight='balanced'` in Scikit-Learn or `scale_pos_weight = N_neg / N_pos` in XGBoost.\n• **Focal Loss:** Dynamically scales loss, down-weighting easy-to-classify negative examples to focus training on hard positive cases.\n\n**3. Resampling Strategies:**\n• **SMOTE (Synthetic Minority Over-sampling Technique):** Synthesizes new minority examples along feature-space k-NN line segments (apply strictly on training fold only!).\n• **Random Undersampling:** Subsample majority class paired with ensemble bagging (EasyEnsemble).",
            tips: "Crucial Gotcha: NEVER apply SMOTE before train-test splitting! Doing so leaks test information into training data, causing data leakage.",
            rubric: [
                "Discarded overall accuracy in favor of PR-AUC / F1",
                "Applied algorithmic weighting (scale_pos_weight / class_weight)",
                "Explained SMOTE with cautionary note on data leakage",
                "Discussed probability threshold tuning based on business cost"
            ],
            keywords: ["class imbalance", "smote", "pr-auc", "f1-score", "scale_pos_weight", "data leakage", "threshold"]
        },
        {
            id: "ml-02",
            category: "Machine Learning",
            role: "Data Scientist",
            difficulty: "Intermediate",
            companies: ["Microsoft", "Adobe", "Cognizant"],
            question: "Compare Random Forest vs XGBoost / LightGBM. When would you choose one over the other?",
            answer: "**1. Core Architecture:**\n• **Random Forest (Bagging):** Trains multiple deep, high-variance decision trees independently in parallel. Reduces variance by averaging uncorrelated predictions.\n• **XGBoost (Boosting):** Trains shallow decision trees sequentially. Each subsequent tree predicts the negative gradient (residuals) of preceding trees, reducing bias.\n\n**2. Key Differences Comparison:**\n| Feature | Random Forest | XGBoost / LightGBM |\n|---|---|---|\n| Parallelism | Embarrassingly parallel | Sequential trees (parallel split finding) |\n| Hyperparameter Sensitivity | Robust to default settings | Highly sensitive; requires careful tuning (learning rate, depth) |\n| Risk of Overfitting | Low (adding trees does not overfit) | High if learning rate is too large or too many trees |\n| Missing Value Handling | Requires imputation | Native sparsity-aware split finding |\n\n**When to choose:**\n• Choose **Random Forest** for quick baselines, small noisy datasets, or when tuning time is minimal.\n• Choose **XGBoost / LightGBM** for Kaggle-level performance, large-scale tabular production benchmarks, and fast inference.",
            tips: "Point out that adding more trees to Random Forest never overfits; it merely converges. XGBoost *can* overfit if too many trees are added.",
            rubric: [
                "Contrasted Bagging (parallel/variance reduction) vs Boosting (sequential/bias reduction)",
                "Compared sensitivity to hyperparameters and overfitting risk",
                "Mentioned missing value handling and speed differences",
                "Provided practical decision criteria"
            ],
            keywords: ["random forest", "xgboost", "bagging", "boosting", "residuals", "overfitting", "variance", "bias"]
        },
        {
            id: "ml-03",
            category: "Machine Learning",
            role: "Data Scientist / MLE",
            difficulty: "Advanced",
            companies: ["Google", "Meta", "Apple"],
            question: "Explain the mathematics and intuition of the Bias-Variance Decomposition.",
            answer: "For a regression problem predicting target $y = f(x) + \\epsilon$ with irreducible noise $\\epsilon \\sim \\mathcal{N}(0, \\sigma^2)$, the expected Mean Squared Error of a model $\\hat{f}(x)$ decomposes into three distinct components:\n$$\\mathbb{E}\\left[(y - \\hat{f}(x))^2\\right] = \\text{Bias}\\left[\\hat{f}(x)\\right]^2 + \\text{Var}\\left[\\hat{f}(x)\\right] + \\sigma^2$$\n\nWhere:\n1. **$\\text{Bias}^2 = (\\mathbb{E}[\\hat{f}(x)] - f(x))^2$:** Error arising from wrong assumptions (underfitting). Occurs when a model is too simplistic (e.g., fitting a straight line to non-linear data).\n2. **$\\text{Variance} = \\mathbb{E}[(\\hat{f}(x) - \\mathbb{E}[\\hat{f}(x)])^2]$:** Error from sensitivity to small fluctuations in training set (overfitting). High variance models memorize random noise.\n3. **$\\sigma^2$ (Irreducible Error):** Fundamental noise in the data generating process (e.g. measurement errors).\n\n**Trade-off Control:**\n• Regularization ($L_1, L_2$) increases bias slightly to achieve a massive reduction in variance.\n• Ensembling (Bagging) reduces variance without increasing bias.",
            tips: "State the equation clearly and mention that the irreducible error $\\sigma^2$ represents the theoretical lower bound of prediction error.",
            rubric: [
                "Stated full decomposition equation: Bias^2 + Variance + Irreducible Error",
                "Defined Bias as assumption error (underfitting)",
                "Defined Variance as dataset sensitivity (overfitting)",
                "Explained how regularization and ensembling shift the balance"
            ],
            keywords: ["bias", "variance", "irreducible error", "decomposition", "underfitting", "overfitting", "regularization"]
        },

        // ==========================================
        // 5. ML SYSTEM DESIGN & CASE STUDIES
        // ==========================================
        {
            id: "sys-01",
            category: "ML System Design",
            role: "Senior Data Scientist / MLE",
            difficulty: "Advanced",
            companies: ["Netflix", "YouTube", "Amazon", "Spotify"],
            question: "Design a Video Recommendation System at scale (e.g. YouTube / Netflix homepage).",
            answer: "A modern video recommendation architecture operates in a **2-Stage Funnel Pipeline**:\n\n```\n[100M+ Video Catalog] \n         ↓  Stage 1: Candidate Generation (Retrieval)\n[Top 500-1000 Candidates]\n         ↓  Stage 2: Heavy Ranking (Scoring)\n[Top 50 Ranked Videos]\n         ↓  Stage 3: Re-ranking & Diversity Filter\n[Final Top 10 Feed Displayed to User]\n```\n\n**1. Stage 1: Candidate Generation (Retrieval - Latency < 15ms):**\n• Reduces millions of videos to hundreds in milliseconds.\n• Method: Two-Tower Neural Network (User Tower + Item Tower) trained with softmax cross-entropy. Generates 128-dimensional dense embeddings for users and videos.\n• Vector Search: Sub-millisecond Approximate Nearest Neighbor (ANN) lookup using **FAISS** or **HNSW** indices.\n\n**2. Stage 2: Heavy Ranking Model (Latency < 35ms):**\n• Deep neural network (e.g., Deep & Cross Network / Multi-gate Mixture-of-Experts) scoring candidates with thousands of rich features.\n• Features: User watch history, video completion rate, category affinity, time of day, device, creator popularity.\n• Loss Objective: Multi-task learning (predicting $P(\\text{Click})$ and expected $\\mathbb{E}[\\text{Watch Time}]$).\n\n**3. Stage 3: Re-ranking & Business Logic:**\n• Deduplication, freshness injection, creator diversity filtering (preventing 10 videos from same channel), and sponsored ad insertion.",
            tips: "Always start with the funnel diagram: Candidate Generation (High recall) -> Ranking (High precision) -> Re-ranking (Diversity/Policy).",
            rubric: [
                "Articulated two-stage funnel: Retrieval (Candidate Generation) + Ranking",
                "Utilized Two-Tower Embeddings and Vector Search (FAISS/ANN)",
                "Detailed ranking features and multi-task learning objectives",
                "Included re-ranking for diversity, freshness, and business rules"
            ],
            keywords: ["two-tower", "candidate generation", "ranking", "faiss", "ann", "embeddings", "re-ranking", "diversity"]
        },
        {
            id: "sys-02",
            category: "ML System Design",
            role: "MLE / Data Scientist",
            difficulty: "Advanced",
            companies: ["PayPal", "Visa", "Stripe", "Flipkart"],
            question: "Design an end-to-end Real-Time Fraud Detection System processing 50,000 transactions per second.",
            answer: "**1. Requirements & Constraints:**\n• Latency: Strict P99 < 50ms decision budget before payment gateway timeout.\n• Scale: 50,000 TPS with high availability (99.999%).\n• Class Imbalance: < 0.05% fraudulent transactions.\n\n**2. System Architecture:**\n• **Event Ingestion:** Transactions streamed via Apache Kafka.\n• **Feature Store (Low Latency):** Redis / Feast maintains real-time rolling aggregates (e.g., `transactions_last_10min`, `distinct_cards_used_last_hour`).\n• **Inference Service:** Lightweight ONNX Runtime / Triton Inference Server running an optimized GBDT (XGBoost/LightGBM) or neural classifier.\n• **Fallback Mechanism:** If ML inference exceeds 35ms, fallback gracefully to a deterministic heuristic rule engine (e.g. max velocity check).\n\n**3. Offline Retraining Pipeline:**\n• Daily Airflow batch DAG ingesting confirmed chargebacks from Snowflake.\n• Continual retraining to fight adversarial fraud drift.\n• Shadow (Dark) Deployment: New model runs in parallel with live model; decisions are logged but not executed until validated.",
            tips: "Emphasize low-latency feature stores (Redis) and fallback safety rules when SLA is breached.",
            rubric: [
                "Defined latency budget (P99 < 50ms) and high throughput constraints",
                "Incorporated real-time streaming (Kafka) and feature store (Redis/Feast)",
                "Described model inference engine with rule fallback",
                "Addressed model drift, continuous retraining, and shadow deployments"
            ],
            keywords: ["kafka", "feature store", "redis", "latency", "shadow deployment", "xgboost", "fraud detection"]
        },

        // ==========================================
        // 6. BUSINESS & PRODUCT ANALYTICS
        // ==========================================
        {
            id: "biz-01",
            category: "Business & Product Metrics",
            role: "Product Analyst / Data Scientist",
            difficulty: "Intermediate",
            companies: ["Meta", "Google", "Swiggy", "Amazon"],
            question: "Our mobile app checkout conversion dropped by 12% yesterday. How do you systematically diagnose the root cause?",
            answer: "A structured, 4-step diagnostic framework:\n\n**Step 1: Data Verification & Telemetry Sanity**\n• Is this real or a tracking glitch? Verify if tracking event firing failed (e.g. analytics SDK failure, schema change, delayed ETL pipeline).\n• Check if previous days experienced an artificial spike that makes yesterday look like a drop.\n\n**Step 2: Funnel Step Isolation**\nBreak down the conversion funnel:\n$$\\text{Cart} \\rightarrow \\text{Address Input} \\rightarrow \\text{Payment Selection} \\rightarrow \\text{OTP / Bank Gateway} \\rightarrow \\text{Success}$$\nPinpoint the exact step where drop-off surged. If drop occurred specifically between Payment Selection and Success, bank gateway outages are likely.\n\n**Step 3: Dimensional Segmentation (Slicing & Dicing)**\nSegment conversion across:\n• **Technical:** App version (iOS vs Android), OS version, browser.\n• **Geographic:** Specific country, state, or ISP.\n• **Payment Method:** UPI, Credit Cards, Net Banking, COD.\n• **User Cohort:** New users vs returning power shoppers.\n\n**Step 4: External & Internal Event Correlation**\n• Internal: Did engineering release a new app update, server deployment, or pricing update?\n• External: Bank payment switch outage, competitor mega-sale, regional network downtime.",
            tips: "Never guess answers. Demonstrating a methodical diagnostic framework (Verify -> Funnel -> Segment -> Correlate) is what top companies demand.",
            rubric: [
                "Verified data integrity & tracking telemetry first",
                "Decomposed checkout funnel step-by-step",
                "Segmented by platform, geo, payment method, user cohort",
                "Investigated internal releases vs external dependencies"
            ],
            keywords: ["funnel", "telemetry", "segmentation", "root cause", "conversion", "cohort", "gateway"]
        },
        {
            id: "biz-02",
            category: "Business & Product Metrics",
            role: "Product Analyst / BI Engineer",
            difficulty: "Intermediate",
            companies: ["Uber", "Ola", "Airbnb"],
            question: "What is a 'North Star Metric', and what would you choose for a ride-hailing platform like Uber?",
            answer: "**Definition:**\nThe North Star Metric (NSM) is the single key metric that best captures the core value a product delivers to its customers while driving sustainable long-term business revenue.\n\n**Candidate Metrics for Uber:**\n• *Total App Downloads:* Bad metric (vanity, does not reflect active value).\n• *Total Revenue / GMV:* Weak (ignores driver supply health and customer pricing dissatisfaction).\n• **Selected North Star Metric:** **Weekly Completed Rides (WCR)**\n\n**Why 'Weekly Completed Rides' is the North Star:**\n1. **Reflects Both Sides of Marketplace:** A completed ride requires both a rider seeking mobility and a driver partner fulfilling supply.\n2. **Measures Value Realized:** Unlike bookings or app opens, a *completed* ride represents 100% delivered value.\n3. **Early Warning Indicator:** If ride cancellations or ETAs rise, WCR immediately drops, triggering action before financial statements show revenue loss.",
            tips: "Explain why vanity metrics (downloads, registered users) fail, and how the North Star aligns supply and demand.",
            rubric: [
                "Accurately defined North Star Metric philosophy",
                "Rejected vanity metrics with clear business reasoning",
                "Proposed 'Weekly Completed Trips/Rides'",
                "Demonstrated alignment of marketplace supply, demand, and monetization"
            ],
            keywords: ["north star metric", "marketplace", "completed rides", "vanity metric", "supply", "demand"]
        },

        // ==========================================
        // 7. HR & BEHAVIORAL (STAR FRAMEWORK)
        // ==========================================
        {
            id: "hr-01",
            category: "HR & Behavioral (STAR)",
            role: "Campus Placements / Experienced",
            difficulty: "All Levels",
            companies: ["Google", "Amazon", "TCS", "Infosys", "Wipro"],
            question: "Tell me about a time you had to explain complex Machine Learning predictions to non-technical business stakeholders.",
            answer: "**Situation:** In my previous analytics internship / semester capstone, our team built an XGBoost customer churn prediction model. When presenting to the VP of Marketing, she was skeptical about trusting a 'black-box' model over her team's intuition.\n\n**Task:** I needed to demystify how the model arrived at its predictions and translate statistical probabilities into tangible business marketing ROI without using technical jargon.\n\n**Action:**\n1. I bypassed discussing gradient-boosted trees and hyperparameters. Instead, I used **SHAP (SHapley Additive exPlanations) waterfall plots** translated into plain English: 'For Customer #412, having a month-to-month contract increased churn risk by 28%, while their 4-year tenure reduced risk by 15%.'\n2. I built an interactive Streamlit simulation calculator where the VP could adjust customer discounts and watch estimated annual revenue saved update in real time.\n3. I framed model accuracy in financial terms: 'Targeting the top 15% high-risk customers will save an estimated ₹8.4 Lakhs in lost ARR compared to random outreach.'\n\n**Result:** The marketing VP fully endorsed the model for pilot rollout across 50,000 active accounts, driving a verified 18% reduction in quarterly churn.",
            tips: "Follow the STAR framework rigorously. Focus on empathy, visual aids (SHAP), and framing data in revenue/cost impacts.",
            rubric: [
                "Structured answer using Situation, Task, Action, Result (STAR)",
                "Replaced mathematical jargon with interpretable visuals (SHAP)",
                "Translated metrics into financial/business impact",
                "Delivered quantified positive outcome"
            ],
            keywords: ["situation", "task", "action", "result", "shap", "stakeholders", "business impact", "churn"]
        },
        {
            id: "hr-02",
            category: "HR & Behavioral (STAR)",
            role: "Campus Placements / All Levels",
            difficulty: "All Levels",
            companies: ["Amazon", "Microsoft", "Flipkart"],
            question: "Describe a project where your initial model or hypothesis failed completely. How did you handle it?",
            answer: "**Situation:** During my 3rd semester project building a stock trend predictor, my initial deep LSTM model achieved 94% accuracy on training data but crashed to 48% (worse than a coin toss) on unseen forward test data.\n\n**Task:** I had 10 days before the project presentation to diagnose why the model completely collapsed and pivot to a scientifically valid solution.\n\n**Action:**\n1. Rather than panicking or blindly tuning hyperparameters, I conducted an audit of the data pipeline and discovered severe **Lookahead Bias (Data Leakage)**: standard min-max scaling had been fitted across the entire dataset before time-series splitting, leaking future price ranges.\n2. I rebuilt the validation pipeline using `TimeSeriesSplit` (walk-forward cross-validation) to strictly isolate historical data.\n3. I acknowledged that predicting exact price points was ill-conditioned noise, and reframed the problem to predicting directional volatility using momentum indicators and ensemble trees.\n\n**Result:** The final model delivered a realistic 61% directional accuracy with zero data leakage. The project committee commended my technical honesty, error analysis rigor, and engineering maturity.",
            tips: "Companies value humility, disciplined debugging, and root cause analysis far more than someone claiming their models are always 100% perfect.",
            rubric: [
                "Clearly outlined the failure without defensiveness",
                "Diagnosed root cause (Data leakage / Lookahead bias)",
                "Pivoted methodically using TimeSeriesSplit validation",
                "Shared lessons learned and committee/team commendation"
            ],
            keywords: ["data leakage", "time series", "failure", "lookahead bias", "debug", "honesty", "cross-validation"]
        },
        {
            id: "hr-03",
            category: "HR & Behavioral (STAR)",
            role: "Campus Placements / All Levels",
            difficulty: "All Levels",
            companies: ["Amazon", "TCS", "Accenture", "Cognizant"],
            question: "How do you handle conflicting project requirements between a Product Manager and an Engineering Lead?",
            answer: "**Situation:** During our cross-functional campus app development sprint, the Product Lead wanted to deploy our real-time recommendation model immediately for an upcoming college fest, while the Tech Lead blocked release citing high memory latency and incomplete automated unit tests.\n\n**Task:** As the data scientist in the middle, I needed to reconcile the urgent product deadline with production reliability standards without creating friction.\n\n**Action:**\n1. I facilitated a 20-minute alignment standup to quantify the trade-offs: what is the actual risk of server crash under fest load versus the business loss of missing the event?\n2. I proposed a phased compromise: deploy a lightweight heuristic cache (Top 20 trending items in Redis) for the 2-day fest which met all latency SLAs with 0 risk of crash.\n3. Meanwhile, we scheduled the heavy deep learning model deployment for Sprint 2 with full automated regression testing and canary rollouts.\n\n**Result:** Both leads agreed enthusiastically. The app supported 8,000 active students during the fest with 99.9% uptime, and the full ML pipeline was deployed smoothly two weeks later.",
            tips: "Demonstrates Amazon's 'Disagree and Commit' and 'Earn Trust' leadership principles.",
            rubric: [
                "Quantified trade-offs objectively instead of taking sides",
                "Engineered a practical, phased compromise solution",
                "Protected system reliability while supporting business urgency",
                "Achieved positive buy-in from both stakeholders"
            ],
            keywords: ["compromise", "stakeholders", "latency", "sla", "phased rollout", "conflict resolution"]
        },
        // ==========================================
        // 8. SQL ADVANCED: SELF-JOINS & WINDOW FUNCTIONS
        // ==========================================
        {
            id: "sql-06",
            category: "SQL Scenarios",
            role: "Data Analyst",
            difficulty: "Intermediate",
            companies: ["TCS", "Amazon", "Infosys", "Deloitte"],
            question: "Write an SQL query to find all employees who earn more than their direct managers (Self-Join scenario).",
            answer: "This is solved using a self-join where the `employees` table is joined to itself—one instance representing the employee (`e`) and the second representing the manager (`m`):\n\n```sql\nSELECT \n    e.emp_id,\n    e.name AS employee_name,\n    e.salary AS employee_salary,\n    m.name AS manager_name,\n    m.salary AS manager_salary\nFROM employees e\nINNER JOIN employees m \n    ON e.manager_id = m.emp_id\nWHERE e.salary > m.salary\nORDER BY (e.salary - m.salary) DESC;\n```\n\n**Key Takeaways:**\n• Using an `INNER JOIN` ensures employees without a manager (e.g. CEO) are excluded.\n• The condition `e.manager_id = m.emp_id` bridges the organizational hierarchy.",
            tips: "Interviewers often follow up with: 'What if an employee has multiple managers?' (Requires a many-to-many bridge table).",
            rubric: [
                "Aliased employee and manager instances clearly (e and m)",
                "Joined on e.manager_id = m.emp_id",
                "Filtered where e.salary > m.salary",
                "Selected readable output columns"
            ],
            keywords: ["self join", "manager_id", "emp_id", "salary", "inner join", "alias"]
        },
        {
            id: "sql-07",
            category: "SQL Scenarios",
            role: "Data Analyst / BI Engineer",
            difficulty: "Intermediate",
            companies: ["Google", "Swiggy", "Walmart Labs"],
            question: "How do you calculate Month-over-Month (MoM) revenue growth percentage using SQL LAG()?",
            answer: "The `LAG()` window function retrieves values from preceding rows without requiring cumbersome self-joins:\n\n```sql\nWITH monthly_sales AS (\n    SELECT \n        DATE_TRUNC('month', order_date) AS sales_month,\n        SUM(amount) AS total_revenue\n    FROM orders\n    GROUP BY DATE_TRUNC('month', order_date)\n)\nSELECT \n    sales_month,\n    total_revenue,\n    LAG(total_revenue, 1) OVER (ORDER BY sales_month) AS prev_month_revenue,\n    ROUND(\n        (total_revenue - LAG(total_revenue, 1) OVER (ORDER BY sales_month)) * 100.0 / \n        NULLIF(LAG(total_revenue, 1) OVER (ORDER BY sales_month), 0),\n        2\n    ) AS mom_growth_pct\nFROM monthly_sales\nORDER BY sales_month ASC;\n```\n\n**Note:** Wrapping the denominator with `NULLIF(..., 0)` safely prevents division-by-zero runtime crashes on Month 1.",
            tips: "Always include `NULLIF(..., 0)` to handle division by zero or first-month null values gracefully.",
            rubric: [
                "Aggregated revenue by calendar month via DATE_TRUNC",
                "Used LAG(revenue, 1) OVER (ORDER BY sales_month)",
                "Calculated percentage growth: (current - previous) * 100 / previous",
                "Handled division-by-zero using NULLIF"
            ],
            keywords: ["lag", "mom", "month over month", "growth", "nullif", "window function", "date_trunc"]
        },
        // ==========================================
        // 9. STATISTICS: BAYES' THEOREM & CONFUSION MATRIX
        // ==========================================
        {
            id: "stat-04",
            category: "Statistics & A/B Testing",
            role: "Data Scientist",
            difficulty: "Intermediate",
            companies: ["Meta", "Google", "Amazon", "Microsoft"],
            question: "Walk through Bayes' Theorem with a numerical example: Disease prevalence = 1%, Test sensitivity = 95%, False Positive Rate = 5%. What is P(Disease | Positive)?",
            answer: "**Given:**\n• Prior probability of disease: $P(D) = 0.01 \\Rightarrow P(\\neg D) = 0.99$\n• Sensitivity (True Positive Rate): $P(+ | D) = 0.95$\n• False Positive Rate: $P(+ | \\neg D) = 0.05$\n\n**Bayes' Formula:**\n$$P(D | +) = \\frac{P(+ | D) \\cdot P(D)}{P(+)}$$\n\n**Calculate Total Probability of a Positive Test $P(+)$:**\n$$P(+) = P(+ | D) \\cdot P(D) + P(+ | \\neg D) \\cdot P(\\neg D)$$\n$$P(+) = (0.95 \\times 0.01) + (0.05 \\times 0.99) = 0.0095 + 0.0495 = 0.059$$\n\n**Posterior Probability:**\n$$P(D | +) = \\frac{0.0095}{0.059} \\approx 16.1%!$$\n\n**Intuition (The Base Rate Fallacy):**\nEven with a 95% accurate test, if a patient tests positive, they only have a **16.1% chance** of actually having the disease! Because the disease is rare (1%), false positives from the 99% healthy population vastly outnumber true positives.",
            tips: "This is a classic Google/Meta interview question testing the 'Base Rate Fallacy'. The surprise number (16.1% instead of 95%) is the key punchline.",
            rubric: [
                "Stated Bayes' formula: P(D|+) = P(+|D) * P(D) / P(+)",
                "Calculated marginal probability of positive test using Law of Total Probability",
                "Derived final posterior probability (~16.1%)",
                "Explained Base Rate Fallacy intuition"
            ],
            keywords: ["bayes theorem", "prior", "posterior", "sensitivity", "base rate fallacy", "false positive", "prevalence"]
        },
        {
            id: "stat-05",
            category: "Statistics & A/B Testing",
            role: "Data Analyst / Scientist",
            difficulty: "Intermediate",
            companies: ["Netflix", "Spotify", "Uber"],
            question: "What is Simpson's Paradox? Provide a concrete business example where it reverses conclusions.",
            answer: "**Definition:**\nSimpson's Paradox occurs when a statistical trend appears in several different groups of data, but disappears or completely **reverses** when these groups are aggregated together. It is caused by an unobserved confounding variable and unequal group sample weights.\n\n**Concrete Tech Example (Feature Conversion Test):**\n• **Desktop Users:**\n  - Old UI: 100/1000 converted (10%)\n  - New UI: 130/1000 converted (13%) → *New UI wins by +3%*\n• **Mobile Users (Low baseline conversion):**\n  - Old UI: 20/1000 converted (2%)\n  - New UI: 30/1000 converted (3%) → *New UI wins by +1%*\n\n**Now, Aggregate Total Data (with skewed allocation):**\nSuppose Old UI had 900 Desktop and 100 Mobile users:\n  - Old UI Total: $(90 + 2) / 1000 = 9.2%$\nSuppose New UI had 100 Desktop and 900 Mobile users:\n  - New UI Total: $(13 + 27) / 1000 = 4.0%$\n\n**Conclusion:** Aggregated, the New UI looks worse (4% vs 9.2%), despite being significantly superior on *both* Desktop and Mobile individually! The confounding variable is device distribution.",
            tips: "Emphasize that the remedy is always segmenting data by the confounding covariate before drawing aggregate business decisions.",
            rubric: [
                "Clearly defined Simpson's Paradox",
                "Explained role of confounding variables and unequal group allocation",
                "Provided numerical breakdown showing per-group win vs aggregate loss",
                "Recommended stratified analysis as the corrective action"
            ],
            keywords: ["simpson's paradox", "confounding variable", "aggregation", "subgroup", "stratified", "reversal"]
        },
        // ==========================================
        // 10. MACHINE LEARNING: OPTIMIZATION & METRICS
        // ==========================================
        {
            id: "ml-04",
            category: "Machine Learning",
            role: "Data Scientist / MLE",
            difficulty: "Intermediate",
            companies: ["Google", "Amazon", "Apple", "NVIDIA"],
            question: "Compare Stochastic Gradient Descent (SGD), Mini-batch GD, and the Adam Optimizer.",
            answer: "**1. Batch Gradient Descent:**\nComputes gradients across the entire training dataset before taking 1 step. Stable and deterministic, but computationally intractable for large datasets (O(N) per step) and gets trapped in local minima.\n\n**2. Stochastic Gradient Descent (SGD):**\nUpdates weights after every single sample ($n=1$). Extremely fast and noisy oscillations help jump out of local minima, but convergence wanders erratically near the minimum.\n\n**3. Mini-Batch Gradient Descent:**\nSweet spot ($n=32$ to $512$). Leverages GPU tensor cores for vectorized matrix multiplication while maintaining gradient stochasticity.\n\n**4. Adam (Adaptive Moment Estimation):**\nCombines two core ideas:\n• **Momentum (1st Moment - Mean):** Accumulates exponential moving average of past gradients to maintain velocity down steep ravines: $m_t = \\beta_1 m_{t-1} + (1-\\beta_1) g_t$.\n• **RMSprop (2nd Moment - Variance):** Divides learning rate by root mean square of past squared gradients to dampen large oscillations along flat dimensions: $v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2$.\n• Weight update: $\\theta_{t+1} = \\theta_t - \\frac{\\alpha}{\\sqrt{\\hat{v}_t} + \\epsilon} \\hat{m}_t$.\n\n**When to use:** Adam is the default standard for Deep Learning and NLP; SGD with Nesterov momentum often yields slightly better generalization in Computer Vision.",
            tips: "Be ready to write or explain the two moments in Adam: 1st moment = Momentum (mean), 2nd moment = RMSprop (variance).",
            rubric: [
                "Contrasted Batch, SGD, and Mini-batch trade-offs",
                "Explained Adam combining Momentum (1st moment) + RMSprop (2nd moment)",
                "Described adaptive per-parameter learning rate scaling",
                "Stated practical domain usage (Deep Learning default vs CV generalization)"
            ],
            keywords: ["gradient descent", "sgd", "adam", "momentum", "rmsprop", "mini-batch", "learning rate"]
        },
        {
            id: "ml-05",
            category: "Machine Learning",
            role: "Data Scientist",
            difficulty: "Intermediate",
            companies: ["Flipkart", "TCS", "Accenture", "Infosys"],
            question: "Derive and interpret Precision, Recall, Specificity, and F1-Score from the Confusion Matrix.",
            answer: "**Confusion Matrix Layout:**\n• **TP**: Predicted Positive, Actually Positive\n• **FP**: Predicted Positive, Actually Negative (Type I Error)\n• **FN**: Predicted Negative, Actually Positive (Type II Error)\n• **TN**: Predicted Negative, Actually Negative\n\n**Core Formulations:**\n1. **Precision = $\\frac{TP}{TP + FP}$**\n   *Question:* 'Of all cases we predicted positive, how many were actually positive?'\n   *Use Case:* Spam filtering, video recommendations (cost of false alarm is high).\n\n2. **Recall (Sensitivity / True Positive Rate) = $\\frac{TP}{TP + FN}$**\n   *Question:* 'Of all actual positive cases in reality, how many did we catch?'\n   *Use Case:* Cancer detection, fraud detection, fire alarms (cost of missing a true case is catastrophic).\n\n3. **Specificity (True Negative Rate) = $\\frac{TN}{TN + FP}$**\n   *Question:* 'Of all actual negatives, how many did we correctly identify as negative?'\n\n4. **F1-Score = $2 \\cdot \\frac{\\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}$**\n   *Definition:* Harmonic mean of Precision and Recall. The harmonic mean severely penalizes extreme imbalances (e.g. if Precision is 1.0 but Recall is 0.05, arithmetic mean is 52.5% but harmonic F1 is only 9.5%).",
            tips: "Explain why F1 uses harmonic mean instead of arithmetic mean: harmonic mean punishes models that sacrifice one metric completely to inflate another.",
            rubric: [
                "Defined TP, FP, FN, TN clearly",
                "Derived Precision and Recall equations with business examples",
                "Explained Specificity (True Negative Rate)",
                "Articulated mathematical rationale for Harmonic Mean in F1-score"
            ],
            keywords: ["precision", "recall", "specificity", "f1-score", "harmonic mean", "confusion matrix", "type i error"]
        },
        // ==========================================
        // 11. ML SYSTEM DESIGN & MLOPS
        // ==========================================
        {
            id: "sys-03",
            category: "ML System Design",
            role: "Data Scientist / MLE",
            difficulty: "Advanced",
            companies: ["Uber", "Lyft", "DoorDash"],
            question: "How do you detect and monitor Data Drift and Concept Drift in production ML models?",
            answer: "**1. The Core Difference:**\n• **Data Drift (Covariate Shift):** The input feature distribution $P(X)$ changes over time, while the conditional relationship $P(Y|X)$ remains constant (e.g., users buying newer phone models, shifting feature values).\n• **Concept Drift:** The fundamental relationship between inputs and outputs $P(Y|X)$ shifts (e.g., consumer spending behavior abruptly altering during a global pandemic).\n\n**2. Statistical Drift Detection Techniques:**\n• **Population Stability Index (PSI):** Quantifies difference between baseline training distribution and live inference distribution across bins:\n$$PSI = \\sum \\left( (\\% \\text{Actual} - \\% \\text{Expected}) \\times \\ln\\left(\\frac{\\% \\text{Actual}}{\\% \\text{Expected}}\\right) \\right)$$\n*Rules of Thumb:* $PSI < 0.1$ (No change), $0.1 \\le PSI < 0.25$ (Moderate drift), $PSI \\ge 0.25$ (Significant drift $\\rightarrow$ trigger automated retraining!).\n• **Two-Sample Hypothesis Testing:** Kolmogorov-Smirnov (K-S) test for continuous features, Chi-Square test for categorical features.\n• **Evidently AI / Great Expectations:** Automated data validation checkpoints in daily Airflow pipelines.",
            tips: "Mentioning the PSI (Population Stability Index) equation and the thresholds (0.1 and 0.25) proves you have deployed models in production.",
            rubric: [
                "Distinguished Data Drift P(X) vs Concept Drift P(Y|X)",
                "Detailed Population Stability Index (PSI) with thresholds",
                "Mentioned statistical tests (K-S test, Chi-Square)",
                "Outlined automated alerting and retraining triggers"
            ],
            keywords: ["data drift", "concept drift", "psi", "population stability index", "kolmogorov-smirnov", "covariate shift", "monitoring"]
        },
        // ==========================================
        // 12. BUSINESS ANALYTICS: METRICS & UNIT ECONOMICS
        // ==========================================
        {
            id: "biz-03",
            category: "Business & Product Metrics",
            role: "Data Analyst / Product Scientist",
            difficulty: "Intermediate",
            companies: ["Razorpay", "Zomato", "Amazon", "Cred"],
            question: "Explain the LTV to CAC ratio. What does an LTV:CAC of 0.8x vs 3.5x vs 10x indicate about a business?",
            answer: "**Definitions:**\n• **CAC (Customer Acquisition Cost):** Total sales and marketing expense divided by total new customers acquired: $CAC = \\frac{\\text{Total Marketing + Sales Spend}}{\\text{New Customers Acquired}}$.\n• **LTV (Lifetime Value):** Gross profit contribution expected from a customer over their entire relationship: $LTV = \\frac{\\text{ARPU} \\times \\text{Gross Margin \\%}}{\\text{Churn Rate}}$.\n\n**Diagnosing the Ratio Benchmarks:**\n• **LTV : CAC = 0.8x (Catastrophic / Burning Cash):**\nThe business spends more to acquire customers than they ever return in gross profit. Every incremental customer accelerates bankruptcy unless unit economics are overhauled immediately.\n• **LTV : CAC = 3.0x to 4.0x (The Golden SaaS Standard):**\nThe business is highly efficient. Revenue covers marketing acquisition within 12 months (healthy CAC payback period) while generating ample surplus for product R&D and operations.\n• **LTV : CAC = 10x+ (Severe Under-investment):**\nWhile seemingly profitable, the company is drastically under-spending on growth and likely surrendering market share to competitors who are willing to spend aggressively to capture customers.",
            tips: "Top analysts recognize that an LTV:CAC > 8x is NOT purely good—it signifies leaving money on the table and under-investing in marketing.",
            rubric: [
                "Defined CAC and LTV formulas correctly",
                "Diagnosed < 1.0x as cash-burning / non-viable",
                "Identified 3x-4x as optimal healthy benchmark",
                "Identified > 8x as under-investing in marketing expansion"
            ],
            keywords: ["ltv", "cac", "payback period", "unit economics", "churn rate", "arpu", "growth"]
        },
        // ==========================================
        // 13. HR & BEHAVIORAL (STAR FRAMEWORK)
        // ==========================================
        {
            id: "hr-04",
            category: "HR & Behavioral (STAR)",
            role: "Campus Placements / All Levels",
            difficulty: "All Levels",
            companies: ["Google", "Amazon", "Microsoft", "TCS"],
            question: "Tell me about a time you strongly disagreed with a senior data scientist or tech lead. How did you handle it?",
            answer: "**Situation:** In our campus data science hackathon / company project, the lead data scientist insisted on using an 8-layer Deep Neural Network to predict student course completion, because neural networks were buzzworthy.\n\n**Task:** Looking at our tabular dataset of only 1,200 student records with 15 tabular features, I knew a deep neural network was heavily prone to severe overfitting and would be slow to iterate on compared to tree-based baselines.\n\n**Action:**\n1. Rather than arguing subjectively or attacking his technical choice, I proposed an objective empirical benchmarking experiment: 'Let's run a quick 5-fold stratified cross-validation tournament between the DNN and a baseline LightGBM model.'\n2. I spent 2 hours writing the evaluation harness measuring PR-AUC, training time, and inference latency on identical held-out test splits.\n3. The benchmark revealed LightGBM scored 0.88 PR-AUC in 0.4 seconds, while the DNN reached only 0.71 PR-AUC with massive variance across folds.\n4. I presented the comparative chart respectfully, emphasizing that we could achieve faster training and simpler explainability for judges.\n\n**Result:** The lead appreciated the data-driven approach and agreed to switch to LightGBM. Our team placed in the Top 3 out of 80 teams, with judges praising our model explainability.",
            tips: "Never escalate emotionally. Always let objective empirical benchmarks and cross-validation data resolve technical debates.",
            rubric: [
                "Demonstrated professional respect and avoided emotional conflict",
                "Designed an objective, data-driven empirical benchmark",
                "Presented comparative results constructively",
                "Achieved positive team alignment and winning outcome"
            ],
            keywords: ["disagreement", "empirical benchmark", "lightgbm", "neural network", "cross-validation", "data-driven"]
        },
        // ==========================================
        // 14. SQL ADVANCED: NOT EXISTS & NTILE
        // ==========================================
        {
            id: "sql-08",
            category: "SQL Scenarios",
            role: "Data Analyst",
            difficulty: "Intermediate",
            companies: ["Amazon", "Flipkart", "Myntra"],
            question: "Find active customers who purchased in 2023 but have zero purchases in the last 90 days. Compare NOT IN vs NOT EXISTS vs LEFT JOIN / IS NULL.",
            answer: "**The Recommended Query (Using `NOT EXISTS`):**\n\n```sql\nSELECT DISTINCT o.customer_id\nFROM orders o\nWHERE o.order_date >= '2023-01-01' AND o.order_date < '2024-01-01'\n  AND NOT EXISTS (\n      SELECT 1 \n      FROM orders recent\n      WHERE recent.customer_id = o.customer_id\n        AND recent.order_date >= CURRENT_DATE - INTERVAL '90 days'\n  );\n```\n\n**Performance & Correctness Comparison:**\n• **`NOT IN` Trap:** If the subquery contains a single `NULL` value, SQL three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`) causes `NOT IN` to evaluate to `UNKNOWN` for every row, returning **0 rows**! It also cannot use anti-semi-join optimizations effectively.\n• **`NOT EXISTS` (Fastest & Safest):** Uses an Anti-Semi-Join. The query engine stops searching the index as soon as the first matching recent order is located (short-circuit execution).\n• **`LEFT JOIN ... WHERE recent.id IS NULL`:** Performs a full outer join and materializes all rows before filtering out non-null matches. On tables with 50M+ rows, this uses significantly more RAM than `NOT EXISTS`.",
            tips: "Always highlight the 'NULL trap' in `NOT IN` to demonstrate senior database knowledge.",
            rubric: [
                "Filtered for 2023 purchase history",
                "Applied NOT EXISTS with correlated subquery",
                "Explained the NULL trap in NOT IN",
                "Contrasted Anti-Semi-Join performance with LEFT JOIN"
            ],
            keywords: ["not exists", "not in", "anti-semi-join", "null trap", "left join", "retention"]
        },
        {
            id: "sql-09",
            category: "SQL Scenarios",
            role: "Data Analyst / BI Engineer",
            difficulty: "Intermediate",
            companies: ["Google", "Paytm", "Swiggy"],
            question: "Segment customers into 4 equal revenue spending quartiles using the NTILE() window function.",
            answer: "The `NTILE(n)` analytic function divides ordered rows into $n$ equal-sized buckets:\n\n```sql\nWITH customer_revenue AS (\n    SELECT \n        customer_id,\n        SUM(amount) AS total_revenue\n    FROM orders\n    WHERE status = 'Completed'\n    GROUP BY customer_id\n)\nSELECT \n    customer_id,\n    total_revenue,\n    NTILE(4) OVER (ORDER BY total_revenue DESC) AS spending_quartile,\n    CASE NTILE(4) OVER (ORDER BY total_revenue DESC)\n        WHEN 1 THEN 'Tier 1 - High Value VIP'\n        WHEN 2 THEN 'Tier 2 - Growth Customers'\n        WHEN 3 THEN 'Tier 3 - Occasional Buyers'\n        WHEN 4 THEN 'Tier 4 - Low Spenders'\n    END AS segment_label\nFROM customer_revenue\nORDER BY total_revenue DESC;\n```\n\n**Key Takeaway:** `NTILE(4)` calculates percentile buckets dynamically, guaranteeing 25% of customers in each bucket regardless of raw revenue scale.",
            tips: "Mention that NTILE assigns the extra rows to the first few buckets if total rows cannot be divided evenly.",
            rubric: [
                "Computed total spend per customer first via CTE",
                "Applied NTILE(4) OVER (ORDER BY total_revenue DESC)",
                "Mapped quartiles to actionable marketing tiers",
                "Explained equal-size bucket allocation"
            ],
            keywords: ["ntile", "quartile", "segmentation", "window function", "rfm", "customer tier"]
        },
        // ==========================================
        // 15. PYTHON & PANDAS: ADVANCED WRANGLING
        // ==========================================
        {
            id: "py-05",
            category: "Python & Pandas",
            role: "Data Scientist",
            difficulty: "Intermediate",
            companies: ["Amazon", "Microsoft", "TCS"],
            question: "Compare df.iterrows() vs df.itertuples() vs Vectorization in Pandas. When should each be used?",
            answer: "**Runtime Benchmark (100,000 Rows):**\n• Vectorization: **0.8 ms** (1500x faster)\n• `df.itertuples()`: **45 ms** (30x faster than iterrows)\n• `df.apply()`: **320 ms**\n• `df.iterrows()`: **1,450 ms** (Extremely slow!)\n\n**Why is `df.iterrows()` so slow?**\nOn every iteration, `iterrows()` instantiates a whole new Pandas `Series` object for the row, creating massive memory allocation and type-casting overhead.\n\n**Why is `df.itertuples()` faster?**\n`itertuples()` returns standard lightweight Python `namedtuples` that retain native datatypes without Pandas Series wrapping overhead.\n\n```python\n# Best: Vectorized operation\ndf['bonus'] = df['salary'] * 0.15\n\n# If custom non-vectorizable logic is required:\nfor row in df.itertuples(index=False):\n    process_record(row.emp_id, row.salary)\n```\n\n**Golden Rule:** Always vectorize first. If row iteration is mandatory, use `itertuples()`. Never use `iterrows()` in production.",
            tips: "Emphasize that `iterrows()` does NOT preserve datatypes across rows (it casts everything to a common dtype).",
            rubric: [
                "Provided comparative runtime benchmark order",
                "Explained why iterrows() creates Pandas Series overhead",
                "Described itertuples() returning namedtuples",
                "Stated the 'Vectorize first' production rule"
            ],
            keywords: ["itertuples", "iterrows", "vectorization", "namedtuple", "series", "benchmark", "performance"]
        },
        {
            id: "py-06",
            category: "Python & Pandas",
            role: "Data Engineer / Analyst",
            difficulty: "Intermediate",
            companies: ["Uber", "Swiggy", "Walmart Labs"],
            question: "How do you parse and unnest deeply nested JSON columns into clean relational DataFrame rows in Pandas?",
            answer: "Use `pd.json_normalize()` combined with `df.explode()`:\n\n```python\nimport pandas as pd, json\n\n# Example raw record with nested arrays\nraw_data = [\n    {\n        'order_id': 101,\n        'customer': {'name': 'Aarav', 'city': 'Bangalore'},\n        'items': [\n            {'product': 'Laptop', 'price': 65000},\n            {'product': 'Mouse', 'price': 1200}\n        ]\n    }\n]\n\n# 1. Flatten top-level nested objects:\ndf = pd.json_normalize(raw_data, record_path=['items'], meta=['order_id', ['customer', 'name'], ['customer', 'city']])\nprint(df)\n# Output columns: product, price, order_id, customer.name, customer.city\n```\n\n**Alternative (`df.explode()`):**\nIf a column already contains a list of objects, `df.explode('items')` unrolls each list item into its own row, replicating parent column metadata automatically.",
            tips: "Demonstrating `pd.json_normalize` with `meta` parameters proves real-world data engineering capability.",
            rubric: [
                "Utilized pd.json_normalize() with record_path",
                "Extracted parent metadata using meta parameter",
                "Mentioned df.explode() for list unrolling",
                "Output clean relational columns"
            ],
            keywords: ["json_normalize", "explode", "nested json", "record_path", "flatten", "data engineering"]
        },
        // ==========================================
        // 16. STATISTICS: HYPOTHESIS TESTING DECISION TREE
        // ==========================================
        {
            id: "stat-06",
            category: "Statistics & A/B Testing",
            role: "Data Scientist",
            difficulty: "Intermediate",
            companies: ["Google", "Meta", "Amazon", "Microsoft"],
            question: "How do you decide between a Two-Sample t-test, Paired t-test, Mann-Whitney U test, and ANOVA?",
            answer: "**The Statistical Test Decision Tree:**\n\n1. **Two-Sample Independent Student's t-test:**\n   • *Condition:* Comparing means of 2 independent groups.\n   • *Assumptions:* Continuous variable, normal distribution, homogeneity of variance (homoscedasticity).\n   • *Example:* Conversion rate of Control vs Treatment UI in an A/B test.\n\n2. **Paired Student's t-test:**\n   • *Condition:* Comparing 2 dependent / paired measurements from the **same** subjects.\n   • *Example:* Blood pressure of patients before vs after medication.\n\n3. **Mann-Whitney U Test (Wilcoxon Rank-Sum):**\n   • *Condition:* Comparing 2 independent groups when data is **heavily skewed** or non-normal (non-parametric).\n   • *Method:* Compares median ranks rather than means.\n   • *Example:* User session duration on a website (long power-law tail).\n\n4. **One-Way ANOVA (Analysis of Variance):**\n   • *Condition:* Comparing means across **3 or more groups** simultaneously.\n   • *Why not multiple t-tests?* Running multiple pairwise t-tests causes Family-Wise Error Rate inflation ($1 - (1-0.05)^k$). Follow with Tukey's HSD post-hoc test.",
            tips: "Always state why ANOVA is required instead of multiple t-tests: it controls the family-wise false positive rate.",
            rubric: [
                "Differentiated independent vs paired t-tests",
                "Identified Mann-Whitney U for non-normal / skewed distributions",
                "Applied ANOVA for 3+ groups",
                "Explained risk of alpha inflation if running multiple t-tests"
            ],
            keywords: ["t-test", "paired t-test", "mann-whitney u", "anova", "family-wise error", "non-parametric", "normality"]
        },
        // ==========================================
        // 17. MACHINE LEARNING: REGULARIZATION & ATTENTION
        // ==========================================
        {
            id: "ml-06",
            category: "Machine Learning",
            role: "Data Scientist / MLE",
            difficulty: "Advanced",
            companies: ["Google", "Meta", "Apple", "Uber"],
            question: "Why does L1 Regularization (Lasso) produce sparse weights (feature selection), while L2 Regularization (Ridge) does not?",
            answer: "**1. The Mathematical Optimization Problem:**\nMinimizing Loss subject to a parameter constraint budget:\n• **Lasso (L1):** $\\min_w \\text{MSE}(w)$ subject to $\\sum |w_i| \\le C$.\n• **Ridge (L2):** $\\min_w \\text{MSE}(w)$ subject to $\\sum w_i^2 \\le C$.\n\n**2. The Geometric Proof:**\n• **L1 Constraint Region:** In 2D weight space, $\\sum |w_i| \\le C$ forms a **diamond with sharp corners** located exactly along the coordinate axes (where $w_1 = 0$ or $w_2 = 0$).\n• **L2 Constraint Region:** $\\sum w_i^2 \\le C$ forms a smooth **circle (hypersphere)**.\n• When the elliptical contours of the unconstrained MSE loss expand, they will almost always make first contact with the L1 diamond at one of its sharp corners on an axis—driving that coefficient to **identically zero**!\n• In contrast, the MSE ellipse contacts the smooth L2 circle at an arbitrary point where both $w_1$ and $w_2$ are non-zero.\n\n**Conclusion:** L1 acts as embedded automatic feature selection. L2 shrinks weights asymptotically towards zero without zeroing them, retaining all features.",
            tips: "Draw or describe the diamond vs circle constraint boundaries intersecting elliptical loss contours.",
            rubric: [
                "Formulated constrained optimization equations",
                "Contrasted L1 diamond (corners on axes) vs L2 circle geometry",
                "Explained contour intersection at coordinate axes causing exact zeros",
                "Summarized practical feature selection outcome"
            ],
            keywords: ["l1", "l2", "lasso", "ridge", "sparsity", "geometric proof", "diamond", "hypersphere"]
        },
        {
            id: "ml-07",
            category: "Machine Learning",
            role: "Data Scientist / MLE",
            difficulty: "Advanced",
            companies: ["Google", "OpenAI", "Microsoft", "Amazon"],
            question: "Explain the Scaled Dot-Product Self-Attention mechanism in the Transformer architecture.",
            answer: "**The Core Equation:**\n$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V$$\n\n**Component Breakdown:**\n1. **$Q$ (Query), $K$ (Key), $V$ (Value):**\n   For an input sequence matrix $X$, each token is projected into queries, keys, and values via learnable linear weight matrices: $Q = XW_Q, K = XW_K, V = XW_V$.\n2. **$QK^T$ (Attention Scores):**\n   The dot product measures pairwise alignment/similarity between token queries and all token keys. High dot product means token $i$ attends strongly to token $j$.\n3. **Scaling Factor $\\frac{1}{\\sqrt{d_k}}$:**\n   For large key dimensions $d_k$, dot products grow large in magnitude, pushing the `softmax` function into regions with near-zero gradients (vanishing gradients). Dividing by $\\sqrt{d_k}$ normalizes the variance to 1.0.\n4. **`softmax` & Weighted Sum with $V$:**\n   `softmax` converts raw scores into probability distributions summing to 1.0. Multiplying by $V$ computes a context-aware contextual representation for every word.",
            tips: "Explaining why scaling by $\\sqrt{d_k}$ prevents vanishing gradients in softmax shows deep mathematical understanding.",
            rubric: [
                "Stated full equation Attention(Q, K, V) = softmax(QK^T / sqrt(d_k)) * V",
                "Defined Query, Key, and Value projections",
                "Explained dot product measuring pairwise contextual affinity",
                "Articulated why sqrt(d_k) scaling prevents softmax gradient vanishing"
            ],
            keywords: ["self-attention", "transformer", "query", "key", "value", "softmax", "scaling factor", "vanishing gradient"]
        },
        // ==========================================
        // 18. ML SYSTEM DESIGN: UBER ETA PREDICTION
        // ==========================================
        {
            id: "sys-04",
            category: "ML System Design",
            role: "Senior Data Scientist / MLE",
            difficulty: "Advanced",
            companies: ["Uber", "Lyft", "Swiggy", "Google Maps"],
            question: "Design an ML system to predict Estimated Time of Arrival (ETA) for ride-hailing trips.",
            answer: "**1. The Architecture (Routing Graph + ML Residual Correction):**\n• Baseline Routing: Dijkstra / Contraction Hierarchies on OpenStreetMap road graphs computes shortest physical route and baseline free-flow travel time $T_{base}$.\n• ML Objective: Predict the non-linear residual delay: $\\text{Actual ETA} = T_{base} + \\hat{\\Delta}_{ML}$.\n\n**2. Feature Engineering:**\n• **Spatial Features:** Road segment type (highway vs residential), number of traffic signals, hex-cell spatial embeddings (Uber H3 grid).\n• **Temporal Features:** Day of week, minute of hour, precipitation / weather forecasts.\n• **Real-Time Dynamic Features:** Live traffic speeds from phone GPS telemetries streamed over Kafka, current driver-rider matching queue.\n\n**3. Model Selection & Serving:**\n• Model: Deep Spatio-Temporal Graph Neural Network (GNN) combined with Gradient Boosted Decision Trees (XGBoost) for fast tabular serving.\n• Latency SLA: P99 < 15ms. Cached in Redis by origin-destination H3 hex cell pairs.\n\n**4. Loss Function:**\n• Asymmetric Loss (Quantile Loss / Huber Loss) or Mean Absolute Percentage Error (MAPE). Under-estimating ETA irritates riders more than slightly over-estimating.",
            tips: "Mention Uber's H3 spatial indexing system and using ML to predict the *residual delay* on top of road routing algorithms.",
            rubric: [
                "Decomposed into routing graph + ML residual delay model",
                "Defined spatial (H3), temporal, and real-time GPS features",
                "Addressed latency budget (P99 < 15ms) via Redis caching",
                "Selected asymmetric loss function to penalize under-estimation"
            ],
            keywords: ["eta", "uber", "h3", "graph neural network", "residual", "routing", "latency", "huber loss"]
        },
        // ==========================================
        // 19. BUSINESS METRICS: NRR & CANNIBALIZATION
        // ==========================================
        {
            id: "biz-04",
            category: "Business & Product Metrics",
            role: "Product Analyst / Data Scientist",
            difficulty: "Intermediate",
            companies: ["Snowflake", "Salesforce", "Atlassian", "Microsoft"],
            question: "Explain Net Revenue Retention (NRR). How can a SaaS company have 15% customer churn but 125% NRR?",
            answer: "**Formula:**\n$$\\text{NRR} = \\frac{\\text{Starting ARR} + \\text{Expansions} - \\text{Contractions} - \\text{Churn}}{\\text{Starting ARR}} \\times 100\\%$$\n\n**How 15% Customer Churn yields 125% NRR:**\n• Suppose a cohort of 100 enterprise customers pays ₹1,000,000 at the start of the year.\n• Over the year, 15 small customers cancel their accounts entirely (15% Logo Churn = -₹150,000).\n• Another ₹50,000 is lost from downgrades (Contraction = -₹50,000).\n• However, the remaining 80 large customers expand aggressively (buying more cloud compute, licenses, or add-ons), contributing **+₹450,000 in expansion revenue**.\n\n$$\\text{Ending ARR} = 1,000,000 + 450,000 - 50,000 - 150,000 = 1,250,000$$\n$$\\text{NRR} = \\frac{1,250,000}{1,000,000} = 125\\%!$$\n\n**Business Insight:** An NRR > 100% means the business grows organically even if marketing acquires zero new customers.",
            tips: "NRR is the single most important valuation metric in modern SaaS and data platforms like Snowflake.",
            rubric: [
                "Provided full NRR equation including expansions and contractions",
                "Calculated numerical example illustrating expansion outpacing churn",
                "Contrasted Logo Churn vs Dollar/Revenue Churn",
                "Explained NRR > 100% as organic negative churn growth"
            ],
            keywords: ["nrr", "net revenue retention", "arr", "expansion", "logo churn", "saas", "negative churn"]
        },
        // ==========================================
        // 20. BEHAVIORAL: HIGH-PRESSURE SCENARIOS
        // ==========================================
        {
            id: "hr-05",
            category: "HR & Behavioral (STAR)",
            role: "Campus Placements / All Levels",
            difficulty: "All Levels",
            companies: ["Amazon", "Google", "Flipkart", "TCS"],
            question: "Tell me about a time you had to deliver an analytics project under an unrealistic deadline with messy data.",
            answer: "**Situation:** With 72 hours before a major campus placement placement review / client demo, our scraped real estate dataset contained missing geolocation coordinates in 40% of records and duplicate listings with slight spelling variations.\n\n**Task:** My team needed a working, trustworthy price prediction model ready for presentation without compromising ethical data validation.\n\n**Action:**\n1. I applied the **80/20 Pareto principle**: rather than trying to hand-clean every corrupted column, I prioritized the top 5 highest-correlation features (square footage, bedrooms, postal code).\n2. I wrote a fast geocoding batch script to impute postal code centroids for missing coordinates rather than dropping 40% of our training samples.\n3. I set up an automated data quality pipeline using Python assertions to catch outliers (e.g. houses with 0 bedrooms but 5 bathrooms).\n4. I worked focused 14-hour days, communicated progress milestones transparently to faculty every evening, and established clear backup slides acknowledging known data caveats.\n\n**Result:** The model delivered a robust $R^2$ of 0.82. The evaluators praised our pragmatic crisis handling and disciplined error documentation, awarding our project Top Honors.",
            tips: "Emphasize prioritization (80/20 rule), transparent communication under pressure, and ethical data handling.",
            rubric: [
                "Outlined high-stakes time constraint (72 hours)",
                "Applied 80/20 prioritization instead of panic",
                "Implemented automated data cleaning and imputation",
                "Communicated proactively and achieved top evaluation"
            ],
            keywords: ["deadline", "messy data", "pareto principle", "80/20", "crisis", "imputation", "star"]
        }
    ]
};
