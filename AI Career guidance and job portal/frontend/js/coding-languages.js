const normalizedPythonProblems = codingProblems.map((problem) => ({
    ...problem,
    language: "python",
    year: 1,
    inputFormat: problem.inputFormat || "Read the values using the sample input format shown.",
    outputFormat: problem.outputFormat || "Print the requested result in the format shown in the example.",
    constraints: problem.constraints || ["Follow the input format shown in the example.", "Use an algorithm that fits the problem size."],
    hint: problem.hint || "Break the task into smaller steps, then test your approach with the sample input.",
    testCases: Array.isArray(problem.testCases) && problem.testCases.length
        ? problem.testCases
        : [{ input: problem.sampleInput || "", expected: problem.sampleOutput || "" }]
}));

const javaProblems = normalizedPythonProblems.map((problem) => ({
    ...problem,
    language: "java",
    year: 2,
    solution: "",
    constraints: problem.constraints || ["Read input in the format shown in the example.", "Print only the requested result."],
    hint: (problem.hint || "Identify the input structure, choose an algorithm that fits the constraints, and verify the sample by hand.")
        .replace(/\bdictionary\b/gi, "HashMap")
        .replace(/\bset\b/gi, "HashSet")
        .replace(/\bdeque\b/gi, "ArrayDeque")
        .replace(/\bheap\b/gi, "PriorityQueue"),
    inputFormat: "Read the values from standard input using the sample format shown. Print only the requested result.",
    outputFormat: "Print the result in the exact format shown in the example.",
    starterCode: `import java.io.BufferedReader;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String input = reader.lines().collect(java.util.stream.Collectors.joining("\\n"));

        // Parse the sample input, solve the problem, and print the result.
    }
}`,
    testCases: [{
        input: problem.sampleInput || "",
        expected: String(problem.sampleOutput || "").replace(/\bTrue\b/g, "true").replace(/\bFalse\b/g, "false")
    }]
}));

const SQL_SETUP_A = `
CREATE TABLE employees(id INTEGER, name TEXT, department TEXT, salary INTEGER, manager_id INTEGER, hire_year INTEGER);
CREATE TABLE departments(id INTEGER, name TEXT);
CREATE TABLE customers(id INTEGER, name TEXT, city TEXT);
CREATE TABLE orders(id INTEGER, customer_id INTEGER, amount INTEGER, status TEXT);
INSERT INTO departments VALUES (1,'Engineering'),(2,'Design'),(3,'Sales'),(4,'HR');
INSERT INTO employees VALUES (1,'Ada','Engineering',90000,NULL,2020),(2,'Ben','Engineering',80000,1,2021),(3,'Cia','Design',70000,1,2019),(4,'Dev','Sales',60000,NULL,2018),(5,'Eli','Sales',65000,4,2022),(6,'Fay','HR',50000,NULL,2023),(7,'Gus','Engineering',95000,1,2017),(8,'Han','Design',62000,3,2020);
INSERT INTO customers VALUES (1,'Ira','Chennai'),(2,'Jay','Pune'),(3,'Kai','Chennai'),(4,'Lia','Mumbai');
INSERT INTO orders VALUES (1,1,120,'paid'),(2,2,80,'pending'),(3,1,55,'paid'),(4,3,200,'paid'),(5,2,35,'cancelled'),(6,4,150,'pending');
`;

const SQL_SETUP_B = `
CREATE TABLE employees(id INTEGER, name TEXT, department TEXT, salary INTEGER, manager_id INTEGER, hire_year INTEGER);
CREATE TABLE departments(id INTEGER, name TEXT);
CREATE TABLE customers(id INTEGER, name TEXT, city TEXT);
CREATE TABLE orders(id INTEGER, customer_id INTEGER, amount INTEGER, status TEXT);
INSERT INTO departments VALUES (1,'Engineering'),(2,'Design'),(3,'Sales'),(4,'HR');
INSERT INTO employees VALUES (1,'Mia','HR',54000,NULL,2021),(2,'Noah','Sales',72000,NULL,2019),(3,'Omar','Engineering',88000,2,2022),(4,'Pia','Design',66000,NULL,2020),(5,'Quin','Engineering',99000,2,2017),(6,'Ravi','Sales',61000,2,2023);
INSERT INTO customers VALUES (1,'Sara','Delhi'),(2,'Taj','Pune'),(3,'Uma','Delhi');
INSERT INTO orders VALUES (1,1,90,'paid'),(2,2,140,'paid'),(3,2,40,'cancelled'),(4,3,210,'pending');
`;

const sqlGroups = [
    {
        topic: "SELECT Basics",
        tasks: [
            ["List Employee Names", "Return every employee name in alphabetical order.", "SELECT name FROM employees ORDER BY name;", "Select the requested column and apply a stable sort."],
            ["Show Names and Salaries", "Return each employee name and salary, ordered by employee id.", "SELECT name, salary FROM employees ORDER BY id;", "Choose only the requested columns."],
            ["List Departments", "Return each distinct department name alphabetically.", "SELECT DISTINCT department FROM employees ORDER BY department;", "Use DISTINCT to remove repeated values."],
            ["Employee Directory", "Return employee id, name, and department in id order.", "SELECT id, name, department FROM employees ORDER BY id;", "Select columns in the requested order."],
            ["Salary Board", "Return all salary values from highest to lowest.", "SELECT salary FROM employees ORDER BY salary DESC;", "Sort numeric values in descending order."],
            ["Newest Hire Year", "Return the distinct hire years from newest to oldest.", "SELECT DISTINCT hire_year FROM employees ORDER BY hire_year DESC;", "Combine DISTINCT with descending order."],
            ["Customer Cities", "Return the unique customer cities alphabetically.", "SELECT DISTINCT city FROM customers ORDER BY city;", "Project the city column and remove duplicates."],
            ["Order Status List", "Return the unique order statuses alphabetically.", "SELECT DISTINCT status FROM orders ORDER BY status;", "A status column can be summarized with DISTINCT."],
            ["Department Roster", "Return department and employee name, sorted by department then name.", "SELECT department, name FROM employees ORDER BY department, name;", "Use multiple sort keys for a grouped roster."],
            ["Order Amounts", "Return order ids and amounts from largest amount to smallest.", "SELECT id, amount FROM orders ORDER BY amount DESC, id;", "Add a tie-breaker to make ordering deterministic."]
        ]
    },
    {
        topic: "Filtering",
        tasks: [
            ["Engineering Team", "Return the names of employees in Engineering, alphabetically.", "SELECT name FROM employees WHERE department = 'Engineering' ORDER BY name;", "Filter with WHERE before sorting."],
            ["High Earners", "Return names and salaries for employees earning at least 80000.", "SELECT name, salary FROM employees WHERE salary >= 80000 ORDER BY salary DESC;", "Use a numeric comparison in the WHERE clause."],
            ["Unassigned Managers", "Find employees who do not have a manager.", "SELECT name FROM employees WHERE manager_id IS NULL ORDER BY name;", "Use IS NULL rather than equality with NULL."],
            ["Recent Employees", "Return employees hired in 2021 or later.", "SELECT name, hire_year FROM employees WHERE hire_year >= 2021 ORDER BY hire_year, name;", "Compare the hire year with the requested boundary."],
            ["Design Salary Band", "Find Design employees earning less than 70000.", "SELECT name, salary FROM employees WHERE department = 'Design' AND salary < 70000 ORDER BY name;", "Combine conditions with AND."],
            ["Paid Orders", "Return paid order ids and amounts from largest to smallest.", "SELECT id, amount FROM orders WHERE status = 'paid' ORDER BY amount DESC;", "Filter the status before ordering the result."],
            ["Pune Customers", "List customers who live in Pune.", "SELECT name FROM customers WHERE city = 'Pune' ORDER BY name;", "Match the city value exactly."],
            ["Salary Range", "Find employees whose salary is between 60000 and 80000 inclusive.", "SELECT name, salary FROM employees WHERE salary BETWEEN 60000 AND 80000 ORDER BY salary;", "BETWEEN includes both endpoints."],
            ["Names Beginning with A", "Find employees whose names begin with A.", "SELECT name FROM employees WHERE name LIKE 'A%' ORDER BY name;", "LIKE with a trailing percent matches a prefix."],
            ["Non-cancelled Orders", "Return all orders that are not cancelled.", "SELECT id, status FROM orders WHERE status <> 'cancelled' ORDER BY id;", "Use the not-equal comparison operator."]
        ]
    },
    {
        topic: "Sorting and Pagination",
        tasks: [
            ["Top Paid Employees", "Return the three highest-paid employees.", "SELECT name, salary FROM employees ORDER BY salary DESC, id LIMIT 3;", "Sort descending and limit the number of rows."],
            ["Lowest Salaries", "Return the two lowest salary values.", "SELECT salary FROM employees ORDER BY salary, id LIMIT 2;", "Ascending order places the smallest values first."],
            ["Second Page of Employees", "Return employees 4 through 6 in id order.", "SELECT id, name FROM employees ORDER BY id LIMIT 3 OFFSET 3;", "Use LIMIT with OFFSET for pages."],
            ["Latest Three Hires", "Return the three most recently hired employees.", "SELECT name, hire_year FROM employees ORDER BY hire_year DESC, id LIMIT 3;", "Sort by hire year and use id to break ties."],
            ["Middle Salaries", "Return the third and fourth salary values in ascending order.", "SELECT salary FROM employees ORDER BY salary, id LIMIT 2 OFFSET 2;", "Offset past the first two rows before limiting."],
            ["Largest Orders", "Return the two largest orders, with id as the tie-breaker.", "SELECT id, amount FROM orders ORDER BY amount DESC, id LIMIT 2;", "Order by amount and then id."],
            ["First Customer Page", "Return the first two customers by id.", "SELECT id, name FROM customers ORDER BY id LIMIT 2;", "Apply a deterministic order before LIMIT."],
            ["Reverse Name Directory", "Return employee names in reverse alphabetical order.", "SELECT name FROM employees ORDER BY name DESC;", "Use DESC for reverse alphabetical order."],
            ["Third Customer", "Return the customer on the second page when one row is shown per page.", "SELECT name FROM customers ORDER BY id LIMIT 1 OFFSET 1;", "A page of size one uses an offset of one for page two."],
            ["Newest Order First", "Return all orders from highest id to lowest id.", "SELECT id, status FROM orders ORDER BY id DESC;", "Sort by the id in descending order."]
        ]
    },
    {
        topic: "Aggregate Functions",
        tasks: [
            ["Employee Count", "Count how many employees are in the practice table.", "SELECT COUNT(*) FROM employees;", "COUNT(*) counts every row."],
            ["Total Payroll", "Calculate the sum of all employee salaries.", "SELECT SUM(salary) FROM employees;", "Use SUM for a numeric total."],
            ["Average Salary", "Return the average employee salary rounded to two decimal places.", "SELECT ROUND(AVG(salary), 2) FROM employees;", "AVG computes the mean; ROUND controls precision."],
            ["Highest Salary", "Find the single highest salary.", "SELECT MAX(salary) FROM employees;", "MAX returns the greatest value."],
            ["Lowest Salary", "Find the single lowest salary.", "SELECT MIN(salary) FROM employees;", "MIN returns the smallest value."],
            ["Paid Revenue", "Sum the amounts for paid orders only.", "SELECT SUM(amount) FROM orders WHERE status = 'paid';", "Filter first, then aggregate the remaining rows."],
            ["Average Order Value", "Return the average amount across all orders.", "SELECT ROUND(AVG(amount), 2) FROM orders;", "Aggregate the amount column with AVG."],
            ["Customer Count", "Count all customers in the practice table.", "SELECT COUNT(*) FROM customers;", "COUNT(*) includes every row."],
            ["Distinct Department Count", "Count the number of distinct employee departments.", "SELECT COUNT(DISTINCT department) FROM employees;", "COUNT can operate on distinct values."],
            ["Largest Paid Order", "Return the highest amount among paid orders.", "SELECT MAX(amount) FROM orders WHERE status = 'paid';", "Combine a filter with MAX."]
        ]
    },
    {
        topic: "GROUP BY",
        tasks: [
            ["Employees per Department", "Return each department and its employee count.", "SELECT department, COUNT(*) FROM employees GROUP BY department ORDER BY department;", "Group rows by department before counting."],
            ["Payroll by Department", "Return each department and its total salary.", "SELECT department, SUM(salary) FROM employees GROUP BY department ORDER BY department;", "Use SUM within each department group."],
            ["Average by Department", "Return average salary per department, highest average first.", "SELECT department, ROUND(AVG(salary), 2) FROM employees GROUP BY department ORDER BY AVG(salary) DESC;", "Group by department and sort by the aggregate."],
            ["Orders by Status", "Count orders in each status.", "SELECT status, COUNT(*) FROM orders GROUP BY status ORDER BY status;", "Group orders by their status."],
            ["Revenue by Status", "Return total order amount for each status.", "SELECT status, SUM(amount) FROM orders GROUP BY status ORDER BY status;", "Aggregate order amounts in each status group."],
            ["Departments Above 65000 Average", "Show departments with average salary greater than 65000.", "SELECT department, ROUND(AVG(salary), 2) FROM employees GROUP BY department HAVING AVG(salary) > 65000 ORDER BY department;", "Use HAVING to filter aggregate groups."],
            ["Departments with Multiple Staff", "Return departments with at least two employees.", "SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) >= 2 ORDER BY department;", "HAVING filters groups after aggregation."],
            ["Customers with Orders", "Return customer ids and order counts for customers with orders.", "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id ORDER BY customer_id;", "Group orders by customer id."],
            ["Maximum Order per Status", "Return the highest order amount in each status.", "SELECT status, MAX(amount) FROM orders GROUP BY status ORDER BY status;", "Use MAX for each status group."],
            ["Minimum Salary by Department", "Return the lowest salary in each department.", "SELECT department, MIN(salary) FROM employees GROUP BY department ORDER BY department;", "Group by department and select MIN salary."]
        ]
    },
    {
        topic: "Joins",
        tasks: [
            ["Employee Department Names", "Join employees to departments and return each employee with the department name.", "SELECT e.name, d.name FROM employees e JOIN departments d ON d.name = e.department ORDER BY e.id;", "Join the department text to the matching department row."],
            ["Customers and Orders", "Return customer names with their order ids.", "SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id ORDER BY o.id;", "Match each order customer_id to the customer id."],
            ["Order Totals by Customer", "Return each customer name and total order amount, including customers without orders.", "SELECT c.name, COALESCE(SUM(o.amount), 0) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id ORDER BY c.id;", "Use LEFT JOIN to keep customers without matching orders."],
            ["Paid Orders with Cities", "Return the customer city and amount for paid orders.", "SELECT c.city, o.amount FROM customers c JOIN orders o ON o.customer_id = c.id WHERE o.status = 'paid' ORDER BY o.id;", "Join orders to customers, then filter paid rows."],
            ["Department Staff Roster", "Return department names and employee names, including empty departments.", "SELECT d.name, e.name FROM departments d LEFT JOIN employees e ON e.department = d.name ORDER BY d.id, e.name;", "Start from departments and left join employees."],
            ["Customers with No Orders", "Find customers who have no matching order.", "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL ORDER BY c.name;", "A left join with a NULL right-side id identifies unmatched rows."],
            ["Manager and Report", "Return each employee and the name of their manager when present.", "SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON m.id = e.manager_id ORDER BY e.id;", "Join the employees table to itself using manager_id."],
            ["Engineering Payroll Roster", "Return names and department names for Engineering employees.", "SELECT e.name, d.name FROM employees e JOIN departments d ON d.name = e.department WHERE d.name = 'Engineering' ORDER BY e.name;", "Use a join and filter the department."],
            ["Order Customer City", "Return each order id and the city of its customer.", "SELECT o.id, c.city FROM orders o JOIN customers c ON c.id = o.customer_id ORDER BY o.id;", "Join orders to customers by customer id."],
            ["All Customers and Paid Amount", "Return every customer and their paid-order total, or zero.", "SELECT c.name, COALESCE(SUM(CASE WHEN o.status = 'paid' THEN o.amount END), 0) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id ORDER BY c.id;", "Use a conditional aggregate with a left join."]
        ]
    },
    {
        topic: "Subqueries",
        tasks: [
            ["Above Average Earners", "Return employees earning more than the overall average salary.", "SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees) ORDER BY salary DESC;", "Compare each salary to a scalar average subquery."],
            ["Top Salary Employee", "Return the employee or employees earning the maximum salary.", "SELECT name FROM employees WHERE salary = (SELECT MAX(salary) FROM employees) ORDER BY name;", "Use a scalar MAX subquery so ties are preserved."],
            ["Above Department Average", "Return employees whose salary is above their department average.", "SELECT e.name, e.department, e.salary FROM employees e WHERE e.salary > (SELECT AVG(x.salary) FROM employees x WHERE x.department = e.department) ORDER BY e.department, e.salary DESC;", "Correlate the subquery with the current department."],
            ["Departments with Staff", "Return departments that have at least one employee.", "SELECT name FROM departments d WHERE EXISTS (SELECT 1 FROM employees e WHERE e.department = d.name) ORDER BY name;", "EXISTS checks for a matching employee."],
            ["Customers with Paid Orders", "Return customers who have at least one paid order.", "SELECT name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'paid') ORDER BY name;", "Use a correlated EXISTS subquery."],
            ["Below Maximum Salary", "Return employees who earn less than the highest salary.", "SELECT name, salary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees) ORDER BY salary DESC;", "Compare each row against a scalar maximum."],
            ["Orders Above Average", "Return orders larger than the average order amount.", "SELECT id, amount FROM orders WHERE amount > (SELECT AVG(amount) FROM orders) ORDER BY amount DESC;", "Use AVG in a scalar subquery."],
            ["Customers without Paid Orders", "Return customers with no paid orders.", "SELECT name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'paid') ORDER BY name;", "NOT EXISTS finds records without a qualifying match."],
            ["Second Highest Salary", "Return the second distinct highest salary.", "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);", "Find the maximum salary below the overall maximum."],
            ["Engineering Salary Comparison", "Return employees earning more than the average Engineering salary.", "SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees WHERE department = 'Engineering') ORDER BY salary DESC;", "Compare rows to a filtered aggregate subquery."]
        ]
    },
    {
        topic: "String and Date Functions",
        tasks: [
            ["Uppercase Employee Names", "Return employee names in uppercase.", "SELECT UPPER(name) FROM employees ORDER BY id;", "Apply UPPER to each name."],
            ["Name Lengths", "Return each name and its character count.", "SELECT name, LENGTH(name) FROM employees ORDER BY id;", "LENGTH returns the string length in SQLite."],
            ["First Name Initials", "Return the first character of every employee name.", "SELECT SUBSTR(name, 1, 1) FROM employees ORDER BY id;", "SUBSTR uses a one-based start position."],
            ["Names Containing A", "Find employee names containing the letter a, case-insensitively.", "SELECT name FROM employees WHERE LOWER(name) LIKE '%a%' ORDER BY name;", "Normalize case and use a contains pattern."],
            ["Hire Year Labels", "Return each employee name with the text label Hire Year followed by the year.", "SELECT name || ' - ' || hire_year FROM employees ORDER BY id;", "Use the SQLite concatenation operator ||."],
            ["Orders Rounded to Tens", "Return order ids and amounts rounded to the nearest ten.", "SELECT id, CAST((amount + 5) / 10 AS INTEGER) * 10 FROM orders ORDER BY id;", "Add five, divide by ten, and multiply by ten to round integer amounts."],
            ["Years Since 2025", "Return each employee name and years since their hire year, using 2025 as the reference year.", "SELECT name, 2025 - hire_year FROM employees ORDER BY id;", "Subtract the stored hire year from the fixed reference year."],
            ["Names with at Least Four Letters", "Return names whose length is at least four characters.", "SELECT name FROM employees WHERE LENGTH(name) >= 4 ORDER BY name;", "Filter using LENGTH."],
            ["Trimmed Customer Names", "Return customer names with surrounding spaces removed.", "SELECT TRIM(name) FROM customers ORDER BY id;", "TRIM removes surrounding whitespace."],
            ["Status Text Length", "Return each order status and its character count.", "SELECT DISTINCT status, LENGTH(status) FROM orders ORDER BY status;", "Combine DISTINCT with LENGTH."]
        ]
    },
    {
        topic: "Conditional and Window Queries",
        tasks: [
            ["Salary Bands", "Label salaries as High (80000+), Mid (60000+), or Entry.", "SELECT name, CASE WHEN salary >= 80000 THEN 'High' WHEN salary >= 60000 THEN 'Mid' ELSE 'Entry' END FROM employees ORDER BY id;", "Use ordered CASE conditions from highest threshold to lowest."],
            ["Order Status Labels", "Label paid orders as Complete and all others as Open.", "SELECT id, CASE WHEN status = 'paid' THEN 'Complete' ELSE 'Open' END FROM orders ORDER BY id;", "CASE can map values to readable labels."],
            ["Department Salary Rank", "Rank employees by salary within each department, highest first.", "SELECT name, department, RANK() OVER (PARTITION BY department ORDER BY salary DESC) FROM employees ORDER BY department, salary DESC;", "Partition the rank by department."],
            ["Overall Salary Row Number", "Number employees from highest salary to lowest, breaking ties by id.", "SELECT name, ROW_NUMBER() OVER (ORDER BY salary DESC, id) FROM employees ORDER BY salary DESC, id;", "ROW_NUMBER creates a unique sequence."],
            ["Running Order Total", "Return order id and running total ordered by id.", "SELECT id, SUM(amount) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM orders ORDER BY id;", "Use a window SUM with an explicit running frame."],
            ["Previous Order Amount", "Return each order id and the previous order amount by id.", "SELECT id, LAG(amount) OVER (ORDER BY id) FROM orders ORDER BY id;", "LAG reads a value from the previous row."],
            ["Department Salary Position", "Return each employee name and dense salary rank within their department.", "SELECT name, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) FROM employees ORDER BY department, salary DESC;", "DENSE_RANK does not skip ranks after ties."],
            ["Order Value Status", "Label orders of 100 or more as Large and the rest as Small.", "SELECT id, CASE WHEN amount >= 100 THEN 'Large' ELSE 'Small' END FROM orders ORDER BY id;", "Use CASE to classify each row."],
            ["Department Salary Difference", "Return employee name and difference from the department average.", "SELECT name, salary - AVG(salary) OVER (PARTITION BY department) FROM employees ORDER BY id;", "A window average retains one result per employee."],
            ["Next Order Amount", "Return each order id and the next order amount by id.", "SELECT id, LEAD(amount) OVER (ORDER BY id) FROM orders ORDER BY id;", "LEAD reads a value from the following row."]
        ]
    },
    {
        topic: "CTEs and Analytics",
        tasks: [
            ["CTE Employee Directory", "Use a CTE to list Engineering employees by salary descending.", "WITH engineering AS (SELECT name, salary FROM employees WHERE department = 'Engineering') SELECT name, salary FROM engineering ORDER BY salary DESC;", "Define the filtered result in a WITH clause."],
            ["CTE Department Totals", "Use a CTE to calculate total salary for each department.", "WITH totals AS (SELECT department, SUM(salary) AS payroll FROM employees GROUP BY department) SELECT department, payroll FROM totals ORDER BY department;", "Aggregate inside the CTE and select from it."],
            ["CTE Paid Revenue", "Use a CTE to total paid order revenue.", "WITH paid AS (SELECT amount FROM orders WHERE status = 'paid') SELECT SUM(amount) FROM paid;", "Filter rows in the CTE before aggregating."],
            ["CTE High Earners", "Use a CTE to find employees earning at least 80000.", "WITH high_earners AS (SELECT name, salary FROM employees WHERE salary >= 80000) SELECT name, salary FROM high_earners ORDER BY salary DESC;", "Keep the filter in a named CTE."],
            ["CTE Customer Spending", "Use a CTE to calculate each customer's total order amount.", "WITH spending AS (SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id) SELECT c.name, COALESCE(s.total, 0) FROM customers c LEFT JOIN spending s ON s.customer_id = c.id ORDER BY c.id;", "Aggregate orders first, then join the summary to customers."],
            ["CTE Department Counts", "Use a CTE to count employees by department and return departments with more than one employee.", "WITH counts AS (SELECT department, COUNT(*) AS staff FROM employees GROUP BY department) SELECT department, staff FROM counts WHERE staff > 1 ORDER BY department;", "Filter the CTE result after grouping."],
            ["CTE Latest Hires", "Use a CTE to identify employees hired in or after 2021.", "WITH recent AS (SELECT name, hire_year FROM employees WHERE hire_year >= 2021) SELECT name, hire_year FROM recent ORDER BY hire_year, name;", "Create a reusable filtered row set."],
            ["CTE Order Status Summary", "Use a CTE to count orders by status.", "WITH status_counts AS (SELECT status, COUNT(*) AS total FROM orders GROUP BY status) SELECT status, total FROM status_counts ORDER BY status;", "Group in the CTE and select the resulting totals."],
            ["CTE Average Salary Filter", "Use a CTE to compute department averages and return those above 65000.", "WITH averages AS (SELECT department, AVG(salary) AS avg_salary FROM employees GROUP BY department) SELECT department, ROUND(avg_salary, 2) FROM averages WHERE avg_salary > 65000 ORDER BY department;", "Use a CTE to separate aggregation from filtering."],
            ["CTE Order Ranking", "Use a CTE with a window function to return the two largest orders.", "WITH ranked AS (SELECT id, amount, ROW_NUMBER() OVER (ORDER BY amount DESC, id) AS position FROM orders) SELECT id, amount FROM ranked WHERE position <= 2 ORDER BY position;", "Rank rows in the CTE and filter by the generated position."]
        ]
    }
];

const SQL_SAMPLE_INPUT = "Practice database: employees, departments, customers, and orders. Test data is varied by the judge.";
const sqlProblems = sqlGroups.flatMap((group, groupIndex) => group.tasks.map((task, taskIndex) => {
    const id = groupIndex * 10 + taskIndex + 1;
    const difficulty = id <= 34 ? "Easy" : id <= 86 ? "Medium" : "Hard";
    const query = task[2];
    return {
        id,
        language: "sql",
        year: 2,
        title: task[0],
        category: group.topic,
        difficulty,
        xp: difficulty === "Easy" ? 20 : difficulty === "Medium" ? 50 : 100,
        description: task[1],
        inputFormat: "Use the provided SQLite practice tables. No input is read from stdin.",
        outputFormat: "Return the requested columns and rows. Row order matters when the problem asks for sorting.",
        constraints: ["Use a read-only SELECT or WITH query.", "Use SQLite-compatible SQL.", "Return only the requested columns."],
        sampleInput: SQL_SAMPLE_INPUT,
        sampleOutput: "The result rows are checked against both practice datasets.",
        hint: task[3],
        starterCode: "-- Write one SELECT or WITH query.\n",
        testCases: [
            { input: SQL_SETUP_A, expected: "", referenceQuery: query, displayInput: "Practice dataset A" },
            { input: SQL_SETUP_B, expected: "", referenceQuery: query, displayInput: "Practice dataset B" }
        ]
    };
}));

const cProblemsBank = Array.isArray(window.cProblems) ? window.cProblems : [];

window.javaProblems = javaProblems;
window.sqlProblems = sqlProblems;
window.cProblems = cProblemsBank;
window.practiceBanks = {
    python: normalizedPythonProblems,
    java: javaProblems,
    sql: sqlProblems,
    c: cProblemsBank
};
