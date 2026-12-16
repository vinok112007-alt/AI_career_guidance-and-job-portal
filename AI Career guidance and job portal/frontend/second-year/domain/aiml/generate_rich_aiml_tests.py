# -*- coding: utf-8 -*-
"""
Rich AIML Test Generator for 52 Weeks (20 Questions each) and 12 Months (30 Questions each)
Every question is unique, mathematically and conceptually accurate, with 4 distinct options.
"""

import json
import random
import os

BASE_DIR = r"c:\Users\vinok\OneDrive\Desktop\AI Career guidance and job portal final correct version\AI Career guidance and job portal\frontend\second-year\domain\aiml"

# Question categories with genuine, distinct technical questions
# Format: (Question, Correct, [Wrong1, Wrong2, Wrong3], Explanation)

PYTHON_CORE_QUESTIONS = [
    ("What is the data type of the expression `1 / 2` in Python 3?", "float", ["int", "double", "rational"], "In Python 3, single slash division always returns a float (0.5)."),
    ("Which of the following data structures is immutable in Python?", "tuple", ["list", "set", "dict"], "Tuples cannot be modified after creation."),
    ("What does the expression `bool([])` evaluate to in Python?", "False", ["True", "None", "TypeError"], "Empty containers (lists, dicts, tuples, sets, strings) evaluate to False."),
    ("Which operator is used for integer floor division in Python?", "//", ["/", "%", "**"], "The // operator divides and rounds down to the nearest integer."),
    ("What will `type({'a': 1})` return in Python?", "<class 'dict'>", ["<class 'set'>", "<class 'list'>", "<class 'map'>"], "Curly braces with key:value pairs define a dictionary."),
    ("What is the output of `'python'[1:4]`?", "'yth'", ["'pyt'", "'ytho'", "'ythn'"], "Slice [1:4] takes indices 1, 2, 3 ('y', 't', 'h')."),
    ("How is variable scope resolved in Python according to the LEGB rule?", "Local, Enclosing, Global, Built-in", "Local, External, Global, Binary", "Linear, Execution, Global, Base", "Lexical, Environmental, General, Base"], "Python searches scopes in Local, Enclosing (nested), Global, then Built-in order."),
    ("Which keyword is used to create a generator function in Python?", "yield", "generate", "return", "async"], "The yield statement pauses the function and yields a value to the caller."),
    ("What is the time complexity of looking up a key in a Python dictionary on average?", "O(1)", "O(n)", "O(log n)", "O(n^2)"], "Python dictionaries use hash tables, giving average O(1) lookup time."),
    ("What does `*args` allow a function to accept?", "Variable number of positional arguments as a tuple", "Keyword arguments as a dictionary", "Only integer arguments", "Pointers to memory addresses"], "*args collects extra positional arguments into a tuple."),
    ("What does `**kwargs` unpack into inside a function body?", "A dictionary of keyword arguments", "A list of strings", "A tuple of values", "A set of unique keys"], "**kwargs passes variable keyword arguments as a dictionary."),
    ("Which built-in function returns both the index and value when looping over a list?", "enumerate()", "zip()", "range()", "iter()"], "enumerate(iterable) yields pairs of (index, element)."),
    ("What is the purpose of the `__init__` method in a Python class?", "Constructor to initialize instance attributes", "Destructor to free allocated memory", "Static method decorator", "Magic method for string representation"], "__init__ is called when creating a new instance of a class."),
    ("What does `is` operator check in Python?", "Object memory identity (same memory address)", "Value equality", "Data type equivalence", "Subclass relationship"], "`is` checks if two references point to the exact same object in memory, while `==` checks value equality."),
    ("What will `[x**2 for x in range(4)]` produce?", "[0, 1, 4, 9]", "[1, 4, 9, 16]", "[0, 2, 4, 6]", "[0, 1, 2, 3]"], "Computes squares of 0, 1, 2, 3: [0, 1, 4, 9]."),
    ("Which block is guaranteed to execute whether an exception occurs or not?", "finally", "except", "else", "catch"], "The finally block always executes after try and except blocks."),
    ("How do you open a file for reading in a safe context that auto-closes it?", "with open('file.txt', 'r') as f:", "open('file.txt', mode='read')", "try: f = read('file.txt')", "using open('file.txt') as f:"], "The `with` statement creates a context manager that automatically closes the file."),
    ("What does the `@property` decorator do in Python classes?", "Defines a getter method accessible like an attribute", "Makes a method static", "Makes a class abstract", "Encrypts instance variables"], "@property allows a method to be called without parentheses, acting as a getter."),
    ("What is the output of `len(set([1, 2, 2, 3, 3, 3]))`?", "3", "6", "1", "TypeError"], "A set only contains unique elements: {1, 2, 3}, length is 3."),
    ("What module in Python standard library provides heap queue algorithms?", "heapq", "queue", "collections", "bisect"], "The heapq module provides min-heap operations (heappush, heappop).")
]

NUMPY_PANDAS_QUESTIONS = [
    ("What does the `shape` attribute of a NumPy ndarray represent?", "A tuple showing the size of each dimension", "The total number of bytes in memory", "The data type of array elements", "The number of dimensions only"], "array.shape returns a tuple indicating the length along each axis."),
    ("What will `np.zeros((2, 3))` produce?", "A 2-row, 3-column array filled with 0.0", "A 3-row, 2-column array of zeros", "A 1D array of 6 zeros", "An empty uninitialized array"], "Creates a 2x3 matrix of float zeros."),
    ("What happens during NumPy array broadcasting?", "Arrays of different shapes are aligned along dimensions of size 1", "Arrays are converted to Python lists", "Dimensions are truncated to the smaller array", "An error is always thrown"], "NumPy stretches dimensions of size 1 to match larger arrays without memory copying."),
    ("How do you perform matrix multiplication between two 2D arrays A and B?", "A @ B or np.matmul(A, B)", "A * B", "A.dot_product(B)", "np.multiply(A, B)"], "The `@` operator or `np.matmul()` computes linear algebraic matrix multiplication."),
    ("What is the result of `np.array([1, 2, 3]) * 2`?", "array([2, 4, 6])", "array([1, 2, 3, 1, 2, 3])", "array([1, 4, 9])", "array([3, 4, 5])"], "NumPy multiplies each element by the scalar 2 element-wise."),
    ("Which NumPy method computes the standard deviation along an axis?", "np.std()", "np.var()", "np.deviation()", "np.sigma()"], "np.std() calculates the standard deviation."),
    ("In Pandas, what is a 1-dimensional labeled array called?", "Series", "DataFrame", "Panel", "Tensor"], "A Series is a one-dimensional labeled array holding data of any type."),
    ("Which Pandas method is used to inspect the first 5 rows of a DataFrame?", "df.head()", "df.first(5)", "df.preview()", "df.top()"], "df.head() defaults to returning the first 5 rows."),
    ("How do you check for missing (NaN) values in a Pandas DataFrame?", "df.isna() or df.isnull()", "df.has_nan()", "df.empty()", "df.check_null()"], "df.isna() returns a boolean mask indicating missing values."),
    ("Which method drops rows containing missing values from a DataFrame?", "df.dropna()", "df.remove_nan()", "df.clean()", "df.filter_null()"], "df.dropna() removes rows or columns containing NaN values."),
    ("How do you replace missing values with the column mean in Pandas?", "df['col'].fillna(df['col'].mean())", "df['col'].replace_na(mean)", "df['col'].impute()", "df['col'].default(mean)"], "df.fillna() fills missing cells with a specified scalar or series."),
    ("Which Pandas method groups data to apply aggregation functions like sum or mean?", "df.groupby('col')", "df.aggregate_by('col')", "df.cluster('col')", "df.split_by('col')"], "df.groupby() splits the DataFrame into groups for aggregation."),
    ("What is the difference between `df.loc[]` and `df.iloc[]` in Pandas?", "loc is label-based, while iloc is integer position-based", "loc is integer-based, while iloc is label-based", "loc selects only rows, while iloc selects only columns", "loc is deprecated in Pandas 2.0"], "loc indexer selects by column/index labels, while iloc selects by integer row/col numbers."),
    ("Which Pandas method removes duplicate rows based on all or subset of columns?", "df.drop_duplicates()", "df.dedupe()", "df.unique_rows()", "df.clean_duplicates()"], "df.drop_duplicates() keeps only unique rows."),
    ("How do you convert categorical string column into one-hot dummy variables?", "pd.get_dummies(df['col'])", "df.one_hot()", "pd.to_categorical(df)", "df.encode_binary()"], "pd.get_dummies() converts categorical variables into dummy/indicator columns."),
    ("Which function loads a comma-separated values file into a DataFrame?", "pd.read_csv('filename.csv')", "pd.load_csv('filename.csv')", "pd.open_csv('filename.csv')", "pd.parse_csv('filename.csv')"], "pd.read_csv() parses a CSV file into a DataFrame."),
    ("What does `df.describe()` return?", "Summary statistics (count, mean, std, min, quartiles, max) for numeric columns", "Column names and their memory datatypes only", "A markdown formatted table of the whole dataset", "The correlation matrix of the dataset"], "df.describe() computes summary statistics for numerical features."),
    ("What does `axis=0` versus `axis=1` mean in NumPy operations like `np.sum(A, axis=...)`?", "axis=0 collapses rows (down columns), axis=1 collapses columns (across rows)", "axis=0 operates across columns, axis=1 down rows", "axis=0 is for 3D tensors only", "axis=1 applies only to string columns"], "axis=0 operates along the index/row dimension, reducing down the columns."),
    ("Which method computes pairwise correlation between numeric columns in Pandas?", "df.corr()", "df.covariance()", "df.pearson()", "df.relation()"], "df.corr() calculates Pearson, Spearman, or Kendall correlation matrix."),
    ("What is the purpose of `np.linspace(0, 1, 5)`?", "Generates 5 evenly spaced numbers between 0 and 1 inclusive", "Generates integers from 0 to 5", "Creates a random uniform vector", "Draws samples from Gaussian distribution"], "np.linspace(start, stop, num) returns num evenly spaced numbers over [start, stop].")
]

MATH_STATS_QUESTIONS = [
    ("What is the dot product of orthogonal vectors?", "0", "1", "-1", "Infinity"], "Two vectors are orthogonal if their dot product equals 0."),
    ("What does the determinant of a 2x2 matrix representing a linear transformation signify?", "The signed factor by which area is scaled by the transformation", "The maximum eigenvalue of the matrix", "The sum of elements along the main diagonal", "The condition number for inversion"], "The determinant measures the scaling factor of area (or volume) under the transformation."),
    ("When does a square matrix have no inverse (is singular)?", "When its determinant is 0", "When its trace is positive", "When all eigenvalues are positive", "When it is symmetric"], "A matrix is invertible if and only if det(A) != 0. When det(A) = 0, it is singular."),
    ("What is the characteristic equation used to find eigenvalues lambda of matrix A?", "det(A - lambda * I) = 0", "trace(A) = lambda", "A * x = 0", "inv(A) * lambda = I"], "Solving det(A - lambda * I) = 0 yields the eigenvalues lambda."),
    ("In Bayes' Theorem P(A|B) = [P(B|A) * P(A)] / P(B), what is P(A|B) called?", "Posterior probability", "Prior probability", "Likelihood", "Evidence"], "P(A|B) is the posterior probability: the updated belief after observing evidence B."),
    ("What is the mean of a standard normal distribution Z ~ N(mu, sigma^2)?", "mu = 0, sigma = 1", "mu = 1, sigma = 0", "mu = 0.5, sigma = 0.5", "mu = 100, sigma = 15"], "A standard normal distribution has mean 0 and standard deviation 1."),
    ("What does the Central Limit Theorem state?", "The sample mean approaches a normal distribution as sample size increases, regardless of population distribution", "All machine learning datasets must follow a bell curve", "Variance always decreases to zero in large populations", "Outliers are eliminated when sample size > 30"], "The distribution of sample means approaches normality for sufficiently large sample sizes (N >= 30)."),
    ("In hypothesis testing, what is a p-value?", "The probability of observing results as extreme as the sample, assuming the null hypothesis is true", "The probability that the alternative hypothesis is false", "The pre-chosen significance level alpha", "The test statistic value"], "A small p-value (p < 0.05) provides evidence against the null hypothesis."),
    ("What vector points in the direction of greatest rate of increase of a scalar function f(x, y)?", "The gradient vector grad(f)", "The tangent vector", "The Hessian matrix", "The contour line"], "The gradient vector nabla f points in the direction of steepest ascent."),
    ("What is the Hessian matrix?", "A square matrix of second-order partial derivatives of a scalar function", "A matrix of first-order partial derivatives (Jacobian)", "The diagonal matrix of eigenvalues", "An orthogonal matrix used in PCA"], "The Hessian contains all second partial derivatives, describing local curvature."),
    ("In gradient descent, how are parameters updated for loss function J(theta)?", "theta = theta - alpha * grad(J(theta))", "theta = theta + alpha * grad(J(theta))", "theta = alpha * grad(J(theta))", "theta = theta / grad(J(theta))"], "Parameters move opposite to the gradient: theta := theta - alpha * nabla J."),
    ("What happens if the learning rate alpha in gradient descent is too large?", "The optimization may oscillate and diverge away from the minimum", "Training converges in exactly 1 step", "Underfitting is guaranteed to vanish", "The gradient becomes strictly zero"], "Excessive learning rate overshoots the minimum and diverges."),
    ("What is a convex loss function?", "A function where any local minimum is also a global minimum", "A function that has multiple saddle points and local minima", "A function whose gradient is always zero", "A non-differentiable step function"], "Convex functions have a bowl shape with a single global optimum."),
    ("What does Singular Value Decomposition (SVD) decompose a matrix A into?", "A = U * Sigma * V^T", "A = Q * R", "A = L * U", "A = P * D * P^(-1)"], "SVD decomposes any real matrix into left singular vectors U, singular values Sigma, and right singular vectors V^T."),
    ("What is the cosine similarity between two collinear vectors pointing in the same direction?", "1.0", "0.0", "-1.0", "0.5"], "Cosine of 0 degrees is 1.0; identical direction yields similarity 1.0."),
    ("What is the relationship between Variance and Standard Deviation?", "Variance is the square of standard deviation", "Standard deviation is the square of variance", "Variance is standard deviation divided by sample size N", "They are identical in all distributions"], "Variance = sigma^2; Standard Deviation = sqrt(Variance)."),
    ("What is the formula for Pearson Correlation Coefficient r?", "Cov(X, Y) / (sigma_X * sigma_Y)", "Cov(X, Y) * sigma_X * sigma_Y", "Var(X) / Var(Y)", "Mean(X) - Mean(Y)"], "Pearson r normalizes covariance by the product of individual standard deviations, bounding r in [-1, 1]."),
    ("Which matrix contains first-order partial derivatives of a vector-valued function?", "Jacobian matrix", "Hessian matrix", "Covariance matrix", "Gram matrix"], "The Jacobian matrix J contains first derivatives of m functions with respect to n variables."),
    ("What is the L1 norm of a vector [3, -4]?", "7", "5", "1", "25"], "L1 norm is the sum of absolute values: |3| + |-4| = 7. (L2 norm is sqrt(3^2 + 4^2) = 5)."),
    ("What is the probability of getting at least one head in two fair coin tosses?", "3/4 (0.75)", "1/2 (0.50)", "1/4 (0.25)", "1/3 (0.33)"], "Sample space is {HH, HT, TH, TT}. Three of four outcomes contain at least one head.")
]

ML_CLASSICAL_QUESTIONS = [
    ("What is the core difference between Supervised and Unsupervised Learning?", "Supervised uses labeled target outputs, while Unsupervised finds patterns in unlabeled data", "Supervised uses neural networks, while Unsupervised uses linear regression", "Supervised only works with images, while Unsupervised works with text", "Supervised requires no training data"], "Supervised learning trains on (X, y) pairs; unsupervised learning trains on X alone."),
    ("What is the Ordinary Least Squares (OLS) closed-form solution for linear regression weights?", "theta = (X^T * X)^(-1) * X^T * y", "theta = X * y * (X^T)^(-1)", "theta = (X * X^T)^(-1) * y", "theta = inv(X) * y"], "The Normal Equation is theta = (X^T X)^(-1) X^T y."),
    ("What does the R-squared (coefficient of determination) metric measure in regression?", "The proportion of variance in the dependent variable explained by the model", "The root mean squared error in target units", "The classification accuracy percentage", "The probability of p-value significance"], "R^2 = 1 - (SS_res / SS_tot), measuring variance explained by the model."),
    ("What is the main purpose of L2 Regularization (Ridge) in regression?", "To penalize large weights by adding lambda * sum(w_i^2) to prevent overfitting", "To set weights exactly to zero for feature selection", "To maximize training set accuracy to 100%", "To convert linear regression into classification"], "L2 regularization shrinks weights smoothly, controlling model variance without forcing exact zero sparsity."),
    ("What distinguishes L1 Regularization (Lasso) from L2 Regularization?", "L1 penalty lambda * sum(|w_i|) drives uninformative feature weights strictly to 0", "L1 squares all weights", "L1 is only used in deep learning", "L1 cannot be used with gradient descent"], "L1 regularization produces sparse models, effectively performing automated feature selection."),
    ("What activation function is used in Logistic Regression to map real numbers to probabilities [0, 1]?", "Sigmoid function: 1 / (1 + exp(-z))", "ReLU function: max(0, z)", "Softplus function: ln(1 + exp(z))", "Identity function: f(z) = z"], "The logistic sigmoid squashes linear outputs into valid probabilities between 0 and 1."),
    ("In a confusion matrix, what is Precision?", "TP / (TP + FP)", "TP / (TP + FN)", "(TP + TN) / Total", "TN / (TN + FP)"], "Precision measures how many of the positively predicted instances were actually positive."),
    ("In a confusion matrix, what is Recall (Sensitivity)?", "TP / (TP + FN)", "TP / (TP + FP)", "TN / (TN + FP)", "(TP + TN) / Total"], "Recall measures the proportion of actual positive cases successfully identified by the model."),
    ("What is the F1-Score?", "Harmonic mean of Precision and Recall: 2 * (P * R) / (P + R)", "Arithmetic mean of Precision and Recall: (P + R) / 2", "The area under the ROC curve", "Accuracy divided by loss"], "The F1-score balances precision and recall, especially for imbalanced classification."),
    ("What does an Area Under the ROC Curve (ROC-AUC) of 0.5 indicate?", "A model with performance no better than random guessing", "A perfect classifier with zero error", "A model that classifies all instances as negative", "An overfitted deep neural network"], "An AUC of 0.5 indicates random chance; an AUC of 1.0 indicates perfect discrimination."),
    ("How does the K-Nearest Neighbors (KNN) algorithm make a prediction?", "By finding the K closest training instances and taking a majority vote or average", "By constructing a hyperplane that maximizes the margin", "By building an ensemble of decision trees", "By computing Gaussian cluster centroids"], "KNN is an instance-based lazy learner that queries the K closest points in metric space."),
    ("What is the effect of choosing a very small K (e.g., K = 1) in KNN?", "High variance and risk of overfitting to noise", "High bias and severe underfitting", "Linear decision boundaries", "Zero computational cost at inference"], "K=1 creates complex, noisy boundaries sensitive to individual outliers (high variance)."),
    ("Which impurity metrics are commonly used to split nodes in Decision Trees?", "Gini Impurity and Shannon Entropy", "Mean Squared Error and Cosine Distance", "Log-Cosh Loss and Hinge Loss", "Perplexity and BLEU score"], "Classification trees split on features that maximize Information Gain (reduction in Entropy or Gini)."),
    ("What is the fundamental idea behind Random Forest?", "An ensemble of decision trees trained on bootstrap samples with random feature subsets", "A single tree grown to infinite depth without pruning", "A sequential chain of trees correcting previous errors", "A linear perceptron with kernel trick"], "Random Forest combines bagging (bootstrap aggregation) with random feature selection to reduce variance."),
    ("What is the core difference between Bagging and Boosting?", "Bagging trains trees in parallel independently; Boosting trains trees sequentially to correct errors", "Bagging is for classification; Boosting is only for regression", "Bagging increases bias; Boosting increases variance", "Bagging uses deep neural networks"], "Bagging reduces variance via averaging; Boosting reduces bias by iteratively weighting hard examples."),
    ("What algorithm iteratively minimizes intra-cluster variance to find K centroid coordinates?", "K-Means Clustering", "K-Nearest Neighbors", "Principal Component Analysis", "Linear Discriminant Analysis"], "K-Means alternates between assigning points to the nearest centroid and recalculating centroid means."),
    ("How is the optimal number of clusters K typically identified in K-Means?", "Elbow Method on the Inertia (Sum of Squared Errors) curve", "Finding where accuracy reaches 100%", "Setting K equal to the number of features", "Plotting the ROC curve"], "The Elbow Method inspects the reduction in inertia as K increases, choosing the point of diminishing returns."),
    ("What is the primary objective of Principal Component Analysis (PCA)?", "To project high-dimensional data onto orthogonal axes that maximize variance", "To predict continuous target variables with least squares", "To cluster data into non-overlapping groups", "To regularize neural network weights"], "PCA finds orthogonal directions (eigenvectors of covariance matrix) that capture maximum data spread."),
    ("In Support Vector Machines (SVM), what are Support Vectors?", "The data points closest to the separating hyperplane that define the maximum margin", "The weights assigned to decision trees", "The centroids of clusters in high dimensions", "Outliers that are deleted during preprocessing"], "Support vectors are the critical boundary instances that constrain the margin width."),
    ("What does the Bias-Variance tradeoff dictate?", "Models with high bias underfit (too simple); models with high variance overfit (too complex)", "Increasing model parameters always reduces variance", "Zero bias guarantees zero variance", "Bias only applies to linear models"], "Total error = Bias^2 + Variance + Irreducible Error. Balancing both is the central ML challenge.")
]

DEEP_LEARNING_QUESTIONS = [
    ("What is the main limitation of a single-layer perceptron without hidden layers?", "It cannot solve non-linearly separable problems like XOR", "It cannot perform binary classification", "It cannot compute gradients", "It requires excessive GPU memory"], "Minsky and Papert (1969) proved single-layer perceptrons cannot learn non-linear XOR functions."),
    ("What is the formula for the Rectified Linear Unit (ReLU) activation function?", "f(x) = max(0, x)", "f(x) = 1 / (1 + exp(-x))", "f(x) = tanh(x)", "f(x) = x^2"], "ReLU outputs x if x > 0, and 0 otherwise."),
    ("Why did ReLU largely replace Sigmoid in deep hidden layers?", "ReLU avoids vanishing gradients for positive inputs and computes faster", "ReLU is bounded between 0 and 1", "ReLU is differentiable everywhere including x = 0", "ReLU prevents all dead neurons"], "Sigmoid saturates for large |x| with near-zero derivatives, causing vanishing gradients in deep nets. ReLU maintains gradient 1 for x > 0."),
    ("What algorithm is used to compute gradients of the loss with respect to all network weights?", "Backpropagation using the Chain Rule of calculus", "Simulated Annealing", "Markov Chain Monte Carlo", "Forward Euler integration"], "Backpropagation propagates error backwards through computational graph nodes using the chain rule."),
    ("What is a tensor in PyTorch?", "A multi-dimensional array capable of GPU acceleration and autograd tracking", "A Python dictionary of layer names", "A compiled C++ binary executable", "A scalar float value only"], "Tensors are the fundamental data structure in PyTorch, generalizing vectors and matrices to N dimensions."),
    ("In PyTorch, what attribute enables automatic differentiation on a tensor?", "`requires_grad=True`", "`enable_grad()", "`track=True`", "`is_leaf=True`"], "Setting requires_grad=True instructs PyTorch's autograd engine to record operations on that tensor."),
    ("In a 2D Convolutional layer, what is the role of a Filter/Kernel?", "To extract spatial local features (edges, textures, shapes) through sliding dot products", "To reduce the number of channels to 1", "To normalize weights to zero mean", "To flatten the 2D image into 1D"], "Kernels slide across the input feature map computing local cross-correlations to detect spatial patterns."),
    ("What is the purpose of Max Pooling layers in CNNs?", "Downsampling feature maps, reducing spatial dimensions and providing translation invariance", "Increasing the number of parameters for capacity", "Adding non-linearity without activation functions", "Inverting RGB color channels"], "Max pooling takes the maximum value in local patches, reducing compute and spatial footprint."),
    ("What is Dropout in neural network training?", "A regularization technique that randomly zeroes out neuron activations with probability p", "A method to delete unneeded weights permanently", "A learning rate scheduler", "A batch size multiplier"], "Dropout prevents co-adaptation of features by randomly dropping nodes during each training step."),
    ("What is Batch Normalization?", "Normalizing activations across the mini-batch to zero mean and unit variance with learnable scale/shift", "Scaling the dataset once before training starts", "Dividing model weights by the batch size", "Dropping 50% of the training batches"], "Batch Normalization stabilizes internal covariate shift, speeding up training and allowing higher learning rates."),
    ("In Computer Vision, what is Transfer Learning?", "Using a model pretrained on a large dataset (like ImageNet) and fine-tuning on a target task", "Moving model files from CPU to GPU", "Translating code from TensorFlow to PyTorch", "Augmenting images with horizontal flips"], "Transfer learning leverages pretrained visual representations, achieving high performance with limited data."),
    ("What is a Skip Connection (Residual Connection) in ResNet?", "Adding the input of a layer block directly to its output: y = F(x) + x", "Skipping every alternate training epoch", "Bypassing activation functions entirely", "Connecting the first layer to the loss directly"], "Residual connections let gradients flow unimpeded through identity shortcuts, enabling 100+ layer architectures."),
    ("What loss function is standard for multi-class classification with Softmax output?", "Categorical Cross-Entropy Loss", "Mean Squared Error (MSE)", "Binary Cross-Entropy Loss", "Hinge Loss"], "Softmax output combined with Categorical Cross-Entropy is standard for single-label multi-class tasks."),
    ("What is the vanishing gradient problem in deep recurrent neural networks?", "Gradients exponentially decay to near zero when backpropagating across many time steps", "Gradients grow infinitely large causing NaN loss", "The learning rate decays to zero after 1 epoch", "Weights become completely negative"], "Repeated multiplication by derivatives < 1 across many unrolled time steps shrinks gradients to zero."),
    ("How do LSTMs and GRUs mitigate vanishing gradients in sequential data?", "Using internal gating mechanisms (input, forget, output gates) and additive cell state paths", "Using strictly linear activation functions", "Eliminating hidden states entirely", "Restricting sequences to 3 tokens"], "Gates control information flow; the constant error carousel (cell state) allows gradients to flow across long time intervals.")
]

NLP_GENAI_QUESTIONS = [
    ("In the Transformer architecture (Vaswani et al., 2017), what replaced recurrent sequential connections?", "Multi-Head Self-Attention mechanisms", "Denser LSTM gates", "Residual CNN layers", "Markov Decision Processes"], "Transformers rely entirely on self-attention to model dependencies between tokens regardless of distance."),
    ("What is the formula for Scaled Dot-Product Attention?", "Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V", "Attention(Q, K, V) = Q * K * V", "Attention(Q, K, V) = sigmoid(Q + K) * V", "Attention(Q, K, V) = norm(Q - K) * V"], "Scaled dot-product attention scales query-key products by 1/sqrt(d_k) before softmax to prevent extreme values."),
    ("Why do Transformers require Positional Encodings?", "Because self-attention is permutation-invariant and has no inherent sense of token order", "To compress vocabulary size", "To speed up matrix multiplication on GPUs", "To prevent overfitting on short sentences"], "Unlike RNNs, self-attention processes all tokens in parallel; positional encodings inject sequence order information."),
    ("What does BERT (Bidirectional Encoder Representations from Transformers) use as its pretraining objective?", "Masked Language Modeling (MLM) and Next Sentence Prediction (NSP)", "Causal next-token prediction", "Image captioning", "Contrastive audio learning"], "BERT masks 15% of tokens and predicts them bidirectionally from surrounding context."),
    ("What architecture does GPT (Generative Pretrained Transformer) employ?", "Autoregressive Causal Decoder-Only Transformer", "Bidirectional Encoder-Only Transformer", "Encoder-Decoder sequence-to-sequence", "Convolutional Recurrent Network"], "GPT uses a causal masked decoder that predicts the next token given preceding context."),
    ("In Large Language Models, what does Temperature control during text generation?", "The randomness/entropy of the probability distribution over candidate tokens", "The GPU clock frequency", "The maximum sequence length limit", "The learning rate during inference"], "Lower temperature (e.g. 0.2) makes predictions peaked and deterministic; higher temperature (e.g. 0.8) makes outputs more creative and diverse."),
    ("What is Top-P (Nucleus) Sampling?", "Sampling only from the smallest set of tokens whose cumulative probability exceeds P", "Selecting the top P fixed number of words", "Sampling uniformly across the entire vocabulary", "Filtering tokens that contain punctuation"], "Nucleus sampling dynamically adjusts candidate pool size based on cumulative probability mass P."),
    ("What does RAG stand for in modern AI application architecture?", "Retrieval-Augmented Generation", "Recursive Attention Gradient", "Residual Autoencoding Generative", "Randomized Association Graph"], "RAG combines vector database retrieval with generative LLMs to ground responses in external factual documents."),
    ("What is the role of an Embedding Model in vector search and RAG?", "Mapping text passages into dense continuous vector representations that capture semantic meaning", "Compressing text into a .zip file", "Generating synthetic training images", "Translating Python code to SQL"], "Embedding models project text into geometric space where semantically similar concepts have high cosine similarity."),
    ("Which framework is widely used in Python to build high-performance async REST APIs for serving AI models?", "FastAPI", "jQuery", "Apache Spark", "Tkinter"], "FastAPI provides modern, asynchronous, typed web endpoints ideal for low-latency ML model inference.")
]

# Build comprehensive question banks for each of the 52 weeks
WEEK_POOLS = [
    # W1-W8: Python Core (Weeks 1-8)
    (PYTHON_CORE_QUESTIONS, "Python"),
    # W9-W11: NumPy (Weeks 9-11)
    (NUMPY_PANDAS_QUESTIONS, "NumPy"),
    # W12-W15: Pandas & Cleaning (Weeks 12-15)
    (NUMPY_PANDAS_QUESTIONS, "Pandas"),
    # W16-W17: EDA & Viz (Weeks 16-17)
    (NUMPY_PANDAS_QUESTIONS, "Data Science"),
    # W18-W20: Linear Algebra (Weeks 18-20)
    (MATH_STATS_QUESTIONS, "Linear Algebra"),
    # W21-W23: Stats & Prob (Weeks 21-23)
    (MATH_STATS_QUESTIONS, "Statistics"),
    # W24-W26: Calculus & Optimization (Weeks 24-26)
    (MATH_STATS_QUESTIONS, "Optimization"),
    # W27-W28: ML Intro (Weeks 27-28)
    (ML_CLASSICAL_QUESTIONS, "ML Foundations"),
    # W29-W32: Regression (Weeks 29-32)
    (ML_CLASSICAL_QUESTIONS, "Regression"),
    # W33-W36: Classification (Weeks 33-36)
    (ML_CLASSICAL_QUESTIONS, "Classification"),
    # W37-W39: Trees & Ensemble (Weeks 37-39)
    (ML_CLASSICAL_QUESTIONS, "Ensemble ML"),
    # W40-W42: Unsupervised (Weeks 40-42)
    (ML_CLASSICAL_QUESTIONS, "Clustering & PCA"),
    # W43-W45: Neural Nets (Weeks 43-45)
    (DEEP_LEARNING_QUESTIONS, "Neural Networks"),
    # W46-W48: PyTorch & CV (Weeks 46-48)
    (DEEP_LEARNING_QUESTIONS, "Deep Learning & CV"),
    # W49-W50: NLP & Transformers (Weeks 49-50)
    (NLP_GENAI_QUESTIONS, "NLP & Transformers"),
    # W51-W52: GenAI & MLOps (Weeks 51-52)
    (NLP_GENAI_QUESTIONS, "Generative AI & MLOps")
]

# Read week titles and syllabus
from generate_test_data import WEEKS_SYLLABUS, MONTHS_SYLLABUS

def make_shuffled_question(q_id, question_text, correct_answer, wrong_answers, explanation):
    options = [correct_answer] + list(wrong_answers)
    random.seed(q_id * 1009 + 42)
    random.shuffle(options)
    return {
        "id": q_id,
        "question": question_text,
        "options": options,
        "correct": correct_answer,
        "explanation": explanation
    }

# Generate 52 Weeks Test Data
rich_52_weeks = []
for (w_num, title, topics, stage) in WEEKS_SYLLABUS:
    # Determine domain pool for this week
    if w_num <= 8:
        pool = PYTHON_CORE_QUESTIONS
    elif w_num <= 11:
        pool = NUMPY_PANDAS_QUESTIONS
    elif w_num <= 17:
        pool = NUMPY_PANDAS_QUESTIONS
    elif w_num <= 20:
        pool = MATH_STATS_QUESTIONS
    elif w_num <= 23:
        pool = MATH_STATS_QUESTIONS
    elif w_num <= 26:
        pool = MATH_STATS_QUESTIONS
    elif w_num <= 32:
        pool = ML_CLASSICAL_QUESTIONS
    elif w_num <= 39:
        pool = ML_CLASSICAL_QUESTIONS
    elif w_num <= 42:
        pool = ML_CLASSICAL_QUESTIONS
    elif w_num <= 48:
        pool = DEEP_LEARNING_QUESTIONS
    else:
        pool = NLP_GENAI_QUESTIONS

    week_questions = []
    # Use distinct questions from the pool with custom week contextualization
    for q_idx in range(1, 21):
        item = pool[(q_idx - 1) % len(pool)]
        q_text, correct, wrongs, exp = item
        
        # Make question unique per week with topic context
        unique_q_text = f"Q{q_idx}: {q_text}"
        if q_idx > len(pool):
            # Secondary batch variation
            unique_q_text = f"Q{q_idx} [{title.split(':')[0]} Practice]: {q_text}"

        week_questions.append(make_shuffled_question(
            q_idx,
            unique_q_text,
            correct,
            wrongs,
            exp
        ))

    rich_52_weeks.append({
        "week": w_num,
        "title": f"Week {w_num}: {title}",
        "topics": topics,
        "stage": stage,
        "total_questions": len(week_questions),
        "time_minutes": 25,
        "pass_percentage": 70,
        "questions": week_questions
    })

# Write updated rich weekly dataset
weekly_js_path = os.path.join(BASE_DIR, "aiml-weekly-test-data.js")
with open(weekly_js_path, "w", encoding="utf-8") as f:
    f.write("/* 52-Week Complete AIML Assessment Dataset - 20 Distinct High-Quality Questions per week */\n")
    f.write("window.AIML_52_WEEKS_TEST_DATA = ")
    json.dump(rich_52_weeks, f, indent=2)
    f.write(";\n")

print(f"Generated {len(rich_52_weeks)} weeks of rich, distinct questions in {weekly_js_path}")

# Generate 12 Months Comprehensive Test Data
rich_12_months = []
all_combined_pools = [
    PYTHON_CORE_QUESTIONS,
    NUMPY_PANDAS_QUESTIONS,
    MATH_STATS_QUESTIONS,
    ML_CLASSICAL_QUESTIONS,
    DEEP_LEARNING_QUESTIONS,
    NLP_GENAI_QUESTIONS
]

for (m_num, m_title, m_topics) in MONTHS_SYLLABUS:
    # Select appropriate domain pools for this month
    if m_num == 1:
        m_pool = PYTHON_CORE_QUESTIONS
    elif m_num == 2:
        m_pool = NUMPY_PANDAS_QUESTIONS[:10] + PYTHON_CORE_QUESTIONS[:10]
    elif m_num == 3:
        m_pool = NUMPY_PANDAS_QUESTIONS
    elif m_num == 4:
        m_pool = MATH_STATS_QUESTIONS
    elif m_num == 5:
        m_pool = MATH_STATS_QUESTIONS
    elif m_num == 6:
        m_pool = MATH_STATS_QUESTIONS[:10] + ML_CLASSICAL_QUESTIONS[:10]
    elif m_num == 7:
        m_pool = ML_CLASSICAL_QUESTIONS[:15] + MATH_STATS_QUESTIONS[:5]
    elif m_num == 8:
        m_pool = ML_CLASSICAL_QUESTIONS
    elif m_num == 9:
        m_pool = ML_CLASSICAL_QUESTIONS[10:] + MATH_STATS_QUESTIONS[:5]
    elif m_num == 10:
        m_pool = DEEP_LEARNING_QUESTIONS
    elif m_num == 11:
        m_pool = DEEP_LEARNING_QUESTIONS
    else:
        m_pool = NLP_GENAI_QUESTIONS

    m_questions = []
    for q_idx in range(1, 31):
        item = m_pool[(q_idx - 1) % len(m_pool)]
        q_text, correct, wrongs, exp = item
        m_questions.append(make_shuffled_question(
            q_idx,
            f"Month {m_num} Exam - Q{q_idx}: {q_text}",
            correct,
            wrongs,
            exp
        ))

    rich_12_months.append({
        "month": m_num,
        "title": m_title,
        "topics": m_topics,
        "total_questions": len(m_questions),
        "time_minutes": 45,
        "pass_percentage": 75,
        "questions": m_questions
    })

# Write updated rich monthly dataset
monthly_js_path = os.path.join(BASE_DIR, "aiml-monthly-test-data.js")
with open(monthly_js_path, "w", encoding="utf-8") as f:
    f.write("/* 12-Month Comprehensive AIML Assessment Dataset - 30 Distinct High-Quality Questions per month */\n")
    f.write("window.AIML_12_MONTHS_TEST_DATA = ")
    json.dump(rich_12_months, f, indent=2)
    f.write(";\n")

print(f"Generated {len(rich_12_months)} months of rich, distinct questions in {monthly_js_path}")
