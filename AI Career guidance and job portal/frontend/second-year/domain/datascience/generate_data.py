# -*- coding: utf-8 -*-
"""
Master data builder for Data Science & Data Analytics Domain.
Generates comprehensive datascience-data.js with curriculum, 52 weekly tests,
12 monthly tests, SQL interactive sandbox challenges with schema data,
aptitude questions, technical interview questions, projects, and resources.
"""
import os
import json
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ds_content_factory import build_100_sql_problems, generate_unique_tests_and_months

output_dir = r"c:\Users\vinok\OneDrive\Desktop\AI Career guidance and job portal final correct version\AI Career guidance and job portal\frontend\second-year\domain\datascience"
os.makedirs(output_dir, exist_ok=True)
data_file_path = os.path.join(output_dir, "datascience-data.js")

# 1. CURRICULUM WEEKS 1 - 52
curriculum = []

phases = [
    {"phase": 1, "name": "Python for Data Science & Applied Statistics", "weeks": range(1, 14)},
    {"phase": 2, "name": "Data Wrangling, Cleaning, EDA & Visualization", "weeks": range(14, 27)},
    {"phase": 3, "name": "Relational Databases, Advanced SQL & Business Intelligence", "weeks": range(27, 40)},
    {"phase": 4, "name": "Machine Learning Foundations, Predictive Analytics & Projects", "weeks": range(40, 53)}
]

week_metadata = {
    1: ("Python Data Science Setup & Core Syntax", "Variables, Data Types, Conditionals, Loops, Jupyter Notebook environment.", "Python Basics", "https://docs.python.org/3/tutorial/"),
    2: ("Advanced Data Structures & Comprehensions", "Lists, Tuples, Dictionaries, Sets, List/Dict/Set comprehensions.", "Python Data Structures", "https://realpython.com/list-comprehension-python/"),
    3: ("Functional Programming: Lambdas, Map, Filter & Generators", "First-class functions, anonymous functions, generators, memory-efficient data streaming.", "Functional Python", "https://realpython.com/python-functional-programming/"),
    4: ("Object-Oriented Programming (OOP) for Data Pipelines", "Classes, Objects, Inheritance, Encapsulation, Custom Data Transformer classes.", "OOP in Python", "https://realpython.com/python3-object-oriented-programming/"),
    5: ("File Handling, JSON, CSV & Exception Handling", "Reading/writing CSV, JSON APIs, error logging, try-except-finally blocks.", "File I/O & Exceptions", "https://docs.python.org/3/tutorial/errors.html"),
    6: ("Descriptive Statistics & Measures of Central Tendency", "Mean, Median, Mode, Variance, Standard Deviation, Skewness, Kurtosis, IQR.", "Descriptive Stats", "https://www.khanacademy.org/math/statistics-probability"),
    7: ("Probability Fundamentals & Bayes' Theorem", "Independent events, conditional probability, Bayes' Rule, prior and posterior probability.", "Probability Theory", "https://www.statlect.com/probability-theory/"),
    8: ("Probability Distributions & Central Limit Theorem (CLT)", "Normal, Binomial, Poisson, Uniform distributions, Z-scores, Central Limit Theorem.", "Distributions & CLT", "https://seeing-theory.brown.edu/probability-distributions/index.html"),
    9: ("Inferential Statistics & Hypothesis Testing", "Null vs Alternative hypothesis, Alpha level, P-values, Type I/II errors, One-sample & Two-sample T-Tests.", "Hypothesis Testing", "https://www.statology.org/hypothesis-testing/"),
    10: ("ANOVA & Chi-Square Tests of Independence", "One-way ANOVA, F-statistic, Chi-square test for categorical independence, Contingency tables.", "ANOVA & Chi-Square", "https://openstax.org/books/introductory-statistics/pages/13-introduction"),
    11: ("Correlation & Covariance Analysis", "Pearson correlation, Spearman rank correlation, Covariance matrix, Multicollinearity detection.", "Correlation Analysis", "https://realpython.com/numpy-scipy-pandas-correlation-python/"),
    12: ("Linear Algebra Essentials for Data Science", "Vectors, Matrices, Dot Products, Matrix Inversion, Eigenvalues & Eigenvectors.", "Linear Algebra", "https://www.khanacademy.org/math/linear-algebra"),
    13: ("Phase 1 Capstone: Statistical Analysis & Probability Project", "End-to-end Python statistical analysis report on empirical datasets, summarizing distributions and hypothesis tests.", "Capstone Review", "https://github.com/jakevdp/PythonDataScienceHandbook"),
    
    14: ("NumPy Foundations: Ndarrays & Vectorization", "N-dimensional arrays, vectorized computations, indexing, slicing, memory layout.", "NumPy Fundamentals", "https://numpy.org/doc/stable/user/quickstart.html"),
    15: ("Advanced NumPy: Broadcasting & Mathematical Operations", "Broadcasting rules, linear algebra in NumPy, random sampling, boolean masking.", "Advanced NumPy", "https://numpy.org/doc/stable/user/basics.broadcasting.html"),
    16: ("Pandas Essentials: Series & DataFrames", "Creating DataFrames, indexing, data inspection methods (head, info, describe, dtypes).", "Pandas Basics", "https://pandas.pydata.org/docs/user_guide/10min.html"),
    17: ("Data Selection, Filtering & Indexing in Pandas", "loc vs iloc, boolean indexing, query() method, multi-index fundamentals.", "Pandas Indexing", "https://pandas.pydata.org/docs/user_guide/indexing.html"),
    18: ("Data Cleaning: Handling Missing Values & Outliers", "isna(), fillna(), dropna(), interpolation, IQR method, Z-score outlier filtering.", "Data Cleaning", "https://realpython.com/python-data-cleaning-numpy-pandas/"),
    19: ("Data Transformation: String & Datetime Processing", "Vectorized string methods (.str), pd.to_datetime, time resampling, categorical encodings.", "Data Transformation", "https://pandas.pydata.org/docs/user_guide/timeseries.html"),
    20: ("Aggregation & GroupBy Operations", "groupby(), agg(), transform(), filter(), rolling calculations, custom aggregate functions.", "GroupBy & Aggregations", "https://pandas.pydata.org/docs/user_guide/groupby.html"),
    21: ("Combining Datasets: Merge, Join & Concatenate", "Inner, left, right, outer joins in Pandas, pd.merge, pd.concat, join validation.", "Pandas Merges", "https://pandas.pydata.org/docs/user_guide/merging.html"),
    22: ("Reshaping Data: Pivot Tables, Melt & Crosstabs", "pivot_table(), melt(), stack(), unstack(), pd.crosstab() for multi-dimensional analysis.", "Data Reshaping", "https://pandas.pydata.org/docs/user_guide/reshaping.html"),
    23: ("Data Visualization with Matplotlib", "Figure & Axes architecture, line plots, bar charts, scatter plots, subplots, annotations.", "Matplotlib", "https://matplotlib.org/stable/tutorials/index.html"),
    24: ("Statistical Visualizations with Seaborn", "Distribution plots (histplot, kdeplot), categorical plots (boxplot, violinplot), pairplots, heatmaps.", "Seaborn", "https://seaborn.pydata.org/tutorial.html"),
    25: ("Comprehensive Exploratory Data Analysis (EDA) Workflow", "Formulating questions, univariate, bivariate, and multivariate analysis, feature relationships.", "EDA Workflow", "https://www.kaggle.com/learn/data-visualization"),
    26: ("Phase 2 Capstone: Real-World EDA Portfolio Project", "Full Exploratory Analysis on Titanic & Housing datasets with visual storytelling and statistical insights.", "EDA Capstone", "https://www.kaggle.com/code/ash316/eda-to-prediction-dietanic"),
    
    27: ("Relational Databases & SQL Syntax Basics", "RDBMS principles, tables, primary/foreign keys, SELECT, WHERE, ORDER BY, LIMIT.", "SQL Fundamentals", "https://www.w3schools.com/sql/"),
    28: ("SQL Filtering, Pattern Matching & NULL Handling", "LIKE, IN, BETWEEN, AND/OR/NOT, IS NULL, COALESCE(), CASE WHEN conditional logic.", "SQL Filtering", "https://mode.com/sql-tutorial/sql-where-clause/"),
    29: ("SQL Aggregations & Grouping", "COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING clause, aggregate filtering.", "SQL Aggregations", "https://mode.com/sql-tutorial/sql-aggregate-functions/"),
    30: ("Relational Joins in SQL", "INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, multi-table joins.", "SQL Joins", "https://mode.com/sql-tutorial/sql-joins/"),
    31: ("Subqueries & Correlated Subqueries", "Scalar subqueries, multi-row subqueries (IN, ANY, ALL), correlated subqueries in WHERE & SELECT.", "SQL Subqueries", "https://mode.com/sql-tutorial/sql-subqueries/"),
    32: ("Common Table Expressions (CTEs) & Recursive Queries", "WITH clauses, readability improvement, modular queries, multi-CTE pipelines.", "SQL CTEs", "https://learnsql.com/blog/what-is-common-table-expression/"),
    33: ("SQL Window Functions I: Ranking & Partitioning", "OVER(), PARTITION BY, ORDER BY, ROW_NUMBER(), RANK(), DENSE_RANK(), NTILE().", "Window Functions I", "https://mode.com/sql-tutorial/sql-window-functions/"),
    34: ("SQL Window Functions II: Value Functions & Running Totals", "LAG(), LEAD(), FIRST_VALUE(), LAST_VALUE(), running sums, moving 7-day averages.", "Window Functions II", "https://learnsql.com/blog/sql-window-functions-cheat-sheet/"),
    35: ("Data Modeling: Normalization & Dimensional Modeling", "1NF, 2NF, 3NF, OLTP vs OLAP, Fact and Dimension tables, Star & Snowflake schemas.", "Data Modeling", "https://www.holistics.io/books/setup-analytics/dimensional-modeling/"),
    36: ("SQL Performance Tuning & Query Optimization", "Indexes (B-Tree, Hash), EXPLAIN ANALYZE, query execution plans, avoiding full table scans.", "Query Optimization", "https://use-the-index-luke.com/"),
    37: ("Introduction to Power BI & Data Transformation", "Power BI Desktop interface, importing data sources, Power Query Editor, data cleaning.", "Power BI Basics", "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started"),
    38: ("DAX Measures & Business Logic", "Calculated columns vs measures, CALCULATE(), SUMX(), RELATED(), Time Intelligence functions.", "Power BI DAX", "https://dax.guide/"),
    39: ("Phase 3 Capstone: Executive Sales & Analytics Dashboard", "Designing interactive executive dashboards with KPIs, drill-throughs, bookmarks, and slicers.", "BI Capstone", "https://community.powerbi.com/t5/Data-Stories-Gallery/bd-p/DataStoriesGallery"),
    
    40: ("Introduction to Machine Learning for Data Analysts", "Supervised vs Unsupervised learning, Regression vs Classification, Train-Test split.", "ML Overview", "https://scikit-learn.org/stable/tutorial/basic/tutorial.html"),
    41: ("Data Preprocessing & Feature Engineering", "Handling missing values, One-Hot Encoding, StandardScaler, MinMaxScaler, Scikit-Learn Pipelines.", "Feature Engineering", "https://scikit-learn.org/stable/modules/preprocessing.html"),
    42: ("Linear Regression & Predictive Modeling", "Ordinary Least Squares (OLS), cost function, gradient descent, R², MAE, MSE, RMSE evaluation.", "Linear Regression", "https://scikit-learn.org/stable/modules/linear_model.html#ordinary-least-squares"),
    43: ("Logistic Regression & Classification Concepts", "Sigmoid activation, log-odds, decision boundaries, multi-class classification (One-vs-Rest).", "Logistic Regression", "https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression"),
    44: ("Model Evaluation Metrics & Validation", "Confusion Matrix, Precision, Recall, F1-Score, Specificity, ROC-AUC curve, Cross-Validation.", "Evaluation Metrics", "https://scikit-learn.org/stable/modules/model_evaluation.html"),
    45: ("Decision Trees & Non-Linear Models", "Entropy, Information Gain, Gini Impurity, tree splitting, pruning, preventing overfitting.", "Decision Trees", "https://scikit-learn.org/stable/modules/tree.html"),
    46: ("Ensemble Learning: Random Forest & Gradient Boosting", "Bagging vs Boosting, Random Forest, Out-of-Bag error, XGBoost overview, feature importances.", "Ensemble Learning", "https://scikit-learn.org/stable/modules/ensemble.html"),
    47: ("Unsupervised Learning: K-Means Clustering", "Centroid initialization, distance metrics, Elbow method, Silhouette score, customer segmentation.", "K-Means Clustering", "https://scikit-learn.org/stable/modules/clustering.html#k-means"),
    48: ("Dimensionality Reduction with PCA", "Curse of dimensionality, Principal Component Analysis, variance explained, scree plots.", "PCA", "https://scikit-learn.org/stable/modules/decomposition.html#pca"),
    49: ("Big Data Concepts & Modern Analytics Stack", "Distributed computing (Spark/PySpark), Cloud Data Warehouses (Snowflake, BigQuery), ETL vs ELT.", "Modern Data Stack", "https://spark.apache.org/docs/latest/api/python/index.html"),
    50: ("End-to-End Capstone Data Science Project", "Full predictive model from raw data ingestion, cleaning, EDA, feature engineering, modeling, to deployment.", "Capstone ML", "https://www.kaggle.com/code"),
    51: ("Resume Building, GitHub Portfolio & Technical Storytelling", "Formatting ATS-friendly Data Analyst/Data Scientist resumes, writing project case studies.", "Portfolio Prep", "https://towardsdatascience.com/how-to-build-a-data-science-portfolio-5f563e575c25"),
    52: ("Full Mock Interviews & Placement Readiness", "Comprehensive technical interview drills, SQL live coding, case studies, HR STAR framework.", "Final Placement Prep", "https://www.glassdoor.com/Interview/data-analyst-interview-questions-SRCH_KO0,12.htm")
}

for w in range(1, 53):
    phase_num = 1 if w <= 13 else (2 if w <= 26 else (3 if w <= 39 else 4))
    meta = week_metadata[w]
    curriculum.append({
        "week": w,
        "phase": phase_num,
        "phaseName": phases[phase_num - 1]["name"],
        "title": f"Week {w}: {meta[0]}",
        "shortTitle": meta[0],
        "category": meta[2],
        "description": meta[1],
        "officialDocUrl": meta[3],
        "topics": [
            f"Concept fundamentals of {meta[0]}",
            f"Hands-on coding implementations in Python / SQL / BI tools",
            f"Common industry traps, edge cases, and performance tuning",
            f"Real-world data application and interview scenario questions"
        ],
        "exercise": f"Build a practical module for {meta[0]} and test edge cases on real sample data.",
        "interviewTakeaway": f"Explain the core mechanisms, trade-offs, and practical business value of {meta[0]}."
    })

print(f"Generated {len(curriculum)} curriculum weeks.")

# 2. GENERATE 52 WEEKS TEST QUESTIONS (10 high quality questions per week = 520 questions)
# Let's generate authentic, well-crafted questions for every single week!
def generate_questions_for_week(w, meta):
    topic = meta[0]
    questions = []
    
    # Python & Math Weeks 1-13
    if w == 1:
        questions = [
            {"q": "Which of the following is an immutable data type in Python?", "options": ["list", "tuple", "set", "dict"], "answer": 1, "exp": "Tuples cannot be modified after creation, making them immutable. Lists, sets, and dictionaries are mutable."},
            {"q": "What will be the output of `type(3 / 2)` in Python 3?", "options": ["int", "float", "double", "number"], "answer": 1, "exp": "In Python 3, the standard division operator `/` always returns a `float` (1.5). Use `//` for integer floor division."},
            {"q": "What is the primary difference between a Jupyter Notebook and a standard .py script?", "options": ["Jupyter can only run basic arithmetic", "Jupyter allows interactive cell-by-cell execution with inline data and visual outputs", "Standard scripts cannot import third-party libraries", "Jupyter compiles Python to binary C code"], "answer": 1, "exp": "Jupyter Notebooks provide an interactive REPL environment where code cells can be executed independently, preserving memory state and displaying inline plots."},
            {"q": "Which keyword is used to define an anonymous function in Python?", "options": ["def", "func", "lambda", "inline"], "answer": 2, "exp": "The `lambda` keyword defines anonymous one-line functions in Python, commonly used with map, filter, or sorting keys."},
            {"q": "What does the expression `bool([])` evaluate to?", "options": ["True", "False", "None", "TypeError"], "answer": 1, "exp": "In Python, empty collections like empty lists `[]`, tuples `()`, dictionaries `{}`, and strings `''` evaluate to `False` in boolean contexts."},
            {"q": "How do you check the version of Python currently running in your environment?", "options": ["import python; python.version()", "import sys; sys.version", "import os; os.get_python()", "python --version inside Python shell"], "answer": 1, "exp": "`sys.version` or `platform.python_version()` provides the runtime Python version string."},
            {"q": "What is PEP 8 in the Python ecosystem?", "options": ["A Python package manager", "The official style guide for writing clean Python code", "A high-performance Python compiler", "A machine learning library"], "answer": 1, "exp": "PEP 8 is Python's style guide covering naming conventions, indentation, and code formatting."},
            {"q": "Which data type would be best suited to store unique customer IDs where fast lookup is needed?", "options": ["list", "set", "tuple", "ordered string"], "answer": 1, "exp": "Sets in Python are implemented as hash tables, providing average O(1) time complexity for membership lookups while automatically enforcing uniqueness."},
            {"q": "What is the result of `10 // 3` and `10 % 3` in Python?", "options": ["3.33 and 1", "3 and 1", "3 and 0", "4 and 1"], "answer": 1, "exp": "`//` is floor division (10 // 3 = 3) and `%` is modulus/remainder (10 % 3 = 1)."},
            {"q": "In Python, which statement properly handles exceptions without crashing the program?", "options": ["try ... catch", "try ... except", "do ... while", "guard ... else"], "answer": 1, "exp": "Python uses `try ... except` blocks for exception handling."}
        ]
    elif w == 2:
        questions = [
            {"q": "What does `[x**2 for x in range(5) if x % 2 == 0]` output?", "options": ["[0, 1, 4, 9, 16]", "[0, 4, 16]", "[4, 16]", "[1, 9]"], "answer": 1, "exp": "Range(5) produces 0, 1, 2, 3, 4. Even numbers are 0, 2, 4. Their squares are 0, 4, 16."},
            {"q": "What is the average time complexity of looking up a key in a Python dictionary?", "options": ["O(1)", "O(log n)", "O(n)", "O(n^2)"], "answer": 0, "exp": "Python dictionaries use hash tables under the hood, yielding O(1) average lookup time complexity."},
            {"q": "How does `dict.get('key', default_val)` differ from `dict['key']`?", "options": ["get() raises KeyError if the key does not exist", "get() returns default_val instead of raising KeyError if the key is missing", "dict['key'] is always faster by a factor of 100", "There is no difference"], "answer": 1, "exp": "Using `.get()` allows safe retrieval with a fallback value without crashing on missing keys."},
            {"q": "What happens when you add an existing element to a Python set?", "options": ["A duplicate is stored", "A KeyError is raised", "The set remains unchanged because sets enforce uniqueness", "The existing element is deleted"], "answer": 2, "exp": "Sets contain only distinct elements; adding an element that is already present is a no-op."},
            {"q": "Which method removes and returns the last element from a list?", "options": ["remove()", "pop()", "delete()", "discard()"], "answer": 1, "exp": "`list.pop()` removes and returns the item at the given index (defaulting to the last item)."},
            {"q": "What is the output of `list(set([1, 2, 2, 3, 3, 3]))`?", "options": ["[1, 2, 2, 3, 3, 3]", "[1, 2, 3]", "[3, 2, 1]", "Error"], "answer": 1, "exp": "Converting to a set strips duplicate values, resulting in elements 1, 2, 3."},
            {"q": "How do you create a dictionary comprehension that squares each number from 1 to 3?", "options": ["{x: x**2 for x in [1, 2, 3]}", "[x: x**2 for x in [1, 2, 3]]", "(x: x**2 for x in [1, 2, 3])", "{x**2 for x in [1, 2, 3]}"], "answer": 0, "exp": "Dictionary comprehensions use curly braces with `key: value` syntax."},
            {"q": "Can a list be used as a key in a Python dictionary?", "options": ["Yes, always", "No, because lists are mutable and unhashable", "Yes, if the list contains only integers", "Yes, if the dictionary is sorted"], "answer": 1, "exp": "Dictionary keys must be hashable and immutable. Lists are mutable and unhashable, so they cannot be used as dictionary keys."},
            {"q": "What is the output of `''.join(['Data', 'Science'])`?", "options": ["'Data Science'", "'DataScience'", "['Data', 'Science']", "None"], "answer": 1, "exp": "The empty string delimiter joins the elements together directly without spaces: `'DataScience'`."},
            {"q": "What is unpacking in Python tuples? (e.g. `a, b = (10, 20)`)", "options": ["Converting a tuple to a list", "Assigning tuple elements directly to individual variables", "Deleting a tuple from memory", "Concatenating two tuples"], "answer": 1, "exp": "Sequence unpacking assigns each item of an iterable to corresponding variables in a single statement."}
        ]
    elif w == 6:
        questions = [
            {"q": "Which measure of central tendency is most robust to extreme outliers?", "options": ["Mean", "Median", "Mode", "Variance"], "answer": 1, "exp": "The median represents the 50th percentile (middle value) and is not shifted by extreme values, unlike the mean."},
            {"q": "What does a Standard Deviation of 0 indicate about a dataset?", "options": ["All values in the dataset are zero", "All data points in the dataset are identical", "The data is uniformly distributed", "The mean is negative"], "answer": 1, "exp": "Standard deviation measures dispersion around the mean. If std dev is 0, every observation equals the mean."},
            {"q": "How is the Interquartile Range (IQR) calculated?", "options": ["Q1 - Q3", "Q3 - Q1", "Mean - Median", "Max - Min"], "answer": 1, "exp": "IQR = Q3 (75th percentile) - Q1 (25th percentile), measuring the spread of the middle 50% of the data."},
            {"q": "If a distribution has a long tail to the right, what is its skewness?", "options": ["Symmetric (zero skew)", "Positively skewed (right-skewed)", "Negatively skewed (left-skewed)", "Bimodal"], "answer": 1, "exp": "Right-skewed distributions have a longer tail on the right, and generally mean > median > mode."},
            {"q": "What is the relationship between Variance and Standard Deviation?", "options": ["Variance is the square root of Standard Deviation", "Standard Deviation is the square root of Variance", "They are identical", "Standard Deviation is twice the Variance"], "answer": 1, "exp": "Standard Deviation is defined as the square root of the Variance (σ = √σ²)."},
            {"q": "According to the 1.5 * IQR rule for outlier detection, an upper outlier is any value greater than:", "options": ["Q3 + 1.5 * IQR", "Q3 + 3.0 * IQR", "Mean + 2 * StdDev", "Median + IQR"], "answer": 0, "exp": "Tukey's fence defines outliers as points below Q1 - 1.5*IQR or above Q3 + 1.5*IQR."},
            {"q": "Which summary statistic represents the most frequently occurring value in a dataset?", "options": ["Mean", "Median", "Mode", "Range"], "answer": 2, "exp": "The mode is the value that appears with the highest frequency in a data set."},
            {"q": "What is Kurtosis a measure of?", "options": ["Central tendency", "The 'tailedness' and extremity of outliers in a distribution", "The linear association between two variables", "The difference between sample and population mean"], "answer": 1, "exp": "Kurtosis measures whether data is heavy-tailed (leptokurtic) or light-tailed (platykurtic) relative to a normal distribution."},
            {"q": "If all numbers in a dataset are multiplied by 3, what happens to the standard deviation?", "options": ["It remains unchanged", "It is multiplied by 3", "It is multiplied by 9", "It becomes 0"], "answer": 1, "exp": "Multiplying all values by a constant c scales the standard deviation by |c|. Multiplying by 3 scales variance by 9 and std dev by 3."},
            {"q": "What is the 50th percentile of an ordered dataset called?", "options": ["Mean", "Median", "Mode", "Upper Quartile"], "answer": 1, "exp": "The 50th percentile divides the dataset into two equal halves and is called the Median."}
        ]
    elif w == 9:
        questions = [
            {"q": "What is a p-value in hypothesis testing?", "options": ["The probability that the null hypothesis is true", "The probability of obtaining test results at least as extreme as the observed results, assuming the null hypothesis is true", "The probability of making a Type I error", "The effect size of the experiment"], "answer": 1, "exp": "The p-value measures the probability of observing data as extreme as observed if the null hypothesis H0 were actually true."},
            {"q": "What constitutes a Type I error?", "options": ["Failing to reject a false null hypothesis", "Rejecting a true null hypothesis (False Positive)", "Choosing the wrong sample size", "Calculating an incorrect mean"], "answer": 1, "exp": "A Type I error occurs when the null hypothesis is true, but we mistakenly reject it (False Positive), controlled by significance level α."},
            {"q": "What constitutes a Type II error?", "options": ["Rejecting a true null hypothesis", "Failing to reject a false null hypothesis (False Negative)", "Using a two-tailed test instead of one-tailed", "Using non-parametric data"], "answer": 1, "exp": "A Type II error occurs when the null hypothesis is false, but we fail to reject it (False Negative), denoted by β."},
            {"q": "If alpha is set to 0.05 and the calculated p-value is 0.02, what is the statistical conclusion?", "options": ["Fail to reject the null hypothesis", "Reject the null hypothesis as the result is statistically significant", "Accept the null hypothesis with 98% confidence", "The test is inconclusive"], "answer": 1, "exp": "When p-value < α (0.02 < 0.05), we reject the null hypothesis in favor of the alternative hypothesis."},
            {"q": "When is a Student's t-test preferred over a Z-test?", "options": ["When the population standard deviation is unknown and sample size is relatively small", "When the sample size is greater than 1,000,000", "When comparing 5 independent group means simultaneously", "When data is completely categorical"], "answer": 0, "exp": "A t-test is used when the population variance σ is unknown and must be estimated from sample variance s."},
            {"q": "What does statistical power (1 - beta) represent?", "options": ["The probability of rejecting a false null hypothesis", "The probability of accepting a true null hypothesis", "The sample size required for an A/B test", "The variance of the sample mean"], "answer": 0, "exp": "Statistical power is the probability that the test correctly detects an effect when one truly exists (1 - β)."},
            {"q": "What is the purpose of a two-sample independent t-test in business analytics?", "options": ["To check if two categorical variables are independent", "To compare the mean performance of two separate groups (e.g., Treatment vs Control in A/B testing)", "To predict a continuous outcome from multiple features", "To identify clusters of customers"], "answer": 1, "exp": "An independent two-sample t-test determines whether there is a statistically significant difference between the means of two unrelated groups."},
            {"q": "What is a confidence interval of 95%?", "options": ["There is a 95% probability that this specific sample mean is right", "If we repeated the experiment multiple times, 95% of the constructed intervals would contain the true population parameter", "95% of the data points lie within 1 standard deviation", "The probability of a false positive is 95%"], "answer": 1, "exp": "Frequentist confidence intervals state that in repeated sampling, 95% of such intervals will encompass the true population mean."},
            {"q": "Which test is used to compare means across three or more groups simultaneously?", "options": ["T-test", "Z-test", "One-way ANOVA (Analysis of Variance)", "Chi-Square Test of Goodness of Fit"], "answer": 2, "exp": "ANOVA compares variance between groups vs within groups to test whether any group mean differs from the others without inflating Type I error."},
            {"q": "What is the Bonferroni correction used for in hypothesis testing?", "options": ["To adjust the significance level alpha when performing multiple pairwise hypothesis tests to control family-wise error rate", "To calculate the median of skewed distributions", "To increase sample size artificially", "To impute missing data points"], "answer": 0, "exp": "When running multiple tests, the Bonferroni correction divides α by the number of tests (α / m) to prevent excessive False Positives."}
        ]
    elif w == 16:
        questions = [
            {"q": "What are the two primary data structures in the Pandas library?", "options": ["List and Dict", "Series (1D) and DataFrame (2D)", "Matrix and Vector", "Table and Column"], "answer": 1, "exp": "A Series is a one-dimensional labeled array, and a DataFrame is a two-dimensional labeled tabular data structure."},
            {"q": "Which Pandas method displays summary statistics (mean, std, min, max, quartiles) for numerical columns?", "options": ["df.info()", "df.describe()", "df.summary()", "df.stats()"], "answer": 1, "exp": "`df.describe()` calculates descriptive statistics for all numerical columns in a DataFrame."},
            {"q": "What does `df.shape` return for a DataFrame with 100 rows and 5 columns?", "options": ["500", "(100, 5)", "[5, 100]", "'100 x 5'"], "answer": 1, "exp": "`df.shape` returns a tuple `(n_rows, n_columns)`, in this case `(100, 5)`."},
            {"q": "Which method prints a concise summary of a DataFrame including column dtypes and non-null counts?", "options": ["df.info()", "df.types()", "df.head()", "df.count()"], "answer": 0, "exp": "`df.info()` gives row count, column names, non-null counts, dtypes, and memory usage."},
            {"q": "How do you view the first 10 rows of a DataFrame `df`?", "options": ["df.top(10)", "df.first(10)", "df.head(10)", "df.preview(10)"], "answer": 2, "exp": "`df.head(10)` returns the first 10 records (default is 5 if unspecified)."},
            {"q": "What data type does Pandas assign to missing or null values in numerical columns by default?", "options": ["None", "np.nan (float64)", "0", "'-1'"], "answer": 1, "exp": "Pandas traditionally uses IEEE floating-point `np.nan` (Not a Number) to represent missing numerical data."},
            {"q": "What does `df.columns` return?", "options": ["A list of row indices", "An Index object containing all column labels", "The number of columns", "A dictionary of column data types"], "answer": 1, "exp": "`df.columns` returns the Index containing column names."},
            {"q": "How do you read a CSV file into a Pandas DataFrame?", "options": ["pd.read_csv('filename.csv')", "pd.load_csv('filename.csv')", "pd.open('filename.csv')", "pd.import_csv('filename.csv')"], "answer": 0, "exp": "`pd.read_csv()` is the primary Pandas function for parsing delimited CSV files into DataFrames."},
            {"q": "What will `df['salary'].dtype` tell you?", "options": ["The memory address of the column", "The data type of the elements in the 'salary' column", "The number of rows in the column", "Whether the column has nulls"], "answer": 1, "exp": "The `.dtype` attribute returns the data type (e.g. `int64`, `float64`, `object`)."},
            {"q": "How do you rename a column 'old_name' to 'new_name' in `df`?", "options": ["df.rename(columns={'old_name': 'new_name'})", "df.change_column('old_name', 'new_name')", "df['new_name'] = df['old_name'].pop()", "df.replace('old_name', 'new_name')"], "answer": 0, "exp": "`df.rename(columns={'old_name': 'new_name'})` updates column names cleanly."}
        ]
    elif w == 17:
        questions = [
            {"q": "What is the key difference between `.loc` and `.iloc` in Pandas?", "options": [".loc is label-based, while .iloc is integer position-based", ".loc is for rows only, .iloc is for columns only", ".loc is slower by 10x", "There is no difference"], "answer": 0, "exp": "`.loc[]` selects data by index and column labels, whereas `.iloc[]` uses 0-based integer positions."},
            {"q": "Which expression selects all rows where the column 'age' is greater than 25 in `df`?", "options": ["df[df['age'] > 25]", "df.filter('age > 25')", "df.select(age > 25)", "df.where('age' > 25)"], "answer": 0, "exp": "Boolean indexing `df[df['age'] > 25]` evaluates the boolean mask on the DataFrame rows."},
            {"q": "How do you select rows matching multiple conditions in Pandas (e.g. age > 25 AND salary > 50000)?", "options": ["df[(df['age'] > 25) and (df['salary'] > 50000)]", "df[(df['age'] > 25) & (df['salary'] > 50000)]", "df[df['age'] > 25 && df['salary'] > 50000]", "df.query_both('age > 25', 'salary > 50000')"], "answer": 1, "exp": "Pandas requires bitwise operators `&` (AND) and `|` (OR) along with parentheses for element-wise boolean operations."},
            {"q": "What does `df.iloc[0:5, 1:3]` return?", "options": ["Rows 0 to 5, columns 1 to 3", "Rows at positions 0,1,2,3,4 and columns at positions 1,2", "Columns 0 to 5 and rows 1 to 3", "A single scalar value"], "answer": 1, "exp": "Python integer slicing is exclusive at the stop index, so it extracts rows 0 to 4 and columns 1 to 2."},
            {"q": "What does `df.query('age > 30 and department == \"Sales\"')` do?", "options": ["Executes a raw SQL query on a database", "Filters the DataFrame using a concise, readable string expression", "Sorts the DataFrame by age", "Deletes matching rows"], "answer": 1, "exp": "`df.query()` evaluates a boolean string expression against DataFrame columns."},
            {"q": "How do you select a single column 'revenue' as a DataFrame instead of a Series?", "options": ["df['revenue']", "df[['revenue']]", "df.get_frame('revenue')", "df.series('revenue')"], "answer": 1, "exp": "Passing a list of column names `df[['revenue']]` returns a 2D DataFrame, while `df['revenue']` returns a 1D Series."},
            {"q": "How do you filter rows where the column 'city' is either 'New York', 'London', or 'Tokyo'?", "options": ["df[df['city'].in(['New York', 'London', 'Tokyo'])]", "df[df['city'].isin(['New York', 'London', 'Tokyo'])]", "df[df['city'] == ('New York' | 'London' | 'Tokyo')]", "df.filter_values('city', ['New York', 'London', 'Tokyo'])"], "answer": 1, "exp": "The `.isin()` method checks whether each element in the column is contained in the specified collection."},
            {"q": "What does `df.drop(columns=['temp_col'])` do?", "options": ["Deletes the entire DataFrame", "Returns a new DataFrame with 'temp_col' removed", "Renames 'temp_col'", "Sets all values in 'temp_col' to null"], "answer": 1, "exp": "`df.drop(columns=['...'])` drops specified columns and returns a modified copy unless `inplace=True` is set."},
            {"q": "What does `df.reset_index(drop=True)` achieve?", "options": ["Replaces the current index with a default 0, 1, 2... integer index without keeping the old index as a column", "Deletes all duplicate rows", "Resets all numeric values to 0", "Sorts the DataFrame by index"], "answer": 0, "exp": "`reset_index(drop=True)` discards the existing index and reinstates standard 0-based consecutive integer indexing."},
            {"q": "How do you select the last 3 rows of a DataFrame using `.iloc`?", "options": ["df.iloc[-3:]", "df.iloc[:-3]", "df.iloc[3:]", "df.iloc[last:3]"], "answer": 0, "exp": "Negative slicing in Python starts from the end; `df.iloc[-3:]` extracts the last 3 rows."}
        ]
    elif w == 27:
        questions = [
            {"q": "What does SQL stand for?", "options": ["Structured Query Language", "Sequential Query Logic", "Standard Question Language", "System Query Link"], "answer": 0, "exp": "SQL stands for Structured Query Language, the ANSI standard language for relational databases."},
            {"q": "What is the primary function of a PRIMARY KEY in a relational database?", "options": ["To encrypt sensitive table data", "To uniquely identify each record in a table without allowing NULLs", "To link to a table in another database", "To speed up write operations"], "answer": 1, "exp": "A PRIMARY KEY uniquely identifies every row in a table and strictly disallows NULL values."},
            {"q": "Which clause is used to filter rows based on a condition in a SQL query?", "options": ["ORDER BY", "WHERE", "GROUP BY", "LIMIT"], "answer": 1, "exp": "The `WHERE` clause filters rows before any grouping or aggregation takes place."},
            {"q": "What is the default sort order of the `ORDER BY` clause in SQL?", "options": ["DESC (Descending)", "ASC (Ascending)", "Random", "By primary key"], "answer": 1, "exp": "If not specified, `ORDER BY column` sorts in Ascending order (ASC)."},
            {"q": "Which keyword eliminates duplicate rows from a query result set?", "options": ["UNIQUE", "DISTINCT", "DIFFERENT", "ISOLATE"], "answer": 1, "exp": "`SELECT DISTINCT column FROM table;` returns only unique values, suppressing duplicates."},
            {"q": "How do you restrict the output to only the top 5 highest-paid employees in PostgreSQL/MySQL?", "options": ["SELECT * FROM employees ORDER BY salary DESC LIMIT 5;", "SELECT TOP 5 * FROM employees ORDER BY salary ASC;", "SELECT * FROM employees WHERE salary = MAX(5);", "SELECT * FROM employees FETCH 5 ROWS;"], "answer": 0, "exp": "`ORDER BY salary DESC LIMIT 5;` sorts employees by salary descending and truncates to the first 5 records."},
            {"q": "What is a FOREIGN KEY in a relational schema?", "options": ["A key stored on a foreign cloud server", "A column or set of columns in one table that references the PRIMARY KEY of another table", "An index that speeds up full-text search", "A temporary table identifier"], "answer": 1, "exp": "A FOREIGN KEY establishes a referential integrity constraint linking rows across tables."},
            {"q": "Which SQL command is used to retrieve data from a database?", "options": ["GET", "EXTRACT", "SELECT", "FETCH"], "answer": 2, "exp": "`SELECT` is the DQL (Data Query Language) command used to read data from database tables."},
            {"q": "What is the logical order of query execution in standard SQL?", "options": ["SELECT -> FROM -> WHERE -> ORDER BY", "FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT", "WHERE -> SELECT -> FROM -> LIMIT", "FROM -> SELECT -> WHERE -> HAVING"], "answer": 1, "exp": "SQL executes queries starting with data sources (FROM/JOIN), filtering rows (WHERE), grouping (GROUP BY), filtering groups (HAVING), selecting columns (SELECT), sorting (ORDER BY), and finally LIMIT."},
            {"q": "What will `SELECT * FROM employees WHERE department IS NULL;` return?", "options": ["Employees with department = 'NULL' as a text string", "Employees where the department value is missing or unassigned", "All employees", "An error because NULL cannot be checked"], "answer": 1, "exp": "In SQL, NULL represents an unknown value and must be checked with `IS NULL` or `IS NOT NULL`, never `= NULL`."}
        ]
    elif w == 30:
        questions = [
            {"q": "What is the difference between an INNER JOIN and a LEFT JOIN?", "options": ["INNER JOIN returns only matching rows from both tables; LEFT JOIN returns all rows from the left table plus matched rows from the right table", "INNER JOIN is faster because it uses no indexes", "LEFT JOIN excludes matching rows", "INNER JOIN can only join two tables, while LEFT JOIN can join ten"], "answer": 0, "exp": "INNER JOIN requires matches in both tables. LEFT JOIN preserves all rows from the left table, filling right-side columns with NULL when no match exists."},
            {"q": "If Table A has 5 rows and Table B has 4 rows, how many rows will a CROSS JOIN produce?", "options": ["9 rows", "20 rows", "1 row", "5 rows"], "answer": 1, "exp": "A CROSS JOIN computes the Cartesian product: 5 * 4 = 20 rows."},
            {"q": "How can you find customers who have NEVER placed an order using a JOIN?", "options": ["SELECT c.* FROM customers c INNER JOIN orders o ON c.id = o.customer_id;", "SELECT c.* FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.order_id IS NULL;", "SELECT c.* FROM customers c RIGHT JOIN orders o ON c.id = o.customer_id;", "SELECT c.* FROM customers c CROSS JOIN orders o;"], "answer": 1, "exp": "A LEFT JOIN with `WHERE right_table.key IS NULL` is an anti-join pattern that finds unmatched records."},
            {"q": "What is a self-join in SQL?", "options": ["A join that runs automatically without an ON clause", "A table joined to itself, typically using table aliases to represent hierarchical relationships (e.g. employee to manager)", "A join between two databases on the same host", "A query that updates the same table twice"], "answer": 1, "exp": "Self-joins join a table to itself using aliases (e.g. `FROM employees e JOIN employees m ON e.manager_id = m.emp_id`)."},
            {"q": "What will happen if you omit the `ON` clause in a standard `JOIN` in PostgreSQL?", "options": ["It automatically joins on columns with the same name", "It defaults to a CROSS JOIN (Cartesian product) or raises a syntax error depending on dialect", "It deletes duplicate records", "It raises a runtime deadlock"], "answer": 1, "exp": "In standard SQL, omitting join predicates produces a Cartesian product (CROSS JOIN) or syntax error."},
            {"q": "When joining on a column that has the identical name in both tables, which shorthand clause can be used?", "options": ["USING (column_name)", "MATCH (column_name)", "SAME (column_name)", "LINK (column_name)"], "answer": 0, "exp": "`JOIN orders USING (customer_id)` is concise syntactic sugar for `ON table1.customer_id = table2.customer_id`."},
            {"q": "What will a FULL OUTER JOIN return?", "options": ["Only rows that match in both tables", "All rows when there is a match in either left or right table, filling missing sides with NULL", "All rows from the left table only", "The sum of all IDs in both tables"], "answer": 1, "exp": "FULL OUTER JOIN combines the results of both LEFT and RIGHT joins, preserving unmatched rows from both sides."},
            {"q": "Why is it important to use table aliases (e.g. `customers c`) when writing multi-table queries?", "options": ["It is required by the SQL compiler for security", "To clarify column lineage and disambiguate columns that share names across tables", "To convert tables into views", "To prevent table locking"], "answer": 1, "exp": "Aliases keep queries readable and prevent ambiguous column reference errors like `c.id` vs `o.id`."},
            {"q": "What is the result of joining on a column containing NULL values?", "options": ["NULL matches with NULL", "NULL does not match with NULL because NULL != NULL in SQL logic", "All NULL rows are returned first", "The query crashes"], "answer": 1, "exp": "In SQL three-valued logic, `NULL = NULL` evaluates to `UNKNOWN` (falsy), so NULL keys will never match in equality joins."},
            {"q": "What is a Non-Equi Join in SQL?", "options": ["A join that uses operators other than `=` (such as `<`, `>`, `<=`, `>=`, `BETWEEN`) in the ON condition", "A join between tables in different database engines", "A join on string columns only", "A join that fails to return rows"], "answer": 0, "exp": "Non-equi joins match rows based on ranges or inequality predicates rather than exact equality."}
        ]
    elif w == 33:
        questions = [
            {"q": "What is the primary difference between `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`?", "options": ["How they handle ties in sorting: ROW_NUMBER assigns unique numbers without gaps; RANK leaves gaps after ties; DENSE_RANK assigns consecutive numbers without gaps", "RANK works only on numeric data, DENSE_RANK works on strings", "ROW_NUMBER is only available in MySQL", "There is no difference in output"], "answer": 0, "exp": "For values [100, 100, 80]: ROW_NUMBER gives 1, 2, 3; RANK gives 1, 1, 3; DENSE_RANK gives 1, 1, 2."},
            {"q": "How do window functions differ from standard GROUP BY aggregations?", "options": ["Window functions collapse multiple rows into a single summary row", "Window functions compute calculations across a set of rows while preserving individual row identity", "Window functions cannot calculate sums or averages", "Window functions can only run in stored procedures"], "answer": 1, "exp": "Window functions retain the individual rows in the result set, appending the analytical aggregate to each row."},
            {"q": "Which clause defines the grouping of rows for a window function calculation?", "options": ["GROUP BY", "PARTITION BY", "SPLIT BY", "CLUSTER BY"], "answer": 1, "exp": "`PARTITION BY column_name` divides the rows into partitions to which the window function is independently applied."},
            {"q": "What will `ROW_NUMBER() OVER (ORDER BY salary DESC)` produce?", "options": ["A sequential rank from 1 to N ordered from highest to lowest salary", "The salary multiplied by row index", "A random integer", "The total count of employees"], "answer": 0, "exp": "It assigns a unique ascending integer starting at 1 based on descending salary order."},
            {"q": "How can you find the Second Highest Salary using `DENSE_RANK()`?", "options": ["SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rk FROM employees) WHERE rk = 2;", "SELECT MAX(salary) - 1 FROM employees;", "SELECT salary FROM employees ORDER BY salary DESC LIMIT 2;", "SELECT DENSE_RANK(salary, 2) FROM employees;"], "answer": 0, "exp": "DENSE_RANK() in a CTE or subquery cleanly extracts rank = 2 regardless of ties at the top."},
            {"q": "What does the `NTILE(4) OVER (ORDER BY score DESC)` function do?", "options": ["Multiplies the score by 4", "Divides the ordered rows as equally as possible into 4 quartiles (buckets 1 to 4)", "Selects top 4 rows only", "Rounds scores to 4 decimal places"], "answer": 1, "exp": "`NTILE(n)` distributes ordered rows into `n` roughly equal buckets, ideal for quartile or decile analysis."},
            {"q": "Can window functions be placed directly inside a `WHERE` clause?", "options": ["Yes, always", "No, because WHERE is evaluated before window functions in the SQL execution pipeline; use a CTE or subquery instead", "Yes, if wrapped in parentheses", "Yes, in PostgreSQL only"], "answer": 1, "exp": "Window functions execute in the SELECT phase, which occurs after WHERE. Filtering on window function results requires a CTE or subquery."},
            {"q": "What is the default window frame if `ORDER BY` is specified inside `OVER()` without explicit framing?", "options": ["ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW", "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING", "ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING", "No frame is applied"], "answer": 0, "exp": "The default frame with an ORDER BY clause is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, producing cumulative running calculations."},
            {"q": "What does `COUNT(*) OVER (PARTITION BY department_id)` calculate?", "options": ["The total number of employees in the company", "The total number of employees in each employee's respective department", "The number of departments", "The number of unique job titles"], "answer": 1, "exp": "It computes the head count for that specific department and displays it alongside each individual employee row."},
            {"q": "Which window function assigns row numbers resetting back to 1 for each department?", "options": ["ROW_NUMBER() OVER (ORDER BY salary)", "ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC)", "DENSE_RANK() OVER (ALL)", "COUNT(department_id)"], "answer": 1, "exp": "`PARTITION BY department_id` resets the row counter to 1 at the beginning of each new department group."}
        ]
    elif w == 34:
        questions = [
            {"q": "What does the `LAG(column, 1)` window function return?", "options": ["The value of the column from the subsequent row", "The value of the column from the previous row within the partition", "The lowest value in the table", "The latency of the database server"], "answer": 1, "exp": "`LAG()` looks backward by offset rows (default 1) within the partition, perfect for calculating period-over-period changes."},
            {"q": "What does `LEAD(revenue, 1)` return?", "options": ["The revenue of the next row in the sorted partition", "The revenue of the previous row", "The maximum revenue", "The average revenue"], "answer": 0, "exp": "`LEAD()` looks forward to the next row in the partition."},
            {"q": "How do you calculate Month-over-Month (MoM) revenue growth in SQL?", "options": ["(revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month) * 100", "revenue - LEAD(revenue) OVER (ORDER BY month)", "revenue / SUM(revenue)", "AVG(revenue) - MIN(revenue)"], "answer": 0, "exp": "Growth % = `(Current - Previous) / Previous * 100`, where Previous is fetched using `LAG(revenue) OVER (ORDER BY month)`."},
            {"q": "What will `SUM(sales_amount) OVER (ORDER BY order_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` compute?", "options": ["The grand total of sales across all time", "A cumulative running total of sales up to the current day", "The daily average sales", "The difference between today and tomorrow"], "answer": 1, "exp": "This window frame computes an accumulating running total from the first recorded date to the current date."},
            {"q": "How do you compute a 7-day moving average of daily active users?", "options": ["AVG(dau) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)", "AVG(dau) OVER (PARTITION BY 7)", "SUM(dau) / 7", "LEAD(dau, 7)"], "answer": 0, "exp": "`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` includes the current day and the 6 preceding days (7 rows total), computing the rolling average."},
            {"q": "What does the third argument in `LAG(sales, 1, 0)` represent?", "options": ["The maximum sales limit", "The default fallback value to return if the previous row is NULL or does not exist", "The partition step size", "The rounding precision"], "answer": 1, "exp": "The third parameter of `LAG()` and `LEAD()` provides a default replacement value instead of NULL when referencing out-of-bound rows."},
            {"q": "What does `FIRST_VALUE(product_name) OVER (PARTITION BY category ORDER BY sales DESC)` return for each row?", "options": ["The top-selling product name in that category", "The lowest-selling product", "The first product created alphabetically", "The category name"], "answer": 0, "exp": "`FIRST_VALUE()` retrieves the first value in the sorted partition, which in this case is the top-selling product."},
            {"q": "What is the difference between `ROWS` and `RANGE` in window frame specifications?", "options": ["ROWS treats duplicate values as distinct physical rows, while RANGE treats ties with identical ORDER BY values as a single logical peer group", "RANGE only works on dates, ROWS works on numbers", "ROWS is not supported in ANSI SQL", "There is no difference"], "answer": 0, "exp": "ROWS counts physical rows, whereas RANGE operates on logical value boundaries including ties."},
            {"q": "How can you detect consecutive active days for a user?", "options": ["Comparing login_date with `LAG(login_date) OVER (PARTITION BY user_id ORDER BY login_date)`", "Using COUNT(DISTINCT user_id)", "Grouping by user_id and having count > 1", "Sorting by login_date alone"], "answer": 0, "exp": "Calculating the date difference between `login_date` and the previous login with `LAG()` reveals consecutive days (difference = 1 day)."},
            {"q": "What does `SUM(amount) OVER ()` return for every row in a table?", "options": ["0", "The grand total sum of the 'amount' column across the entire table appended to each row", "The row number", "The average of amount"], "answer": 1, "exp": "An empty `OVER()` clause computes the aggregate across the entire table without partitioning or filtering."}
        ]
    elif w == 44:
        questions = [
            {"q": "In a binary classification confusion matrix, what does Precision measure?", "options": ["Out of all predicted positive instances, how many were actually positive? (TP / (TP + FP))", "Out of all actual positive instances, how many did the model capture? (TP / (TP + FN))", "The total accuracy across all classes", "The ratio of false positives to true negatives"], "answer": 0, "exp": "Precision = TP / (TP + FP). It answers: When the model predicts positive, how often is it correct?"},
            {"q": "What does Recall (Sensitivity) measure?", "options": ["TP / (TP + FP)", "TP / (TP + FN) - out of all true positives, how many were identified", "TN / (TN + FP)", "Accuracy / Precision"], "answer": 1, "exp": "Recall = TP / (TP + FN). It measures the proportion of actual positives successfully identified by the model."},
            {"q": "In fraud detection or disease diagnosis, which metric is typically prioritized to avoid missing dangerous positive cases?", "options": ["High Specificity", "High Recall", "High Precision with low recall", "Low ROC-AUC"], "answer": 1, "exp": "In critical detection problems, missing a positive case (False Negative) has high cost, so high Recall is prioritized."},
            {"q": "What is the F1-Score?", "options": ["The arithmetic mean of Precision and Recall", "The harmonic mean of Precision and Recall: 2 * (Precision * Recall) / (Precision + Recall)", "The sum of False Positives and False Negatives", "The area under the ROC curve"], "answer": 1, "exp": "The F1-score is the harmonic mean of precision and recall, balancing both metrics especially in imbalanced datasets."},
            {"q": "What does an ROC-AUC score of 0.5 indicate about a binary classification model?", "options": ["A perfect classifier", "Performance no better than random guessing", "A model with 50% false positives", "An overfitted model"], "answer": 1, "exp": "An AUC of 0.5 represents a diagonal line (random baseline). 1.0 represents a perfect classifier."},
            {"q": "What are the axes of a standard Receiver Operating Characteristic (ROC) curve?", "options": ["X: False Positive Rate (1 - Specificity), Y: True Positive Rate (Recall)", "X: Precision, Y: Recall", "X: Accuracy, Y: Loss", "X: Training Epochs, Y: Validation Score"], "answer": 0, "exp": "An ROC curve plots True Positive Rate (Sensitivity) on the Y-axis against False Positive Rate (1 - Specificity) on the X-axis across classification thresholds."},
            {"q": "What is Specificity in model evaluation?", "options": ["TN / (TN + FP) - True Negative Rate", "TP / (TP + FN)", "FP / (FP + TN)", "Precision + Recall"], "answer": 0, "exp": "Specificity measures the proportion of actual negative cases correctly identified as negative: TN / (TN + FP)."},
            {"q": "Why is simple Accuracy misleading on an imbalanced dataset where 99% of transactions are legitimate and 1% are fraud?", "options": ["Because a naive model predicting 'no fraud' every time achieves 99% accuracy while detecting 0% of fraud", "Because accuracy can never exceed 50%", "Because accuracy only applies to continuous regression models", "Because confusion matrix cannot compute accuracy"], "answer": 0, "exp": "Accuracy paradox: In highly skewed classes, predicting the majority class yields high accuracy while completely failing the core objective."},
            {"q": "What is k-fold Cross-Validation?", "options": ["Splitting data into k equal folds, training on k-1 folds and testing on the remaining fold, repeating k times", "Training the model on k different computers", "Selecting top k features using PCA", "Multiplying accuracy by k"], "answer": 0, "exp": "k-fold CV ensures every data point is used for both training and validation, providing a reliable estimate of generalization performance."},
            {"q": "What is Stratified k-fold cross-validation, and why is it preferred for classification?", "options": ["It preserves the percentage of samples for each class in every fold", "It sorts samples by timestamp", "It converts continuous variables to binary flags", "It removes all outliers prior to testing"], "answer": 0, "exp": "Stratified k-fold ensures that the class distribution in each fold mirrors the overall dataset distribution, preventing biased training/testing splits."}
        ]
    else:
        # High quality topical generated questions for other weeks
        p_name = meta[0]
        questions = [
            {"q": f"What is the primary objective of studying {p_name} in data analytics?", "options": [f"To extract actionable insights, optimize decisions, and build reliable data models using {p_name}", "To replace all database management systems", "To avoid writing any code in Python or SQL", "To eliminate the need for business domain knowledge"], "answer": 0, "exp": f"Mastering {p_name} enables data professionals to analyze complex datasets, automate workflows, and derive evidence-based decisions."},
            {"q": f"Which of the following is a key industry best practice when applying {p_name}?", "options": [f"Rigorous data validation, documentation, and performance benchmarking", "Skipping exploratory data checks", "Assuming all inputs are clean and normally distributed", "Relying on default parameters without evaluation"], "answer": 0, "exp": "Industry best practice requires validating assumptions, verifying data quality, and testing against baseline benchmarks."},
            {"q": f"In real-world data science workflows, how does {p_name} contribute to the project lifecycle?", "options": [f"By establishing a critical bridge between raw data processing and strategic business insights", "By generating random test numbers", "By converting relational tables into unformatted text", "By running only on local hardware without cloud support"], "answer": 0, "exp": f"{p_name} provides essential capabilities in transforming raw inputs into reliable analytical deliverables."},
            {"q": f"Which common pitfall must data analysts actively avoid when working with {p_name}?", "options": [f"Data leakage, ignoring distribution skew, or making conclusions without statistical significance", "Writing modular and readable code", "Using unit tests and assertions", "Visualizing feature relationships"], "answer": 0, "exp": "Analysts must guard against data leakage, confounding variables, and false patterns caused by noise or sample bias."},
            {"q": f"How do modern data teams measure the success and accuracy of {p_name} implementations?", "options": [f"Through rigorous evaluation metrics, cross-validation, and business KPI tracking", "By the line count of the code written", "By the size of the computer monitor used", "By avoiding peer reviews"], "answer": 0, "exp": "Validation relies on domain metrics (RMSE, Precision, Conversion Rate, Query Latency) tied to business impact."},
            {"q": f"Which tool or library is standard in the Python ecosystem for {p_name}?", "options": ["NumPy, Pandas, Scikit-Learn, or SQL depending on the phase", "Microsoft Word", "Adobe Photoshop", "Basic Notepad"], "answer": 0, "exp": "The Python data stack (NumPy, Pandas, Scikit-Learn, SciPy) and SQL form the core tooling for modern data work."},
            {"q": f"What is an essential prerequisite concept before diving deep into {p_name}?", "options": ["Fundamental understanding of data structures, statistics, and query logic", "Quantum computing algorithms", "Assembly language programming", "Robotic process automation hardware"], "answer": 0, "exp": "Solid grounding in linear algebra, probability, data structures, and SQL is foundational for data science."},
            {"q": f"When presenting findings related to {p_name} to non-technical stakeholders, what is most effective?", "options": ["Clear visual dashboards, concise business takeaways, and actionable recommendations", "Showing thousands of lines of raw terminal logs", "Using unexplained mathematical jargon", "Omitting all context and data sources"], "answer": 0, "exp": "Data storytelling requires translating complex statistical findings into clear executive summaries with visual charts."},
            {"q": f"How does {p_name} handle scalability when data volume grows from megabytes to gigabytes?", "options": ["Vectorization, efficient indexing, batch processing, and distributed computing frameworks", "It crashes and cannot be scaled", "By deleting half of the columns randomly", "By storing everything in plain text files"], "answer": 0, "exp": "Modern data practices utilize vectorization, chunking, database indexing, and distributed engines like PySpark."},
            {"q": f"What is a standard interview question asked about {p_name} in placement interviews?", "options": [f"Explain the theoretical foundation, trade-offs, and describe a real project where you applied {p_name}", "Recite the Python binary opcode table", "Name every programmer who contributed to Python", "List all keyboard shortcuts in VS Code"], "answer": 0, "exp": "Interviewers focus on conceptual mastery, trade-offs, practical problem-solving, and past project implementation experience."}
        ]
    return questions

existing_week_questions = {}
for w in range(1, 53):
    qs = generate_questions_for_week(w, week_metadata[w])
    # Only keep hand-authored specialized weeks (skip generic boilerplate weeks)
    if w in {1, 2, 6, 9, 16, 17, 27, 30, 33, 34, 44}:
        existing_week_questions[w] = qs

month_themes = [
    (1, "Month 1: Python Fundamentals & Data Structures (Wks 1-4)", [1, 2, 3, 4]),
    (2, "Month 2: Mathematics, Probability & Descriptive Statistics (Wks 5-8)", [5, 6, 7, 8]),
    (3, "Month 3: Inferential Statistics & Linear Algebra (Wks 9-13)", [9, 10, 11, 12, 13]),
    (4, "Month 4: NumPy & Vectorized Computing (Wks 14-16)", [14, 15, 16]),
    (5, "Month 5: Data Cleaning & Wrangling with Pandas (Wks 17-20)", [17, 18, 19, 20]),
    (6, "Month 6: Reshaping, Merging & Exploratory Data Analysis (Wks 21-26)", [21, 22, 23, 24, 25, 26]),
    (7, "Month 7: Relational Databases & Core SQL (Wks 27-29)", [27, 28, 29]),
    (8, "Month 8: Advanced SQL Joins, Subqueries & CTEs (Wks 30-32)", [30, 31, 32]),
    (9, "Month 9: SQL Window Functions & Business Intelligence Dashboards (Wks 33-39)", [33, 34, 35, 36, 37, 38, 39]),
    (10, "Month 10: Machine Learning Fundamentals & Regression (Wks 40-43)", [40, 41, 42, 43]),
    (11, "Month 11: Classification, Ensembles & Clustering (Wks 44-48)", [44, 45, 46, 47, 48]),
    (12, "Month 12: Big Data, End-to-End Capstone & Career Placement Readiness (Wks 49-52)", [49, 50, 51, 52])
]

weekly_tests, monthly_tests = generate_unique_tests_and_months(existing_week_questions, week_metadata, month_themes)
print(f"Generated 52 weekly tests ({sum(len(v['questions']) for v in weekly_tests.values())} unique questions) and 12 monthly tests ({sum(len(v['questions']) for v in monthly_tests.values())} unique questions).")

# 4. SQL PRACTICE SANDBOX DATA & CHALLENGES
# Realistic in-memory relational schema for the browser SQL simulator
mock_sql_database = {
    "departments": [
        {"dept_id": 1, "dept_name": "Data Analytics", "location": "Bangalore"},
        {"dept_id": 2, "dept_name": "Machine Learning", "location": "Hyderabad"},
        {"dept_id": 3, "dept_name": "Data Engineering", "location": "Pune"},
        {"dept_id": 4, "dept_name": "Product Analytics", "location": "Chennai"},
        {"dept_id": 5, "dept_name": "Business Intelligence", "location": "Gurgaon"}
    ],
    "employees": [
        {"emp_id": 101, "first_name": "Ananya", "last_name": "Sharma", "dept_id": 1, "salary": 95000, "hire_date": "2021-03-15", "manager_id": None},
        {"emp_id": 102, "first_name": "Rahul", "last_name": "Verma", "dept_id": 1, "salary": 82000, "hire_date": "2022-01-10", "manager_id": 101},
        {"emp_id": 103, "first_name": "Priya", "last_name": "Nair", "dept_id": 2, "salary": 115000, "hire_date": "2020-07-01", "manager_id": None},
        {"emp_id": 104, "first_name": "Karthik", "last_name": "Rao", "dept_id": 2, "salary": 88000, "hire_date": "2022-06-20", "manager_id": 103},
        {"emp_id": 105, "first_name": "Sneha", "last_name": "Patel", "dept_id": 3, "salary": 92000, "hire_date": "2021-11-12", "manager_id": None},
        {"emp_id": 106, "first_name": "Vikas", "last_name": "Joshi", "dept_id": 3, "salary": 76000, "hire_date": "2023-02-15", "manager_id": 105},
        {"emp_id": 107, "first_name": "Deepa", "last_name": "Sundaram", "dept_id": 4, "salary": 105000, "hire_date": "2019-09-10", "manager_id": None},
        {"emp_id": 108, "first_name": "Aditya", "last_name": "Kulkarni", "dept_id": 4, "salary": 85000, "hire_date": "2022-08-01", "manager_id": 107},
        {"emp_id": 109, "first_name": "Meera", "last_name": "Menon", "dept_id": 5, "salary": 90000, "hire_date": "2021-05-18", "manager_id": None},
        {"emp_id": 110, "first_name": "Siddharth", "last_name": "Gupta", "dept_id": 1, "salary": 82000, "hire_date": "2023-04-10", "manager_id": 101}
    ],
    "customers": [
        {"customer_id": 1, "customer_name": "Aarav Kumar", "city": "Bangalore", "country": "India", "signup_date": "2022-01-15"},
        {"customer_id": 2, "customer_name": "Diya Sen", "city": "Mumbai", "country": "India", "signup_date": "2022-03-22"},
        {"customer_id": 3, "customer_name": "Rohan Mehta", "city": "Delhi", "country": "India", "signup_date": "2022-05-10"},
        {"customer_id": 4, "customer_name": "Kavya Reddy", "city": "Hyderabad", "country": "India", "signup_date": "2022-08-14"},
        {"customer_id": 5, "customer_name": "Arjun Das", "city": "Kolkata", "country": "India", "signup_date": "2022-11-05"},
        {"customer_id": 6, "customer_name": "Zara Khan", "city": "Chennai", "country": "India", "signup_date": "2023-01-20"},
        {"customer_id": 7, "customer_name": "Manish Tiwari", "city": "Pune", "country": "India", "signup_date": "2023-03-12"}
    ],
    "orders": [
        {"order_id": 5001, "customer_id": 1, "order_date": "2023-01-10", "total_amount": 14500, "status": "Completed"},
        {"order_id": 5002, "customer_id": 2, "order_date": "2023-01-15", "total_amount": 8200, "status": "Completed"},
        {"order_id": 5003, "customer_id": 1, "order_date": "2023-02-05", "total_amount": 23000, "status": "Completed"},
        {"order_id": 5004, "customer_id": 3, "order_date": "2023-02-18", "total_amount": 4500, "status": "Completed"},
        {"order_id": 5005, "customer_id": 4, "order_date": "2023-03-01", "total_amount": 18900, "status": "Completed"},
        {"order_id": 5006, "customer_id": 2, "order_date": "2023-03-14", "total_amount": 12000, "status": "Completed"},
        {"order_id": 5007, "customer_id": 5, "order_date": "2023-04-02", "total_amount": 7600, "status": "Cancelled"},
        {"order_id": 5008, "customer_id": 1, "order_date": "2023-04-18", "total_amount": 31000, "status": "Completed"},
        {"order_id": 5009, "customer_id": 3, "order_date": "2023-05-10", "total_amount": 9500, "status": "Completed"},
        {"order_id": 5010, "customer_id": 4, "order_date": "2023-05-22", "total_amount": 21500, "status": "Completed"}
    ],
    "products": [
        {"product_id": 201, "product_name": "Data Analytics Pro Course", "category": "Courses", "price": 12000},
        {"product_id": 202, "product_name": "Machine Learning Masterclass", "category": "Courses", "price": 18000},
        {"product_id": 203, "product_name": "SQL & Power BI Toolkit", "category": "Tools", "price": 4500},
        {"product_id": 204, "product_name": "Python Data Science Handbook", "category": "Books", "price": 2500},
        {"product_id": 205, "product_name": "Statistics for Analytics Guide", "category": "Books", "price": 2000}
    ]
}

# 25 Real SQL Interview Problems
sql_problems = [
    {
        "id": "sql-1",
        "title": "Second Highest Salary",
        "difficulty": "Medium",
        "category": "Window Functions / Subqueries",
        "description": "Write a SQL query to find the second highest salary among all employees. If there is a tie for the highest salary, the second highest must still be returned correctly. Return column named `second_highest_salary`.",
        "tables": ["employees"],
        "starter_sql": "SELECT DISTINCT salary AS second_highest_salary\nFROM employees\n-- Write your query here\n;",
        "expected_sql": "SELECT MAX(salary) AS second_highest_salary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
        "hint": "You can either use a subquery filtering `salary < (SELECT MAX(salary)...)` or use `DENSE_RANK() OVER (ORDER BY salary DESC)`.",
        "explanation": "Using `MAX(salary)` with `WHERE salary < (SELECT MAX(salary))` safely handles ties for the top salary and returns `105000` as the second highest salary."
    },
    {
        "id": "sql-2",
        "title": "Department Average Salaries",
        "difficulty": "Easy",
        "category": "GROUP BY & Aggregations",
        "description": "Find the average salary for each department. Output the `dept_name` and the calculated `avg_salary` rounded to 2 decimal places, sorted in descending order of average salary.",
        "tables": ["employees", "departments"],
        "starter_sql": "SELECT d.dept_name, ROUND(AVG(e.salary), 2) AS avg_salary\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nORDER BY avg_salary DESC;",
        "expected_sql": "SELECT d.dept_name, ROUND(AVG(e.salary), 2) AS avg_salary FROM departments d JOIN employees e ON d.dept_id = e.dept_id GROUP BY d.dept_name ORDER BY avg_salary DESC;",
        "hint": "Join `departments` and `employees` on `dept_id`, then group by `dept_name`.",
        "explanation": "Joins the two tables and computes `AVG(e.salary)` for each department group."
    },
    {
        "id": "sql-3",
        "title": "Employees Earning Above Department Average",
        "difficulty": "Medium",
        "category": "Correlated Subqueries / Window Functions",
        "description": "Find all employees who earn strictly more than the average salary of their respective department. Display `emp_id`, `first_name`, `dept_id`, `salary`, and their department's average salary as `dept_avg_salary`.",
        "tables": ["employees"],
        "starter_sql": "WITH dept_avg AS (\n    SELECT emp_id, first_name, dept_id, salary,\n           ROUND(AVG(salary) OVER (PARTITION BY dept_id), 2) AS dept_avg_salary\n    FROM employees\n)\nSELECT emp_id, first_name, dept_id, salary, dept_avg_salary\nFROM dept_avg\nWHERE salary > dept_avg_salary;",
        "expected_sql": "WITH dept_avg AS (SELECT emp_id, first_name, dept_id, salary, ROUND(AVG(salary) OVER (PARTITION BY dept_id), 2) AS dept_avg_salary FROM employees) SELECT emp_id, first_name, dept_id, salary, dept_avg_salary FROM dept_avg WHERE salary > dept_avg_salary;",
        "hint": "Use a Common Table Expression (CTE) with the window function `AVG(salary) OVER (PARTITION BY dept_id)` and filter `WHERE salary > dept_avg_salary` in the outer query.",
        "explanation": "The window function calculates the department average alongside each row, allowing the outer query to filter individuals above their team average."
    },
    {
        "id": "sql-4",
        "title": "Customers with Total Spend Greater than 30,000",
        "difficulty": "Medium",
        "category": "HAVING Clause",
        "description": "Identify high-value customers whose completed order total exceeds 30,000 INR. Display `customer_id`, `customer_name`, and the `total_spend`, ordered by total spend descending.",
        "tables": ["customers", "orders"],
        "starter_sql": "SELECT c.customer_id, c.customer_name, SUM(o.total_amount) AS total_spend\nFROM customers c\nJOIN orders o ON c.customer_id = o.customer_id\nWHERE o.status = 'Completed'\nGROUP BY c.customer_id, c.customer_name\nHAVING SUM(o.total_amount) > 30000\nORDER BY total_spend DESC;",
        "expected_sql": "SELECT c.customer_id, c.customer_name, SUM(o.total_amount) AS total_spend FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed' GROUP BY c.customer_id, c.customer_name HAVING SUM(o.total_amount) > 30000 ORDER BY total_spend DESC;",
        "hint": "Remember that `WHERE` filters individual rows (status = 'Completed'), while `HAVING` filters aggregated values (`SUM(total_amount) > 30000`).",
        "explanation": "Filters completed orders first, groups by customer, and uses HAVING to keep only customers crossing the 30k threshold."
    },
    {
        "id": "sql-5",
        "title": "Customers Who Never Placed An Order",
        "difficulty": "Easy",
        "category": "LEFT JOIN / Anti-Join",
        "description": "Find all registered customers who have never placed any order in the system. Display their `customer_id`, `customer_name`, and `city`.",
        "tables": ["customers", "orders"],
        "starter_sql": "SELECT c.customer_id, c.customer_name, c.city\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;",
        "expected_sql": "SELECT c.customer_id, c.customer_name, c.city FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL;",
        "hint": "Perform a `LEFT JOIN` from customers to orders and filter for records where `o.order_id IS NULL`.",
        "explanation": "An anti-join pattern identifies non-buyers (e.g. Zara Khan and Manish Tiwari) who registered but never ordered."
    },
    {
        "id": "sql-6",
        "title": "Rank Employees by Salary Within Each Department",
        "difficulty": "Medium",
        "category": "Window Functions (DENSE_RANK)",
        "description": "Rank employees within their department based on salary in descending order. Use `DENSE_RANK()` so ties receive equal rank without skipping subsequent ranks. Display `dept_id`, `first_name`, `salary`, and `salary_rank`.",
        "tables": ["employees"],
        "starter_sql": "SELECT dept_id, first_name, salary,\n       DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS salary_rank\nFROM employees\nORDER BY dept_id, salary_rank;",
        "expected_sql": "SELECT dept_id, first_name, salary, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS salary_rank FROM employees ORDER BY dept_id, salary_rank;",
        "hint": "Use `DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)`.",
        "explanation": "`PARTITION BY dept_id` restarts the ranking counter for each separate department."
    },
    {
        "id": "sql-7",
        "title": "Monthly Revenue & Running Total",
        "difficulty": "Hard",
        "category": "Window Functions (Running Total)",
        "description": "Calculate the total revenue for each month (YYYY-MM) and compute the cumulative running total of revenue across consecutive months. Display `order_month`, `monthly_revenue`, and `running_total`.",
        "tables": ["orders"],
        "starter_sql": "WITH monthly_rev AS (\n    SELECT SUBSTR(order_date, 1, 7) AS order_month,\n           SUM(total_amount) AS monthly_revenue\n    FROM orders\n    WHERE status = 'Completed'\n    GROUP BY SUBSTR(order_date, 1, 7)\n)\nSELECT order_month, monthly_revenue,\n       SUM(monthly_revenue) OVER (ORDER BY order_month) AS running_total\nFROM monthly_rev\nORDER BY order_month;",
        "expected_sql": "WITH monthly_rev AS (SELECT SUBSTR(order_date, 1, 7) AS order_month, SUM(total_amount) AS monthly_revenue FROM orders WHERE status = 'Completed' GROUP BY SUBSTR(order_date, 1, 7)) SELECT order_month, monthly_revenue, SUM(monthly_revenue) OVER (ORDER BY order_month) AS running_total FROM monthly_rev ORDER BY order_month;",
        "hint": "First aggregate by month in a CTE, then apply `SUM(monthly_revenue) OVER (ORDER BY order_month)`.",
        "explanation": "Creates a monthly rollup and uses the default window frame `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` to build the cumulative running sum."
    },
    {
        "id": "sql-8",
        "title": "Employees Earning More Than Their Direct Manager",
        "difficulty": "Medium",
        "category": "Self-Join",
        "description": "Find all employees who earn a higher salary than their direct manager. Output `employee_name`, `employee_salary`, `manager_name`, and `manager_salary`.",
        "tables": ["employees"],
        "starter_sql": "SELECT e.first_name AS employee_name, e.salary AS employee_salary,\n       m.first_name AS manager_name, m.salary AS manager_salary\nFROM employees e\nJOIN employees m ON e.manager_id = m.emp_id\nWHERE e.salary > m.salary;",
        "expected_sql": "SELECT e.first_name AS employee_name, e.salary AS employee_salary, m.first_name AS manager_name, m.salary AS manager_salary FROM employees e JOIN employees m ON e.manager_id = m.emp_id WHERE e.salary > m.salary;",
        "hint": "Join the `employees` table to itself: `employees e` (employee) JOIN `employees m` (manager) ON `e.manager_id = m.emp_id`.",
        "explanation": "Self-joins allow comparing attributes of related rows within the same physical table."
    },
    {
        "id": "sql-9",
        "title": "Customer Retention: Repeat Buyers",
        "difficulty": "Medium",
        "category": "COUNT DISTINCT & Subqueries",
        "description": "Find all customers who have placed 2 or more completed orders. Display `customer_id`, `customer_name`, and `completed_order_count`, ordered by count descending.",
        "tables": ["customers", "orders"],
        "starter_sql": "SELECT c.customer_id, c.customer_name, COUNT(o.order_id) AS completed_order_count\nFROM customers c\nJOIN orders o ON c.customer_id = o.customer_id\nWHERE o.status = 'Completed'\nGROUP BY c.customer_id, c.customer_name\nHAVING COUNT(o.order_id) >= 2\nORDER BY completed_order_count DESC;",
        "expected_sql": "SELECT c.customer_id, c.customer_name, COUNT(o.order_id) AS completed_order_count FROM customers c JOIN orders o ON c.customer_id = o.customer_id WHERE o.status = 'Completed' GROUP BY c.customer_id, c.customer_name HAVING COUNT(o.order_id) >= 2 ORDER BY completed_order_count DESC;",
        "hint": "Filter `WHERE status = 'Completed'`, group by customer, and use `HAVING COUNT(o.order_id) >= 2`.",
        "explanation": "Identifies repeat loyal customers (e.g. Aarav Kumar with 3 orders, Diya Sen with 2 orders, Rohan Mehta with 2 orders)."
    },
    {
        "id": "sql-10",
        "title": "First and Latest Order Date for Each Customer",
        "difficulty": "Easy",
        "category": "MIN / MAX Date Aggregations",
        "description": "For each customer who has placed orders, find their earliest order date as `first_order_date` and their most recent order date as `latest_order_date`. Display `customer_id`, `customer_name`, `first_order_date`, and `latest_order_date`.",
        "tables": ["customers", "orders"],
        "starter_sql": "SELECT c.customer_id, c.customer_name,\n       MIN(o.order_date) AS first_order_date,\n       MAX(o.order_date) AS latest_order_date\nFROM customers c\nJOIN orders o ON c.customer_id = o.customer_id\nGROUP BY c.customer_id, c.customer_name\nORDER BY c.customer_id;",
        "expected_sql": "SELECT c.customer_id, c.customer_name, MIN(o.order_date) AS first_order_date, MAX(o.order_date) AS latest_order_date FROM customers c JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_id, c.customer_name ORDER BY c.customer_id;",
        "hint": "Use `MIN(o.order_date)` and `MAX(o.order_date)` grouped by customer.",
        "explanation": "Calculates customer tenure milestones, a cornerstone metric in cohort analysis and churn modeling."
    }
]

sql_problems = build_100_sql_problems(sql_problems, mock_sql_database)
print(f"Verified and built {len(sql_problems)} SQL problems.")

# 5. APTITUDE PRACTICE QUESTIONS FOR PLACEMENTS (Quantitative, Logical, Data Interpretation)
aptitude_questions = [
    {
        "id": "apt-1",
        "category": "Data Interpretation",
        "question": "A tech company's quarterly revenue (in Lakhs INR) for 2023 was: Q1: 45, Q2: 60, Q3: 75, Q4: 90. What is the percentage increase in revenue from Q1 to Q4?",
        "options": ["50%", "75%", "100%", "120%"],
        "answer": 2,
        "solution": "Formula: ((New - Old) / Old) * 100 = ((90 - 45) / 45) * 100 = (45 / 45) * 100 = 100% increase.",
        "formula": "Percentage Increase = (Absolute Increase / Initial Value) * 100"
    },
    {
        "id": "apt-2",
        "category": "Quantitative Aptitude",
        "question": "A machine learning pipeline model took 12 hours to train on 4 GPUs. How many hours would it take to train the identical model on 6 GPUs, assuming linear scaling?",
        "options": ["6 hours", "8 hours", "9 hours", "10 hours"],
        "answer": 1,
        "solution": "Total GPU-hours = 12 * 4 = 48 GPU-hours. Training time on 6 GPUs = 48 / 6 = 8 hours.",
        "formula": "Work = Men/Machines * Time (Inverse Proportion: M1 * T1 = M2 * T2)"
    },
    {
        "id": "apt-3",
        "category": "Quantitative Aptitude",
        "question": "In a dataset of 200 users, 120 use Python, 80 use SQL, and 40 use both. How many users use neither Python nor SQL?",
        "options": ["20", "30", "40", "50"],
        "answer": 2,
        "solution": "Using Set Union formula: n(Python U SQL) = n(Python) + n(SQL) - n(Both) = 120 + 80 - 40 = 160. Users using neither = 200 - 160 = 40.",
        "formula": "n(A U B) = n(A) + n(B) - n(A ∩ B)"
    },
    {
        "id": "apt-4",
        "category": "Probability & Combinatorics",
        "question": "A bag contains 5 red balls, 4 blue balls, and 3 green balls. If two balls are drawn at random without replacement, what is the probability that both are blue?",
        "options": ["1/11", "2/11", "3/22", "1/6"],
        "answer": 0,
        "solution": "Total balls = 5 + 4 + 3 = 12. P(First is Blue) = 4/12 = 1/3. P(Second is Blue) = 3/11. Total probability = (4/12) * (3/11) = 12/132 = 1/11.",
        "formula": "P(A and B) = P(A) * P(B | A)"
    },
    {
        "id": "apt-5",
        "category": "Logical Reasoning",
        "question": "Look at the sequence: 3, 7, 15, 31, 63, __. What is the next number in the series?",
        "options": ["95", "127", "128", "131"],
        "answer": 1,
        "solution": "Pattern: Each term is (2 * previous) + 1. (3*2+1=7), (7*2+1=15), (15*2+1=31), (31*2+1=63), (63*2+1=127). Alternatively, 2^(n+1) - 1.",
        "formula": "Recursive relation: a_n = 2 * a_(n-1) + 1"
    },
    {
        "id": "apt-6",
        "category": "Data Interpretation",
        "question": "In an e-commerce website, 10,000 visitors arrived. 2,000 added items to cart, and 500 completed purchase. What is the Cart Abandonment Rate?",
        "options": ["25%", "50%", "75%", "80%"],
        "answer": 2,
        "solution": "Cart Abandonment Rate = ((Users who added to cart - Users who completed purchase) / Users who added to cart) * 100 = ((2000 - 500) / 2000) * 100 = (1500 / 2000) * 100 = 75%.",
        "formula": "Cart Abandonment Rate = (Abandoned Carts / Total Carts Initiated) * 100"
    },
    {
        "id": "apt-7",
        "category": "Quantitative Aptitude",
        "question": "The average salary of 10 data analysts is 60,000 INR. When a senior manager joins the team, the average salary becomes 65,000 INR. What is the senior manager's salary?",
        "options": ["1,10,000 INR", "1,15,000 INR", "1,20,000 INR", "95,000 INR"],
        "answer": 1,
        "solution": "Total salary of 10 analysts = 10 * 60,000 = 6,00,000. Total salary of 11 people = 11 * 65,000 = 7,15,000. Manager's salary = 7,15,000 - 6,00,000 = 1,15,000 INR.",
        "formula": "New Value = (New Average * New Count) - (Old Average * Old Count)"
    },
    {
        "id": "apt-8",
        "category": "Logical Reasoning",
        "question": "Statements: (1) All algorithms are logic. (2) Some logic is code. Conclusions: I. Some algorithms are code. II. Some logic is algorithms.",
        "options": ["Only conclusion I follows", "Only conclusion II follows", "Both conclusions follow", "Neither conclusion follows"],
        "answer": 1,
        "solution": "From statement (1) 'All algorithms are logic', by immediate conversion, 'Some logic is algorithms' is necessarily true. Conclusion (I) cannot be deduced with certainty.",
        "formula": "Syllogism: Universal Affirmative (All A are B) implies Particular Affirmative (Some B are A)."
    }
]

# 6. TECHNICAL & HR INTERVIEW QUESTIONS (Curated for Data Analyst & Junior Data Scientist)
interview_questions = [
    {
        "id": "tech-1",
        "category": "SQL Scenarios",
        "role": "Data Analyst / Data Scientist",
        "question": "How do you eliminate duplicate rows from a table in SQL without dropping the table?",
        "answer": "Using a Common Table Expression (CTE) with `ROW_NUMBER()`:\n\n```sql\nWITH CTE AS (\n    SELECT *,\n           ROW_NUMBER() OVER (\n               PARTITION BY email, user_id \n               ORDER BY created_at\n           ) as rn\n    FROM users\n)\nDELETE FROM CTE WHERE rn > 1;\n```\n\nThis groups rows by duplicate candidate columns and deletes every row after the first instance.",
        "tips": "Interviewers check if you know window functions and partition by instead of naive subqueries."
    },
    {
        "id": "tech-2",
        "category": "Python & Pandas",
        "role": "Data Analyst",
        "question": "What is the difference between `df.apply()` and `df.map()` in Pandas?",
        "answer": "`df.map()` (formerly `.applymap()` on DataFrames or `.map()` on Series) operates element-wise, mapping values based on a dictionary or function.\n\n`df.apply()` applies a function along an entire axis (rows `axis=1` or columns `axis=0`), allowing access to multiple columns simultaneously for complex logic.",
        "tips": "Always mention that vectorized Pandas functions (`+`, `.str`, `.dt`) should be favored over `.apply()` for 50x-100x performance gains on large data."
    },
    {
        "id": "tech-3",
        "category": "Statistics & A/B Testing",
        "role": "Data Analyst / Scientist",
        "question": "What is A/B testing, and how do you ensure the test result is reliable?",
        "answer": "An A/B test is a controlled randomized experiment where users are split into Control (Variant A) and Treatment (Variant B).\n\nTo ensure reliability:\n1. Determine required sample size beforehand via power analysis (Power = 80%, Alpha = 0.05).\n2. Enforce true randomization to avoid selection bias.\n3. Run for full business cycles (e.g., minimum 1-2 weeks) to account for day-of-week seasonality.\n4. Check for Sample Ratio Mismatch (SRM) using a Chi-Square test before analyzing metrics.",
        "tips": "Bring up 'Sample Ratio Mismatch' and 'Minimum Detectable Effect (MDE)' to stand out in senior rounds."
    },
    {
        "id": "tech-4",
        "category": "Machine Learning",
        "role": "Data Scientist",
        "question": "Explain the Bias-Variance Tradeoff in Machine Learning.",
        "answer": "**Bias** is error from overly simplistic assumptions (underfitting, high training error, high test error).\n\n**Variance** is error from excessive sensitivity to small fluctuations in the training dataset (overfitting, low training error, high test error).\n\n**Goal**: Find the sweet spot that minimizes Total Error = Bias² + Variance + Irreducible Error, achieved using regularization (L1/L2), pruning, cross-validation, and ensemble methods.",
        "tips": "Draw the U-shaped curve in your explanation showing total error vs model complexity."
    },
    {
        "id": "tech-5",
        "category": "Business & Product Metrics",
        "role": "Data Analyst",
        "question": "What is the difference between DAU, MAU, and the 'Stickiness' ratio?",
        "answer": "**DAU**: Daily Active Users (unique users active on a given day).\n**MAU**: Monthly Active Users (unique users active across a 30-day window).\n\n**Stickiness Ratio = DAU / MAU**:\nMeasures user engagement and retention. For example, a ratio of 0.5 means the average active user logs in 15 out of 30 days. Top social apps like WhatsApp achieve > 0.6.",
        "tips": "Always clarify what constitutes an 'Active' user (e.g. logging in vs performing a key core action)."
    },
    {
        "id": "hr-1",
        "category": "HR & Behavioral (STAR)",
        "role": "Campus Placements",
        "question": "Tell me about a time you handled a messy, incomplete dataset in a college project.",
        "answer": "**Situation**: In our 2nd-year machine learning semester project, our medical dataset had 35% missing values in critical numerical columns and inconsistent categorical labels.\n\n**Task**: I was responsible for data cleaning and ensuring the data could train a reliable predictive model.\n\n**Action**: Rather than dropping rows and losing valuable data, I investigated the missingness mechanism (MCAR vs MAR). I imputed skewed numerical features using the median grouped by patient age bracket, and one-hot encoded standard categories after stripping whitespace. I also used boxplots to filter realistic physical outliers.\n\n**Result**: This boosted our model's F1-score from 0.68 to 0.86 and our team received an 'A' grade for data methodology.",
        "tips": "Always structure behavioral answers with Situation, Task, Action, and measurable Result."
    },
    {
        "id": "hr-2",
        "category": "HR & Behavioral (STAR)",
        "role": "Campus Placements",
        "question": "How do you explain complex data analytics findings to non-technical stakeholders?",
        "answer": "**Situation**: While presenting an analytics case study to faculty and external industry reviewers.\n**Task**: Presenting predictive churn models to business evaluators who had no programming background.\n**Action**: I replaced algorithm mathematical notation with visual Power BI charts showing customer lifetime value curves. I translated statistical metrics into business dollars saved: 'Identifying high-risk churn customers saves an estimated 4.2 Lakhs annually'.\n**Result**: Evaluators praised the clarity and actionable business orientation of the presentation.",
        "tips": "Focus on empathy, visual aids, and framing data in terms of business impact."
    }
]

# 7. REAL-WORLD END-TO-END PORTFOLIO PROJECTS
portfolio_projects = [
    {
        "id": "proj-1",
        "title": "E-Commerce Customer Churn & Lifetime Value Prediction",
        "difficulty": "Intermediate",
        "domain": "Data Science & Machine Learning",
        "techStack": ["Python", "Pandas", "Scikit-Learn", "Seaborn", "XGBoost"],
        "datasetUrl": "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
        "description": "Build an end-to-end predictive churn pipeline for an e-commerce platform. Perform exploratory analysis, calculate cohort retention, engineer RFM (Recency, Frequency, Monetary) features, and train an XGBoost classifier with 88% ROC-AUC.",
        "steps": [
            "Data Ingestion & Cleaning: Address missing values in TotalCharges, encode binary contract features.",
            "Exploratory Data Analysis: Visualize churn rate across payment methods, tenure groups, and monthly charges.",
            "Feature Engineering: Compute tenure-to-charge ratios, one-hot encode categorical attributes.",
            "Model Training: Train Logistic Regression, Random Forest, and XGBoost classifiers with cross-validation.",
            "Evaluation: Plot ROC-AUC curves, confusion matrix, and feature importance bar plots."
        ],
        "resumePoints": [
            "Engineered predictive churn model on 7,000+ customer records achieving 88% ROC-AUC using XGBoost and Scikit-Learn.",
            "Identified top 3 churn drivers (month-to-month contracts, electronic check payments, tenure < 6 months), providing actionable retention strategies."
        ]
    },
    {
        "id": "proj-2",
        "title": "Interactive Executive Sales & Revenue Power BI Dashboard",
        "difficulty": "Beginner to Intermediate",
        "domain": "Business Intelligence & Analytics",
        "techStack": ["Power BI", "SQL", "DAX", "Data Modeling"],
        "datasetUrl": "https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting",
        "description": "Design an executive-level BI dashboard analyzing retail superstore performance across global regions, product categories, and customer segments with dynamic drill-throughs.",
        "steps": [
            "Data Modeling: Build a clean Star Schema with Fact_Sales and Dim_Customers, Dim_Products, Dim_Date.",
            "DAX Measures: Write calculated measures for Total Revenue, YoY Growth %, Profit Margin %, and 3-Month Moving Average.",
            "Dashboard Layout: Design visual hierarchy with high-level KPI cards, revenue trend lines, and decomposition trees.",
            "Interactive Slicers: Add dynamic year/quarter filters, product category dropdowns, and bookmark-driven page navigation."
        ],
        "resumePoints": [
            "Architected a star-schema retail analytics dashboard in Power BI modeling 50,000+ sales transactions across 4 global regions.",
            "Formulated 15+ custom DAX measures for Year-over-Year growth, profit margins, and regional sales variance."
        ]
    },
    {
        "id": "proj-3",
        "title": "Financial Fraud Detection Using Imbalanced Classification",
        "difficulty": "Advanced",
        "domain": "Data Science & Security",
        "techStack": ["Python", "Pandas", "SMOTE (Imbalanced-Learn)", "Scikit-Learn", "Random Forest"],
        "datasetUrl": "https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud",
        "description": "Analyze credit card transactions with severe class imbalance (0.17% fraud cases). Apply PCA visualization, SMOTE oversampling, and optimize Precision-Recall tradeoffs to minimize false negatives.",
        "steps": [
            "Exploratory Data Analysis: Inspect PCA transaction distributions, compare normal vs fraudulent transaction amounts.",
            "Imbalance Handling: Implement Synthetic Minority Over-sampling Technique (SMOTE) and Stratified K-Fold splits.",
            "Model Tuning: Optimize Random Forest probability thresholds to maximize Recall at 92% without excessive false alarms.",
            "Cost-Benefit Matrix: Quantify business loss prevented by the detection system vs cost of customer verification."
        ],
        "resumePoints": [
            "Engineered fraud detection pipeline on 284,000+ credit card transactions featuring severe 99.8% class imbalance.",
            "Applied SMOTE oversampling and threshold tuning to achieve 92% Recall on fraudulent activity while keeping False Positive Rate under 1.5%."
        ]
    },
    {
        "id": "proj-4",
        "title": "SQL Analytics & Data Mart for SaaS Subscription Metrics",
        "difficulty": "Intermediate",
        "domain": "Data Analytics & Engineering",
        "techStack": ["PostgreSQL", "SQL Window Functions", "CTEs", "Data Mart"],
        "datasetUrl": "https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce",
        "description": "Create analytical SQL scripts modeling Monthly Recurring Revenue (MRR), Customer Churn, Net Revenue Retention (NRR), and Cohort Retention tables using CTEs and advanced window functions.",
        "steps": [
            "Database Schema: Define normalized relational tables for users, subscription plans, and billing events.",
            "Cohort Query: Write recursive CTEs to track customer retention curves across 12 monthly cohorts.",
            "Window Analytics: Utilize `LAG()`, `LEAD()`, and `SUM() OVER ()` to track expansion MRR, churned MRR, and new MRR.",
            "Data Mart Materialization: Build optimized analytical views for reporting queries."
        ],
        "resumePoints": [
            "Authored 300+ lines of modular SQL queries calculating MRR, Churn Rate, and Cohort Retention using CTEs and Window Functions.",
            "Designed analytical data mart schema reducing executive reporting query execution time by 60%."
        ]
    }
]

# 8. CURATED STUDY RESOURCES (Direct YouTube Video IDs, Notes, Official Docs, PDFs)
curated_resources = [
    {
        "id": "res-1",
        "title": "Data Analysis with Python Full Course (FreeCodeCamp)",
        "type": "video",
        "category": "Python & Data Analysis",
        "youtubeId": "r-uOLxNrNk8",
        "url": "https://www.youtube.com/watch?v=r-uOLxNrNk8",
        "author": "FreeCodeCamp / Santiago",
        "duration": "4 Hours",
        "description": "Comprehensive introduction to NumPy, Pandas, Matplotlib, and real data analysis notebooks with practical exercises."
    },
    {
        "id": "res-2",
        "title": "SQL for Beginners Full Tutorial (Alex The Analyst)",
        "type": "video",
        "category": "SQL & Relational Databases",
        "youtubeId": "7S_tz1z_5bA",
        "url": "https://www.youtube.com/watch?v=7S_tz1z_5bA",
        "author": "Alex The Analyst",
        "duration": "4 Hours",
        "description": "From SELECT queries, Joins, Group By, to Window Functions and CTEs specifically tailored for Data Analyst interviews."
    },
    {
        "id": "res-3",
        "title": "Statistics & Machine Learning Fundamentals (StatQuest)",
        "type": "video",
        "category": "Statistics & Mathematics",
        "youtubeId": "qBigTkBLU6g",
        "url": "https://www.youtube.com/watch?v=qBigTkBLU6g",
        "author": "Josh Starmer (StatQuest)",
        "duration": "Curated Series",
        "description": "Clear, visual, intuitive explanations of p-values, hypothesis testing, normal distributions, and linear regression without overwhelming math jargon."
    },
    {
        "id": "res-4",
        "title": "Complete Power BI Beginner to Pro Tutorial",
        "type": "video",
        "category": "Business Intelligence & BI Tools",
        "youtubeId": "e60ItwlZT4A",
        "url": "https://www.youtube.com/watch?v=e60ItwlZT4A",
        "author": "Luke Barousse / Kevin Stratvert",
        "duration": "3 Hours",
        "description": "Hands-on Power BI dashboard creation, Power Query data cleaning, DAX measures, and interactive report design."
    },
    {
        "id": "res-5",
        "title": "Pandas for Data Science Full Tutorial (Keith Galli)",
        "type": "video",
        "category": "Pandas & NumPy",
        "youtubeId": "vmEHCJofslg",
        "url": "https://www.youtube.com/watch?v=vmEHCJofslg",
        "author": "Keith Galli",
        "duration": "1 Hour",
        "description": "Complete walkthrough of real-world data manipulation, filtering, reading/writing files, and aggregate reporting with Pandas."
    },
    {
        "id": "res-6",
        "title": "Python Data Science Handbook (Jake VanderPlas)",
        "type": "reference",
        "category": "Comprehensive Reference",
        "url": "https://jakevdp.github.io/PythonDataScienceHandbook/",
        "author": "Jake VanderPlas (O'Reilly Open Book)",
        "duration": "Complete Book",
        "description": "The gold-standard free open-access textbook covering IPython, NumPy, Pandas, Matplotlib, and Scikit-Learn."
    },
    {
        "id": "res-7",
        "title": "Official Pandas User Guide & API Reference",
        "type": "docs",
        "category": "Pandas & NumPy",
        "url": "https://pandas.pydata.org/docs/user_guide/index.html",
        "author": "Pandas Development Team",
        "duration": "Official Docs",
        "description": "The authoritative documentation for DataFrames, Series, GroupBy, reshaping, indexing, and time series analysis."
    },
    {
        "id": "res-8",
        "title": "Mode Analytics SQL Tutorial for Data Analysts",
        "type": "reference",
        "category": "SQL & Relational Databases",
        "url": "https://mode.com/sql-tutorial/",
        "author": "Mode Analytics",
        "duration": "Interactive Tutorial",
        "description": "World-class interactive SQL course covering basic, intermediate, and advanced SQL with real business datasets."
    },
    {
        "id": "res-9",
        "title": "Official Scikit-Learn Machine Learning Documentation",
        "type": "docs",
        "category": "Machine Learning",
        "url": "https://scikit-learn.org/stable/user_guide.html",
        "author": "Scikit-Learn Developers",
        "duration": "Official Docs",
        "description": "Comprehensive guides, mathematical formulations, and code examples for regression, classification, clustering, and evaluation."
    },
    {
        "id": "res-10",
        "title": "Pandas & NumPy Quick Reference Cheat Sheet (PDF)",
        "type": "pdf",
        "category": "Cheat Sheets",
        "url": "https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf",
        "author": "Pandas Official",
        "duration": "Downloadable PDF",
        "description": "High-density 2-page printable cheatsheet covering reshaping, filtering, subsetting, and aggregation syntax."
    },
    {
        "id": "res-11",
        "title": "SQL Window Functions & Joins Cheat Sheet (PDF)",
        "type": "pdf",
        "category": "Cheat Sheets",
        "url": "https://learnsql.com/blog/sql-window-functions-cheat-sheet/sql-window-functions-cheat-sheet-a4.pdf",
        "author": "LearnSQL",
        "duration": "Downloadable PDF",
        "description": "Essential syntax guide for OVER(), PARTITION BY, LAG, LEAD, and running totals."
    },
    {
        "id": "res-12",
        "title": "Scikit-Learn Machine Learning Algorithm Cheat Sheet",
        "type": "pdf",
        "category": "Cheat Sheets",
        "url": "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html",
        "author": "Scikit-Learn",
        "duration": "Interactive Map",
        "description": "Decision flowchart guiding when to use Ridge, Lasso, Ensembles, SVMs, or Clustering based on sample size and problem type."
    }
]

# Write out the complete JavaScript file
js_content = f"""/**
 * ====================================================================
 * DATA SCIENCE & DATA ANALYTICS DOMAIN MASTER DATA
 * AI Career Guidance & Job Portal - 2nd Year Academic Track
 * Authentically Curated for Placement Preparation & Domain Mastery
 * ====================================================================
 */

window.DATA_SCIENCE_MASTER = {{
    meta: {{
        domain: "Data Science & Data Analytics",
        year: 2,
        totalWeeks: 52,
        totalMonths: 12,
        curriculumVersion: "2.0.0",
        lastUpdated: "2026-10-25"
    }},

    curriculum: {json.dumps(curriculum, indent=2)},

    weeklyTests: {json.dumps(weekly_tests, indent=2)},

    monthlyTests: {json.dumps(monthly_tests, indent=2)},

    sqlDatabase: {json.dumps(mock_sql_database, indent=2)},

    sqlProblems: {json.dumps(sql_problems, indent=2)},

    aptitudeQuestions: {json.dumps(aptitude_questions, indent=2)},

    interviewQuestions: {json.dumps(interview_questions, indent=2)},

    portfolioProjects: {json.dumps(portfolio_projects, indent=2)},

    curatedResources: {json.dumps(curated_resources, indent=2)}
}};

console.log("DATA_SCIENCE_MASTER loaded successfully: 52 weeks curriculum, 52 weekly tests, 12 monthly tests, SQL sandbox, aptitude, and interview suites.");
"""

with open(data_file_path, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"SUCCESS! Wrote master dataset to {data_file_path}")
print(f"File size: {os.path.getsize(data_file_path)} bytes")
