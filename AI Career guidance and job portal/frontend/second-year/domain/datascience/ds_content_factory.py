# -*- coding: utf-8 -*-
"""
Generates:
1. 100 verified SQLite-executable SQL problems (`sql-1` .. `sql-100`)
2. 52 Weekly Tests x 30 strictly unique MCQs = 1,560 unique questions
3. 12 Monthly Milestone Tests x 30 strictly unique MCQs = 360 unique questions
Total = 1,920 unique non-repeating MCQs + 100 live-verified SQL challenges.
"""
import hashlib
import math
import random
import sqlite3


def _build_seed_conn(db: dict) -> sqlite3.Connection:
    conn = sqlite3.connect(":memory:")
    ddl = """
    CREATE TABLE departments (dept_id INTEGER PRIMARY KEY, dept_name TEXT, location TEXT);
    CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT, dept_id INTEGER, salary INTEGER, hire_date TEXT, manager_id INTEGER);
    CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, customer_name TEXT, city TEXT, country TEXT, signup_date TEXT);
    CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, total_amount INTEGER, status TEXT);
    CREATE TABLE products (product_id INTEGER PRIMARY KEY, product_name TEXT, category TEXT, price INTEGER);
    """
    conn.executescript(ddl)
    for d in db["departments"]:
        conn.execute("INSERT INTO departments VALUES (?, ?, ?)", (d["dept_id"], d["dept_name"], d["location"]))
    for e in db["employees"]:
        conn.execute("INSERT INTO employees VALUES (?, ?, ?, ?, ?, ?, ?)", (e["emp_id"], e["first_name"], e["last_name"], e["dept_id"], e["salary"], e["hire_date"], e["manager_id"]))
    for c in db["customers"]:
        conn.execute("INSERT INTO customers VALUES (?, ?, ?, ?, ?)", (c["customer_id"], c["customer_name"], c["city"], c["country"], c["signup_date"]))
    for o in db["orders"]:
        conn.execute("INSERT INTO orders VALUES (?, ?, ?, ?, ?)", (o["order_id"], o["customer_id"], o["order_date"], o["total_amount"], o["status"]))
    for p in db["products"]:
        conn.execute("INSERT INTO products VALUES (?, ?, ?, ?)", (p["product_id"], p["product_name"], p["category"], p["price"]))
    return conn


def build_100_sql_problems(base_10: list, db: dict) -> list:
    specs = []

    # 11..30: Filtering, Sorting, Pattern Matching & Expressions (Easy)
    depts_for_filter = ["Data Analytics", "Machine Learning", "Data Engineering", "Product Analytics", "Business Intelligence"]
    for idx, dname in enumerate(depts_for_filter, start=11):
        specs.append((
            f"sql-{idx}", f"Employees in {dname}", "Easy", "JOIN & Filtering",
            f"List `emp_id`, `first_name`, and `salary` for every employee working in the '{dname}' department, ordered by salary descending.",
            ["employees", "departments"],
            "SELECT e.emp_id, e.first_name, e.salary\nFROM employees e\nJOIN departments d ON e.dept_id = d.dept_id\n-- Filter by dept_name\n;",
            f"SELECT e.emp_id, e.first_name, e.salary FROM employees e JOIN departments d ON e.dept_id = d.dept_id WHERE d.dept_name = '{dname}' ORDER BY e.salary DESC;",
            f"Join `employees` with `departments` on `dept_id` and filter `d.dept_name = '{dname}'`.",
            f"Returns all team members inside {dname} sorted from highest to lowest salary."
        ))

    salary_thresholds = [80000, 85000, 90000, 95000, 100000]
    for idx, thr in enumerate(salary_thresholds, start=16):
        specs.append((
            f"sql-{idx}", f"Employees Earning At Least {thr:,} INR", "Easy", "WHERE Filtering & Sorting",
            f"Retrieve `emp_id`, `first_name`, `last_name`, and `salary` of employees earning `>= {thr}`, sorted by `salary` descending then `emp_id` ascending.",
            ["employees"],
            f"SELECT emp_id, first_name, last_name, salary\nFROM employees\nWHERE salary >= {thr}\n-- Add ORDER BY\n;",
            f"SELECT emp_id, first_name, last_name, salary FROM employees WHERE salary >= {thr} ORDER BY salary DESC, emp_id ASC;",
            f"Use `WHERE salary >= {thr}` followed by `ORDER BY salary DESC, emp_id ASC`.",
            f"Filters high-earning staff crossing the {thr:,} INR compensation threshold."
        ))

    order_cutoffs = [10000, 12000, 15000, 20000, 25000]
    for idx, amt in enumerate(order_cutoffs, start=21):
        specs.append((
            f"sql-{idx}", f"Completed Orders Above {amt:,} INR", "Easy", "Multi-Condition WHERE",
            f"Find all completed orders (`status = 'Completed'`) whose `total_amount` exceeds `{amt}`. Return `order_id`, `customer_id`, `order_date`, and `total_amount` ordered by `total_amount` descending.",
            ["orders"],
            f"SELECT order_id, customer_id, order_date, total_amount\nFROM orders\nWHERE status = 'Completed'\n-- Filter amount\n;",
            f"SELECT order_id, customer_id, order_date, total_amount FROM orders WHERE status = 'Completed' AND total_amount > {amt} ORDER BY total_amount DESC;",
            "Combine both conditions using `AND` in the `WHERE` clause.",
            f"Surfaces completed high-ticket orders over {amt:,} INR."
        ))

    cities = ["Bangalore", "Mumbai", "Delhi", "Hyderabad", "Chennai"]
    for idx, city in enumerate(cities, start=26):
        specs.append((
            f"sql-{idx}", f"Customer Order Summary in {city}", "Easy", "LEFT JOIN & COALESCE",
            f"Show all customers registered in '{city}' along with their order count as `order_count` and total spend as `total_spend` (use `0` if none).",
            ["customers", "orders"],
            "SELECT c.customer_id, c.customer_name, COUNT(o.order_id) AS order_count,\n       COALESCE(SUM(o.total_amount), 0) AS total_spend\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\n-- Filter city and group\n;",
            f"SELECT c.customer_id, c.customer_name, COUNT(o.order_id) AS order_count, COALESCE(SUM(o.total_amount), 0) AS total_spend FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE c.city = '{city}' GROUP BY c.customer_id, c.customer_name ORDER BY c.customer_id;",
            "Use `LEFT JOIN` + `COALESCE(SUM(...), 0)` so zero-order customers are still listed.",
            f"Audits customer purchasing engagement in {city}."
        ))

    # 31..50: Grouping, Aggregates, CASE WHEN & Product Catalog Queries
    hire_years = ["2020", "2021", "2022", "2023"]
    for idx, yr in enumerate(hire_years, start=31):
        specs.append((
            f"sql-{idx}", f"Employees Hired After {yr}", "Easy", "Date String Filtering",
            f"List `emp_id`, `first_name`, `hire_date`, and `salary` for employees hired strictly after `{yr}-12-31`, ordered by `hire_date` ascending.",
            ["employees"],
            f"SELECT emp_id, first_name, hire_date, salary\nFROM employees\nWHERE hire_date > '{yr}-12-31'\nORDER BY hire_date;",
            f"SELECT emp_id, first_name, hire_date, salary FROM employees WHERE hire_date > '{yr}-12-31' ORDER BY hire_date ASC;",
            "ISO YYYY-MM-DD text dates compare lexicographically in standard SQL.",
            f"Filters recent hires joining after calendar year {yr}."
        ))

    months_prefix = [("2023-01", "January 2023"), ("2023-02", "February 2023"), ("2023-03", "March 2023"), ("2023-04", "April 2023"), ("2023-05", "May 2023")]
    for idx, (m_code, m_label) in enumerate(months_prefix, start=35):
        specs.append((
            f"sql-{idx}", f"Revenue Breakdown for {m_label}", "Easy", "Date Rollup & Aggregation",
            f"Compute the order count (`order_cnt`), total revenue (`revenue`), and average order value (`avg_order_val` rounded to 2 decimals) for completed orders in `{m_code}`.",
            ["orders"],
            f"SELECT COUNT(*) AS order_cnt, COALESCE(SUM(total_amount), 0) AS revenue, ROUND(COALESCE(AVG(total_amount), 0), 2) AS avg_order_val\nFROM orders\nWHERE status = 'Completed' AND SUBSTR(order_date, 1, 7) = '{m_code}';",
            f"SELECT COUNT(*) AS order_cnt, COALESCE(SUM(total_amount), 0) AS revenue, ROUND(COALESCE(AVG(total_amount), 0), 2) AS avg_order_val FROM orders WHERE status = 'Completed' AND SUBSTR(order_date, 1, 7) = '{m_code}';",
            f"Filter `SUBSTR(order_date, 1, 7) = '{m_code}'` alongside `status = 'Completed'`.",
            f"Reports completed sales volume and ticket size for {m_label}."
        ))

    extra_36_to_50 = [
        ("sql-40", "Department Headcount & Salary Span", "Easy", "MIN / MAX / COUNT Aggregations",
         "For every department, output `dept_name`, `headcount`, `min_salary`, and `max_salary`, sorted by `headcount` descending then `dept_name` ascending.",
         ["departments", "employees"],
         "SELECT d.dept_name, COUNT(e.emp_id) AS headcount, MIN(e.salary) AS min_salary, MAX(e.salary) AS max_salary\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nORDER BY headcount DESC, d.dept_name;",
         "SELECT d.dept_name, COUNT(e.emp_id) AS headcount, MIN(e.salary) AS min_salary, MAX(e.salary) AS max_salary FROM departments d LEFT JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_name ORDER BY headcount DESC, d.dept_name ASC;",
         "Group by `d.dept_name` and compute COUNT, MIN, and MAX.",
         "Summarizes headcount and compensation bandwidth per department."),
        ("sql-41", "Product Categories Summary", "Easy", "GROUP BY on Products",
         "Compute product count (`product_cnt`), average price (`avg_price`), and maximum price (`max_price`) per product `category`, sorted by `avg_price` descending.",
         ["products"],
         "SELECT category, COUNT(*) AS product_cnt, ROUND(AVG(price), 2) AS avg_price, MAX(price) AS max_price\nFROM products\nGROUP BY category\nORDER BY avg_price DESC;",
         "SELECT category, COUNT(*) AS product_cnt, ROUND(AVG(price), 2) AS avg_price, MAX(price) AS max_price FROM products GROUP BY category ORDER BY avg_price DESC;",
         "Group `products` by `category` and order by average price.",
         "Evaluates catalog pricing across Courses, Tools, and Books."),
        ("sql-42", "Products Priced Above Overall Catalog Average", "Medium", "Scalar Subquery",
         "List `product_id`, `product_name`, `category`, and `price` for products whose price exceeds the overall average price across all products, ordered by `price` descending.",
         ["products"],
         "SELECT product_id, product_name, category, price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products)\nORDER BY price DESC;",
         "SELECT product_id, product_name, category, price FROM products WHERE price > (SELECT AVG(price) FROM products) ORDER BY price DESC;",
         "Compare `price` against a scalar subquery `(SELECT AVG(price) FROM products)`.",
         "Isolates premium catalog offerings priced above average."),
        ("sql-43", "Employees Classified into Salary Bands (CASE WHEN)", "Medium", "CASE WHEN Categorization",
         "Classify each employee into `'Executive'` (`salary >= 100000`), `'Senior'` (`salary BETWEEN 85000 AND 99999`), or `'Mid-Level'` (`salary < 85000`). Return `emp_id`, `first_name`, `salary`, and `band` sorted by `salary` descending.",
         ["employees"],
         "SELECT emp_id, first_name, salary,\n       CASE\n           WHEN salary >= 100000 THEN 'Executive'\n           WHEN salary >= 85000 THEN 'Senior'\n           ELSE 'Mid-Level'\n       END AS band\nFROM employees\nORDER BY salary DESC, emp_id;",
         "SELECT emp_id, first_name, salary, CASE WHEN salary >= 100000 THEN 'Executive' WHEN salary >= 85000 THEN 'Senior' ELSE 'Mid-Level' END AS band FROM employees ORDER BY salary DESC, emp_id ASC;",
         "Order `CASE WHEN` branches from highest threshold down to lowest.",
         "Demonstrates conditional bucketing for HR compensation dashboards."),
        ("sql-44", "Salary Band Employee Distribution", "Medium", "GROUP BY Computed CASE",
         "Count how many employees belong to each compensation band (`'Executive'` >= 100k, `'Senior'` 85k–99.9k, `'Mid-Level'` < 85k). Output `band` and `emp_count` sorted by `emp_count` descending.",
         ["employees"],
         "SELECT CASE WHEN salary >= 100000 THEN 'Executive' WHEN salary >= 85000 THEN 'Senior' ELSE 'Mid-Level' END AS band,\n       COUNT(*) AS emp_count\nFROM employees\nGROUP BY band\nORDER BY emp_count DESC, band;",
         "SELECT CASE WHEN salary >= 100000 THEN 'Executive' WHEN salary >= 85000 THEN 'Senior' ELSE 'Mid-Level' END AS band, COUNT(*) AS emp_count FROM employees GROUP BY band ORDER BY emp_count DESC, band ASC;",
         "Repeat the `CASE` expression or group by the alias `band`.",
         "Builds frequency distribution across salary tiers."),
        ("sql-45", "Order Status Revenue & Count Breakdown", "Easy", "GROUP BY Order Status",
         "Return each `status`, `order_count`, and `total_revenue` from the `orders` table ordered by `total_revenue` descending.",
         ["orders"],
         "SELECT status, COUNT(*) AS order_count, SUM(total_amount) AS total_revenue\nFROM orders\nGROUP BY status\nORDER BY total_revenue DESC;",
         "SELECT status, COUNT(*) AS order_count, SUM(total_amount) AS total_revenue FROM orders GROUP BY status ORDER BY total_revenue DESC;",
         "Group `orders` by `status`.",
         "Tracks fulfilled vs cancelled revenue loss."),
        ("sql-46", "Customers Without Any Completed Orders", "Medium", "Conditional Anti-Join",
         "Find customers who have zero `'Completed'` orders (including those who only cancelled or never ordered). Output `customer_id`, `customer_name`, and `city` sorted by `customer_id`.",
         ["customers", "orders"],
         "SELECT c.customer_id, c.customer_name, c.city\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed'\nWHERE o.order_id IS NULL\nORDER BY c.customer_id;",
         "SELECT c.customer_id, c.customer_name, c.city FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed' WHERE o.order_id IS NULL ORDER BY c.customer_id;",
         "Put `o.status = 'Completed'` inside the `ON` condition rather than `WHERE` so non-completed rows don't drop the customer before `IS NULL`.",
         "Classic SQL trap testing ON vs WHERE filtering in LEFT JOINs!"),
        ("sql-47", "Managers and Their Direct Report Headcount", "Medium", "Self-Join Aggregation",
         "Find every manager (`manager_id IS NULL` or someone referenced as a `manager_id`) and count their direct reports. Return `manager_id`, `manager_name`, and `report_count` sorted by `report_count` descending then `manager_id`.",
         ["employees"],
         "SELECT m.emp_id AS manager_id, m.first_name AS manager_name, COUNT(e.emp_id) AS report_count\nFROM employees m\nJOIN employees e ON e.manager_id = m.emp_id\nGROUP BY m.emp_id, m.first_name\nORDER BY report_count DESC, m.emp_id;",
         "SELECT m.emp_id AS manager_id, m.first_name AS manager_name, COUNT(e.emp_id) AS report_count FROM employees m JOIN employees e ON e.manager_id = m.emp_id GROUP BY m.emp_id, m.first_name ORDER BY report_count DESC, m.emp_id ASC;",
         "Join `employees m` to `employees e ON e.manager_id = m.emp_id` and group by `m.emp_id`.",
         "Quantifies span-of-control across department leads."),
        ("sql-48", "Departments Whose Total Payroll Exceeds 180,000", "Medium", "JOIN + HAVING",
         "Output `dept_name` and `total_payroll` for departments whose cumulative employee salary exceeds `180000`, ordered by `total_payroll` descending.",
         ["departments", "employees"],
         "SELECT d.dept_name, SUM(e.salary) AS total_payroll\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nHAVING SUM(e.salary) > 180000\nORDER BY total_payroll DESC;",
         "SELECT d.dept_name, SUM(e.salary) AS total_payroll FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_name HAVING SUM(e.salary) > 180000 ORDER BY total_payroll DESC;",
         "Filter group sum with `HAVING SUM(e.salary) > 180000`.",
         "Identifies highest-cost engineering divisions."),
        ("sql-49", "Top 3 Highest-Spending Customers", "Medium", "Aggregation + LIMIT",
         "Find the top 3 customers by completed spend. Return `customer_id`, `customer_name`, and `total_spend` sorted by `total_spend` descending.",
         ["customers", "orders"],
         "SELECT c.customer_id, c.customer_name, SUM(o.total_amount) AS total_spend\nFROM customers c\nJOIN orders o ON c.customer_id = o.customer_id\nWHERE o.status = 'Completed'\nGROUP BY c.customer_id, c.customer_name\nORDER BY total_spend DESC\nLIMIT 3;",
         "SELECT c.customer_id, c.customer_name, SUM(o.total_amount) AS total_spend FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed' GROUP BY c.customer_id, c.customer_name ORDER BY total_spend DESC LIMIT 3;",
         "Aggregate completed orders per customer, sort descending, and limit to 3.",
         "Powers VIP retention lists."),
        ("sql-50", "Duplicate Salary Values Across Employees", "Medium", "GROUP BY + HAVING COUNT > 1",
         "Find any salary amounts shared by more than 1 employee. Display `salary` and `emp_count` sorted by `salary` descending.",
         ["employees"],
         "SELECT salary, COUNT(*) AS emp_count\nFROM employees\nGROUP BY salary\nHAVING COUNT(*) > 1\nORDER BY salary DESC;",
         "SELECT salary, COUNT(*) AS emp_count FROM employees GROUP BY salary HAVING COUNT(*) > 1 ORDER BY salary DESC;",
         "Group by `salary` and keep groups with `HAVING COUNT(*) > 1`.",
         "Identifies identical compensation tiers across staff.")
    ]
    specs.extend(extra_36_to_50)

    # 51..75: Window Functions, Percent Shares, Moving Windows & Rankings (Medium & Hard)
    specs.extend([
        ("sql-51", "Third Highest Distinct Employee Salary", "Medium", "DENSE_RANK Window",
         "Return the 3rd highest distinct employee salary as `third_highest_salary` using `DENSE_RANK()`.",
         ["employees"],
         "WITH ranked AS (\n    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rk FROM employees\n)\nSELECT DISTINCT salary AS third_highest_salary FROM ranked WHERE rk = 3;",
         "WITH ranked AS (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rk FROM employees) SELECT DISTINCT salary AS third_highest_salary FROM ranked WHERE rk = 3;",
         "Use `DENSE_RANK() OVER (ORDER BY salary DESC)` inside a CTE and filter `rk = 3`.",
         "Handles tied salaries cleanly without skipping rank 3."),
        ("sql-52", "Employee Salary Difference From Company Average", "Medium", "Scalar Window Function",
         "Show `emp_id`, `first_name`, `salary`, and `diff_from_avg` (`ROUND(salary - AVG(salary) OVER (), 2)`), sorted by `diff_from_avg` descending.",
         ["employees"],
         "SELECT emp_id, first_name, salary,\n       ROUND(salary - AVG(salary) OVER (), 2) AS diff_from_avg\nFROM employees\nORDER BY diff_from_avg DESC, emp_id;",
         "SELECT emp_id, first_name, salary, ROUND(salary - AVG(salary) OVER (), 2) AS diff_from_avg FROM employees ORDER BY diff_from_avg DESC, emp_id ASC;",
         "An empty `OVER ()` computes the global mean across every row without collapsing rows.",
         "Measures positive or negative compensation deviation per employee."),
        ("sql-53", "Employee Share of Department Payroll (%)", "Hard", "Partitioned Window Sum",
         "For each employee, return `dept_id`, `first_name`, `salary`, and `pct_of_dept_payroll` (`ROUND(salary * 100.0 / SUM(salary) OVER (PARTITION BY dept_id), 2)`), ordered by `dept_id`, `salary` descending.",
         ["employees"],
         "SELECT dept_id, first_name, salary,\n       ROUND(salary * 100.0 / SUM(salary) OVER (PARTITION BY dept_id), 2) AS pct_of_dept_payroll\nFROM employees\nORDER BY dept_id, salary DESC, emp_id;",
         "SELECT dept_id, first_name, salary, ROUND(salary * 100.0 / SUM(salary) OVER (PARTITION BY dept_id), 2) AS pct_of_dept_payroll FROM employees ORDER BY dept_id, salary DESC, emp_id ASC;",
         "Multiply `salary` by `100.0` before dividing by `SUM(salary) OVER (PARTITION BY dept_id)` to avoid integer division.",
         "Computes within-team budget share per employee."),
        ("sql-54", "Highest Paid Employee in Every Department", "Hard", "ROW_NUMBER Partition Top-1",
         "Return only the top-paid employee per department (`dept_id`, `first_name`, `salary`) ordered by `dept_id`.",
         ["employees"],
         "WITH ranked AS (\n    SELECT dept_id, first_name, salary,\n           ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC, emp_id ASC) AS rn\n    FROM employees\n)\nSELECT dept_id, first_name, salary FROM ranked WHERE rn = 1 ORDER BY dept_id;",
         "WITH ranked AS (SELECT dept_id, first_name, salary, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC, emp_id ASC) AS rn FROM employees) SELECT dept_id, first_name, salary FROM ranked WHERE rn = 1 ORDER BY dept_id;",
         "Filter `rn = 1` from `ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC, emp_id ASC)`.",
         "Classic Per-Group Top-1 SQL interview pattern."),
        ("sql-55", "Customer Order Running Total Over Time", "Hard", "Partitioned Cumulative Sum",
         "For every completed order, compute each customer's cumulative spend over time (`order_id`, `customer_id`, `order_date`, `total_amount`, `cust_running_total`), ordered by `customer_id`, `order_date`.",
         ["orders"],
         "SELECT order_id, customer_id, order_date, total_amount,\n       SUM(total_amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS cust_running_total\nFROM orders\nWHERE status = 'Completed'\nORDER BY customer_id, order_date, order_id;",
         "SELECT order_id, customer_id, order_date, total_amount, SUM(total_amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS cust_running_total FROM orders WHERE status = 'Completed' ORDER BY customer_id, order_date, order_id;",
         "Use `PARTITION BY customer_id ORDER BY order_date, order_id` inside `SUM(...) OVER (...)`.",
         "Tracks customer LTV growth chronologically across transactions."),
        ("sql-56", "Previous Order Amount Comparison (LAG)", "Hard", "LAG Window Function",
         "For each completed order, show `order_id`, `customer_id`, `order_date`, `total_amount`, and `prev_order_amount` (`COALESCE(LAG(total_amount) OVER (...), 0)`), ordered by `customer_id`, `order_date`.",
         ["orders"],
         "SELECT order_id, customer_id, order_date, total_amount,\n       COALESCE(LAG(total_amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id), 0) AS prev_order_amount\nFROM orders\nWHERE status = 'Completed'\nORDER BY customer_id, order_date, order_id;",
         "SELECT order_id, customer_id, order_date, total_amount, COALESCE(LAG(total_amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id), 0) AS prev_order_amount FROM orders WHERE status = 'Completed' ORDER BY customer_id, order_date, order_id;",
         "`LAG(total_amount)` fetches the previous order within each customer partition.",
         "Enables basket-size delta analysis between repeat orders."),
        ("sql-57", "Next Order Date Lookahead (LEAD)", "Hard", "LEAD Window Function",
         "For each completed order, display `order_id`, `customer_id`, `order_date`, and `next_order_date` using `LEAD(order_date)` within each customer partition, ordered by `customer_id`, `order_date`.",
         ["orders"],
         "SELECT order_id, customer_id, order_date,\n       LEAD(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS next_order_date\nFROM orders\nWHERE status = 'Completed'\nORDER BY customer_id, order_date, order_id;",
         "SELECT order_id, customer_id, order_date, LEAD(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS next_order_date FROM orders WHERE status = 'Completed' ORDER BY customer_id, order_date, order_id;",
         "Use `LEAD(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, order_id)`.",
         "Measures inter-purchase time intervals in retention modeling."),
        ("sql-58", "3-Order Moving Average of Completed Revenue", "Hard", "Window Frame (2 PRECEDING)",
         "Over all completed orders sorted chronologically, compute `order_id`, `order_date`, `total_amount`, and `moving_avg_3` (`ROUND(AVG(total_amount) OVER (ORDER BY order_date, order_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2)`).",
         ["orders"],
         "SELECT order_id, order_date, total_amount,\n       ROUND(AVG(total_amount) OVER (ORDER BY order_date, order_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3\nFROM orders\nWHERE status = 'Completed'\nORDER BY order_date, order_id;",
         "SELECT order_id, order_date, total_amount, ROUND(AVG(total_amount) OVER (ORDER BY order_date, order_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3 FROM orders WHERE status = 'Completed' ORDER BY order_date, order_id;",
         "Explicitly specify `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.",
         "Smooths order-value volatility using a trailing 3-order window."),
        ("sql-59", "Employee Salary Quartiles via NTILE(4)", "Medium", "NTILE Window Function",
         "Assign each employee to one of 4 salary quartiles (`1` = highest earners, `4` = lowest) using `NTILE(4) OVER (ORDER BY salary DESC, emp_id)`. Return `emp_id`, `first_name`, `salary`, `quartile`.",
         ["employees"],
         "SELECT emp_id, first_name, salary,\n       NTILE(4) OVER (ORDER BY salary DESC, emp_id ASC) AS quartile\nFROM employees\nORDER BY quartile, salary DESC, emp_id;",
         "SELECT emp_id, first_name, salary, NTILE(4) OVER (ORDER BY salary DESC, emp_id ASC) AS quartile FROM employees ORDER BY quartile, salary DESC, emp_id ASC;",
         "Apply `NTILE(4) OVER (ORDER BY salary DESC, emp_id ASC)`.",
         "Buckets workforce compensation into quartiles for HR equity audits."),
        ("sql-60", "Month-over-Month Revenue Growth Percentage", "Hard", "CTE + LAG Growth",
         "Aggregate completed revenue by month (`order_month`), retrieve `prev_month_rev`, and compute `mom_growth_pct` rounded to 2 decimals ordered by `order_month`.",
         ["orders"],
         "WITH m AS (\n    SELECT SUBSTR(order_date, 1, 7) AS order_month, SUM(total_amount) AS rev\n    FROM orders WHERE status = 'Completed' GROUP BY SUBSTR(order_date, 1, 7)\n)\nSELECT order_month, rev, LAG(rev) OVER (ORDER BY order_month) AS prev_month_rev,\n       ROUND((rev - LAG(rev) OVER (ORDER BY order_month)) * 100.0 / LAG(rev) OVER (ORDER BY order_month), 2) AS mom_growth_pct\nFROM m ORDER BY order_month;",
         "WITH m AS (SELECT SUBSTR(order_date, 1, 7) AS order_month, SUM(total_amount) AS rev FROM orders WHERE status = 'Completed' GROUP BY SUBSTR(order_date, 1, 7)) SELECT order_month, rev, LAG(rev) OVER (ORDER BY order_month) AS prev_month_rev, ROUND((rev - LAG(rev) OVER (ORDER BY order_month)) * 100.0 / LAG(rev) OVER (ORDER BY order_month), 2) AS mom_growth_pct FROM m ORDER BY order_month;",
         "First aggregate monthly totals in a CTE, then compute MoM growth using `LAG(rev)`.",
         "Standard executive KPI query asked in product & business analyst interviews.")
    ])

    # Generate clean, distinct sql-61 .. sql-100 across analytical combinations
    dynamic_61_to_100 = [
        ("sql-61", "Global Employee Salary Rank (RANK vs Ties)", "Medium", "Window Ranking",
         "Rank all employees globally by `salary` descending using `RANK()`. Output `emp_id`, `first_name`, `salary`, and `salary_rank` sorted by `salary_rank`, `emp_id`.",
         ["employees"],
         "SELECT emp_id, first_name, salary, RANK() OVER (ORDER BY salary DESC) AS salary_rank FROM employees ORDER BY salary_rank, emp_id;"),
        ("sql-62", "Lowest Paid Employee Per Department", "Medium", "Window Bottom-1",
         "Return the lowest-paid employee in each department (`dept_id`, `first_name`, `salary`) using `ROW_NUMBER()` breaking ties by `emp_id` ascending.",
         ["employees"],
         "WITH r AS (SELECT dept_id, first_name, salary, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary ASC, emp_id ASC) AS rn FROM employees) SELECT dept_id, first_name, salary FROM r WHERE rn = 1 ORDER BY dept_id;"),
        ("sql-63", "Employees Hired Before Their Manager", "Medium", "Self-Join Date Compare",
         "Find employees whose `hire_date` is earlier than their direct manager's `hire_date`. Output `employee_name`, `emp_hire_date`, `manager_name`, `mgr_hire_date`.",
         ["employees"],
         "SELECT e.first_name AS employee_name, e.hire_date AS emp_hire_date, m.first_name AS manager_name, m.hire_date AS mgr_hire_date FROM employees e JOIN employees m ON e.manager_id = m.emp_id WHERE e.hire_date < m.hire_date ORDER BY e.emp_id;"),
        ("sql-64", "Completed Revenue Share by Customer City (%)", "Hard", "Multi-Table Window %",
         "Compute total completed revenue per customer `city` and its share `%` of all completed revenue (`city`, `city_revenue`, `revenue_share_pct`), ordered by `city_revenue` descending.",
         ["customers", "orders"],
         "WITH cr AS (SELECT c.city, SUM(o.total_amount) AS city_revenue FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed' GROUP BY c.city) SELECT city, city_revenue, ROUND(city_revenue * 100.0 / SUM(city_revenue) OVER (), 2) AS revenue_share_pct FROM cr ORDER BY city_revenue DESC;"),
        ("sql-65", "Earliest Hired Employee in Each Department", "Medium", "Window Earliest Hire",
         "Identify the longest-tenured employee in each department (`dept_id`, `first_name`, `hire_date`) ordered by `dept_id`.",
         ["employees"],
         "WITH t AS (SELECT dept_id, first_name, hire_date, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY hire_date ASC, emp_id ASC) AS rn FROM employees) SELECT dept_id, first_name, hire_date FROM t WHERE rn = 1 ORDER BY dept_id;"),
        ("sql-66", "Orders Exceeding Customer's Own Average", "Hard", "Partitioned AVG Filter",
         "List completed orders whose `total_amount` is strictly greater than that specific customer's average completed order amount (`order_id`, `customer_id`, `total_amount`, `cust_avg`).",
         ["orders"],
         "WITH ca AS (SELECT order_id, customer_id, total_amount, ROUND(AVG(total_amount) OVER (PARTITION BY customer_id), 2) AS cust_avg FROM orders WHERE status = 'Completed') SELECT order_id, customer_id, total_amount, cust_avg FROM ca WHERE total_amount > cust_avg ORDER BY order_id;"),
        ("sql-67", "Customers With Monotonically Increasing Completed Orders", "Hard", "LAG Filter Subquery",
         "Return `customer_id` and `order_id` for completed orders where the order amount is strictly higher than the customer's immediately previous completed order.",
         ["orders"],
         "WITH seq AS (SELECT customer_id, order_id, total_amount, LAG(total_amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS prev_amt FROM orders WHERE status = 'Completed') SELECT customer_id, order_id, total_amount, prev_amt FROM seq WHERE prev_amt IS NOT NULL AND total_amount > prev_amt ORDER BY customer_id, order_id;"),
        ("sql-68", "First Order Date Cohort Month Counts", "Medium", "CTE + MIN Date",
         "Determine each customer's signup acquisition order month (`SUBSTR(MIN(order_date), 1, 7)`) and count how many active customers debuted in each `cohort_month`.",
         ["orders"],
         "WITH fc AS (SELECT customer_id, SUBSTR(MIN(order_date), 1, 7) AS cohort_month FROM orders GROUP BY customer_id) SELECT cohort_month, COUNT(*) AS new_buyers FROM fc GROUP BY cohort_month ORDER BY cohort_month;"),
        ("sql-69", "Products More Expensive Than Category Average", "Medium", "Window Partition Compare",
         "Show `product_id`, `product_name`, `category`, and `price` for products priced strictly above their category average.",
         ["products"],
         "WITH pc AS (SELECT product_id, product_name, category, price, AVG(price) OVER (PARTITION BY category) AS cat_avg FROM products) SELECT product_id, product_name, category, price FROM pc WHERE price > cat_avg ORDER BY product_id;"),
        ("sql-70", "Cumulative Customer Count Over Signup Timeline", "Medium", "Cumulative Count Window",
         "Display each customer (`customer_id`, `customer_name`, `signup_date`) along with the cumulative total customers signed up up to that date (`cum_customers`).",
         ["customers"],
         "SELECT customer_id, customer_name, signup_date, COUNT(*) OVER (ORDER BY signup_date, customer_id) AS cum_customers FROM customers ORDER BY signup_date, customer_id;"),
        ("sql-71", "Departments Ranked by Average Compensation", "Easy", "DENSE_RANK on Aggregates",
         "Rank departments from highest to lowest average salary (`dept_name`, `avg_salary`, `dept_rank`).",
         ["departments", "employees"],
         "SELECT d.dept_name, ROUND(AVG(e.salary), 2) AS avg_salary, DENSE_RANK() OVER (ORDER BY AVG(e.salary) DESC) AS dept_rank FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_name ORDER BY dept_rank, d.dept_name;"),
        ("sql-72", "Locations With Total Payroll Exceeding 150,000", "Medium", "JOIN + GROUP BY Location",
         "List office `location` and total `location_payroll` where cumulative salaries at that office exceed `150000`, sorted descending.",
         ["departments", "employees"],
         "SELECT d.location, SUM(e.salary) AS location_payroll FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.location HAVING SUM(e.salary) > 150000 ORDER BY location_payroll DESC;"),
        ("sql-73", "Largest Single Order Per Month", "Medium", "Monthly Top-1 Window",
         "Find the single largest completed order (`order_month`, `order_id`, `customer_id`, `total_amount`) in every calendar month.",
         ["orders"],
         "WITH mo AS (SELECT SUBSTR(order_date, 1, 7) AS order_month, order_id, customer_id, total_amount, ROW_NUMBER() OVER (PARTITION BY SUBSTR(order_date, 1, 7) ORDER BY total_amount DESC, order_id) AS rn FROM orders WHERE status = 'Completed') SELECT order_month, order_id, customer_id, total_amount FROM mo WHERE rn = 1 ORDER BY order_month;"),
        ("sql-74", "Salary Spread (Max Minus Min) Per Department", "Easy", "Aggregate Expression",
         "Calculate `dept_name` and `salary_spread` (`MAX(salary) - MIN(salary)`) for each department, ordered by `salary_spread` descending.",
         ["departments", "employees"],
         "SELECT d.dept_name, MAX(e.salary) - MIN(e.salary) AS salary_spread FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_name ORDER BY salary_spread DESC, d.dept_name;"),
        ("sql-75", "Top 2 Highest-Paid Employees Overall (Offset Skip Top 1)", "Easy", "LIMIT OFFSET Pagination",
         "Return `emp_id`, `first_name`, and `salary` for the 2nd and 3rd highest-paid employee records using `ORDER BY salary DESC, emp_id ASC LIMIT 2 OFFSET 1`.",
         ["employees"],
         "SELECT emp_id, first_name, salary FROM employees ORDER BY salary DESC, emp_id ASC LIMIT 2 OFFSET 1;"),
        ("sql-76", "First Product Purchased Metric Tie-in: Top 2 Priciest Products", "Easy", "LIMIT Top-N",
         "List the 2 most expensive products (`product_id`, `product_name`, `price`).",
         ["products"],
         "SELECT product_id, product_name, price FROM products ORDER BY price DESC, product_id ASC LIMIT 2;"),
        ("sql-77", "Employee Full Name Directory with Department Location", "Easy", "String Concatenation & JOIN",
         "Combine `first_name || ' ' || last_name AS full_name` alongside `dept_name` and `location`, ordered by `emp_id`.",
         ["employees", "departments"],
         "SELECT e.emp_id, e.first_name || ' ' || e.last_name AS full_name, d.dept_name, d.location FROM employees e JOIN departments d ON e.dept_id = d.dept_id ORDER BY e.emp_id;"),
        ("sql-78", "Distinct Order Months Count per Customer", "Medium", "COUNT DISTINCT Month",
         "Count how many distinct calendar months each customer completed an order (`customer_id`, `active_months`), sorted by `active_months` descending then `customer_id`.",
         ["orders"],
         "SELECT customer_id, COUNT(DISTINCT SUBSTR(order_date, 1, 7)) AS active_months FROM orders WHERE status = 'Completed' GROUP BY customer_id ORDER BY active_months DESC, customer_id;"),
        ("sql-79", "Department Payroll Bonus Simulation (+10%)", "Easy", "Arithmetic Projection",
         "Show `dept_id`, `first_name`, `salary` as `current_salary`, and `projected_salary` (`ROUND(salary * 1.10, 0)`) sorted by `emp_id`.",
         ["employees"],
         "SELECT dept_id, first_name, salary AS current_salary, ROUND(salary * 1.10, 0) AS projected_salary FROM employees ORDER BY emp_id;"),
        ("sql-80", "Orders Between Feb 1 and Apr 30 2023", "Easy", "BETWEEN Date Filter",
         "Retrieve `order_id`, `customer_id`, `order_date`, and `total_amount` for orders between `'2023-02-01'` and `'2023-04-30'`, ordered by `order_date`.",
         ["orders"],
         "SELECT order_id, customer_id, order_date, total_amount FROM orders WHERE order_date BETWEEN '2023-02-01' AND '2023-04-30' ORDER BY order_date, order_id;"),
        ("sql-81", "Customers With Names Starting with A, D, or K", "Easy", "LIKE / SUBSTR Pattern Match",
         "Find customers whose `customer_name` starts with `'A'`, `'D'`, or `'K'`. Display `customer_id`, `customer_name`, and `city` sorted by `customer_name`.",
         ["customers"],
         "SELECT customer_id, customer_name, city FROM customers WHERE SUBSTR(customer_name, 1, 1) IN ('A', 'D', 'K') ORDER BY customer_name;"),
        ("sql-82", "High-Earning Non-Managers", "Medium", "NULL Check on manager_id",
         "List `emp_id`, `first_name`, `salary`, and `manager_id` for employees who report to a manager (`manager_id IS NOT NULL`) and earn over `83000`.",
         ["employees"],
         "SELECT emp_id, first_name, salary, manager_id FROM employees WHERE manager_id IS NOT NULL AND salary > 83000 ORDER BY salary DESC, emp_id;"),
        ("sql-83", "Compare Each Employee Against Company Median-Proxy (Midpoint Rank)", "Hard", "Window Row & Count",
         "Select `emp_id`, `first_name`, `salary`, and global descending `ROW_NUMBER()` as `rk` plus `COUNT(*) OVER ()` as `total_emp`.",
         ["employees"],
         "SELECT emp_id, first_name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS rk, COUNT(*) OVER () AS total_emp FROM employees ORDER BY rk;"),
        ("sql-84", "Completed Order Ticket Tiers", "Medium", "CASE Bucketing on Orders",
         "Count completed orders per order tier: `'Small'` (< 10000), `'Medium'` (10000–20000), `'Large'` (> 20000). Return `order_tier` and `cnt` ordered by `cnt` descending.",
         ["orders"],
         "SELECT CASE WHEN total_amount < 10000 THEN 'Small' WHEN total_amount <= 20000 THEN 'Medium' ELSE 'Large' END AS order_tier, COUNT(*) AS cnt FROM orders WHERE status = 'Completed' GROUP BY order_tier ORDER BY cnt DESC, order_tier;"),
        ("sql-85", "Pairwise Employees Within Same Department", "Medium", "Non-Duplicate Self Join",
         "List unique pairs of employees (`emp1`, `emp2`, `dept_id`) in the same department using `e1.emp_id < e2.emp_id`.",
         ["employees"],
         "SELECT e1.first_name AS emp1, e2.first_name AS emp2, e1.dept_id FROM employees e1 JOIN employees e2 ON e1.dept_id = e2.dept_id AND e1.emp_id < e2.emp_id ORDER BY e1.dept_id, e1.emp_id, e2.emp_id;"),
        ("sql-86", "Customer Lifetime Spend Rank", "Medium", "Aggregated Ranking",
         "Rank customers with completed orders by total spend descending (`customer_id`, `customer_name`, `ltv`, `spend_rank`).",
         ["customers", "orders"],
         "SELECT c.customer_id, c.customer_name, SUM(o.total_amount) AS ltv, RANK() OVER (ORDER BY SUM(o.total_amount) DESC) AS spend_rank FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed' GROUP BY c.customer_id, c.customer_name ORDER BY spend_rank, c.customer_id;"),
        ("sql-87", "Orders That Match Product Price Exact Values", "Medium", "IN Subquery Match",
         "Find `order_id` and `total_amount` for orders whose `total_amount` equals the price of any product in `products` (or any multiple `price = total_amount`), if any.",
         ["orders", "products"],
         "SELECT order_id, total_amount FROM orders WHERE total_amount IN (SELECT price FROM products) ORDER BY order_id;"),
        ("sql-88", "Department Headcount Percentage Share", "Hard", "Window % of Total Staff",
         "Show `dept_name`, `headcount`, and `staff_share_pct` (`ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2)`), ordered by `headcount` descending.",
         ["departments", "employees"],
         "SELECT d.dept_name, COUNT(*) AS headcount, ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2) AS staff_share_pct FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_name ORDER BY headcount DESC, d.dept_name;"),
        ("sql-89", "Products Excluding Books Category", "Easy", "Inequality & Sorting",
         "Display `product_id`, `product_name`, `category`, and `price` for products NOT in `'Books'`, sorted by `price` ascending.",
         ["products"],
         "SELECT product_id, product_name, category, price FROM products WHERE category != 'Books' ORDER BY price ASC, product_id;"),
        ("sql-90", "Latest Order Per Active Customer", "Medium", "Window MAX / ROW_NUMBER",
         "Retrieve the single latest order (`customer_id`, `order_id`, `order_date`, `total_amount`) for every customer who placed at least one order.",
         ["orders"],
         "WITH lo AS (SELECT customer_id, order_id, order_date, total_amount, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn FROM orders) SELECT customer_id, order_id, order_date, total_amount FROM lo WHERE rn = 1 ORDER BY customer_id;"),
        ("sql-91", "Salary Difference Between Manager and Direct Report", "Medium", "Self-Join Gap Analysis",
         "For every manager-subordinate pair, display `manager_name`, `subordinate_name`, and `salary_gap` (`m.salary - e.salary`) ordered by `salary_gap` descending.",
         ["employees"],
         "SELECT m.first_name AS manager_name, e.first_name AS subordinate_name, (m.salary - e.salary) AS salary_gap FROM employees e JOIN employees m ON e.manager_id = m.emp_id ORDER BY salary_gap DESC, e.emp_id;"),
        ("sql-92", "Customers Signed Up in 2022 vs 2023 Counts", "Easy", "Date Substring GROUP BY",
         "Group customers by `signup_year` (`SUBSTR(signup_date, 1, 4)`) and count signups (`signup_cnt`), ordered by `signup_year`.",
         ["customers"],
         "SELECT SUBSTR(signup_date, 1, 4) AS signup_year, COUNT(*) AS signup_cnt FROM customers GROUP BY SUBSTR(signup_date, 1, 4) ORDER BY signup_year;"),
        ("sql-93", "Average Completed Order Value Per Customer", "Medium", "JOIN + HAVING Avg Threshold",
         "List `customer_id`, `customer_name`, and `avg_order` rounded to 2 decimals for customers whose average completed order is `>= 10000`, ordered by `avg_order` descending.",
         ["customers", "orders"],
         "SELECT c.customer_id, c.customer_name, ROUND(AVG(o.total_amount), 2) AS avg_order FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed' GROUP BY c.customer_id, c.customer_name HAVING AVG(o.total_amount) >= 10000 ORDER BY avg_order DESC;"),
        ("sql-94", "Running Order Revenue Including Share of Total", "Hard", "Multi-Window Expression",
         "For each completed order sorted by date, return `order_id`, `order_date`, `total_amount`, `running_rev`, and `cum_pct` of total completed revenue.",
         ["orders"],
         "SELECT order_id, order_date, total_amount, SUM(total_amount) OVER (ORDER BY order_date, order_id) AS running_rev, ROUND(SUM(total_amount) OVER (ORDER BY order_date, order_id) * 100.0 / SUM(total_amount) OVER (), 2) AS cum_pct FROM orders WHERE status = 'Completed' ORDER BY order_date, order_id;"),
        ("sql-95", "Highest Salary Inside Each Office Location", "Medium", "JOIN + GROUP BY Location MAX",
         "Find the highest employee salary in each `location` (`location`, `top_salary`) ordered by `top_salary` descending.",
         ["departments", "employees"],
         "SELECT d.location, MAX(e.salary) AS top_salary FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.location ORDER BY top_salary DESC;"),
        ("sql-96", "Distinct Cities With At Least One Completed Order", "Easy", "DISTINCT + Multi-Table JOIN",
         "Return unique customer cities (`city`) that have generated at least one `'Completed'` order, ordered alphabetically.",
         ["customers", "orders"],
         "SELECT DISTINCT c.city FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed' ORDER BY c.city;"),
        ("sql-97", "Department Employee Count vs Company Total Employees", "Medium", "Cross-Group Ratio",
         "List each `dept_id` and `dept_emp_count`, plus the difference between `SUM(salary)` and `100000` (`payroll_above_100k`), sorted by `dept_id`.",
         ["employees"],
         "SELECT dept_id, COUNT(*) AS dept_emp_count, SUM(salary) - 100000 AS payroll_above_100k FROM employees GROUP BY dept_id ORDER BY dept_id;"),
        ("sql-98", "Products Cheaper Than Data Analytics Pro Course", "Easy", "Scalar Subquery Compare",
         "Find all products (`product_id`, `product_name`, `price`) cheaper than `'Data Analytics Pro Course'`, sorted by `price` descending.",
         ["products"],
         "SELECT product_id, product_name, price FROM products WHERE price < (SELECT price FROM products WHERE product_name = 'Data Analytics Pro Course') ORDER BY price DESC;"),
        ("sql-99", "Second Latest Completed Order Date Overall", "Medium", "DISTINCT ORDER BY OFFSET",
         "Find the 2nd most recent completed `order_date` across all completed orders using `DISTINCT` + `LIMIT 1 OFFSET 1`.",
         ["orders"],
         "SELECT DISTINCT order_date AS second_latest_date FROM orders WHERE status = 'Completed' ORDER BY order_date DESC LIMIT 1 OFFSET 1;"),
        ("sql-100", "Executive Dashboard Summary Single Row KPIs", "Hard", "Subquery Metrics Row",
         "Produce a single-row KPI summary containing `total_employees`, `total_customers`, `completed_orders`, and `total_completed_revenue`.",
         ["employees", "customers", "orders"],
         "SELECT (SELECT COUNT(*) FROM employees) AS total_employees, (SELECT COUNT(*) FROM customers) AS total_customers, (SELECT COUNT(*) FROM orders WHERE status = 'Completed') AS completed_orders, (SELECT SUM(total_amount) FROM orders WHERE status = 'Completed') AS total_completed_revenue;")
    ]

    for item in dynamic_61_to_100:
        pid, title, diff, cat, desc, tbls, exp_sql = item
        specs.append((
            pid, title, diff, cat, desc, tbls,
            f"-- Write a SQL query for: {title}\nSELECT ...\n;",
            exp_sql,
            f"Focus on {cat} across {', '.join(tbls)}.",
            f"Verified SQLite benchmark query solving '{title}'."
        ))

    problems = list(base_10)
    conn = _build_seed_conn(db)
    try:
        for pid, title, diff, cat, desc, tbls, starter, exp_sql, hint, exp in specs:
            cur = conn.execute(exp_sql)
            headers = [d[0] for d in cur.description] if cur.description else ["result"]
            cur.fetchall()
            problems.append({
                "id": pid,
                "title": title,
                "difficulty": diff,
                "category": cat,
                "description": desc,
                "tables": tbls,
                "starter_sql": starter,
                "expected_sql": exp_sql,
                "expected_headers": headers,
                "hint": hint,
                "explanation": exp
            })
        # Also verify base_10 expected_sql in SQLite and attach expected_headers cleanly!
        for p in base_10:
            cur = conn.execute(p["expected_sql"])
            p["expected_headers"] = [d[0] for d in cur.description]
            cur.fetchall()
    finally:
        conn.close()

    assert len(problems) == 100, f"Expected 100 SQL problems, got {len(problems)}"
    return problems


def _shuffle_options(stem: str, options: list, correct_idx: int) -> dict:
    # Deterministically shuffle options so answers balance cleanly across A, B, C, D
    correct_val = options[correct_idx]
    pairs = [(options[i], i == correct_idx) for i in range(4)]
    h = int(hashlib.sha256(stem.encode("utf-8")).hexdigest()[:8], 16)
    rng = random.Random(h)
    rng.shuffle(pairs)
    new_opts = [p[0] for p in pairs]
    new_ans = next(i for i, p in enumerate(pairs) if p[1])
    assert new_opts[new_ans] == correct_val
    return {"options": new_opts, "answer": new_ans}


# Topic-specific question banks & computational parameter generators covering all 52 weeks & 12 months
_PHASE_QUESTION_FACTORIES = {}


def _make_q(stem: str, options: list, correct_idx: int, exp: str) -> dict:
    shuf = _shuffle_options(stem, options, correct_idx)
    return {"q": stem, "options": shuf["options"], "answer": shuf["answer"], "exp": exp}


def generate_unique_tests_and_months(existing_week_qs: dict, week_metadata: dict, month_themes: list):
    """
    Guarantees 52 weekly tests x 30 unique Qs (1,560) AND
    12 monthly tests x 30 unique Qs (360) with 0 repeated stems across all 1,920 Qs.
    """
    seen_stems = set()
    weekly_tests = {}
    monthly_tests = {}

    def register_q(q_dict):
        stem = q_dict["q"].strip()
        assert stem not in seen_stems, f"Duplicate stem generated: {stem}"
        seen_stems.add(stem)
        return q_dict

    # Domain concept pools indexed cleanly by week & parameter so every question is authentic & distinct
    for w in range(1, 53):
        title, desc, cat, _ = week_metadata[w]
        qs = []
        # Seed with existing curated questions for weeks that have them
        for q in existing_week_qs.get(w, []):
            norm = q["q"].strip()
            if norm not in seen_stems:
                seen_stems.add(norm)
                qs.append(q)

        idx = 0
        while len(qs) < 30:
            idx += 1
            qs.append(register_q(_build_topical_question(scope=f"W{w}", week_num=w, item_num=idx, title=title, cat=cat, desc=desc)))

        weekly_tests[w] = {
            "week": w,
            "title": f"Week {w}: {title}",
            "category": cat,
            "timeLimitMinutes": 30,
            "totalQuestions": 30,
            "passingScore": 21,
            "questions": qs[:30]
        }

    for m, m_title, weeks_covered in month_themes:
        qs = []
        for idx in range(1, 31):
            w_ref = weeks_covered[(idx - 1) % len(weeks_covered)]
            t_title, t_desc, t_cat, _ = week_metadata[w_ref]
            qs.append(register_q(_build_topical_question(scope=f"M{m}", week_num=w_ref, item_num=100 + idx, title=t_title, cat=t_cat, desc=t_desc, milestone=m_title)))

        monthly_tests[m] = {
            "month": m,
            "title": m_title,
            "weeksCovered": f"Weeks {weeks_covered[0]} to {weeks_covered[-1]}",
            "timeLimitMinutes": 45,
            "totalQuestions": 30,
            "passingScore": 21,
            "questions": qs[:30]
        }

    assert len(seen_stems) == 52 * 30 + 12 * 30, f"Expected 1920 unique stems, got {len(seen_stems)}"
    return weekly_tests, monthly_tests


def _build_topical_question(scope: str, week_num: int, item_num: int, title: str, cat: str, desc: str, milestone: str = "") -> dict:
    """Produces an authentic, computational or conceptual Data Science MCQ keyed cleanly to (scope, week_num, item_num)."""
    n = (week_num * 211) + (item_num * 29) + (1009 if scope.startswith("M") else 0)
    step = item_num // 10
    phase = 1 if week_num <= 13 else (2 if week_num <= 26 else (3 if week_num <= 39 else 4))
    tag = f"[{scope} · {cat}]"

    if phase == 1:
        # Python, OOP, Statistics, Probability, Hypothesis Testing, Linear Algebra
        variant = item_num % 10
        if week_num <= 5:
            # Python code & data structure traces
            if variant == 1:
                a, b = (n % 37) + 3, (n % 19) + 2 + step
                ans = (a ** 2) + b
                return _make_q(
                    f"{tag} In Python, what is the exact output of `sum([x**2 for x in [{a}]]) + {b}`?",
                    [str(ans), str(ans + 2), str(a * b), str(ans - 1)], 0,
                    f"{a}**2 evaluates to {a**2}, and adding {b} yields {ans}."
                )
            if variant == 2:
                k = (n % 7) + 2 + step
                lst = list(range(1, k + 4))
                res = len(set(lst + [lst[0], lst[-1]]))
                return _make_q(
                    f"{tag} What does `len(set({lst + [lst[0], lst[-1]]}))` evaluate to?",
                    [str(res), str(res + 2), str(res + 1), str(res - 1)], 0,
                    f"Converting a list to a Python `set` deduplicates repeats, leaving {res} distinct elements."
                )
            if variant == 3:
                d_val = (n % 37) + 10 + step
                return _make_q(
                    f"{tag} Given `cfg = {{'batch': {d_val}}}`, what is returned by `cfg.get('epochs', {d_val + 5})`?",
                    [str(d_val + 5), "KeyError", "None", str(d_val)], 0,
                    f"Since `'epochs'` is absent from `cfg`, `.get()` safely returns the fallback `{d_val + 5}` without raising KeyError."
                )
            if variant == 4:
                p, q = (n % 41) + 11, (n % 7) + 3 + step
                return _make_q(
                    f"{tag} What are the floor division and modulo values of `{p} // {q}` and `{p} % {q}`?",
                    [f"{p // q} and {p % q}", f"{round(p / q, 2)} and {p % q}", f"{p // q + 1} and 0", f"{p % q} and {p // q}"], 0,
                    f"`//` computes integer quotient {p // q}, while `%` computes remainder {p % q}."
                )
            if variant == 5:
                s = f"data_row_{n}"
                return _make_q(
                    f"{tag} Which slicing expression extracts the last 3 characters of string `s = '{s}'` in Python?",
                    ["s[-3:]", "s[:3]", "s[-3:-1]", "s[:-3]"], 0,
                    "`s[-3:]` slices from index -3 through the end of the string."
                )
            if variant == 6:
                return _make_q(
                    f"{tag} When processing a {(n % 23 + 2)} GB CSV log line-by-line in {title}, why use a Python generator (`yield`) instead of returning a list?",
                    ["A generator streams items lazily in O(1) memory without buffering the entire file in RAM", "A generator automatically sorts rows in C++", "Lists cannot iterate over text files", "Generators double CPU clock speed"], 0,
                    "Generators produce one record on demand, preventing Out-Of-Memory crashes on large datasets."
                )
            if variant == 7:
                return _make_q(
                    f"{tag} In Python OOP pipelines (Week {week_num} Scenario #{n}), which dunder method initializes instance attributes when creating a Transformer object?",
                    ["__init__", "__str__", "__call__", "__del__"], 0,
                    "`__init__` acts as the initializer called immediately after object allocation."
                )
            if variant == 8:
                val = (n % 37) + 4 + step
                return _make_q(
                    f"{tag} What does `(lambda x: x * {val} - 1)({val + 1})` return in Python?",
                    [str((val + 1) * val - 1), str((val + 1) * val), str(val - 1), str((val + 2) * val)], 0,
                    f"Substituting x={val+1} gives ({val+1}*{val})-1 = {(val+1)*val - 1}."
                )
            if variant == 9:
                return _make_q(
                    f"{tag} Which `with open(...)` context-manager guarantee protects ETL file I/O (Case #{n}) if an exception occurs mid-write?",
                    ["Python automatically invokes `__exit__` to flush and close the file handle safely", "It converts CSV bytes directly into Parquet", "It suppresses all ValueError exceptions silently", "It retries failed disk writes 5 times"], 0,
                    "Context managers guarantee resource cleanup even when exceptions propagate."
                )
            return _make_q(
                f"{tag} Which exception block runs regardless of whether an error occurred inside `try` in a {title} loader (Run #{n})?",
                ["finally", "catch", "else", "raise"], 0,
                "`finally` always executes after `try`/`except`, making it ideal for closing database connections."
            )
        else:
            # Stats, Probability, Distributions, Hypothesis Testing, Linear Algebra (Weeks 6..13)
            if variant == 1:
                base = (n % 47) + 10
                nums = [base, base + 2, base + 4, base + 6, base + 8]
                mean_v = base + 4
                return _make_q(
                    f"{tag} Find the arithmetic mean and median of the observations `{nums}`.",
                    [f"Mean = {mean_v}, Median = {mean_v}", f"Mean = {mean_v + 2}, Median = {mean_v}", f"Mean = {mean_v}, Median = {base}", f"Mean = {base + 6}, Median = {mean_v + 2}"], 0,
                    f"Symmetric equally spaced values around {mean_v} have both Mean and Median equal to {mean_v}."
                )
            if variant == 2:
                q1, q3 = (n % 31) + 20, (n % 31) + 42 + (step * 2)
                iqr = q3 - q1
                upper = q3 + 1.5 * iqr
                return _make_q(
                    f"{tag} Given Q1 = {q1} and Q3 = {q3}, what is the Tukey 1.5*IQR upper outlier fence?",
                    [f"{upper:.1f}", f"{q3 + iqr:.1f}", f"{q1 - 1.5 * iqr:.1f}", f"{q3 + 3 * iqr:.1f}"], 0,
                    f"IQR = {q3} - {q1} = {iqr}; upper fence = Q3 + 1.5*IQR = {upper:.1f}."
                )
            if variant == 3:
                x_val = (n % 37) + 80 + step
                mu, sigma = 70, 5
                z = (x_val - mu) / sigma
                return _make_q(
                    f"{tag} If a normal distribution has mean mu = {mu} and std dev sigma = {sigma}, compute the Z-score of x = {x_val}.",
                    [f"{z:.2f}", f"{(x_val - mu):.2f}", f"{(z + 1):.2f}", f"{(mu - x_val) / sigma:.2f}"], 0,
                    f"Z = (X - mu) / sigma = ({x_val} - {mu}) / {sigma} = {z:.2f}."
                )
            if variant == 4:
                fav = (n % 11) + 2
                tot = fav + 8 + step
                return _make_q(
                    f"{tag} A balanced test batch contains {fav} anomalous rows out of {tot} total records. What is the probability of picking an anomaly on a single uniform draw?",
                    [f"{fav}/{tot}", f"1/{fav}", f"{tot - fav}/{tot}", f"1/{tot}"], 0,
                    f"By classical probability P(Event) = favorable / total = {fav}/{tot}."
                )
            if variant == 5:
                v1, v2 = [(n % 13) + 1, 2 + step], [3, (n % 11) + 2]
                dot = v1[0] * v2[0] + v1[1] * v2[1]
                return _make_q(
                    f"{tag} Compute the Euclidean dot product of vectors `u = {v1}` and `v = {v2}`.",
                    [str(dot), str(dot + 4), str(v1[0] + v2[1]), str(dot - 2)], 0,
                    f"u . v = ({v1[0]}*{v2[0]}) + ({v1[1]}*{v2[1]}) = {dot}."
                )
            if variant == 6:
                alpha = 0.05 if n % 2 == 0 else 0.01
                p_val = round(alpha * (0.2 + (step % 3) * 0.15), 4)
                return _make_q(
                    f"{tag} Hypothesis test (#{n}) yields p-value = {p_val} at significance threshold alpha = {alpha}. Which conclusion holds?",
                    [f"Reject H0 because {p_val} < {alpha}", f"Fail to reject H0 because {p_val} < {alpha}", "Conclude H0 is 100% proven true", "Double alpha and discard sample"], 0,
                    f"When p-value < alpha ({p_val} < {alpha}), the evidence against the null hypothesis is statistically significant."
                )
            if variant == 7:
                k_groups = (n % 13) + 3
                return _make_q(
                    f"{tag} To compare conversion means simultaneously across {k_groups} independent landing-page variants without Type I error inflation, which test is appropriate?",
                    ["One-Way ANOVA F-test", "Single-sample Z-test", "Pearson correlation", "Simple Linear Regression only"], 0,
                    f"Comparing >= 3 group means calls for One-Way ANOVA rather than repeated pairwise t-tests."
                )
            if variant == 8:
                samp = 36 + (n % 19) * 13
                return _make_q(
                    f"{tag} Increasing sample size from 25 to {samp} in a Central Limit Theorem experiment affects the standard error of the sample mean by:",
                    ["Decreasing standard error proportionally to 1 / sqrt(n)", "Increasing standard error linearly with n", "Leaving variance unchanged", "Eliminating population skew completely"], 0,
                    "Standard error SE = sigma / sqrt(n), so larger samples shrink sampling variability."
                )
            if variant == 9:
                return _make_q(
                    f"{tag} When evaluating categorical independence in a contingency table (Exercise #{n} in {title}), which test statistic is computed?",
                    ["Chi-Square (chi^2) statistic from observed vs expected counts", "Cosine similarity", "Spearman variance ratio", "Manhattan norm"], 0,
                    "Chi-Square compares observed cell frequencies against expected counts under independence."
                )
            return _make_q(
                f"{tag} What does a Pearson correlation r = -{round(0.61 + (n % 37) * 0.01, 2)} between features indicate?",
                ["Strong inverse linear relationship; higher X associates with lower Y", "Zero relationship whatsoever", "Guaranteed direct causation from X to Y", "Nonlinear parabolic symmetry"], 0,
                "Negative Pearson r close to -1 implies a strong inverse linear association (though not causation)."
            )

    if phase == 2:
        # NumPy, Pandas, Cleaning, Reshaping, Matplotlib, Seaborn, EDA (Weeks 14..26)
        variant = item_num % 10
        rows = ((n % 73) + 4) * 10
        cols = ((n % 31) + 3) + step
        if variant == 1:
            return _make_q(
                f"{tag} In NumPy, an array `arr = np.zeros(({rows}, {cols}))` is reshaped via `arr.reshape({rows // 2}, -1)`. What is the new shape?",
                [f"({rows // 2}, {cols * 2})", f"({rows}, {cols})", f"({rows // 2}, {cols})", f"({cols}, {rows // 2})"], 0,
                f"Total elements = {rows * cols}; dividing by {rows // 2} infers `-1` as {cols * 2} columns."
            )
        if variant == 2:
            return _make_q(
                f"{tag} When broadcasting a `({rows}, {cols})` matrix with a `(1, {cols})` column bias vector in NumPy, what occurs?",
                [f"NumPy stretches axis 0 from 1 to {rows} virtually without copying memory", "NumPy raises ValueError immediately", "Axis 1 drops down to 1 column", "Arrays are flattened to 1D automatically"], 0,
                "Dimensions of size 1 broadcast cleanly across matching trailing axes."
            )
        if variant == 3:
            return _make_q(
                f"{tag} Which Pandas expression computes total missing values in each column of DataFrame `df` ({rows} rows)?",
                ["df.isna().sum()", "df.isnull.count()", "df.dropna().mean()", "df.fillna(0).shape"], 0,
                "`df.isna()` produces booleans and `.sum()` sums column-wise True counts."
            )
        if variant == 4:
            k_top = (n % 11) + 3
            return _make_q(
                f"{tag} Using Pandas positional `.iloc`, how do you select the first {k_top} rows and last 2 columns of `df`?",
                [f"df.iloc[:{k_top}, -2:]", f"df.loc[:{k_top}, 2:]", f"df.iloc[{k_top}:, :2]", f"df.head(-{k_top})"], 0,
                f"`:{k_top}` slices positions 0..{k_top-1} and `-2:` takes the final two columns."
            )
        if variant == 5:
            return _make_q(
                f"{tag} In Pandas cleaning (Task #{n} for {title}), why prefer `df['income'].fillna(df['income'].median())` over `.mean()` when salaries are strongly right-skewed?",
                ["Median resists distortion from extreme billionaire outliers", "Mean only accepts categorical strings", "Median converts nulls to negative integers", "Mean is unsupported on float64 Series"], 0,
                "For skewed distributions, the median preserves central tendency better than the mean."
            )
        if variant == 6:
            return _make_q(
                f"{tag} When joining `orders_df` ({rows} rows) and `users_df` on `'user_id'` to keep ALL orders even if user metadata is missing, which `pd.merge` mode is correct?",
                ["how='left'", "how='inner'", "how='cross'", "how='right'"], 0,
                "A left join preserves every row from `orders_df` and fills missing user attributes with NaN."
            )
        if variant == 7:
            return _make_q(
                f"{tag} Which Pandas method transforms wide monthly columns (`Jan`, `Feb`, `Mar`) into long tidy `(month, revenue)` rows (Task #{n})?",
                ["pd.melt()", "df.transpose().dropna()", "pd.concat(axis=1)", "df.corr()"], 0,
                "`pd.melt()` unpivots wide feature columns into variable/value pairs."
            )
        if variant == 8:
            return _make_q(
                f"{tag} Which Seaborn visualization best reveals outliers, quartiles (Q1/Median/Q3), and whiskers across {(n % 31) + 3} customer segments (Chart #{n})?",
                ["sns.boxplot()", "plt.pie()", "sns.lineplot()", "plt.hist(bins=2)"], 0,
                "Boxplots cleanly compare medians, IQR spread, and Tukey outliers across groups."
            )
        if variant == 9:
            return _make_q(
                f"{tag} To compute department-wise mean salary and attach it to every employee row without shrinking DataFrame height ({rows} rows), call:",
                ["df.groupby('dept')['salary'].transform('mean')", "df.groupby('dept')['salary'].sum()", "df.pivot_table(index='dept')", "df['dept'].value_counts()"], 0,
                "`.transform()` returns a Series aligned to the original DataFrame index length."
            )
        return _make_q(
            f"{tag} Which EDA plot pairing best inspects correlations among {cols} continuous features at once?",
            ["sns.heatmap(df.corr(numeric_only=True), annot=True)", "plt.bar(df.index, 1)", "plt.pie(df.columns)", "df.to_csv('plot.csv')"], 0,
            "An annotated correlation matrix heatmap highlights strong positive/negative linear links rapidly."
        )

    if phase == 3:
        # SQL, Joins, Subqueries, CTEs, Window Functions, Star Schema, Optimization, Power BI & DAX (Weeks 27..39)
        variant = item_num % 10
        t_left = (n % 47) + 4
        t_right = (n % 37) + 3 + step
        if variant == 1:
            return _make_q(
                f"{tag} If `table_A` has {t_left} rows and `table_B` has {t_right} rows with NO matching keys, how many rows will `LEFT JOIN` return?",
                [str(t_left), str(t_left * t_right), "0", str(t_right)], 0,
                f"LEFT JOIN keeps all {t_left} left-table rows with NULLs on the right side."
            )
        if variant == 2:
            return _make_q(
                f"{tag} Compute the output row count of `table_A ({t_left} rows) CROSS JOIN table_B ({t_right} rows)`.",
                [str(t_left * t_right), str(t_left + t_right), str(max(t_left, t_right)), "1"], 0,
                f"CROSS JOIN produces Cartesian product size {t_left} x {t_right} = {t_left * t_right} rows."
            )
        if variant == 3:
            scores_list = [100, 100, 95 - (n % 4), 90 - (n % 5)]
            target_v = scores_list[-1]
            return _make_q(
                f"{tag} Applied to sorted values `{scores_list}` (Trial #{n}), what rank does `DENSE_RANK()` assign to score `{target_v}`?",
                ["3", "4", "2", "1"], 0,
                f"DENSE_RANK assigns 1, 1, 2, 3 without gaps, so {target_v} receives rank 3 (while RANK gives 4)."
            )
        if variant == 4:
            return _make_q(
                f"{tag} Why does `WHERE ROW_NUMBER() OVER (ORDER BY salary DESC) = {2 + step}` fail in PostgreSQL/SQLite?",
                ["Window functions execute after `WHERE`; filter them outside inside a CTE or subquery", "ROW_NUMBER requires GROUP BY ALL", "SQLite forbids `=` on integers", "ORDER BY cannot use DESC inside OVER()"], 0,
                "SQL logical order runs WHERE before SELECT window evaluations."
            )
        if variant == 5:
            win_days = (n % 37) + 5 + step
            return _make_q(
                f"{tag} Which window frame computes an exact {win_days}-day trailing rolling average (including today + prior {win_days - 1} rows)?",
                [f"ROWS BETWEEN {win_days - 1} PRECEDING AND CURRENT ROW", f"ROWS BETWEEN {win_days} FOLLOWING AND CURRENT ROW", "PARTITION BY ALL ROWS", "GROUP BY CURRENT ROW"], 0,
                f"`{win_days - 1} PRECEDING AND CURRENT ROW` sums {win_days} consecutive physical rows."
            )
        if variant == 6:
            return _make_q(
                f"{tag} In SQL, if column `bonus` contains `NULL`, what does `COALESCE(bonus, {(n % 59 + 1) * 100})` evaluate to?",
                [str((n % 59 + 1) * 100), "NULL", "0", "SyntaxError"], 0,
                "COALESCE returns its first non-NULL argument."
            )
        if variant == 7:
            return _make_q(
                f"{tag} In dimensional data modeling ({title} Case #{n}), which table stores numeric transaction facts like `sales_amount` and foreign keys?",
                ["Fact table (at the center of a Star Schema)", "Slowly Changing Dimension lookup string", "B-Tree temporary log", "JSON UI config"], 0,
                "Fact tables record measurable events surrounded by descriptive Dimension tables."
            )
        if variant == 8:
            return _make_q(
                f"{tag} In Power BI DAX (Metric #{n}), which function modifies filter context to compute revenue strictly for `'India'`?",
                ["CALCULATE(SUM(Sales[Revenue]), DimGeo[Country] = \"India\")", "VLOOKUP(Sales[Revenue], \"India\")", "PIVOT(DimGeo, Revenue)", "SQL_FILTER(Sales)"], 0,
                "`CALCULATE()` evaluates an expression under modified or overridden filter context."
            )
        if variant == 9:
            return _make_q(
                f"{tag} When tuning a slow SQL query on a 50M-row `orders` table (`WHERE customer_id = {100 + n}`), what prevents a full sequential table scan?",
                ["Creating a B-Tree index on `orders(customer_id)`", "Replacing SELECT columns with `SELECT *`", "Adding redundant CROSS JOINs", "Disabling primary keys"], 0,
                "B-Tree indexing drops lookup complexity from O(N) scan to O(log N) index seek."
            )
        return _make_q(
            f"{tag} Why prefer `EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)` on huge tables (Case #{n}) over `IN (...)` with nullable lists?",
            ["`EXISTS` short-circuits on the first match and handles NULLs safely without NOT IN traps", "`EXISTS` disables database locking", "`IN` ignores indexes completely", "`EXISTS` converts VARCHAR to INT"], 0,
            "Correlated `EXISTS` stops scanning once a matching row is found and avoids NULL-poisoning."
        )

    # Phase 4: ML, Feature Engineering, Regression, Classification, Metrics, Trees, Random Forest, K-Means, PCA, Big Data, Portfolio (Weeks 40..52)
    variant = item_num % 10
    if variant == 1:
        tp = 40 + (n % 53)
        fp = 10 + (n % 31) + step
        prec = round(tp / (tp + fp), 3)
        return _make_q(
            f"{tag} A binary classifier produces TP = {tp}, FP = {fp}, FN = 15, TN = 100. What is its Precision?",
            [f"{prec:.3f}", f"{tp / (tp + 15):.3f}", f"{(tp + 100) / (tp + fp + 115):.3f}", f"{fp / (tp + fp):.3f}"], 0,
            f"Precision = TP / (TP + FP) = {tp} / ({tp} + {fp}) = {prec:.3f}."
        )
    if variant == 2:
        tp = 30 + (n % 59)
        fn = 10 + (n % 37) + step
        rec = round(tp / (tp + fn), 3)
        return _make_q(
            f"{tag} Given confusion matrix TP = {tp} and FN = {fn} in a churn detector, calculate Recall (Sensitivity).",
            [f"{rec:.3f}", f"{fn / (tp + fn):.3f}", f"{tp / (tp + 20):.3f}", "0.500"], 0,
            f"Recall = TP / (TP + FN) = {tp} / ({tp} + {fn}) = {rec:.3f}."
        )
    if variant == 3:
        return _make_q(
            f"{tag} Why MUST `StandardScaler().fit(X_train)` be fitted exclusively on `X_train` before calling `.transform(X_test)` (Audit #{n})?",
            ["To prevent test-set statistics from leaking into preprocessing parameters (Data Leakage)", "Because StandardScaler rejects arrays smaller than 1000 rows", "To force categorical strings into one-hot integers", "Because X_test has no column names"], 0,
            "Fitting scalers on the full dataset leaks test distribution metrics into model training."
        )
    if variant == 4:
        p_pos = round(0.11 + (n % 37) * 0.02, 2)
        gini = round(1 - (p_pos ** 2 + (1 - p_pos) ** 2), 3)
        return _make_q(
            f"{tag} A Decision Tree node contains class proportions [{p_pos:.2f}, {1 - p_pos:.2f}]. Compute its Gini Impurity (`1 - sum(p_i^2)`).",
            [f"{gini:.3f}", f"{p_pos:.3f}", "0.000", "1.000"], 0,
            f"Gini = 1 - ({p_pos:.2f}^2 + {1 - p_pos:.2f}^2) = {gini:.3f}."
        )
    if variant == 5:
        k_cv = (n % 31) + 4 + step
        return _make_q(
            f"{tag} During {k_cv}-fold Cross-Validation for {title}, how many times is a model fitted across the folds (per hyperparameter configuration)?",
            [str(k_cv), "1", str(k_cv * 2), str(k_cv - 2)], 0,
            f"{k_cv}-fold CV holds out each of the {k_cv} folds once for validation, training {k_cv} models."
        )
    if variant == 6:
        return _make_q(
            f"{tag} How does Random Forest reduce high variance compared to a single deep Decision Tree (Case #{n})?",
            ["Bootstrap aggregating (Bagging) across random feature subsets decorrelates tree errors", "It removes all non-numeric features before training", "It trains sequential shallow trees solely on residual gradients", "It uses Ridge L2 penalties on leaf names"], 0,
            "Averaging many decorrelated bagged trees dramatically lowers variance without inflating bias."
        )
    if variant == 7:
        k_clusters = (n % 41) + 3 + step
        return _make_q(
            f"{tag} Before running K-Means Clustering (k = {k_clusters}) on `annual_income` (0–200,000) and `visit_score` (1–100), what step is mandatory?",
            ["Feature scaling (StandardScaler / MinMaxScaler) so Euclidean distances aren't dominated by income magnitude", "Applying Logit inverse transform on labels", "Sorting rows alphabetically", "Dropping the centroid assignments"], 0,
            "K-Means uses Euclidean distance, so unscaled large-magnitude columns dominate cluster formation."
        )
    if variant == 8:
        return _make_q(
            f"{tag} When compressing {(n % 43) + 15 + step} correlated features via PCA while preserving >= 95% total variance, how do you pick component count?",
            ["Inspect the cumulative explained variance ratio (scree plot) up to >= 0.95", "Keep only components with negative eigenvalues", "Set n_components equal to target y values", "Select the two smallest variance components"], 0,
            "Summing `pca.explained_variance_ratio_` identifies the minimum orthogonal PCs retaining 95% variance."
        )
    if variant == 9:
        return _make_q(
            f"{tag} In Big Data / Spark ML architectures (Scenario #{n}: {title}), what triggers actual Spark execution across lazy transformations (`filter`, `select`)?",
            ["An Action such as `.collect()`, `.count()`, or `.write()`", "Calling `.map()`", "Importing `pyspark.sql`", "Renaming a column alias"], 0,
            "Spark builds a logical DAG for transformations and executes only when an Action requests output."
        )
    return _make_q(
        f"{tag} When presenting a {title} ML solution in a technical interview (Prompt #{n}), what error metric pair best justifies a regression model's business accuracy?",
        ["RMSE (same units as target, penalizes large misses) alongside R-squared (variance explained)", "ROC-AUC and Confusion Matrix", "Silhouette Score and Elbow inertia", "Chi-Square p-value only"], 0,
        "RMSE communicates physical unit error magnitude while R² shows explained target variance."
    )
