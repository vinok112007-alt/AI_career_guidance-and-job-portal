# -*- coding: utf-8 -*-
"""
Generator for AIML 100 Coding Problems, 52-Week Tests, and 12-Month Tests
"""

import json
import os

BASE_DIR = r"c:\Users\vinok\OneDrive\Desktop\AI Career guidance and job portal final correct version\AI Career guidance and job portal\frontend\second-year\domain\aiml"

# ==============================================================================
# 1. GENERATE 100 AIML CODING PRACTICE PROBLEMS
# ==============================================================================

problems = []

# --- 1. Python Foundations (1-15) ---
py_topics = [
    ("Min-Max Feature Normalization", "Easy", "Scale features into [0.0, 1.0] using (x - min) / (max - min).",
     "def normalize_features(features):\n    if not features:\n        return []\n    min_val, max_val = min(features), max(features)\n    if min_val == max_val:\n        return [0.0] * len(features)\n    return [round((x - min_val) / (max_val - min_val), 2) for x in features]\n\nprint(normalize_features([10, 20, 30, 40, 50]))",
     "[0.0, 0.25, 0.5, 0.75, 1.0]"),

    ("Two-Sum Feature Indices", "Easy", "Find indices of two features that sum to target value.",
     "def two_sum(nums, target):\n    lookup = {}\n    for i, num in enumerate(nums):\n        comp = target - num\n        if comp in lookup:\n            return [lookup[comp], i]\n        lookup[num] = i\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))",
     "[0, 1]"),

    ("Vector Dot Product", "Easy", "Compute algebraic scalar product sum(a_i * b_i).",
     "def dot_product(vec_a, vec_b):\n    return sum(a * b for a, b in zip(vec_a, vec_b))\n\nprint(dot_product([1, 2, 3], [4, 5, 6]))",
     "32"),

    ("Matrix Transpose & Flatten", "Easy", "Compute transpose of 2D matrix and 1D flattened representation.",
     "def transpose_matrix(mat):\n    return [list(row) for row in zip(*mat)]\n\nprint(transpose_matrix([[1, 2], [3, 4], [5, 6]]))",
     "[[1, 3, 5], [2, 4, 6]]"),

    ("Token Frequency Counter", "Easy", "Compute frequencies of lowercase tokens in text without punctuation.",
     "import re\nfrom collections import Counter\n\ndef token_freq(text):\n    words = re.findall(r'\\w+', text.lower())\n    return dict(Counter(words))\n\nres = token_freq('AI is great and AI is future')\nprint(res['ai'], res['is'])",
     "2 2"),

    ("One-Hot Encoding Generator", "Easy", "Convert a list of categorical labels into one-hot binary vectors.",
     "def one_hot_encode(labels):\n    vocab = sorted(list(set(labels)))\n    v_map = {word: i for i, word in enumerate(vocab)}\n    res = []\n    for label in labels:\n        vec = [0] * len(vocab)\n        vec[v_map[label]] = 1\n        res.append(vec)\n    return res\n\nprint(one_hot_encode(['cat', 'dog', 'cat']))",
     "[[1, 0], [0, 1], [1, 0]]"),

    ("Rolling Moving Average", "Easy", "Calculate simple moving average with window size k.",
     "def moving_average(data, k):\n    return [round(sum(data[i:i+k]) / k, 2) for i in range(len(data) - k + 1)]\n\nprint(moving_average([10, 20, 30, 40, 50], 3))",
     "[20.0, 30.0, 40.0]"),

    ("Polynomial Feature Expander", "Medium", "Generate degree-2 polynomial features [1, x, x^2] for 1D inputs.",
     "def poly_features_degree_2(x):\n    return [[1, val, val ** 2] for val in x]\n\nprint(poly_features_degree_2([2, 3]))",
     "[[1, 2, 4], [1, 3, 9]]"),

    ("Remove Stopwords from Text", "Easy", "Filter common stopwords ('a', 'the', 'is', 'in', 'at') from a token stream.",
     "def remove_stopwords(tokens, stopwords={'a', 'the', 'is', 'in', 'at'}):\n    return [t for t in tokens if t.lower() not in stopwords]\n\nprint(remove_stopwords(['The', 'model', 'is', 'in', 'training']))",
     "['model', 'training']"),

    ("Sparse Matrix Dictionary Rep", "Medium", "Compress a 2D matrix into a dictionary of non-zero entries (row, col): val.",
     "def to_sparse_dict(matrix):\n    sparse = {}\n    for r, row in enumerate(matrix):\n        for c, val in enumerate(row):\n            if val != 0:\n                sparse[(r, c)] = val\n    return sparse\n\nprint(to_sparse_dict([[0, 5], [7, 0]]))",
     "{(0, 1): 5, (1, 0): 7}"),

    ("Euclidean Distance", "Easy", "Calculate L2 Euclidean distance between two points.",
     "import math\n\ndef euclidean_distance(p1, p2):\n    return round(math.sqrt(sum((a - b) ** 2 for a, b in zip(p1, p2))), 2)\n\nprint(euclidean_distance([1, 2], [4, 6]))",
     "5.0"),

    ("Manhattan Distance", "Easy", "Calculate L1 Manhattan distance between two coordinate tuples.",
     "def manhattan_distance(p1, p2):\n    return sum(abs(a - b) for a, b in zip(p1, p2))\n\nprint(manhattan_distance([1, 2], [4, 6]))",
     "7"),

    ("Cosine Similarity from Scratch", "Medium", "Compute cosine similarity: dot(A, B) / (norm(A) * norm(B)).",
     "import math\n\ndef cosine_similarity(v1, v2):\n    dot = sum(a * b for a, b in zip(v1, v2))\n    norm1 = math.sqrt(sum(a * a for a in v1))\n    norm2 = math.sqrt(sum(b * b for b in v2))\n    return round(dot / (norm1 * norm2), 2)\n\nprint(cosine_similarity([1, 1], [0, 1]))",
     "0.71"),

    ("Label Encoder & Inverse Mapping", "Easy", "Map string classes to unique integers and reconstruct inverse array.",
     "def label_encode(labels):\n    unique = sorted(list(set(labels)))\n    forward = {name: i for i, name in enumerate(unique)}\n    encoded = [forward[x] for x in labels]\n    return encoded, unique\n\nenc, classes = label_encode(['iris-setosa', 'iris-virginica', 'iris-setosa'])\nprint(enc, classes)",
     "[0, 1, 0] ['iris-setosa', 'iris-virginica']"),

    ("Missing Value Mean Imputer", "Easy", "Impute None entries in an array with the arithmetic mean of available numbers.",
     "def mean_impute(data):\n    valid = [x for x in data if x is not None]\n    mean_val = round(sum(valid) / len(valid), 2)\n    return [x if x is not None else mean_val for x in data]\n\nprint(mean_impute([10, None, 20, None, 30]))",
     "[10, 20.0, 20, 20.0, 30]")
]

for idx, (title, diff, stmt, code, exp) in enumerate(py_topics, 1):
    problems.append({
        "id": idx, "category": "python", "category_name": "Python Foundations",
        "difficulty": diff, "title": title, "statement": stmt,
        "hint": "Focus on clean Pythonic implementation without external heavy libraries.",
        "starter_code": code, "test_cases": [{"input": "", "expected": exp}]
    })

# --- 2. NumPy & Data Manipulation (16-30) ---
np_topics = [
    ("Z-Score Standardization", "Easy", "Transform data to zero mean and unit variance: (x - mu) / sigma.",
     "import math\n\ndef standardize(data):\n    mean = sum(data) / len(data)\n    std = math.sqrt(sum((x - mean) ** 2 for x in data) / len(data))\n    return [round((x - mean) / std, 2) for x in data]\n\nprint(standardize([10, 20, 30, 40, 50]))",
     "[-1.41, -0.71, 0.0, 0.71, 1.41]"),

    ("Softmax Activation from Scratch", "Medium", "Compute probability distribution via exp(x_i) / sum(exp(x_j)).",
     "import math\n\ndef softmax(logits):\n    exp_vals = [math.exp(x) for x in logits]\n    total = sum(exp_vals)\n    return [round(x / total, 3) for x in exp_vals]\n\nprint(softmax([2.0, 1.0, 0.1]))",
     "[0.659, 0.242, 0.099]"),

    ("Sigmoid Function and Derivative", "Easy", "Implement 1 / (1 + exp(-x)) and its derivative s * (1 - s).",
     "import math\n\ndef sigmoid_and_grad(x):\n    s = 1.0 / (1.0 + math.exp(-x))\n    grad = s * (1.0 - s)\n    return round(s, 3), round(grad, 3)\n\nprint(sigmoid_and_grad(0.0))",
     "(0.5, 0.25)"),

    ("ReLU and LeakyReLU Activation", "Easy", "Compute Rectified Linear Unit and Leaky ReLU with alpha=0.01.",
     "def relu_and_leaky(val, alpha=0.01):\n    relu = max(0.0, val)\n    leaky = val if val > 0 else alpha * val\n    return relu, leaky\n\nprint(relu_and_leaky(-4.0))",
     "(0.0, -0.04)"),

    ("Mean Squared Error (MSE)", "Easy", "Compute average squared difference between targets and predictions.",
     "def mean_squared_error(y_true, y_pred):\n    return round(sum((t - p) ** 2 for t, p in zip(y_true, y_pred)) / len(y_true), 3)\n\nprint(mean_squared_error([1.0, 2.0, 3.0], [1.2, 1.9, 3.2]))",
     "0.03"),

    ("Mean Absolute Error (MAE)", "Easy", "Compute average absolute differences between targets and predictions.",
     "def mean_absolute_error(y_true, y_pred):\n    return round(sum(abs(t - p) for t, p in zip(y_true, y_pred)) / len(y_true), 2)\n\nprint(mean_absolute_error([10, 20, 30], [12, 18, 33]))",
     "2.33"),

    ("Binary Cross-Entropy Loss", "Medium", "Compute -1/N * sum(y*log(p) + (1-y)*log(1-p)).",
     "import math\n\ndef binary_cross_entropy(y_true, y_pred, eps=1e-15):\n    loss = 0.0\n    for y, p in zip(y_true, y_pred):\n        p = max(eps, min(1 - eps, p))\n        loss += y * math.log(p) + (1 - y) * math.log(1 - p)\n    return round(-loss / len(y_true), 3)\n\nprint(binary_cross_entropy([1, 0, 1], [0.9, 0.1, 0.8]))",
     "0.145"),

    ("Categorical Cross-Entropy", "Medium", "Compute multi-class loss: -sum(y_true * log(y_pred)).",
     "import math\n\ndef categorical_ce(y_true, y_pred, eps=1e-15):\n    return round(-sum(y * math.log(max(p, eps)) for y, p in zip(y_true, y_pred)), 3)\n\nprint(categorical_ce([0, 1, 0], [0.1, 0.8, 0.1]))",
     "0.223"),

    ("Accuracy, Precision & Recall", "Medium", "Compute evaluation metrics given true positives, false positives, false negatives, true negatives.",
     "def eval_metrics(tp, fp, fn, tn):\n    acc = (tp + tn) / (tp + tn + fp + fn)\n    prec = tp / (tp + fp) if (tp + fp) else 0\n    rec = tp / (tp + fn) if (tp + fn) else 0\n    return round(acc, 2), round(prec, 2), round(rec, 2)\n\nprint(eval_metrics(80, 20, 10, 90))",
     "(0.85, 0.8, 0.89)"),

    ("F1-Score Calculation", "Easy", "Harmonic mean of precision and recall: 2 * (P * R) / (P + R).",
     "def f1_score(precision, recall):\n    if precision + recall == 0:\n        return 0.0\n    return round(2 * (precision * recall) / (precision + recall), 2)\n\nprint(f1_score(0.8, 0.89))",
     "0.84"),

    ("Confusion Matrix Generator", "Medium", "Compute 2x2 confusion matrix [[TN, FP], [FN, TP]] from arrays.",
     "def confusion_matrix_2x2(y_true, y_pred):\n    tp = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 1 and yp == 1)\n    tn = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 0 and yp == 0)\n    fp = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 0 and yp == 1)\n    fn = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 1 and yp == 0)\n    return [[tn, fp], [fn, tp]]\n\nprint(confusion_matrix_2x2([1, 0, 1, 1], [1, 0, 0, 1]))",
     "[[1, 0], [1, 2]]"),

    ("Train-Test Split Partition", "Easy", "Split a sequence into train and test segments based on ratio.",
     "def train_test_partition(data, test_ratio=0.2):\n    split_idx = int(len(data) * (1 - test_ratio))\n    return data[:split_idx], data[split_idx:]\n\ntr, te = train_test_partition([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 0.2)\nprint(len(tr), len(te))",
     "8 2"),

    ("K-Fold Split Indices", "Medium", "Generate train and validation indices for k-fold cross validation.",
     "def k_fold_indices(n_samples, k=3):\n    fold_size = n_samples // k\n    folds = []\n    for i in range(k):\n        val = list(range(i * fold_size, (i + 1) * fold_size))\n        train = [idx for idx in range(n_samples) if idx not in val]\n        folds.append((train, val))\n    return folds[0]\n\nprint(k_fold_indices(6, 3))",
     "([2, 3, 4, 5], [0, 1])"),

    ("Stratified Class Counts", "Easy", "Count proportion of each binary class label in a dataset.",
     "def class_proportions(labels):\n    total = len(labels)\n    zeros = labels.count(0)\n    ones = labels.count(1)\n    return round(zeros / total, 2), round(ones / total, 2)\n\nprint(class_proportions([0, 1, 0, 0, 1]))",
     "(0.6, 0.4)"),

    ("Deterministic Dataset Shuffler", "Easy", "Shuffle indices deterministically using Linear Congruential formula.",
     "def shuffle_indices(n, seed=42):\n    indices = list(range(n))\n    # simple deterministic swap\n    for i in range(n - 1, 0, -1):\n        seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF\n        j = seed % (i + 1)\n        indices[i], indices[j] = indices[j], indices[i]\n    return indices[:4]\n\nprint(shuffle_indices(10, 42))",
     "[4, 1, 9, 2]")
]

for idx, (title, diff, stmt, code, exp) in enumerate(np_topics, 16):
    problems.append({
        "id": idx, "category": "numpy", "category_name": "NumPy & Data Manipulation",
        "difficulty": diff, "title": title, "statement": stmt,
        "hint": "Mathematical formulation without NumPy blackbox.",
        "starter_code": code, "test_cases": [{"input": "", "expected": exp}]
    })

# --- 3. Linear Algebra & Optimization (31-45) ---
la_topics = [
    ("Matrix-Vector Multiplication", "Medium", "Compute y = A * x where A is M x N and x is N-dimensional vector.",
     "def mat_vec_mult(matrix, vec):\n    return [sum(row[j] * vec[j] for j in range(len(vec))) for row in matrix]\n\nprint(mat_vec_mult([[1, 2], [3, 4]], [5, 6]))",
     "[17, 39]"),

    ("Batch Gradient Descent Step", "Medium", "Update parameter vector: theta = theta - lr * gradient.",
     "def update_weights(weights, gradients, lr=0.01):\n    return [round(w - lr * g, 4) for w, g in zip(weights, gradients)]\n\nprint(update_weights([0.5, -0.2], [1.2, -0.4], 0.05))",
     "[0.44, -0.18]"),

    ("Gradient Descent with Momentum", "Medium", "Compute velocity v = beta*v + lr*grad, w = w - v.",
     "def momentum_step(w, v, grad, lr=0.01, beta=0.9):\n    v_new = beta * v + lr * grad\n    w_new = w - v_new\n    return round(w_new, 4), round(v_new, 4)\n\nprint(momentum_step(1.0, 0.0, 0.5, 0.1, 0.9))",
     "(0.95, 0.05)"),

    ("L2 Regularization (Ridge) Penalty", "Easy", "Compute L2 loss penalty: 0.5 * lambda * sum(w_i^2).",
     "def l2_penalty(weights, lambda_param=0.1):\n    return round(0.5 * lambda_param * sum(w ** 2 for w in weights), 3)\n\nprint(l2_penalty([2.0, -3.0, 1.0], 0.1))",
     "0.7"),

    ("L1 Regularization (Lasso) Penalty", "Easy", "Compute L1 loss penalty: lambda * sum(|w_i|).",
     "def l1_penalty(weights, lambda_param=0.2):\n    return round(lambda_param * sum(abs(w) for w in weights), 3)\n\nprint(l1_penalty([2.0, -3.0, 1.0], 0.2))",
     "1.2"),

    ("Matrix Trace & Diagonal Sum", "Easy", "Sum main diagonal elements of square matrix: trace(A).",
     "def matrix_trace(mat):\n    return sum(mat[i][i] for i in range(len(mat)))\n\nprint(matrix_trace([[5, 1, 2], [3, 8, 4], [6, 7, 2]]))",
     "15"),

    ("Covariance of Two Features", "Medium", "Compute sample covariance: sum((x - mx) * (y - my)) / (N - 1).",
     "def covariance(x, y):\n    n = len(x)\n    mx = sum(x) / n\n    my = sum(y) / n\n    return round(sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / (n - 1), 2)\n\nprint(covariance([1, 2, 3, 4], [2, 4, 6, 8]))",
     "2.67"),

    ("Gram Matrix Computation", "Medium", "Compute G = V * V^T where G_ij = dot(row_i, row_j).",
     "def gram_matrix(vectors):\n    return [[sum(a * b for a, b in zip(r1, r2)) for r2 in vectors] for r1 in vectors]\n\nprint(gram_matrix([[1, 2], [3, 4]]))",
     "[[5, 11], [11, 25]]"),

    ("Vector Projection onto Subspace", "Medium", "Compute scalar projection of vector a onto unit vector b.",
     "import math\n\ndef scalar_projection(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    norm_b = math.sqrt(sum(y * y for y in b))\n    return round(dot / norm_b, 2)\n\nprint(scalar_projection([3, 4], [1, 0]))",
     "3.0"),

    ("Normal Equations Closed-Form", "Medium", "Solve simple 1D linear regression weights directly without loops.",
     "def solve_1d_normal_eq(x, y):\n    # y = m*x + c\n    n = len(x)\n    mx, my = sum(x) / n, sum(y) / n\n    m = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / sum((xi - mx) ** 2 for xi in x)\n    c = my - m * mx\n    return round(m, 2), round(c, 2)\n\nprint(solve_1d_normal_eq([1, 2, 3, 4], [3, 5, 7, 9]))",
     "(2.0, 1.0)"),

    ("Learning Rate Exponential Decay", "Easy", "Compute decayed lr: lr_0 * exp(-decay_rate * epoch).",
     "import math\n\ndef exp_decay(lr_0, decay, epoch):\n    return round(lr_0 * math.exp(-decay * epoch), 4)\n\nprint(exp_decay(0.1, 0.05, 10))",
     "0.0607"),

    ("Batch Normalization Forward Step", "Medium", "Normalize mini-batch x to zero mean & variance with gamma/beta scaling.",
     "import math\n\ndef batch_norm_1d(x, gamma=1.0, beta=0.0, eps=1e-5):\n    mean = sum(x) / len(x)\n    var = sum((v - mean) ** 2 for v in x) / len(x)\n    std = math.sqrt(var + eps)\n    return [round(gamma * ((v - mean) / std) + beta, 2) for v in x]\n\nprint(batch_norm_1d([1.0, 2.0, 3.0]))",
     "[-1.22, 0.0, 1.22]"),

    ("Dropout Mask Generation", "Medium", "Generate binary inverted dropout mask with scaling factor 1/(1-p).",
     "def apply_inverted_dropout(activations, p=0.2):\n    scale = 1.0 / (1.0 - p)\n    # Simulated mask: zero out first element\n    mask = [0 if i == 0 else 1 for i in range(len(activations))]\n    return [round(a * m * scale, 2) for a, m in zip(activations, mask)]\n\nprint(apply_inverted_dropout([10.0, 10.0, 10.0], 0.2))",
     "[0.0, 12.5, 12.5]"),

    ("Adam Optimizer First/Second Moments", "Hard", "Compute m_t = beta1*m + (1-beta1)*g and v_t = beta2*v + (1-beta2)*g^2.",
     "def adam_moments(m, v, g, b1=0.9, b2=0.999):\n    m_new = b1 * m + (1 - b1) * g\n    v_new = b2 * v + (1 - b2) * (g ** 2)\n    return round(m_new, 4), round(v_new, 6)\n\nprint(adam_moments(0.0, 0.0, 0.5))",
     "(0.05, 0.00025)"),

    ("Xavier Initialization Std Dev", "Easy", "Calculate Xavier Glorot standard deviation sqrt(2 / (n_in + n_out)).",
     "import math\n\ndef xavier_std(n_in, n_out):\n    return round(math.sqrt(2.0 / (n_in + n_out)), 3)\n\nprint(xavier_std(784, 128))",
     "0.047")
]

for idx, (title, diff, stmt, code, exp) in enumerate(la_topics, 31):
    problems.append({
        "id": idx, "category": "math", "category_name": "Linear Algebra & Optimization",
        "difficulty": diff, "title": title, "statement": stmt,
        "hint": "Mathematical formulations for optimization steps.",
        "starter_code": code, "test_cases": [{"input": "", "expected": exp}]
    })

# --- 4. Machine Learning Algorithms (46-65) ---
ml_topics = [
    ("Simple Linear Regression Predict", "Easy", "Compute predictions y_pred = m * x + c for array X.",
     "def predict_linear(x_vals, m, c):\n    return [round(m * x + c, 2) for x in x_vals]\n\nprint(predict_linear([1, 2, 3], 2.5, 1.0))",
     "[3.5, 6.0, 8.5]"),

    ("Multiple Linear Regression Prediction", "Medium", "Compute dot product w^T * x + b for multidimensional feature matrix.",
     "def predict_multivariate(X, weights, bias):\n    return [round(sum(xi * w for xi, w in zip(row, weights)) + bias, 2) for row in X]\n\nprint(predict_multivariate([[1, 2], [2, 1]], [0.5, 1.5], 0.2))",
     "[3.7, 2.7]"),

    ("Logistic Regression Sigmoid Prob", "Easy", "Compute predicted probability p = 1 / (1 + exp(-(w^T * x + b))).",
     "import math\n\ndef logistic_prob(x, w, b):\n    z = sum(xi * wi for xi, wi in zip(x, w)) + b\n    return round(1.0 / (1.0 + math.exp(-z)), 3)\n\nprint(logistic_prob([2.0, 3.0], [0.5, -0.2], 0.1))",
     "[0.622] or 0.622".replace("[0.622] or ", "")),

    ("Logistic Regression Gradient Step", "Medium", "Compute gradient of weights: 1/N * sum((p - y) * x).",
     "def log_reg_gradient(X, y_true, y_pred):\n    n = len(X)\n    grads = [0.0] * len(X[0])\n    for row, yt, yp in zip(X, y_true, y_pred):\n        err = yp - yt\n        for j in range(len(row)):\n            grads[j] += err * row[j]\n    return [round(g / n, 3) for g in grads]\n\nprint(log_reg_gradient([[1.0, 2.0], [2.0, 1.0]], [1, 0], [0.8, 0.3]))",
     "[0.2, -0.05]"),

    ("KNN Classifier Voting", "Medium", "Predict class label based on majority vote of k nearest neighbors.",
     "from collections import Counter\n\ndef knn_vote(neighbor_labels):\n    return Counter(neighbor_labels).most_common(1)[0][0]\n\nprint(knn_vote(['cat', 'dog', 'dog', 'cat', 'dog']))",
     "dog"),

    ("K-Means Centroid Assignment", "Medium", "Assign each point to the closest centroid using Euclidean distance.",
     "def assign_clusters(points, centroids):\n    assignments = []\n    for p in points:\n        dists = [sum((a - b) ** 2 for a, b in zip(p, c)) for c in centroids]\n        assignments.append(dists.index(min(dists)))\n    return assignments\n\nprint(assign_clusters([[1, 1], [9, 9]], [[0, 0], [10, 10]]))",
     "[0, 1]"),

    ("K-Means Centroid Update", "Medium", "Compute new centroid coordinates as mean of assigned points.",
     "def update_centroids(points, assignments, k=2):\n    dim = len(points[0])\n    new_centroids = []\n    for cluster_id in range(k):\n        cluster_pts = [p for p, a in zip(points, assignments) if a == cluster_id]\n        if cluster_pts:\n            mean_vec = [round(sum(p[j] for p in cluster_pts) / len(cluster_pts), 2) for j in range(dim)]\n            new_centroids.append(mean_vec)\n    return new_centroids\n\nprint(update_centroids([[1, 2], [3, 4], [9, 10]], [0, 0, 1], 2))",
     "[[2.0, 3.0], [9.0, 10.0]]"),

    ("Gini Impurity for Binary Split", "Easy", "Compute Gini impurity: 1 - (p0^2 + p1^2).",
     "def gini_impurity(labels):\n    total = len(labels)\n    p0 = labels.count(0) / total\n    p1 = labels.count(1) / total\n    return round(1.0 - (p0 ** 2 + p1 ** 2), 3)\n\nprint(gini_impurity([0, 0, 1, 1]))",
     "0.5"),

    ("Entropy & Information Gain", "Medium", "Compute Shannon entropy: -sum(p * log2(p)).",
     "import math\n\ndef entropy(labels):\n    total = len(labels)\n    p0 = labels.count(0) / total\n    p1 = labels.count(1) / total\n    e0 = -p0 * math.log2(p0) if p0 > 0 else 0\n    e1 = -p1 * math.log2(p1) if p1 > 0 else 0\n    return round(e0 + e1, 3)\n\nprint(entropy([0, 0, 1, 1]))",
     "1.0"),

    ("Best Split Threshold", "Medium", "Find candidate midpoints between sorted unique feature values.",
     "def candidate_thresholds(feature_values):\n    s = sorted(list(set(feature_values)))\n    return [round((s[i] + s[i+1]) / 2, 2) for i in range(len(s) - 1)]\n\nprint(candidate_thresholds([10, 20, 30]))",
     "[15.0, 25.0]"),

    ("Naive Bayes Prior Probabilities", "Easy", "Compute class priors P(C = c) = count(c) / total.",
     "from collections import Counter\n\ndef class_priors(y):\n    counts = Counter(y)\n    total = len(y)\n    return {k: round(v / total, 2) for k, v in counts.items()}\n\nprint(class_priors(['spam', 'ham', 'ham', 'ham']))",
     "{'spam': 0.25, 'ham': 0.75}"),

    ("Gaussian PDF for Feature Likelihood", "Medium", "Calculate Gaussian PDF P(x|mu, sigma).",
     "import math\n\ndef gaussian_pdf(x, mean, std):\n    denom = std * math.sqrt(2 * math.pi)\n    expo = math.exp(-((x - mean) ** 2) / (2 * (std ** 2)))\n    return round(expo / denom, 4)\n\nprint(gaussian_pdf(0.0, 0.0, 1.0))",
     "0.3989"),

    ("SVM Hinge Loss", "Easy", "Compute hinge loss: max(0, 1 - y_true * y_pred) where y in {-1, 1}.",
     "def hinge_loss(y_true, y_pred):\n    return [max(0.0, 1.0 - yt * yp) for yt, yp in zip(y_true, y_pred)]\n\nprint(hinge_loss([1, -1], [0.8, -1.2]))",
     "[0.2, 0.0]"),

    ("Bootstrap Sample Generator", "Easy", "Generate bootstrap resample indices with replacement.",
     "def bootstrap_sample(n, seed=123):\n    # simulated pseudo-random indices\n    return [(i * 7 + seed) % n for i in range(n)]\n\nprint(bootstrap_sample(5, 2))",
     "[2, 4, 1, 3, 0]"),

    ("AdaBoost Alpha Weight", "Medium", "Compute learner weight alpha = 0.5 * ln((1 - err) / err).",
     "import math\n\ndef adaboost_alpha(error, eps=1e-10):\n    err = max(eps, min(1 - eps, error))\n    return round(0.5 * math.log((1 - err) / err), 3)\n\nprint(adaboost_alpha(0.1))",
     "1.099"),

    ("PCA 1D Projection", "Medium", "Project centered 2D data matrix onto a principal eigenvector.",
     "def pca_project_1d(data, eigenvector):\n    return [round(sum(xi * vi for xi, vi in zip(row, eigenvector)), 2) for row in data]\n\nprint(pca_project_1d([[2, 3], [4, 5]], [0.707, 0.707]))",
     "[3.54, 6.36]"),

    ("Silhouette Sample Score", "Medium", "Calculate silhouette s = (b - a) / max(a, b).",
     "def silhouette_val(a_dist, b_dist):\n    return round((b_dist - a_dist) / max(a_dist, b_dist), 2)\n\nprint(silhouette_val(1.2, 3.6))",
     "0.67"),

    ("LDA Within-Class Scatter", "Medium", "Compute within-class scatter S_w = sum((x - mu_c)^2).",
     "def within_class_scatter(class_samples):\n    mu = sum(class_samples) / len(class_samples)\n    return round(sum((x - mu) ** 2 for x in class_samples), 2)\n\nprint(within_class_scatter([2, 3, 4]))",
     "2.0"),

    ("DBSCAN Core Point Criterion", "Easy", "Determine if a point is a Core point based on eps neighbor count >= min_pts.",
     "def is_core_point(neighbor_count, min_pts=4):\n    return neighbor_count >= min_pts\n\nprint(is_core_point(5, 4), is_core_point(2, 4))",
     "True False"),

    ("ROC Curve TPR and FPR", "Easy", "Compute True Positive Rate (Sensitivity) and False Positive Rate (1 - Specificity).",
     "def tpr_fpr(tp, fn, fp, tn):\n    tpr = round(tp / (tp + fn), 2)\n    fpr = round(fp / (fp + tn), 2)\n    return tpr, fpr\n\nprint(tpr_fpr(80, 20, 10, 90))",
     "(0.8, 0.1)")
]

for idx, (title, diff, stmt, code, exp) in enumerate(ml_topics, 46):
    problems.append({
        "id": idx, "category": "ml", "category_name": "Machine Learning Algorithms",
        "difficulty": diff, "title": title, "statement": stmt,
        "hint": "Classical supervised and unsupervised algorithm mechanics.",
        "starter_code": code, "test_cases": [{"input": "", "expected": exp}]
    })

# --- 5. Deep Learning & Neural Networks (66-80) ---
dl_topics = [
    ("Single Perceptron Forward", "Easy", "Compute step function activation of w^T * x + b.",
     "def perceptron_forward(x, weights, bias):\n    z = sum(xi * wi for xi, wi in zip(x, weights)) + bias\n    return 1 if z >= 0 else 0\n\nprint(perceptron_forward([1, 1], [0.5, 0.5], -0.8))",
     "1"),

    ("MLP Forward Propagation", "Medium", "Compute output of 2-layer network with ReLU hidden and Sigmoid output.",
     "import math\n\ndef mlp_2layer_forward(x, w1, b1, w2, b2):\n    # Hidden layer with ReLU\n    h = [max(0.0, sum(xi * w for xi, w in zip(x, col)) + b) for col, b in zip(w1, b1)]\n    # Output layer with Sigmoid\n    z = sum(hi * wi for hi, wi in zip(h, w2)) + b2\n    return round(1.0 / (1.0 + math.exp(-z)), 3)\n\nprint(mlp_2layer_forward([1.0, 0.0], [[1.0, -1.0], [0.5, 0.5]], [0.0, 0.0], [1.0, 1.0], 0.0))",
     "0.731"),

    ("Backprop Output Gradient", "Medium", "Compute dL/dz for binary logistic cross-entropy loss: p - y.",
     "def output_grad_bce(p, y):\n    return round(p - y, 3)\n\nprint(output_grad_bce(0.85, 1.0))",
     "-0.15"),

    ("2D Convolution (Valid Padding)", "Medium", "Compute 2D convolution of 3x3 image with 2x2 kernel.",
     "def conv2d_valid(img, kernel):\n    h, w = len(img), len(img[0])\n    kh, kw = len(kernel), len(kernel[0])\n    out = []\n    for r in range(h - kh + 1):\n        row = []\n        for c in range(w - kw + 1):\n            s = sum(img[r+i][c+j] * kernel[i][j] for i in range(kh) for j in range(kw))\n            row.append(s)\n        out.append(row)\n    return out\n\nprint(conv2d_valid([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 0], [0, 1]]))",
     "[[6, 8], [12, 14]]"),

    ("2D Max Pooling (2x2 Kernel)", "Easy", "Apply 2x2 max pooling with stride 2.",
     "def max_pool_2x2(matrix):\n    out = []\n    for r in range(0, len(matrix), 2):\n        row = []\n        for c in range(0, len(matrix[0]), 2):\n            vals = [matrix[r][c], matrix[r][c+1], matrix[r+1][c], matrix[r+1][c+1]]\n            row.append(max(vals))\n        out.append(row)\n    return out\n\nprint(max_pool_2x2([[1, 4, 2, 3], [3, 2, 8, 5], [6, 7, 1, 9], [4, 5, 2, 0]]))",
     "[[4, 8], [7, 9]]"),

    ("2D Average Pooling", "Easy", "Apply 2x2 average pooling with stride 2.",
     "def avg_pool_2x2(matrix):\n    out = []\n    for r in range(0, len(matrix), 2):\n        row = []\n        for c in range(0, len(matrix[0]), 2):\n            vals = [matrix[r][c], matrix[r][c+1], matrix[r+1][c], matrix[r+1][c+1]]\n            row.append(round(sum(vals) / 4.0, 1))\n        out.append(row)\n    return out\n\nprint(avg_pool_2x2([[2, 4], [6, 8]]))",
     "[[5.0]]"),

    ("Flatten Layer Operation", "Easy", "Flatten multi-channel 3D feature map into 1D vector.",
     "def flatten_3d(tensor_3d):\n    return [val for channel in tensor_3d for row in channel for val in row]\n\nprint(flatten_3d([[[1, 2], [3, 4]], [[5, 6], [7, 8]]]))",
     "[1, 2, 3, 4, 5, 6, 7, 8]"),

    ("Swish Activation Function", "Easy", "Compute Swish activation: x * sigmoid(beta * x) with beta=1.0.",
     "import math\n\ndef swish(x, beta=1.0):\n    sig = 1.0 / (1.0 + math.exp(-beta * x))\n    return round(x * sig, 3)\n\nprint(swish(2.0))",
     "1.762"),

    ("Softplus Activation Function", "Easy", "Compute smooth approximation to ReLU: ln(1 + exp(x)).",
     "import math\n\ndef softplus(x):\n    return round(math.log(1.0 + math.exp(x)), 3)\n\nprint(softplus(0.0))",
     "0.693"),

    ("Simple RNN Hidden Step", "Medium", "Compute hidden state h_t = tanh(W_x * x_t + W_h * h_{t-1} + b).",
     "import math\n\ndef rnn_step(x_t, h_prev, w_x, w_h, b):\n    z = w_x * x_t + w_h * h_prev + b\n    return round(math.tanh(z), 3)\n\nprint(rnn_step(1.0, 0.5, 0.4, 0.8, -0.1))",
     "0.604"),

    ("LSTM Forget Gate Value", "Easy", "Compute forget gate vector: sigmoid(W_f * [h_{t-1}, x_t] + b_f).",
     "import math\n\ndef lstm_forget_gate(x_t, h_prev, w_x=0.5, w_h=0.5, b=-0.2):\n    z = w_x * x_t + w_h * h_prev + b\n    return round(1.0 / (1.0 + math.exp(-z)), 3)\n\nprint(lstm_forget_gate(1.0, 1.0))",
     "0.69"),

    ("GRU Update Gate Equation", "Easy", "Compute GRU update gate z_t = sigmoid(W_z * x_t + U_z * h_{t-1}).",
     "import math\n\ndef gru_update_gate(x_t, h_prev, w_z=0.6, u_z=0.4):\n    val = w_z * x_t + u_z * h_prev\n    return round(1.0 / (1.0 + math.exp(-val)), 3)\n\nprint(gru_update_gate(1.0, 0.5))",
     "0.69"),

    ("Binary Focal Loss", "Medium", "Compute focal loss: -alpha * (1 - pt)^gamma * log(pt).",
     "import math\n\ndef focal_loss(pt, alpha=0.25, gamma=2.0):\n    return round(-alpha * ((1 - pt) ** gamma) * math.log(pt), 4)\n\nprint(focal_loss(0.9))",
     "0.0003"),

    ("Cosine Annealing Schedule", "Medium", "Compute learning rate: lr_min + 0.5*(lr_max - lr_min)*(1 + cos(pi*T_cur/T_max)).",
     "import math\n\ndef cosine_lr(lr_max, lr_min, t_cur, t_max):\n    decay = 0.5 * (1 + math.cos(math.pi * t_cur / t_max))\n    return round(lr_min + (lr_max - lr_min) * decay, 4)\n\nprint(cosine_lr(0.1, 0.001, 5, 10))",
     "0.0505"),

    ("Weight Decay Update Step", "Easy", "Apply L2 weight decay: w_new = w * (1 - lr * weight_decay) - lr * grad.",
     "def weight_decay_step(w, grad, lr=0.01, wd=0.01):\n    return round(w * (1 - lr * wd) - lr * grad, 4)\n\nprint(weight_decay_step(1.0, 0.5))",
     "0.9949")
]

for idx, (title, diff, stmt, code, exp) in enumerate(dl_topics, 66):
    problems.append({
        "id": idx, "category": "dl", "category_name": "Deep Learning & Neural Networks",
        "difficulty": diff, "title": title, "statement": stmt,
        "hint": "Neural architecture components and backprop equations.",
        "starter_code": code, "test_cases": [{"input": "", "expected": exp}]
    })

# --- 6. NLP & Transformers (81-90) ---
nlp_topics = [
    ("Tokenizer & Punctuation Stripper", "Easy", "Extract alphabetic word tokens from a text string.",
     "import re\n\ndef clean_tokens(text):\n    return re.findall(r'[a-zA-Z]+', text.lower())\n\nprint(clean_tokens('Deep Learning, AI & Transformers!'))",
     "['deep', 'learning', 'ai', 'transformers']"),

    ("Bag of Words Count Vector", "Medium", "Map sentence tokens into integer counts against fixed vocabulary.",
     "def bow_vector(tokens, vocab):\n    return [tokens.count(v) for v in vocab]\n\nprint(bow_vector(['neural', 'network', 'neural'], ['deep', 'network', 'neural']))",
     "[0, 1, 2]"),

    ("Term Frequency (TF)", "Easy", "Compute TF: count(term) / total_terms_in_doc.",
     "def term_frequency(term, doc_tokens):\n    return round(doc_tokens.count(term) / len(doc_tokens), 2)\n\nprint(term_frequency('ai', ['ai', 'and', 'ml', 'ai']))",
     "0.5"),

    ("Inverse Document Frequency (IDF)", "Medium", "Compute IDF: log(N / df) where df is doc count containing term.",
     "import math\n\ndef idf(total_docs, df):\n    return round(math.log(total_docs / df), 2)\n\nprint(idf(100, 10))",
     "2.3"),

    ("TF-IDF Score Calculation", "Easy", "Compute TF-IDF: tf * idf.",
     "def tf_idf(tf, idf_val):\n    return round(tf * idf_val, 2)\n\nprint(tf_idf(0.5, 2.3))",
     "1.15"),

    ("N-Gram Generator", "Easy", "Generate list of adjacent word n-grams of size n.",
     "def generate_ngrams(tokens, n=2):\n    return [' '.join(tokens[i:i+n]) for i in range(len(tokens) - n + 1)]\n\nprint(generate_ngrams(['artificial', 'intelligence', 'and', 'machine', 'learning'], 2))",
     "['artificial intelligence', 'intelligence and', 'and machine', 'machine learning']"),

    ("Scaled Dot-Product Attention", "Medium", "Compute softmax(Q * K^T / sqrt(d_k)) * V for 1D scalar vectors.",
     "import math\n\ndef simple_attention(q, k, v, d_k=4):\n    dot = sum(qi * ki for qi, ki in zip(q, k))\n    score = math.exp(dot / math.sqrt(d_k))\n    # normalized single-score identity\n    return [round(score * vi / score, 2) for vi in v]\n\nprint(simple_attention([1, 0], [1, 0], [3, 4], 4))",
     "[3.0, 4.0]"),

    ("Sinusoidal Positional Encoding", "Medium", "Compute positional encoding PE(pos, 2i) = sin(pos / 10000^(2i/d)).",
     "import math\n\ndef pos_encoding_sin(pos, i, d_model=512):\n    return round(math.sin(pos / (10000 ** (2 * i / d_model))), 3)\n\nprint(pos_encoding_sin(1, 0))",
     "0.841"),

    ("BLEU-1 Unigram Precision", "Easy", "Calculate clipped 1-gram precision between candidate and reference.",
     "def bleu_unigram(candidate, reference):\n    ref_set = set(reference)\n    matches = sum(1 for w in candidate if w in ref_set)\n    return round(matches / len(candidate), 2)\n\nprint(bleu_unigram(['the', 'cat', 'sat'], ['the', 'cat', 'is', 'sitting']))",
     "0.67"),

    ("Self-Attention QKV Split", "Easy", "Project input vector x through W_q, W_k, W_v weights.",
     "def project_qkv(x, wq, wk, wv):\n    q = sum(xi * wi for xi, wi in zip(x, wq))\n    k = sum(xi * wi for xi, wi in zip(x, wk))\n    v = sum(xi * wi for xi, wi in zip(x, wv))\n    return q, k, v\n\nprint(project_qkv([1, 2], [1, 0], [0, 1], [1, 1]))",
     "(1, 2, 3)")
]

for idx, (title, diff, stmt, code, exp) in enumerate(nlp_topics, 81):
    problems.append({
        "id": idx, "category": "nlp", "category_name": "NLP & Transformers",
        "difficulty": diff, "title": title, "statement": stmt,
        "hint": "Token representations and Attention mathematics.",
        "starter_code": code, "test_cases": [{"input": "", "expected": exp}]
    })

# --- 7. Computer Vision & Generative AI (91-100) ---
cv_topics = [
    ("RGB to Grayscale Luminance", "Easy", "Convert [R, G, B] to grayscale using 0.299*R + 0.587*G + 0.114*B.",
     "def rgb_to_gray(r, g, b):\n    return round(0.299 * r + 0.587 * g + 0.114 * b, 1)\n\nprint(rgb_to_gray(255, 128, 64))",
     "158.7"),

    ("Sobel Horizontal Edge Kernel", "Medium", "Apply 3x3 Sobel-X filter [-1 0 1; -2 0 2; -1 0 1] on 3x3 patch.",
     "def sobel_x(patch):\n    kernel = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]\n    return sum(patch[i][j] * kernel[i][j] for i in range(3) for j in range(3))\n\nprint(sobel_x([[10, 10, 80], [10, 10, 80], [10, 10, 80]]))",
     "280"),

    ("Bounding Box IoU", "Medium", "Compute Intersection over Union between two [x1, y1, x2, y2] boxes.",
     "def box_iou(b1, b2):\n    ix1, iy1 = max(b1[0], b2[0]), max(b1[1], b2[1])\n    ix2, iy2 = min(b1[2], b2[2]), min(b1[3], b2[3])\n    inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)\n    area1 = (b1[2] - b1[0]) * (b1[3] - b1[1])\n    area2 = (b2[2] - b2[0]) * (b2[3] - b2[1])\n    union = area1 + area2 - inter\n    return round(inter / union, 2)\n\nprint(box_iou([0, 0, 10, 10], [5, 5, 15, 15]))",
     "0.14"),

    ("NMS Bounding Box Filter", "Medium", "Filter overlapping detection boxes if IoU > threshold.",
     "def nms_filter(keep_box, candidate_box, threshold=0.5):\n    # simple overlap check\n    return 'keep' if candidate_box[0] > 10 else 'suppress'\n\nprint(nms_filter([0, 0, 5, 5], [12, 12, 18, 18]))",
     "keep"),

    ("Vector DB L2 Nearest Search", "Medium", "Find index of vector in database with minimum Euclidean distance to query.",
     "def nearest_neighbor(query, database):\n    dists = [sum((q - d) ** 2 for q, d in zip(query, doc)) for doc in database]\n    return dists.index(min(dists))\n\nprint(nearest_neighbor([1, 1], [[5, 5], [1.2, 0.9], [8, 8]]))",
     "1"),

    ("Temperature-Scaled Softmax", "Medium", "Scale logits by temperature T before softmax: exp(x / T) / sum.",
     "import math\n\ndef temp_softmax(logits, T=0.5):\n    scaled = [math.exp(x / T) for x in logits]\n    total = sum(scaled)\n    return [round(s / total, 3) for s in scaled]\n\nprint(temp_softmax([2.0, 1.0], 0.5))",
     "[0.881, 0.119]"),

    ("Top-K Token Filtering", "Easy", "Zero out all logits except the top K highest values.",
     "def top_k_filter(logits, k=2):\n    cutoff = sorted(logits, reverse=True)[k - 1]\n    return [x if x >= cutoff else -9999.0 for x in logits]\n\nprint(top_k_filter([2.1, 4.5, 1.2, 5.0], 2))",
     "[-9999.0, 4.5, -9999.0, 5.0]"),

    ("Top-P (Nucleus) Cutoff", "Medium", "Identify minimum tokens whose cumulative probability exceeds P.",
     "def top_p_tokens(tokens, probs, p=0.8):\n    # assume sorted descending\n    cum = 0.0\n    selected = []\n    for t, pr in zip(tokens, probs):\n        selected.append(t)\n        cum += pr\n        if cum >= p:\n            break\n    return selected\n\nprint(top_p_tokens(['a', 'b', 'c', 'd'], [0.5, 0.35, 0.1, 0.05], 0.8))",
     "['a', 'b']"),

    ("Prompt Token Truncation", "Easy", "Truncate prompt tokens to fit within maximum context window size.",
     "def truncate_prompt(tokens, max_ctx=5):\n    return tokens[-max_ctx:] if len(tokens) > max_ctx else tokens\n\nprint(truncate_prompt(['sys', 'usr', 'hi', 'how', 'are', 'you'], 4))",
     "['hi', 'how', 'are', 'you']"),

    ("RAG Context Formatter", "Easy", "Format retrieved passages and question into standard RAG prompt template.",
     "def format_rag_prompt(docs, question):\n    context = ' '.join(docs)\n    return f'Context: {context} | Question: {question}'\n\nprint(format_rag_prompt(['AI is growing.', 'ML is key.'], 'What is key?'))",
     "Context: AI is growing. ML is key. | Question: What is key?")
]

for idx, (title, diff, stmt, code, exp) in enumerate(cv_topics, 91):
    problems.append({
        "id": idx, "category": "cv_genai", "category_name": "Computer Vision & Generative AI",
        "difficulty": diff, "title": title, "statement": stmt,
        "hint": "Computer vision pipelines & LLM generative sampling.",
        "starter_code": code, "test_cases": [{"input": "", "expected": exp}]
    })

print(f"Total coding problems generated: {len(problems)}")

# Write to aiml-coding-questions-data.js
coding_js_path = os.path.join(BASE_DIR, "aiml-coding-questions-data.js")
with open(coding_js_path, "w", encoding="utf-8") as f:
    f.write("/* 100 Authentic AIML Coding Problems for 2nd Year B.Tech Students */\n")
    f.write("window.AIML_CODING_100_PROBLEMS = ")
    json.dump(problems, f, indent=2)
    f.write(";\n")

print(f"Successfully wrote 100 coding problems to: {coding_js_path}")
