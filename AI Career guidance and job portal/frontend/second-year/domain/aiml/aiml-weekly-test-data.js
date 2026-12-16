/* 52-Week Complete AIML Assessment Dataset (20 Distinct Questions per week) */
window.AIML_52_WEEKS_TEST_DATA = [
  {
    "week": 1,
    "title": "Week 1: Python Core Syntax & Data Types",
    "topics": "Variables, type casting, arithmetic, logical expressions, string formatting",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is the data type of the result of `10 / 2` in Python 3?",
        "options": [
          "double",
          "int",
          "float",
          "decimal"
        ],
        "correct": "float",
        "explanation": "In Python 3, single slash division `/` always returns a float (5.0)."
      },
      {
        "id": 2,
        "question": "Which of the following built-in types is immutable in Python?",
        "options": [
          "tuple",
          "list",
          "set",
          "dict"
        ],
        "correct": "tuple",
        "explanation": "Tuples cannot be altered after creation."
      },
      {
        "id": 3,
        "question": "What does `bool([])` evaluate to in Python?",
        "options": [
          "None",
          "True",
          "Raises TypeError",
          "False"
        ],
        "correct": "False",
        "explanation": "Empty containers evaluate to boolean False in Python."
      },
      {
        "id": 4,
        "question": "What is the operator for integer floor division in Python?",
        "options": [
          "/",
          "//",
          "**",
          "%"
        ],
        "correct": "//",
        "explanation": "`//` performs floor division and rounds down to the nearest integer."
      },
      {
        "id": 5,
        "question": "What is the output of `type({'key': 123})`?",
        "options": [
          "<class 'map'>",
          "<class 'set'>",
          "<class 'dict'>",
          "<class 'object'>"
        ],
        "correct": "<class 'dict'>",
        "explanation": "Curly braces with key:value pairs define a dictionary."
      },
      {
        "id": 6,
        "question": "What does the expression `'MachineLearning'[7:]` evaluate to?",
        "options": [
          "'Learn'",
          "'Machine'",
          "'ing'",
          "'Learning'"
        ],
        "correct": "'Learning'",
        "explanation": "Slice [7:] extracts characters from index 7 to the end."
      },
      {
        "id": 7,
        "question": "Which of the following is an invalid variable name in Python?",
        "options": [
          "2nd_layer",
          "_layer2",
          "layer_2",
          "LayerTwo"
        ],
        "correct": "2nd_layer",
        "explanation": "Variable names cannot start with a numeric digit."
      },
      {
        "id": 8,
        "question": "What is the result of `3 * 'AI'` in Python?",
        "options": [
          "TypeError",
          "['AI', 'AI', 'AI']",
          "'AIAIAI'",
          "'9AI'"
        ],
        "correct": "'AIAIAI'",
        "explanation": "Multiplying a string by an integer repeats the string."
      },
      {
        "id": 9,
        "question": "What does the `is` keyword check between two variables `a` and `b`?",
        "options": [
          "Whether values are equal",
          "Whether both have the same data type",
          "Whether both variables reference the exact same memory object",
          "Whether both are defined in global scope"
        ],
        "correct": "Whether both variables reference the exact same memory object",
        "explanation": "`is` checks object identity (same memory address), unlike `==` which checks value equality."
      },
      {
        "id": 10,
        "question": "What is the return type of the built-in `input()` function?",
        "options": [
          "str",
          "int",
          "Depends on user input",
          "NoneType"
        ],
        "correct": "str",
        "explanation": "`input()` always returns the input as a string."
      },
      {
        "id": 11,
        "question": "What will `int('101', 2)` return?",
        "options": [
          "TypeError",
          "101",
          "5",
          "6"
        ],
        "correct": "5",
        "explanation": "The second argument specifies base 2 (binary): 1*4 + 0*2 + 1*1 = 5."
      },
      {
        "id": 12,
        "question": "What is the value of `type(None)`?",
        "options": [
          "<class 'NoneType'>",
          "<class 'object'>",
          "<class 'null'>",
          "<class 'void'>"
        ],
        "correct": "<class 'NoneType'>",
        "explanation": "None belongs to the singleton class `NoneType`."
      },
      {
        "id": 13,
        "question": "Which escape character creates a horizontal tab in strings?",
        "options": [
          "\\t",
          "\\n",
          "\\r",
          "\\b"
        ],
        "correct": "\\t",
        "explanation": "`\\t` inserts an ASCII horizontal tab character."
      },
      {
        "id": 14,
        "question": "What will `round(2.675, 2)` approximately return due to IEEE floating point representation?",
        "options": [
          "2.68",
          "3.0",
          "2.7",
          "2.67"
        ],
        "correct": "2.67",
        "explanation": "Python's float rounding uses round-half-to-even and binary float approximation."
      },
      {
        "id": 15,
        "question": "What is the result of `bool(-1)` in Python?",
        "options": [
          "None",
          "Raises ValueError",
          "False",
          "True"
        ],
        "correct": "True",
        "explanation": "Any non-zero integer evaluates to True in Python."
      },
      {
        "id": 16,
        "question": "How are multi-line string literals defined in Python?",
        "options": [
          "Prefixing with `#multi`",
          "Enclosing in /* */",
          "Using `begin` and `end` tags",
          "Triple quotes (''' or \"\"\")"
        ],
        "correct": "Triple quotes (''' or \"\"\")",
        "explanation": "Triple single or double quotes denote multi-line strings/docstrings."
      },
      {
        "id": 17,
        "question": "What does the `id()` built-in function return for an object?",
        "options": [
          "The hash code of its value",
          "Its reference count",
          "The unique memory address integer of the object",
          "Its index position in globals"
        ],
        "correct": "The unique memory address integer of the object",
        "explanation": "`id()` returns the identity integer (memory location) of the object."
      },
      {
        "id": 18,
        "question": "What data type is created by the literal `3 + 4j`?",
        "options": [
          "imaginary",
          "complex",
          "tuple",
          "float"
        ],
        "correct": "complex",
        "explanation": "Python has built-in support for complex numbers with imaginary suffix `j`."
      },
      {
        "id": 19,
        "question": "What will `0.1 + 0.2 == 0.3` evaluate to in Python?",
        "options": [
          "Raises TypeError",
          "None",
          "True",
          "False"
        ],
        "correct": "False",
        "explanation": "Binary IEEE-754 representation causes 0.1 + 0.2 to equal 0.30000000000000004."
      },
      {
        "id": 20,
        "question": "Which built-in function returns the string representation of an object suitable for debugging?",
        "options": [
          "format()",
          "print()",
          "str()",
          "repr()"
        ],
        "correct": "repr()",
        "explanation": "`repr()` outputs an unambiguous formal string representation."
      }
    ]
  },
  {
    "week": 2,
    "title": "Week 2: Control Flow & Loops",
    "topics": "if-elif-else, while loop, for loop, break, continue, pass, nested loops",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "Which keyword immediately terminates the innermost enclosing loop?",
        "options": [
          "pass",
          "continue",
          "break",
          "exit"
        ],
        "correct": "break",
        "explanation": "`break` terminates the current loop immediately."
      },
      {
        "id": 2,
        "question": "Which keyword skips the rest of the current iteration and advances to the next?",
        "options": [
          "continue",
          "skip",
          "next",
          "pass"
        ],
        "correct": "continue",
        "explanation": "`continue` skips remaining statements in the current iteration."
      },
      {
        "id": 3,
        "question": "What does the `pass` statement do in Python?",
        "options": [
          "Passes arguments to the parent scope",
          "Exits the current function",
          "Ignores syntax errors",
          "Acts as a null operation / placeholder"
        ],
        "correct": "Acts as a null operation / placeholder",
        "explanation": "`pass` is a syntactic placeholder that does nothing when executed."
      },
      {
        "id": 4,
        "question": "When does the `else` block of a `for` or `while` loop execute?",
        "options": [
          "When the loop condition is initially False",
          "When the loop completes normally without encountering a `break`",
          "Only when an exception is raised",
          "After every single iteration"
        ],
        "correct": "When the loop completes normally without encountering a `break`",
        "explanation": "The loop's `else` clause executes only if the loop terminates without `break`."
      },
      {
        "id": 5,
        "question": "What sequence of integers does `range(1, 10, 2)` generate?",
        "options": [
          "2, 4, 6, 8, 10",
          "1, 2, 3, 4, 5, 6, 7, 8, 9",
          "1, 3, 5, 7, 9",
          "1, 3, 5, 7"
        ],
        "correct": "1, 3, 5, 7, 9",
        "explanation": "`range(start, stop, step)` generates odd numbers from 1 up to but excluding 10."
      },
      {
        "id": 6,
        "question": "How is the conditional ternary expression structured in Python?",
        "options": [
          "`if condition then x else y`",
          "`condition ? x : y`",
          "`x ?: y`",
          "`x if condition else y`"
        ],
        "correct": "`x if condition else y`",
        "explanation": "Python uses the inline syntax `true_val if condition else false_val`."
      },
      {
        "id": 7,
        "question": "What will `for i in range(0): print(i)` output?",
        "options": [
          "Nothing (0 iterations)",
          "0",
          "None",
          "Raises ValueError"
        ],
        "correct": "Nothing (0 iterations)",
        "explanation": "range(0) produces an empty sequence, so the loop does not run."
      },
      {
        "id": 8,
        "question": "What is the order of precedence among boolean operators `not`, `and`, `or`?",
        "options": [
          "`or` > `and` > `not`",
          "Equal precedence left to right",
          "`not` > `and` > `or`",
          "`and` > `not` > `or`"
        ],
        "correct": "`not` > `and` > `or`",
        "explanation": "`not` has highest precedence, followed by `and`, then `or`."
      },
      {
        "id": 9,
        "question": "What does short-circuit evaluation mean for `A and B` in Python?",
        "options": [
          "Both A and B are always evaluated concurrently",
          "If A is truthy, B is skipped",
          "If A is falsy, B is never evaluated and A is returned",
          "The expression always evaluates to boolean True"
        ],
        "correct": "If A is falsy, B is never evaluated and A is returned",
        "explanation": "If the first operand of `and` is falsy, the result cannot be True so evaluation stops."
      },
      {
        "id": 10,
        "question": "What will `range(5, 0, -1)` produce?",
        "options": [
          "5, 4, 3, 2, 1",
          "5, 4, 3, 2, 1, 0",
          "An empty sequence",
          "4, 3, 2, 1, 0"
        ],
        "correct": "5, 4, 3, 2, 1",
        "explanation": "Step -1 decrements from 5 down to 1 (excluding stop value 0)."
      },
      {
        "id": 11,
        "question": "How many times will a nested loop with outer `range(3)` and inner `range(4)` execute the inner body?",
        "options": [
          "4 times",
          "7 times",
          "12 times",
          "9 times"
        ],
        "correct": "12 times",
        "explanation": "3 * 4 = 12 total iterations."
      },
      {
        "id": 12,
        "question": "What built-in function returns `True` if any element of an iterable is truthy?",
        "options": [
          "any()",
          "some()",
          "all()",
          "exists()"
        ],
        "correct": "any()",
        "explanation": "`any(iterable)` returns True if at least one item evaluates to True."
      },
      {
        "id": 13,
        "question": "What built-in function returns `True` only if ALL elements in an iterable are truthy?",
        "options": [
          "all()",
          "any()",
          "every()",
          "each()"
        ],
        "correct": "all()",
        "explanation": "`all(iterable)` returns True if every element is truthy."
      },
      {
        "id": 14,
        "question": "What does Python 3.10 introduce for structured pattern matching?",
        "options": [
          "switch-case keyword",
          "branch-when clause",
          "select-case block",
          "match-case statement"
        ],
        "correct": "match-case statement",
        "explanation": "Python 3.10 added `match ... case` for structural pattern matching."
      },
      {
        "id": 15,
        "question": "What will `[x for x in range(6) if x % 2 == 0]` generate?",
        "options": [
          "[0, 2, 4, 6]",
          "[1, 3, 5]",
          "[2, 4, 6]",
          "[0, 2, 4]"
        ],
        "correct": "[0, 2, 4]",
        "explanation": "Filter selects even numbers strictly less than 6."
      },
      {
        "id": 16,
        "question": "What is the output of `x = 5; print(1 < x < 10)` in Python?",
        "options": [
          "TypeError",
          "SyntaxError",
          "False",
          "True"
        ],
        "correct": "True",
        "explanation": "Python supports chained comparisons: equivalent to `(1 < x) and (x < 10)`."
      },
      {
        "id": 17,
        "question": "What will happen with code: `while True: break`?",
        "options": [
          "It runs forever",
          "Causes a stack overflow",
          "The loop terminates immediately after 1 check",
          "Raises RuntimeError"
        ],
        "correct": "The loop terminates immediately after 1 check",
        "explanation": "`break` executes on the first pass and immediately terminates."
      },
      {
        "id": 18,
        "question": "Which collection cannot be directly iterated over using a `for` loop?",
        "options": [
          "Tuple",
          "Integer primitive (e.g., `5`)",
          "Dictionary keys",
          "String"
        ],
        "correct": "Integer primitive (e.g., `5`)",
        "explanation": "Integers are not iterable and raise `TypeError: 'int' object is not iterable`."
      },
      {
        "id": 19,
        "question": "In a `for k, v in d.items():` loop on a dictionary, what does `v` represent?",
        "options": [
          "The key length",
          "The memory reference",
          "The index number",
          "The dictionary value associated with key `k`"
        ],
        "correct": "The dictionary value associated with key `k`",
        "explanation": "`dict.items()` yields `(key, value)` tuples."
      },
      {
        "id": 20,
        "question": "What does `enumerate(['a', 'b'], start=1)` yield first?",
        "options": [
          "[1, 'a']",
          "('a', 1)",
          "(0, 'a')",
          "(1, 'a')"
        ],
        "correct": "(1, 'a')",
        "explanation": "`start=1` sets the initial counter index to 1."
      }
    ]
  },
  {
    "week": 3,
    "title": "Week 3: Functions & Scope",
    "topics": "def, parameters, *args, **kwargs, lambda functions, global/local scope",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What keyword defines a standard function in Python?",
        "options": [
          "fn",
          "function",
          "def",
          "func"
        ],
        "correct": "def",
        "explanation": "`def` is the Python keyword for defining functions."
      },
      {
        "id": 2,
        "question": "What does `*args` in a function signature capture?",
        "options": [
          "Excess positional arguments as a tuple",
          "Keyword arguments as a dict",
          "Only numeric values",
          "A pointer to memory"
        ],
        "correct": "Excess positional arguments as a tuple",
        "explanation": "`*args` packs variable positional arguments into a tuple."
      },
      {
        "id": 3,
        "question": "What does `**kwargs` in a function signature capture?",
        "options": [
          "Global variables",
          "Positional arguments as a list",
          "Lambda closures",
          "Excess keyword arguments as a dictionary"
        ],
        "correct": "Excess keyword arguments as a dictionary",
        "explanation": "`**kwargs` packs keyword arguments into a dictionary."
      },
      {
        "id": 4,
        "question": "What is the acronym for Python variable scope resolution order?",
        "options": [
          "BLEG",
          "LEGB (Local, Enclosing, Global, Built-in)",
          "GEBL",
          "LIFO"
        ],
        "correct": "LEGB (Local, Enclosing, Global, Built-in)",
        "explanation": "Python searches Local, then Enclosing (closures), then Global, then Built-in."
      },
      {
        "id": 5,
        "question": "Which keyword allows modifying a variable defined at module level inside a function?",
        "options": [
          "outer",
          "nonlocal",
          "global",
          "public"
        ],
        "correct": "global",
        "explanation": "`global` tells Python that a variable name refers to module-level scope."
      },
      {
        "id": 6,
        "question": "Which keyword allows modifying a variable in an outer enclosing (non-global) scope?",
        "options": [
          "outer",
          "global",
          "closure",
          "nonlocal"
        ],
        "correct": "nonlocal",
        "explanation": "`nonlocal` is used inside nested functions to bind to outer enclosing scope."
      },
      {
        "id": 7,
        "question": "How are anonymous single-expression functions defined in Python?",
        "options": [
          "lambda arguments: expression",
          "def anonymous()",
          "func(x) -> y",
          "arrow x => y"
        ],
        "correct": "lambda arguments: expression",
        "explanation": "`lambda` creates anonymous inline functions."
      },
      {
        "id": 8,
        "question": "What will `(lambda x, y: x * y)(3, 4)` evaluate to?",
        "options": [
          "7",
          "None",
          "12",
          "TypeError"
        ],
        "correct": "12",
        "explanation": "The lambda multiplies 3 by 4, producing 12."
      },
      {
        "id": 9,
        "question": "What happens if a mutable object (like a list `[]`) is used as a default parameter value?",
        "options": [
          "A fresh list is allocated on every call",
          "Python raises a SyntaxError",
          "It is created once at function definition time and shared across calls",
          "The list becomes read-only"
        ],
        "correct": "It is created once at function definition time and shared across calls",
        "explanation": "Default arguments are evaluated once when the function is defined, leading to shared state."
      },
      {
        "id": 10,
        "question": "What does a function return if no `return` statement is explicitly reached?",
        "options": [
          "None",
          "0",
          "undefined",
          "False"
        ],
        "correct": "None",
        "explanation": "Python functions implicitly return `None` when exiting without a value."
      },
      {
        "id": 11,
        "question": "What does `map(func, iterable)` return in Python 3?",
        "options": [
          "A dictionary",
          "A list of transformed elements",
          "A map iterator object",
          "A single aggregated value"
        ],
        "correct": "A map iterator object",
        "explanation": "`map` in Python 3 returns an iterator, evaluated lazily."
      },
      {
        "id": 12,
        "question": "What does `filter(lambda x: x > 0, [-2, 0, 3, 5])` yield when converted to a list?",
        "options": [
          "[3, 5]",
          "[]",
          "[-2, 0]",
          "[0, 3, 5]"
        ],
        "correct": "[3, 5]",
        "explanation": "`filter` keeps only elements where the predicate returns True."
      },
      {
        "id": 13,
        "question": "What module provides `reduce()` in Python 3?",
        "options": [
          "functools",
          "itertools",
          "collections",
          "builtins"
        ],
        "correct": "functools",
        "explanation": "`reduce` was moved from builtins to `functools` in Python 3."
      },
      {
        "id": 14,
        "question": "What is a closure in Python?",
        "options": [
          "A function that has terminated",
          "A private module method",
          "A class destructor",
          "A nested function that retains access to variables from its enclosing lexical scope"
        ],
        "correct": "A nested function that retains access to variables from its enclosing lexical scope",
        "explanation": "Closures encapsulate outer scope variables even after the outer function has finished."
      },
      {
        "id": 15,
        "question": "What is the output of `def f(a, b=2): return a + b; print(f(a=1, 3))`?",
        "options": [
          "5",
          "TypeError",
          "4",
          "SyntaxError: positional argument follows keyword argument"
        ],
        "correct": "SyntaxError: positional argument follows keyword argument",
        "explanation": "Positional arguments cannot follow keyword arguments in function calls."
      },
      {
        "id": 16,
        "question": "Can a Python function return multiple values separated by commas?",
        "options": [
          "Only if typed as a C struct",
          "Yes, returned as a dictionary",
          "No, Python only allows returning one scalar",
          "Yes, they are packed into and returned as a tuple"
        ],
        "correct": "Yes, they are packed into and returned as a tuple",
        "explanation": "`return a, b` packs `(a, b)` into a tuple."
      },
      {
        "id": 17,
        "question": "What does `func.__doc__` store?",
        "options": [
          "The byte-code compilation trace",
          "The execution timestamp",
          "The docstring written inside triple quotes in the function body",
          "The list of arguments"
        ],
        "correct": "The docstring written inside triple quotes in the function body",
        "explanation": "`__doc__` holds the documentation string of the function."
      },
      {
        "id": 18,
        "question": "What is the time complexity of calling a user-defined function without recursion?",
        "options": [
          "O(log N)",
          "O(1) overhead",
          "O(stack_depth)",
          "O(N)"
        ],
        "correct": "O(1) overhead",
        "explanation": "Function invocation overhead in the frame stack is O(1)."
      },
      {
        "id": 19,
        "question": "What decorator in `functools` caches function results based on arguments?",
        "options": [
          "@functools.store",
          "@functools.cache_all",
          "@functools.memoize",
          "@functools.lru_cache"
        ],
        "correct": "@functools.lru_cache",
        "explanation": "`@lru_cache` provides Least Recently Used caching for memoization."
      },
      {
        "id": 20,
        "question": "What type annotation syntax denotes a function returning an integer in Python 3.5+?",
        "options": [
          "`def f(x) : as int`",
          "`int def f(int x)`",
          "`def f(x): returns int`",
          "`def f(x: int) -> int:`"
        ],
        "correct": "`def f(x: int) -> int:`",
        "explanation": "Python uses PEP 484 type hints: `def f(x: int) -> int:`."
      }
    ]
  },
  {
    "week": 4,
    "title": "Week 4: Object-Oriented Programming (OOP)",
    "topics": "Classes, objects, __init__, self, encapsulation, inheritance, polymorphism",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What method acts as the instance constructor in Python classes?",
        "options": [
          "__construct__",
          "__new__",
          "__init__",
          "__start__"
        ],
        "correct": "__init__",
        "explanation": "`__init__` initializes instance attributes when a new object is created."
      },
      {
        "id": 2,
        "question": "What does the `self` parameter represent in an instance method?",
        "options": [
          "The specific instance of the class calling the method",
          "The class object itself",
          "A global namespace pointer",
          "The parent base class"
        ],
        "correct": "The specific instance of the class calling the method",
        "explanation": "`self` refers to the active instance on which the method is invoked."
      },
      {
        "id": 3,
        "question": "How is single inheritance declared in Python?",
        "options": [
          "`class Child : Parent:`",
          "`class Child extends Parent:`",
          "`class Child implements Parent:`",
          "`class Child(Parent):`"
        ],
        "correct": "`class Child(Parent):`",
        "explanation": "Inherited classes are specified in parentheses following the class name."
      },
      {
        "id": 4,
        "question": "What built-in function is used to invoke methods from the superclass?",
        "options": [
          "parent()",
          "super()",
          "prior()",
          "base()"
        ],
        "correct": "super()",
        "explanation": "`super()` returns a proxy object delegating method calls to a parent or sibling class."
      },
      {
        "id": 5,
        "question": "What does prefixing an attribute name with a double underscore `__name` trigger?",
        "options": [
          "Marking it static",
          "Making it fully unreadable in memory",
          "Name mangling to prevent accidental namespace collisions",
          "Making it read-only constant"
        ],
        "correct": "Name mangling to prevent accidental namespace collisions",
        "explanation": "Python mangles `__attr` to `_ClassName__attr` to avoid subclass naming clashes."
      },
      {
        "id": 6,
        "question": "What is polymorphism in Python OOP?",
        "options": [
          "Converting objects into JSON strings",
          "Restricting classes to a single instance",
          "Hiding method code from bytecode",
          "The ability of different classes to respond to the same method interface"
        ],
        "correct": "The ability of different classes to respond to the same method interface",
        "explanation": "Polymorphism enables different objects to be accessed through the same method signature."
      },
      {
        "id": 7,
        "question": "Which decorator defines a method that operates on the class rather than an instance?",
        "options": [
          "@classmethod",
          "@staticmethod",
          "@property",
          "@abstractmethod"
        ],
        "correct": "@classmethod",
        "explanation": "`@classmethod` receives `cls` as its first parameter instead of `self`."
      },
      {
        "id": 8,
        "question": "What decorator defines a method that does not access `self` or `cls`?",
        "options": [
          "@classmethod",
          "@helper",
          "@staticmethod",
          "@instance"
        ],
        "correct": "@staticmethod",
        "explanation": "`@staticmethod` behaves like a plain function placed inside a class namespace."
      },
      {
        "id": 9,
        "question": "What dunder method defines the string representation returned by `str(obj)`?",
        "options": [
          "__repr__",
          "__format__",
          "__str__",
          "__print__"
        ],
        "correct": "__str__",
        "explanation": "`__str__` returns an informal, readable string representation."
      },
      {
        "id": 10,
        "question": "What dunder method defines the formal debugging representation returned by `repr(obj)`?",
        "options": [
          "__repr__",
          "__str__",
          "__debug__",
          "__dict__"
        ],
        "correct": "__repr__",
        "explanation": "`__repr__` aims to return an unambiguous string often executable as code."
      },
      {
        "id": 11,
        "question": "What does `isinstance(obj, ClassName)` return?",
        "options": [
          "Memory address of obj",
          "The type object of obj",
          "True if obj is an instance or subclass instance of ClassName",
          "Class hierarchy string"
        ],
        "correct": "True if obj is an instance or subclass instance of ClassName",
        "explanation": "`isinstance` checks if an object conforms to a class or inheritance hierarchy."
      },
      {
        "id": 12,
        "question": "What does `issubclass(Child, Parent)` check?",
        "options": [
          "Whether Child derives from Parent directly or indirectly",
          "Whether instances exist",
          "Whether both classes share methods",
          "Whether Child has more methods than Parent"
        ],
        "correct": "Whether Child derives from Parent directly or indirectly",
        "explanation": "`issubclass` tests if a class is derived from another class."
      },
      {
        "id": 13,
        "question": "What is Multiple Inheritance in Python?",
        "options": [
          "A class deriving from more than one base class",
          "A class having multiple instances",
          "A class with multiple constructors",
          "Inheriting across multiple files"
        ],
        "correct": "A class deriving from more than one base class",
        "explanation": "Python natively supports deriving from multiple parent classes: `class C(A, B):`."
      },
      {
        "id": 14,
        "question": "What algorithm resolves method order in multiple inheritance?",
        "options": [
          "Depth-First Search without backtracking",
          "Random Selection",
          "Breadth-First Dijkstra",
          "C3 Linearization (Method Resolution Order - MRO)"
        ],
        "correct": "C3 Linearization (Method Resolution Order - MRO)",
        "explanation": "Python uses the C3 Linearization algorithm to determine the `__mro__`."
      },
      {
        "id": 15,
        "question": "How do you inspect the Method Resolution Order of class `C`?",
        "options": [
          "`C.mro_tree`",
          "`C.hierarchy()`",
          "`C.get_parents()`",
          "`C.mro()` or `C.__mro__`"
        ],
        "correct": "`C.mro()` or `C.__mro__`",
        "explanation": "`C.mro()` returns the list of classes in lookup order."
      },
      {
        "id": 16,
        "question": "What module in standard library provides abstract base classes?",
        "options": [
          "oop",
          "types",
          "abstract",
          "abc"
        ],
        "correct": "abc",
        "explanation": "The `abc` module provides `ABC` and `@abstractmethod`."
      },
      {
        "id": 17,
        "question": "What happens when you try to instantiate a class with unimplemented `@abstractmethod`s?",
        "options": [
          "Creates empty null instance",
          "Silently deletes methods",
          "Raises TypeError: Can't instantiate abstract class",
          "Compiles to warning"
        ],
        "correct": "Raises TypeError: Can't instantiate abstract class",
        "explanation": "Classes with incomplete abstract methods cannot be instantiated."
      },
      {
        "id": 18,
        "question": "What does the `@property` decorator allow?",
        "options": [
          "Making an attribute static",
          "Calling a getter method as if it were a normal attribute without parentheses",
          "Freezing instance attributes",
          "Encrypting the attribute"
        ],
        "correct": "Calling a getter method as if it were a normal attribute without parentheses",
        "explanation": "`@property` enables pythonic getter/setter syntax."
      },
      {
        "id": 19,
        "question": "What special attribute stores an object's writable attributes in a dictionary?",
        "options": [
          "__attrs__",
          "__data__",
          "__slots__",
          "__dict__"
        ],
        "correct": "__dict__",
        "explanation": "`obj.__dict__` contains the instance's attribute-value mapping."
      },
      {
        "id": 20,
        "question": "What does defining `__slots__` in a class accomplish?",
        "options": [
          "Encrypts class methods",
          "Makes all attributes public",
          "Allows unlimited dynamic attributes",
          "Prevents creation of `__dict__` and saves memory by reserving fixed attribute space"
        ],
        "correct": "Prevents creation of `__dict__` and saves memory by reserving fixed attribute space",
        "explanation": "`__slots__` reduces memory footprint by replacing `__dict__` with fixed descriptors."
      }
    ]
  },
  {
    "week": 5,
    "title": "Week 5: Advanced Python Features",
    "topics": "Decorators, generators, yield, iterators, list/dict comprehensions",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W5-Q1] What is the foundational role of Decorators in the context of Advanced Python Features?",
        "options": [
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It provides rigorous mathematical or algorithmic guarantees for Decorators.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Decorators.",
        "explanation": "Decorators establishes the foundational behavior and properties in Advanced Python Features."
      },
      {
        "id": 2,
        "question": "[W5-Q2] How is generators typically implemented or configured in Advanced Python Features?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity.",
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for generators."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for generators.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for generators."
      },
      {
        "id": 3,
        "question": "[W5-Q3] What is the asymptotic time or space complexity characteristic of yield?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Advanced Python Features bounds computational footprint for yield."
      },
      {
        "id": 4,
        "question": "[W5-Q4] What trade-off arises when increasing the complexity or sensitivity of iterators?",
        "options": [
          "It removes the need for validation datasets.",
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning iterators directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W5-Q5] Which diagnostic indicator reveals that list/dict comprehensions is poorly configured in Advanced Python Features?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of list/dict comprehensions."
      },
      {
        "id": 6,
        "question": "[W5-Q6] What mathematical property must Decorators satisfy in Advanced Python Features?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Advanced Python Features relies on well-behaved mathematical properties of Decorators."
      },
      {
        "id": 7,
        "question": "[W5-Q7] How does generators affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of generators stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W5-Q8] When working with high-dimensional datasets, how does yield mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "yield reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W5-Q9] In supervised learning pipelines, what preprocessing step is essential before applying iterators?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Converting continuous variables to random string tokens.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in iterators."
      },
      {
        "id": 10,
        "question": "[W5-Q10] What is the effect of applying L2 regularization to list/dict comprehensions in Advanced Python Features?",
        "options": [
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W5-Q11] How is Decorators evaluated on an independent test dataset in Advanced Python Features?",
        "options": [
          "By counting the number of comments in source code.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W5-Q12] What happens when generators encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W5-Q13] In modern machine learning frameworks, how is yield accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for yield."
      },
      {
        "id": 14,
        "question": "[W5-Q14] What assumption does iterators typically make regarding feature distributions in Advanced Python Features?",
        "options": [
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W5-Q15] What hyperparameter directly governs the behavior of list/dict comprehensions in Advanced Python Features?",
        "options": [
          "The monitor screen resolution.",
          "The number of characters in the dataset filename.",
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of list/dict comprehensions."
      },
      {
        "id": 16,
        "question": "[W5-Q16] Why is cross-validation critical when benchmarking Decorators?",
        "options": [
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W5-Q17] How does generators handle non-linear decision boundaries in Advanced Python Features?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W5-Q18] In multi-class settings, how does yield generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W5-Q19] What is the primary risk of data leakage when implementing iterators?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W5-Q20] In production AI architectures, how is list/dict comprehensions monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 6,
    "title": "Week 6: File I/O & Exception Handling",
    "topics": "try-except-finally, open(), read/write modes, with statement, custom exceptions",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W6-Q1] What is the foundational role of try-except-finally in the context of File I/O & Exception Handling?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It provides rigorous mathematical or algorithmic guarantees for try-except-finally."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for try-except-finally.",
        "explanation": "try-except-finally establishes the foundational behavior and properties in File I/O & Exception Handling."
      },
      {
        "id": 2,
        "question": "[W6-Q2] How is open() typically implemented or configured in File I/O & Exception Handling?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for open().",
          "By writing manual assembly language instructions.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for open().",
        "explanation": "Standard frameworks provide optimized, modular abstractions for open()."
      },
      {
        "id": 3,
        "question": "[W6-Q3] What is the asymptotic time or space complexity characteristic of read/write modes?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in File I/O & Exception Handling bounds computational footprint for read/write modes."
      },
      {
        "id": 4,
        "question": "[W6-Q4] What trade-off arises when increasing the complexity or sensitivity of with statement?",
        "options": [
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately.",
          "It guarantees 100% test accuracy across all unseen distributions."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning with statement directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W6-Q5] Which diagnostic indicator reveals that custom exceptions is poorly configured in File I/O & Exception Handling?",
        "options": [
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of custom exceptions."
      },
      {
        "id": 6,
        "question": "[W6-Q6] What mathematical property must try-except-finally satisfy in File I/O & Exception Handling?",
        "options": [
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers.",
          "All matrix eigenvalues must strictly equal -1."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of File I/O & Exception Handling relies on well-behaved mathematical properties of try-except-finally."
      },
      {
        "id": 7,
        "question": "[W6-Q7] How does open() affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of open() stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W6-Q8] When working with high-dimensional datasets, how does read/write modes mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "read/write modes reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W6-Q9] In supervised learning pipelines, what preprocessing step is essential before applying with statement?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in with statement."
      },
      {
        "id": 10,
        "question": "[W6-Q10] What is the effect of applying L2 regularization to custom exceptions in File I/O & Exception Handling?",
        "options": [
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W6-Q11] How is try-except-finally evaluated on an independent test dataset in File I/O & Exception Handling?",
        "options": [
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W6-Q12] What happens when open() encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W6-Q13] In modern machine learning frameworks, how is read/write modes accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for read/write modes."
      },
      {
        "id": 14,
        "question": "[W6-Q14] What assumption does with statement typically make regarding feature distributions in File I/O & Exception Handling?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W6-Q15] What hyperparameter directly governs the behavior of custom exceptions in File I/O & Exception Handling?",
        "options": [
          "The operating system version number.",
          "The monitor screen resolution.",
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of custom exceptions."
      },
      {
        "id": 16,
        "question": "[W6-Q16] Why is cross-validation critical when benchmarking try-except-finally?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W6-Q17] How does open() handle non-linear decision boundaries in File I/O & Exception Handling?",
        "options": [
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime.",
          "By calculating only the arithmetic mean of targets.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W6-Q18] In multi-class settings, how does read/write modes generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W6-Q19] What is the primary risk of data leakage when implementing with statement?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Model weights being printed to the console.",
          "GPU temperature exceeding safe thresholds.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W6-Q20] In production AI architectures, how is custom exceptions monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By disabling all incoming user requests.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By restarting the server every 10 seconds."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 7,
    "title": "Week 7: Data Structures in Python",
    "topics": "Lists, tuples, sets, dictionaries, collections (deque, Counter, defaultdict)",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W7-Q1] What is the foundational role of Lists in the context of Data Structures in Python?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Lists.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Lists.",
        "explanation": "Lists establishes the foundational behavior and properties in Data Structures in Python."
      },
      {
        "id": 2,
        "question": "[W7-Q2] How is tuples typically implemented or configured in Data Structures in Python?",
        "options": [
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity.",
          "By applying standard library abstractions with calibrated hyperparameters for tuples.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for tuples.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for tuples."
      },
      {
        "id": 3,
        "question": "[W7-Q3] What is the asymptotic time or space complexity characteristic of sets?",
        "options": [
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Data Structures in Python bounds computational footprint for sets."
      },
      {
        "id": 4,
        "question": "[W7-Q4] What trade-off arises when increasing the complexity or sensitivity of dictionaries?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning dictionaries directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W7-Q5] Which diagnostic indicator reveals that collections (deque is poorly configured in Data Structures in Python?",
        "options": [
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of collections (deque."
      },
      {
        "id": 6,
        "question": "[W7-Q6] What mathematical property must Counter satisfy in Data Structures in Python?",
        "options": [
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Data Structures in Python relies on well-behaved mathematical properties of Counter."
      },
      {
        "id": 7,
        "question": "[W7-Q7] How does defaultdict) affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch.",
          "It permanently sets all partial derivatives to zero."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of defaultdict) stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W7-Q8] When working with high-dimensional datasets, how does Lists mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By randomly deleting 90% of samples without replacement."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "Lists reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W7-Q9] In supervised learning pipelines, what preprocessing step is essential before applying tuples?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in tuples."
      },
      {
        "id": 10,
        "question": "[W7-Q10] What is the effect of applying L2 regularization to sets in Data Structures in Python?",
        "options": [
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W7-Q11] How is dictionaries evaluated on an independent test dataset in Data Structures in Python?",
        "options": [
          "By checking how fast the model compiles on CPU.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By counting the number of comments in source code."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W7-Q12] What happens when collections (deque encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W7-Q13] In modern machine learning frameworks, how is Counter accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Counter."
      },
      {
        "id": 14,
        "question": "[W7-Q14] What assumption does defaultdict) typically make regarding feature distributions in Data Structures in Python?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W7-Q15] What hyperparameter directly governs the behavior of Lists in Data Structures in Python?",
        "options": [
          "The operating system version number.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of Lists."
      },
      {
        "id": 16,
        "question": "[W7-Q16] Why is cross-validation critical when benchmarking tuples?",
        "options": [
          "To force the model to memorize the entire test set.",
          "Because single train-test splits crash Python memory.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W7-Q17] How does sets handle non-linear decision boundaries in Data Structures in Python?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W7-Q18] In multi-class settings, how does dictionaries generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together.",
          "By converting class labels to negative numbers.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W7-Q19] What is the primary risk of data leakage when implementing collections (deque?",
        "options": [
          "Model weights being printed to the console.",
          "GPU temperature exceeding safe thresholds.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W7-Q20] In production AI architectures, how is Counter monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 8,
    "title": "Week 8: Algorithm Analysis & Big-O",
    "topics": "Time and space complexity, O(1), O(log n), O(n), O(n log n), O(n^2)",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What does Big-O notation O(g(n)) describe?",
        "options": [
          "The minimum number of instructions executed",
          "The exact clock runtime in milliseconds",
          "An asymptotic upper bound on the growth rate of an algorithm's running time",
          "The memory size on disk"
        ],
        "correct": "An asymptotic upper bound on the growth rate of an algorithm's running time",
        "explanation": "Big-O characterizes the upper asymptotic limit of complexity as input n grows."
      },
      {
        "id": 2,
        "question": "What is the average time complexity of looking up a key in a Python dictionary?",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n log n)",
          "O(n)"
        ],
        "correct": "O(1)",
        "explanation": "Python dictionaries utilize hash tables, yielding average O(1) constant time lookups."
      },
      {
        "id": 3,
        "question": "What is the time complexity of Binary Search on a sorted array of size N?",
        "options": [
          "O(1)",
          "O(N)",
          "O(N log N)",
          "O(log N)"
        ],
        "correct": "O(log N)",
        "explanation": "Binary search halves the search space on each comparison, running in O(log N)."
      },
      {
        "id": 4,
        "question": "What is the worst-case time complexity of QuickSort?",
        "options": [
          "O(N log N)",
          "O(N^2)",
          "O(log N)",
          "O(N)"
        ],
        "correct": "O(N^2)",
        "explanation": "Quicksort degrades to O(N^2) if pivot choices are consistently the worst (e.g. sorted array without random pivot)."
      },
      {
        "id": 5,
        "question": "What is the average and worst-case time complexity of MergeSort?",
        "options": [
          "O(N)",
          "O(N^2)",
          "O(N log N)",
          "O(log N)"
        ],
        "correct": "O(N log N)",
        "explanation": "MergeSort always divides in half and merges linearly, guaranteeing O(N log N) in all cases."
      },
      {
        "id": 6,
        "question": "Which of the following complexity classes grows fastest as N approaches infinity?",
        "options": [
          "O(N log N)",
          "O(N^3)",
          "O(N!)",
          "O(2^N)"
        ],
        "correct": "O(2^N)",
        "explanation": "O(N!) factorial grows even faster than exponential O(2^N)."
      },
      {
        "id": 7,
        "question": "What is the time complexity of accessing an element by index in a Python list `arr[i]`?",
        "options": [
          "O(1)",
          "O(log N)",
          "O(N)",
          "O(N^2)"
        ],
        "correct": "O(1)",
        "explanation": "Python lists are dynamic arrays; contiguous indexing allows O(1) access."
      },
      {
        "id": 8,
        "question": "What is the amortized time complexity of appending an element to the end of a Python list?",
        "options": [
          "O(N)",
          "O(N^2)",
          "O(1)",
          "O(log N)"
        ],
        "correct": "O(1)",
        "explanation": "List resizing doubles capacity occasionally, making `append()` amortized O(1)."
      },
      {
        "id": 9,
        "question": "What is the time complexity of inserting an item at the beginning of a Python list `arr.insert(0, val)`?",
        "options": [
          "O(1)",
          "O(log N)",
          "O(N)",
          "O(N log N)"
        ],
        "correct": "O(N)",
        "explanation": "Inserting at index 0 requires shifting all N existing elements rightward."
      },
      {
        "id": 10,
        "question": "What is the space complexity of standard recursive Depth-First Search on a balanced tree of depth D?",
        "options": [
          "O(D)",
          "O(2^D)",
          "O(D^2)",
          "O(1)"
        ],
        "correct": "O(D)",
        "explanation": "Call stack depth is proportional to the tree height O(D)."
      },
      {
        "id": 11,
        "question": "What is the time complexity of Breadth-First Search on a graph with V vertices and E edges?",
        "options": [
          "O(V^2)",
          "O(V * E)",
          "O(V + E)",
          "O(E log V)"
        ],
        "correct": "O(V + E)",
        "explanation": "BFS visits each vertex once and traverses each edge once: O(V + E)."
      },
      {
        "id": 12,
        "question": "What does Big-Omega (Omega) notation represent in algorithm analysis?",
        "options": [
          "An asymptotic lower bound on runtime",
          "Best possible compiler optimization",
          "An asymptotic upper bound",
          "Tight average bound"
        ],
        "correct": "An asymptotic lower bound on runtime",
        "explanation": "Big-Omega provides a lower bound on an algorithm's growth rate."
      },
      {
        "id": 13,
        "question": "What does Big-Theta (Theta) notation represent?",
        "options": [
          "An asymptotically tight bound (both upper and lower bounded within constants)",
          "Only best-case runtime",
          "Only worst-case runtime",
          "Memory usage only"
        ],
        "correct": "An asymptotically tight bound (both upper and lower bounded within constants)",
        "explanation": "Theta indicates that an algorithm's runtime is bounded above and below by the same function."
      },
      {
        "id": 14,
        "question": "What is the time complexity of checking membership `x in s` if `s` is a Python `set` on average?",
        "options": [
          "O(N)",
          "O(N^2)",
          "O(log N)",
          "O(1)"
        ],
        "correct": "O(1)",
        "explanation": "Sets use hash tables, giving average O(1) membership testing."
      },
      {
        "id": 15,
        "question": "What is the time complexity of finding the maximum element in an unsorted list of size N?",
        "options": [
          "O(N log N)",
          "O(1)",
          "O(log N)",
          "O(N)"
        ],
        "correct": "O(N)",
        "explanation": "Every element must be inspected at least once in an unsorted list, requiring O(N)."
      },
      {
        "id": 16,
        "question": "What is the time complexity of multiplying two N x N matrices using naive triple nested loops?",
        "options": [
          "O(N log N)",
          "O(N^2.81)",
          "O(N^2)",
          "O(N^3)"
        ],
        "correct": "O(N^3)",
        "explanation": "Naive matrix multiplication iterates over i, j, k from 1 to N, taking O(N^3) operations."
      },
      {
        "id": 17,
        "question": "What is the time complexity of Strassen's matrix multiplication algorithm?",
        "options": [
          "O(N^3)",
          "O(N log N)",
          "Approximately O(N^2.807)",
          "O(N^2)"
        ],
        "correct": "Approximately O(N^2.807)",
        "explanation": "Strassen reduces recursive subproblems from 8 to 7, achieving O(N^log2(7)) ~ O(N^2.807)."
      },
      {
        "id": 18,
        "question": "What is the time complexity of building a min-heap from an unsorted array of size N using `heapq.heapify()`?",
        "options": [
          "O(N^2)",
          "O(N)",
          "O(log N)",
          "O(N log N)"
        ],
        "correct": "O(N)",
        "explanation": "Floyd's heap construction runs in linear O(N) time."
      },
      {
        "id": 19,
        "question": "What is the space complexity of an in-place sorting algorithm like HeapSort?",
        "options": [
          "O(N^2)",
          "O(log N)",
          "O(N)",
          "O(1) auxiliary space"
        ],
        "correct": "O(1) auxiliary space",
        "explanation": "In-place algorithms modify the input array directly with constant O(1) extra space."
      },
      {
        "id": 20,
        "question": "What is the time complexity of computing the Fibonacci number using naive recursion without memoization?",
        "options": [
          "O(log N)",
          "O(N^2)",
          "O(N)",
          "O(2^N)"
        ],
        "correct": "O(2^N)",
        "explanation": "Naive recursion branches twice per call, forming a tree of depth N with O(2^N) calls."
      }
    ]
  },
  {
    "week": 9,
    "title": "Week 9: NumPy Array Creation & Properties",
    "topics": "np.array, ndarray, shape, dtype, zeros, ones, arange, linspace",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is the primary data structure provided by NumPy?",
        "options": [
          "vector",
          "matrix3d",
          "ndarray",
          "DataFrame"
        ],
        "correct": "ndarray",
        "explanation": "`ndarray` (N-dimensional array) is NumPy's core data structure."
      },
      {
        "id": 2,
        "question": "What does the `.shape` attribute of an ndarray return?",
        "options": [
          "A tuple of integers representing dimensions along each axis",
          "Total byte count",
          "The number of dimensions only",
          "Data type of elements"
        ],
        "correct": "A tuple of integers representing dimensions along each axis",
        "explanation": "`shape` returns a tuple like (rows, cols) indicating axis lengths."
      },
      {
        "id": 3,
        "question": "What attribute gives the total number of elements in a NumPy array?",
        "options": [
          "array.count",
          "array.length",
          "array.elements",
          "array.size"
        ],
        "correct": "array.size",
        "explanation": "`size` is equal to the product of shape tuple components."
      },
      {
        "id": 4,
        "question": "What does `np.zeros((3, 4))` return?",
        "options": [
          "A 4-row by 3-column array",
          "A 3-row by 4-column float array populated with zeros",
          "An uninitialized memory buffer",
          "A 1D array of 12 zeros"
        ],
        "correct": "A 3-row by 4-column float array populated with zeros",
        "explanation": "Creates a 3x4 matrix filled with 0.0."
      },
      {
        "id": 5,
        "question": "How does `np.empty((2, 2))` differ from `np.zeros((2, 2))`?",
        "options": [
          "It creates a sparse matrix",
          "It initializes elements to None",
          "It allocates memory without initializing values (contains uninitialized garbage)",
          "It is strictly faster and zeros out memory"
        ],
        "correct": "It allocates memory without initializing values (contains uninitialized garbage)",
        "explanation": "`np.empty` skips zero-initialization, returning whatever bytes were already in memory."
      },
      {
        "id": 6,
        "question": "What does `np.arange(2, 10, 2)` produce?",
        "options": [
          "array([1, 3, 5, 7, 9])",
          "array([2, 4, 6, 8, 10])",
          "array([2, 3, 4, 5, 6, 7, 8, 9])",
          "array([2, 4, 6, 8])"
        ],
        "correct": "array([2, 4, 6, 8])",
        "explanation": "`arange(start, stop, step)` generates numbers up to but excluding 10."
      },
      {
        "id": 7,
        "question": "What does `np.linspace(0, 1, 5)` produce?",
        "options": [
          "5 evenly spaced numbers from 0 to 1 inclusive [0., 0.25, 0.5, 0.75, 1.]",
          "Integers 0 through 5",
          "A random sample of 5 numbers",
          "Points spaced by step 5"
        ],
        "correct": "5 evenly spaced numbers from 0 to 1 inclusive [0., 0.25, 0.5, 0.75, 1.]",
        "explanation": "`np.linspace(start, stop, num)` includes endpoints by default."
      },
      {
        "id": 8,
        "question": "What attribute indicates the data type of elements stored in a NumPy array?",
        "options": [
          "type",
          "precision",
          "dtype",
          "data_class"
        ],
        "correct": "dtype",
        "explanation": "`dtype` describes the memory layout (e.g. float64, int32)."
      },
      {
        "id": 9,
        "question": "What attribute specifies the number of axes (dimensions) of an ndarray?",
        "options": [
          "rank",
          "depth",
          "ndim",
          "axes_count"
        ],
        "correct": "ndim",
        "explanation": "`ndim` returns the integer number of dimensions."
      },
      {
        "id": 10,
        "question": "What is the default floating point dtype for arrays created without explicit dtype in 64-bit systems?",
        "options": [
          "float64",
          "float32",
          "float16",
          "float128"
        ],
        "correct": "float64",
        "explanation": "Standard NumPy floats default to 64-bit IEEE double precision (`float64`)."
      },
      {
        "id": 11,
        "question": "How can you convert an array `a` of type `int32` to `float32`?",
        "options": [
          "`float(a)`",
          "`a.to_float()`",
          "`a.astype(np.float32)`",
          "`np.convert(a, float)`"
        ],
        "correct": "`a.astype(np.float32)`",
        "explanation": "`astype()` casts an array to a specified dtype."
      },
      {
        "id": 12,
        "question": "What does `np.eye(3)` create?",
        "options": [
          "A 3x3 identity matrix with ones on the main diagonal and zeros elsewhere",
          "An empty 3D array",
          "A 3-element vector of ones",
          "A random square matrix"
        ],
        "correct": "A 3x3 identity matrix with ones on the main diagonal and zeros elsewhere",
        "explanation": "`np.eye(N)` returns an N x N identity matrix."
      },
      {
        "id": 13,
        "question": "What does `np.ones((2, 3), dtype=int)` produce?",
        "options": [
          "A 2x3 matrix filled with integer 1s",
          "A 3x2 matrix of float 1.0s",
          "A 1D array of length 6",
          "An error because dtype cannot be int"
        ],
        "correct": "A 2x3 matrix filled with integer 1s",
        "explanation": "Generates a 2-row, 3-column array of integer 1s."
      },
      {
        "id": 14,
        "question": "What does `np.full((2, 2), 7)` return?",
        "options": [
          "A 7x7 array of 2s",
          "A diagonal matrix with 7s",
          "A 1D vector [7, 7]",
          "A 2x2 array where all elements are 7"
        ],
        "correct": "A 2x2 array where all elements are 7",
        "explanation": "`np.full(shape, fill_value)` populates an array with a constant value."
      },
      {
        "id": 15,
        "question": "How do you create an array from a nested Python list `[[1, 2], [3, 4]]`?",
        "options": [
          "`np.build([[1, 2], [3, 4]])`",
          "`np.ndarray()`",
          "`np.from_list()`",
          "`np.array([[1, 2], [3, 4]])`"
        ],
        "correct": "`np.array([[1, 2], [3, 4]])`",
        "explanation": "`np.array(list)` creates an ndarray from sequence data."
      },
      {
        "id": 16,
        "question": "What does `np.random.rand(2, 3)` generate?",
        "options": [
          "A permutation of numbers 2 and 3",
          "Standard normal distribution samples",
          "Random integers between 2 and 3",
          "A 2x3 array of random floats uniformly distributed in [0.0, 1.0)"
        ],
        "correct": "A 2x3 array of random floats uniformly distributed in [0.0, 1.0)",
        "explanation": "`np.random.rand` draws samples from the uniform distribution over [0, 1)."
      },
      {
        "id": 17,
        "question": "What does `np.random.randn(2, 2)` generate?",
        "options": [
          "Uniform random numbers",
          "Poisson distributed integers",
          "Samples from the standard normal distribution (mean 0, variance 1)",
          "Random binary values"
        ],
        "correct": "Samples from the standard normal distribution (mean 0, variance 1)",
        "explanation": "`np.random.randn` draws from the standard normal distribution N(0, 1)."
      },
      {
        "id": 18,
        "question": "What attribute gives the size in bytes of each individual element in an array?",
        "options": [
          "strides",
          "itemsize",
          "bytesize",
          "nbytes"
        ],
        "correct": "itemsize",
        "explanation": "`itemsize` returns the byte size of each element (e.g. 8 for float64)."
      },
      {
        "id": 19,
        "question": "What attribute gives the total memory consumed by all elements of an ndarray?",
        "options": [
          "buffersize",
          "memsize",
          "itemsize",
          "nbytes"
        ],
        "correct": "nbytes",
        "explanation": "`nbytes` equals `size * itemsize`."
      },
      {
        "id": 20,
        "question": "Can a single NumPy ndarray hold mixed types (e.g., both integers and strings) natively in fast contiguous buffers?",
        "options": [
          "Only when stored on GPU",
          "Only if dimension <= 2",
          "Yes, ndarrays are dynamically typed like Python lists",
          "No, ndarrays are strictly homogeneous (all elements must share the same dtype)"
        ],
        "correct": "No, ndarrays are strictly homogeneous (all elements must share the same dtype)",
        "explanation": "NumPy achieves high performance by enforcing homogeneous memory layout."
      }
    ]
  },
  {
    "week": 10,
    "title": "Week 10: NumPy Indexing & Broadcasting",
    "topics": "Boolean masking, fancy indexing, 2D/3D slicing, broadcasting rules",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is the result of applying a boolean mask `arr[arr > 5]` on an ndarray?",
        "options": [
          "The same shape array with zeros for elements <= 5",
          "A boolean array of True and False",
          "A 1D array containing only the elements greater than 5",
          "An in-place modified array"
        ],
        "correct": "A 1D array containing only the elements greater than 5",
        "explanation": "Boolean indexing collapses matching elements into a 1-dimensional array."
      },
      {
        "id": 2,
        "question": "In NumPy broadcasting, when are two dimensions considered compatible?",
        "options": [
          "When they are equal, or one of them is 1",
          "When their sum is less than 100",
          "When both arrays are 1D",
          "When both dimensions are even numbers"
        ],
        "correct": "When they are equal, or one of them is 1",
        "explanation": "NumPy matches dimensions trailing from right to left; they must be equal or one must be 1."
      },
      {
        "id": 3,
        "question": "If array A has shape (4, 1) and array B has shape (1, 5), what is the shape of `A + B`?",
        "options": [
          "Raises ValueError: shapes cannot broadcast",
          "(4, 5)",
          "(1, 1)",
          "(4, 1)"
        ],
        "correct": "(4, 5)",
        "explanation": "Broadcasting stretches size 1 along both axes resulting in shape (4, 5)."
      },
      {
        "id": 4,
        "question": "What does fancy indexing `arr[[0, 2, 4]]` return?",
        "options": [
          "A slice from index 0 to 4 with step 2",
          "A new array containing rows/elements at indices 0, 2, and 4",
          "A tuple of views",
          "An iterator"
        ],
        "correct": "A new array containing rows/elements at indices 0, 2, and 4",
        "explanation": "Passing integer lists/arrays performs fancy indexing, creating a copy of the indexed rows."
      },
      {
        "id": 5,
        "question": "Does standard slicing `arr[1:3, :]` create a view or a copy in NumPy?",
        "options": [
          "It creates a copy only if dtype is float",
          "It creates a view (shares memory with original array)",
          "It creates an immutable copy",
          "It always creates a deep copy"
        ],
        "correct": "It creates a view (shares memory with original array)",
        "explanation": "Basic slicing creates a memory view; modifying the view modifies the original array."
      },
      {
        "id": 6,
        "question": "Does fancy indexing `arr[[1, 2]]` create a view or a copy?",
        "options": [
          "It freezes the array",
          "It creates a view",
          "It creates a symbolic reference",
          "It creates a copy"
        ],
        "correct": "It creates a copy",
        "explanation": "Fancy indexing always returns a copy of the data."
      },
      {
        "id": 7,
        "question": "What does `arr[:, np.newaxis]` or `arr[:, None]` do to a 1D array of shape (N,)?",
        "options": [
          "Inverts row and column order",
          "Deletes unneeded rows",
          "Expands dimensions to shape (N, 1), creating a 2D column vector",
          "Flattens the array to a scalar"
        ],
        "correct": "Expands dimensions to shape (N, 1), creating a 2D column vector",
        "explanation": "`np.newaxis` increases the array dimensionality by 1 at the specified axis."
      },
      {
        "id": 8,
        "question": "What will `arr[-1, -1]` select in a 2D array?",
        "options": [
          "The first column of the last row",
          "Raises IndexError",
          "The top-left element",
          "The bottom-right element (last row, last column)"
        ],
        "correct": "The bottom-right element (last row, last column)",
        "explanation": "Negative indexing counts backward from the end."
      },
      {
        "id": 9,
        "question": "What is the effect of `arr[::2, ::2]` on a 2D matrix?",
        "options": [
          "Flattens the matrix",
          "Strides by 2 along both rows and columns (subsamples every alternate cell)",
          "Multiplies every element by 2",
          "Reverses the matrix"
        ],
        "correct": "Strides by 2 along both rows and columns (subsamples every alternate cell)",
        "explanation": "The third slice parameter step=2 subsamples along axes."
      },
      {
        "id": 10,
        "question": "What does `np.where(arr > 0, arr, 0)` achieve?",
        "options": [
          "Replaces all negative elements with 0 while keeping positive elements unchanged (ReLU)",
          "Removes negative elements",
          "Sums positive elements",
          "Returns boolean mask"
        ],
        "correct": "Replaces all negative elements with 0 while keeping positive elements unchanged (ReLU)",
        "explanation": "`np.where(condition, x, y)` yields x where True and y where False."
      },
      {
        "id": 11,
        "question": "What does `np.nonzero(arr)` or `arr.nonzero()` return?",
        "options": [
          "An array with zeros deleted",
          "A tuple of arrays containing indices where elements are non-zero",
          "A boolean scalar",
          "Count of zero elements"
        ],
        "correct": "A tuple of arrays containing indices where elements are non-zero",
        "explanation": "Returns index coordinates along each dimension where array values != 0."
      },
      {
        "id": 12,
        "question": "What happens when broadcasting two arrays of shapes (3, 4) and (4,)?",
        "options": [
          "Broadcasts successfully to shape (3, 4)",
          "Broadcasts to shape (4, 3)",
          "Raises ValueError",
          "Fails because dimensions are mismatched"
        ],
        "correct": "Broadcasts successfully to shape (3, 4)",
        "explanation": "Trailing dimension 4 matches 4; leading dimension expands from 1 to 3."
      },
      {
        "id": 13,
        "question": "What happens when attempting `A + B` where A is (3, 3) and B is (2, 2)?",
        "options": [
          "Produces (6, 6)",
          "Pads B with zeros to 3x3",
          "Raises ValueError: operands could not be broadcast together",
          "Truncates A to 2x2"
        ],
        "correct": "Raises ValueError: operands could not be broadcast together",
        "explanation": "Neither dimension is equal nor equal to 1, causing broadcast failure."
      },
      {
        "id": 14,
        "question": "What does `arr.flatten()` return compared to `arr.ravel()`?",
        "options": [
          "They are identical aliases",
          "`ravel()` only works on 1D",
          "`flatten()` returns a view; `ravel()` returns a copy",
          "`flatten()` always returns a copy; `ravel()` returns a view whenever possible"
        ],
        "correct": "`flatten()` always returns a copy; `ravel()` returns a view whenever possible",
        "explanation": "`ravel()` avoids memory duplication by returning a contiguous view if possible."
      },
      {
        "id": 15,
        "question": "What does `arr.reshape(-1, 1)` accomplish?",
        "options": [
          "Flattens the array to 1D",
          "Transposes the matrix",
          "Inverts elements",
          "Converts any array into a 2D column vector with 1 column and inferred row count"
        ],
        "correct": "Converts any array into a 2D column vector with 1 column and inferred row count",
        "explanation": "-1 allows NumPy to automatically deduce the dimension size."
      },
      {
        "id": 16,
        "question": "What does `np.take(arr, [0, 3])` do?",
        "options": [
          "Takes elements at indices 0 and 3 along an axis",
          "Takes the first 3 elements",
          "Removes elements at 0 and 3",
          "Sorts elements"
        ],
        "correct": "Takes elements at indices 0 and 3 along an axis",
        "explanation": "`np.take` extracts elements from an array along an axis according to indices."
      },
      {
        "id": 17,
        "question": "What does `np.diag(arr)` return when `arr` is a 2D matrix?",
        "options": [
          "A 1D array containing the main diagonal elements",
          "The inverse",
          "The determinant",
          "A scalar sum"
        ],
        "correct": "A 1D array containing the main diagonal elements",
        "explanation": "Extracts the diagonal: `arr[i, i]`."
      },
      {
        "id": 18,
        "question": "What does `np.diag([1, 2, 3])` return when given a 1D vector?",
        "options": [
          "A scalar product",
          "A 3x3 diagonal matrix with [1, 2, 3] on the main diagonal and 0 elsewhere",
          "An identity matrix",
          "A 1D array"
        ],
        "correct": "A 3x3 diagonal matrix with [1, 2, 3] on the main diagonal and 0 elsewhere",
        "explanation": "When passed a 1D sequence, `np.diag` constructs a 2D diagonal matrix."
      },
      {
        "id": 19,
        "question": "What does `arr.T` return for a 2D array?",
        "options": [
          "The transposed matrix (swapping rows and columns)",
          "The trace of the array",
          "The conjugate transpose only",
          "The inverse matrix"
        ],
        "correct": "The transposed matrix (swapping rows and columns)",
        "explanation": "`.T` accesses the transposed view of the 2D array."
      },
      {
        "id": 20,
        "question": "What happens to array memory when transposing a 2D array via `.T`?",
        "options": [
          "Memory layout is converted to C-order",
          "Data is cached on GPU",
          "No memory is copied; only axis strides and shape metadata are modified",
          "A deep copy of the entire matrix is allocated"
        ],
        "correct": "No memory is copied; only axis strides and shape metadata are modified",
        "explanation": "Transposition in NumPy is an O(1) view operation modifying strides."
      }
    ]
  },
  {
    "week": 11,
    "title": "Week 11: NumPy Mathematical Operations",
    "topics": "Vectorized sum, mean, std, dot product, matrix multiplication, linalg",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What does `np.sum(arr, axis=0)` compute for a 2D array?",
        "options": [
          "Sums down the columns (collapses rows), returning a 1D array of column sums",
          "Cumulative sum",
          "Sums all elements into a scalar",
          "Sums across rows (collapses columns)"
        ],
        "correct": "Sums down the columns (collapses rows), returning a 1D array of column sums",
        "explanation": "axis=0 reduces along rows, aggregating each column."
      },
      {
        "id": 2,
        "question": "What does `np.sum(arr, axis=1)` compute for a 2D array?",
        "options": [
          "Sums across rows (collapses columns), returning a 1D array of row sums",
          "Computes total matrix sum",
          "Computes diagonal sum",
          "Sums down columns"
        ],
        "correct": "Sums across rows (collapses columns), returning a 1D array of row sums",
        "explanation": "axis=1 reduces along the horizontal axis, aggregating each row."
      },
      {
        "id": 3,
        "question": "How do you perform linear algebraic matrix multiplication between 2D arrays A and B in Python 3.5+?",
        "options": [
          "`np.dot_product(A, B)`",
          "`A.multiply(B)`",
          "`A @ B` or `np.matmul(A, B)`",
          "`A * B`"
        ],
        "correct": "`A @ B` or `np.matmul(A, B)`",
        "explanation": "The `@` operator computes matrix multiplication, whereas `*` is element-wise."
      },
      {
        "id": 4,
        "question": "What does `A * B` perform between two NumPy arrays of the same shape?",
        "options": [
          "Element-wise multiplication (Hadamard product)",
          "Dot product",
          "Cross product",
          "Matrix multiplication"
        ],
        "correct": "Element-wise multiplication (Hadamard product)",
        "explanation": "`*` computes element-by-element products."
      },
      {
        "id": 5,
        "question": "Which function computes the determinant of a square matrix A in NumPy?",
        "options": [
          "`A.determinant()`",
          "`np.det(A)`",
          "`np.linalg.det(A)`",
          "`np.matrix.det(A)`"
        ],
        "correct": "`np.linalg.det(A)`",
        "explanation": "`np.linalg.det` calculates the determinant."
      },
      {
        "id": 6,
        "question": "Which function calculates the multiplicative inverse of a non-singular square matrix?",
        "options": [
          "`A.invert()`",
          "`np.linalg.inv(A)`",
          "`np.linalg.pinv(A)`",
          "`np.inv(A)`"
        ],
        "correct": "`np.linalg.inv(A)`",
        "explanation": "`np.linalg.inv` computes matrix inverse A^-1."
      },
      {
        "id": 7,
        "question": "What does `np.linalg.pinv(A)` compute?",
        "options": [
          "The Moore-Penrose pseudo-inverse of matrix A",
          "The rank",
          "The Cholesky factor",
          "The determinant"
        ],
        "correct": "The Moore-Penrose pseudo-inverse of matrix A",
        "explanation": "Pseudo-inverse works for rectangular and singular matrices via SVD."
      },
      {
        "id": 8,
        "question": "What does `np.dot(u, v)` compute for two 1D vectors?",
        "options": [
          "The scalar inner (dot) product `sum(u_i * v_i)`",
          "Cross product vector",
          "Outer product matrix",
          "Element-wise quotient"
        ],
        "correct": "The scalar inner (dot) product `sum(u_i * v_i)`",
        "explanation": "For 1D vectors, `np.dot` returns the scalar dot product."
      },
      {
        "id": 9,
        "question": "Which function computes eigenvalues and eigenvectors of a square matrix in NumPy?",
        "options": [
          "`np.solve(A)`",
          "`np.eigvals(A)`",
          "`np.linalg.eigen(A)`",
          "`np.linalg.eig(A)`"
        ],
        "correct": "`np.linalg.eig(A)`",
        "explanation": "`np.linalg.eig` returns a tuple `(eigenvalues, eigenvectors)`."
      },
      {
        "id": 10,
        "question": "What does `np.mean(arr)` calculate?",
        "options": [
          "The mode",
          "The variance",
          "The median",
          "The arithmetic mean of all elements in the array"
        ],
        "correct": "The arithmetic mean of all elements in the array",
        "explanation": "Computes the average value across specified axes or whole array."
      },
      {
        "id": 11,
        "question": "What does `np.std(arr, ddof=1)` calculate?",
        "options": [
          "Population standard deviation with N",
          "Variance",
          "The sample standard deviation with N-1 degrees of freedom",
          "Standard error"
        ],
        "correct": "The sample standard deviation with N-1 degrees of freedom",
        "explanation": "`ddof=1` provides Bessel's correction for unbiased sample standard deviation."
      },
      {
        "id": 12,
        "question": "What does `np.cumsum(arr)` compute?",
        "options": [
          "The cumulative sum of elements along a given axis",
          "The summary statistics",
          "The dot product",
          "The running average"
        ],
        "correct": "The cumulative sum of elements along a given axis",
        "explanation": "`np.cumsum` returns an array of cumulative sums."
      },
      {
        "id": 13,
        "question": "What does `np.argmax(arr)` return?",
        "options": [
          "The index of the maximum value in the array",
          "A boolean mask",
          "The maximum value itself",
          "The count of maximums"
        ],
        "correct": "The index of the maximum value in the array",
        "explanation": "`np.argmax` finds the flat or axis-specific coordinate of the maximum value."
      },
      {
        "id": 14,
        "question": "What does `np.clip(arr, 0, 1)` do?",
        "options": [
          "Filters out numbers",
          "Rounds decimals",
          "Clips array values so elements < 0 become 0 and elements > 1 become 1",
          "Normalizes variance to 1"
        ],
        "correct": "Clips array values so elements < 0 become 0 and elements > 1 become 1",
        "explanation": "`np.clip(a, a_min, a_max)` limits values to a specified interval."
      },
      {
        "id": 15,
        "question": "Which function solves a linear system of equations `A * x = b` in NumPy?",
        "options": [
          "`np.linalg.inv(A) * b`",
          "`np.linear_fit(A, b)`",
          "`np.solve_linear(A, b)`",
          "`np.linalg.solve(A, b)`"
        ],
        "correct": "`np.linalg.solve(A, b)`",
        "explanation": "`np.linalg.solve` uses LAPACK LU decomposition, which is faster and more stable than inverting A."
      },
      {
        "id": 16,
        "question": "What does `np.linalg.norm(v, ord=2)` compute for a vector?",
        "options": [
          "L1 Manhattan norm",
          "Infinity norm",
          "Vector length count",
          "The L2 Euclidean norm: `sqrt(sum(v_i^2))`"
        ],
        "correct": "The L2 Euclidean norm: `sqrt(sum(v_i^2))`",
        "explanation": "`ord=2` specifies standard Euclidean distance/norm."
      },
      {
        "id": 17,
        "question": "What does `np.linalg.norm(v, ord=1)` compute for a vector?",
        "options": [
          "Maximum element",
          "The L1 Manhattan norm: `sum(|v_i|)`",
          "L2 Euclidean norm",
          "Trace norm"
        ],
        "correct": "The L1 Manhattan norm: `sum(|v_i|)`",
        "explanation": "`ord=1` computes the sum of absolute values."
      },
      {
        "id": 18,
        "question": "What does `np.corrcoef(x, y)` return?",
        "options": [
          "Linear regression slope",
          "The Pearson correlation coefficient matrix between variables x and y",
          "Covariance matrix",
          "R-squared value"
        ],
        "correct": "The Pearson correlation coefficient matrix between variables x and y",
        "explanation": "Returns a 2x2 correlation matrix with 1.0 on diagonal."
      },
      {
        "id": 19,
        "question": "What does `np.cov(x, y)` return?",
        "options": [
          "Correlation matrix",
          "Standard deviations",
          "Coefficient of variation",
          "The covariance matrix between datasets x and y"
        ],
        "correct": "The covariance matrix between datasets x and y",
        "explanation": "Computes sample covariance with N-1 normalization."
      },
      {
        "id": 20,
        "question": "What does `np.allclose(a, b, atol=1e-5)` do?",
        "options": [
          "Rounds both arrays",
          "Checks exact bitwise equality",
          "Checks memory address equality",
          "Returns True if two arrays are element-wise equal within a specified numerical tolerance"
        ],
        "correct": "Returns True if two arrays are element-wise equal within a specified numerical tolerance",
        "explanation": "`allclose` accounts for floating-point precision inaccuracies."
      }
    ]
  },
  {
    "week": 12,
    "title": "Week 12: Pandas Series & DataFrames",
    "topics": "Series creation, DataFrame manipulation, read_csv, head, tail, info, describe",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is a Pandas `Series`?",
        "options": [
          "A one-dimensional labeled array capable of holding any data type",
          "A 2D spreadsheet table",
          "A Python dictionary with fixed size",
          "A NumPy matrix"
        ],
        "correct": "A one-dimensional labeled array capable of holding any data type",
        "explanation": "A Series is a 1D labeled array with an index."
      },
      {
        "id": 2,
        "question": "What is a Pandas `DataFrame`?",
        "options": [
          "A list of strings",
          "A dictionary of tuples",
          "A two-dimensional tabular data structure with labeled axes (rows and columns)",
          "A 3D tensor"
        ],
        "correct": "A two-dimensional tabular data structure with labeled axes (rows and columns)",
        "explanation": "DataFrames represent 2D heterogeneous labeled tables."
      },
      {
        "id": 3,
        "question": "How do you load a Comma-Separated Values file into a DataFrame?",
        "options": [
          "`pd.DataFrame.from_csv()`",
          "`pd.load_csv('filepath.csv')`",
          "`pd.open_csv('filepath.csv')`",
          "`pd.read_csv('filepath.csv')`"
        ],
        "correct": "`pd.read_csv('filepath.csv')`",
        "explanation": "`pd.read_csv` parses CSV data into a DataFrame."
      },
      {
        "id": 4,
        "question": "What does `df.head(n=5)` display?",
        "options": [
          "The first 5 columns",
          "Summary statistics",
          "The column header names only",
          "The first 5 rows of the DataFrame"
        ],
        "correct": "The first 5 rows of the DataFrame",
        "explanation": "`df.head()` displays top rows for quick inspection."
      },
      {
        "id": 5,
        "question": "What does `df.tail(n=3)` display?",
        "options": [
          "The last 3 columns",
          "Summary statistics",
          "The last 3 rows of the DataFrame",
          "Index names"
        ],
        "correct": "The last 3 rows of the DataFrame",
        "explanation": "`df.tail()` previews the trailing rows."
      },
      {
        "id": 6,
        "question": "What does `df.info()` output?",
        "options": [
          "Correlation matrix",
          "Summary statistics of numeric columns",
          "A concise summary of the DataFrame including column types, non-null counts, and memory usage",
          "The first 10 rows"
        ],
        "correct": "A concise summary of the DataFrame including column types, non-null counts, and memory usage",
        "explanation": "`df.info()` prints index type, column types, non-null counts, and memory footprint."
      },
      {
        "id": 7,
        "question": "What does `df.describe()` output by default?",
        "options": [
          "Datatypes of all columns",
          "Missing value percentages",
          "Summary statistics (count, mean, std, min, 25%, 50%, 75%, max) for numeric columns",
          "Histogram data"
        ],
        "correct": "Summary statistics (count, mean, std, min, 25%, 50%, 75%, max) for numeric columns",
        "explanation": "`df.describe()` calculates descriptive statistics for numeric series."
      },
      {
        "id": 8,
        "question": "What is the difference between `df.loc[]` and `df.iloc[]`?",
        "options": [
          "`loc` is integer-based, `iloc` is label-based",
          "`loc` modifies data, `iloc` is read-only",
          "`loc` selects rows only, `iloc` selects columns only",
          "`loc` is label-based selection, while `iloc` is integer position-based selection"
        ],
        "correct": "`loc` is label-based selection, while `iloc` is integer position-based selection",
        "explanation": "`loc` uses row/column index names; `iloc` uses 0-based integer coordinates."
      },
      {
        "id": 9,
        "question": "How do you select a single column named `'age'` from DataFrame `df`?",
        "options": [
          "`df.select('age')`",
          "`df.get_column('age')`",
          "`df['age']` or `df.age`",
          "`df.column('age')`"
        ],
        "correct": "`df['age']` or `df.age`",
        "explanation": "Square brackets with column name returns the column as a Series."
      },
      {
        "id": 10,
        "question": "How do you select rows where column `'age'` is greater than 25?",
        "options": [
          "`df.get(age > 25)`",
          "`df.filter('age > 25')`",
          "`df[df['age'] > 25]`",
          "`df.where('age' > 25)`"
        ],
        "correct": "`df[df['age'] > 25]`",
        "explanation": "Boolean indexing filters rows conforming to the condition."
      },
      {
        "id": 11,
        "question": "What does `df.shape` return?",
        "options": [
          "Total element count",
          "Memory size in megabytes",
          "A list of column names",
          "A tuple `(num_rows, num_columns)`"
        ],
        "correct": "A tuple `(num_rows, num_columns)`",
        "explanation": "`shape` reflects DataFrame dimensions."
      },
      {
        "id": 12,
        "question": "What attribute returns the list of column names in a DataFrame?",
        "options": [
          "`df.columns`",
          "`df.headers`",
          "`df.keys()`",
          "`df.names`"
        ],
        "correct": "`df.columns`",
        "explanation": "`df.columns` returns an Index object containing column labels."
      },
      {
        "id": 13,
        "question": "What attribute returns the row index labels of a DataFrame?",
        "options": [
          "`df.index`",
          "`df.rows`",
          "`df.labels`",
          "`df.indices`"
        ],
        "correct": "`df.index`",
        "explanation": "`df.index` provides the row index object."
      },
      {
        "id": 14,
        "question": "What does `df.dtypes` return?",
        "options": [
          "List of string columns",
          "The type of the DataFrame object",
          "Summary statistics",
          "The data type of each column in the DataFrame"
        ],
        "correct": "The data type of each column in the DataFrame",
        "explanation": "`df.dtypes` returns a Series indicating each column's dtype."
      },
      {
        "id": 15,
        "question": "How do you rename a column `'old_name'` to `'new_name'` in `df`?",
        "options": [
          "`df.modify_name('old_name', 'new_name')`",
          "`df.columns['old_name'] = 'new_name'`",
          "`df.set_column('old_name', 'new_name')`",
          "`df.rename(columns={'old_name': 'new_name'})`"
        ],
        "correct": "`df.rename(columns={'old_name': 'new_name'})`",
        "explanation": "`rename(columns={...})` remaps column labels."
      },
      {
        "id": 16,
        "question": "What does `df['col'].value_counts()` compute?",
        "options": [
          "The number of missing values",
          "The variance",
          "The total sum of values",
          "The frequency count of unique values in the specified column"
        ],
        "correct": "The frequency count of unique values in the specified column",
        "explanation": "`value_counts()` returns counts of unique elements in descending order."
      },
      {
        "id": 17,
        "question": "How do you add a new column `'total'` that sums columns `'c1'` and `'c2'`?",
        "options": [
          "`df.add_column('total', df['c1'] + df['c2'])`",
          "`df.insert('total' = c1 + c2)`",
          "`df['total'].set(c1 + c2)`",
          "`df['total'] = df['c1'] + df['c2']`"
        ],
        "correct": "`df['total'] = df['c1'] + df['c2']`",
        "explanation": "Vectorized column assignment adds the new Series directly."
      },
      {
        "id": 18,
        "question": "What does `df.drop(columns=['unneeded_col'])` do?",
        "options": [
          "Clears the column values to NaN",
          "Deletes rows where column is null",
          "Drops all columns except that one",
          "Returns a new DataFrame with the specified column removed"
        ],
        "correct": "Returns a new DataFrame with the specified column removed",
        "explanation": "`drop(columns=...)` removes specified columns from the table."
      },
      {
        "id": 19,
        "question": "What parameter makes `df.drop()` modify the DataFrame in-place without returning a new copy?",
        "options": [
          "`save=True`",
          "`inplace=True`",
          "`modify=True`",
          "`overwrite=True`"
        ],
        "correct": "`inplace=True`",
        "explanation": "`inplace=True` modifies the underlying object directly."
      },
      {
        "id": 20,
        "question": "How do you export a DataFrame to a CSV file without saving the integer index?",
        "options": [
          "`df.save_csv('output.csv', no_index=True)`",
          "`df.write_csv('output.csv', index=0)`",
          "`df.to_csv('output.csv', index=False)`",
          "`df.export_csv('output.csv')`"
        ],
        "correct": "`df.to_csv('output.csv', index=False)`",
        "explanation": "`to_csv` with `index=False` omits writing the row index column."
      }
    ]
  },
  {
    "week": 13,
    "title": "Week 13: Stage 1 Milestone Exam",
    "topics": "Comprehensive review of Python programming, NumPy and basic data handling",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W13-Q1] What is the foundational role of Comprehensive review of Python programming in the context of Stage 1 Milestone Exam?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It provides rigorous mathematical or algorithmic guarantees for Comprehensive review of Python programming.",
          "It restricts processing strictly to 1D integer arrays.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Comprehensive review of Python programming.",
        "explanation": "Comprehensive review of Python programming establishes the foundational behavior and properties in Stage 1 Milestone Exam."
      },
      {
        "id": 2,
        "question": "[W13-Q2] How is NumPy and basic data handling typically implemented or configured in Stage 1 Milestone Exam?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for NumPy and basic data handling.",
          "By writing manual assembly language instructions.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for NumPy and basic data handling.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for NumPy and basic data handling."
      },
      {
        "id": 3,
        "question": "[W13-Q3] What is the asymptotic time or space complexity characteristic of Comprehensive review of Python programming?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Stage 1 Milestone Exam bounds computational footprint for Comprehensive review of Python programming."
      },
      {
        "id": 4,
        "question": "[W13-Q4] What trade-off arises when increasing the complexity or sensitivity of NumPy and basic data handling?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It removes the need for validation datasets.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning NumPy and basic data handling directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W13-Q5] Which diagnostic indicator reveals that Comprehensive review of Python programming is poorly configured in Stage 1 Milestone Exam?",
        "options": [
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Comprehensive review of Python programming."
      },
      {
        "id": 6,
        "question": "[W13-Q6] What mathematical property must NumPy and basic data handling satisfy in Stage 1 Milestone Exam?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Stage 1 Milestone Exam relies on well-behaved mathematical properties of NumPy and basic data handling."
      },
      {
        "id": 7,
        "question": "[W13-Q7] How does Comprehensive review of Python programming affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Comprehensive review of Python programming stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W13-Q8] When working with high-dimensional datasets, how does NumPy and basic data handling mitigate the curse of dimensionality?",
        "options": [
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "NumPy and basic data handling reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W13-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Comprehensive review of Python programming?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Comprehensive review of Python programming."
      },
      {
        "id": 10,
        "question": "[W13-Q10] What is the effect of applying L2 regularization to NumPy and basic data handling in Stage 1 Milestone Exam?",
        "options": [
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W13-Q11] How is Comprehensive review of Python programming evaluated on an independent test dataset in Stage 1 Milestone Exam?",
        "options": [
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W13-Q12] What happens when NumPy and basic data handling encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W13-Q13] In modern machine learning frameworks, how is Comprehensive review of Python programming accelerated on hardware?",
        "options": [
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Comprehensive review of Python programming."
      },
      {
        "id": 14,
        "question": "[W13-Q14] What assumption does NumPy and basic data handling typically make regarding feature distributions in Stage 1 Milestone Exam?",
        "options": [
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W13-Q15] What hyperparameter directly governs the behavior of Comprehensive review of Python programming in Stage 1 Milestone Exam?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of Comprehensive review of Python programming."
      },
      {
        "id": 16,
        "question": "[W13-Q16] Why is cross-validation critical when benchmarking NumPy and basic data handling?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W13-Q17] How does Comprehensive review of Python programming handle non-linear decision boundaries in Stage 1 Milestone Exam?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W13-Q18] In multi-class settings, how does NumPy and basic data handling generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others.",
          "By multiplying class labels together.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W13-Q19] What is the primary risk of data leakage when implementing Comprehensive review of Python programming?",
        "options": [
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W13-Q20] In production AI architectures, how is NumPy and basic data handling monitored after deployment?",
        "options": [
          "By disabling all incoming user requests.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 14,
    "title": "Week 14: Pandas Missing Data & Cleaning",
    "topics": "isna, dropna, fillna, replace, drop_duplicates, data type conversion",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "Which method returns a boolean mask indicating missing (NaN) values in a DataFrame?",
        "options": [
          "`df.has_null()`",
          "`df.missing()`",
          "`df.empty()`",
          "`df.isna()` or `df.isnull()`"
        ],
        "correct": "`df.isna()` or `df.isnull()`",
        "explanation": "`isna()` returns True for each cell containing NaN or None."
      },
      {
        "id": 2,
        "question": "How do you count the total number of missing values in each column of DataFrame `df`?",
        "options": [
          "`df.isna().sum()`",
          "`df.sum_null()`",
          "`df.info(nulls=True)`",
          "`df.isna().count()`"
        ],
        "correct": "`df.isna().sum()`",
        "explanation": "Summing boolean values counts True occurrences down columns."
      },
      {
        "id": 3,
        "question": "What does `df.dropna()` do by default?",
        "options": [
          "Replaces NaNs with zero",
          "Deletes only rows where all values are NaN",
          "Drops all columns with NaNs",
          "Drops any row that contains at least one NaN value (`axis=0, how='any'`)"
        ],
        "correct": "Drops any row that contains at least one NaN value (`axis=0, how='any'`)",
        "explanation": "Default behavior drops any row with any missing cell."
      },
      {
        "id": 4,
        "question": "How do you drop only rows where ALL values are NaN?",
        "options": [
          "`df.dropna(how='any')`",
          "`df.dropna(threshold=1)`",
          "`df.dropna(all_rows=True)`",
          "`df.dropna(how='all')`"
        ],
        "correct": "`df.dropna(how='all')`",
        "explanation": "`how='all'` requires every column in the row to be NaN to drop it."
      },
      {
        "id": 5,
        "question": "How do you drop columns that contain missing values instead of rows?",
        "options": [
          "`df.dropna(direction='col')`",
          "`df.drop_cols()`",
          "`df.clean_columns()`",
          "`df.dropna(axis=1)` or `df.dropna(axis='columns')`"
        ],
        "correct": "`df.dropna(axis=1)` or `df.dropna(axis='columns')`",
        "explanation": "`axis=1` operates along columns, removing columns with nulls."
      },
      {
        "id": 6,
        "question": "How do you impute missing values in column `'age'` with the median age?",
        "options": [
          "`df['age'].fillna(df['age'].median(), inplace=True)`",
          "`df['age'].impute(median)`",
          "`df['age'].default(median)`",
          "`df['age'].replace_na(median)`"
        ],
        "correct": "`df['age'].fillna(df['age'].median(), inplace=True)`",
        "explanation": "`fillna()` replaces NaN with a specified scalar or Series."
      },
      {
        "id": 7,
        "question": "What does `df.fillna(method='ffill')` or `df.ffill()` perform?",
        "options": [
          "Forward fill: propagates the last valid observation forward to fill gaps",
          "Backward fill",
          "Fills with first row mean",
          "Fast fill using multithreading"
        ],
        "correct": "Forward fill: propagates the last valid observation forward to fill gaps",
        "explanation": "Forward fill carries preceding valid values down the sequence."
      },
      {
        "id": 8,
        "question": "What does `df.fillna(method='bfill')` or `df.bfill()` perform?",
        "options": [
          "Binary fill",
          "Forward fill",
          "Backward fill: propagates next valid observation backward to fill gaps",
          "Fills with column base value"
        ],
        "correct": "Backward fill: propagates next valid observation backward to fill gaps",
        "explanation": "Backward fill uses following values to fill earlier gaps."
      },
      {
        "id": 9,
        "question": "What does `df.interpolate()` do for numeric columns?",
        "options": [
          "Replaces NaNs with the overall mean",
          "Normalizes data",
          "Drops interpolated rows",
          "Fills missing values using linear (or polynomial) interpolation between surrounding points"
        ],
        "correct": "Fills missing values using linear (or polynomial) interpolation between surrounding points",
        "explanation": "`interpolate()` computes intermediate estimates based on surrounding points."
      },
      {
        "id": 10,
        "question": "How do you identify duplicate rows in DataFrame `df`?",
        "options": [
          "`df.repeats()`",
          "`df.find_duplicates()`",
          "`df.is_unique()`",
          "`df.duplicated()`"
        ],
        "correct": "`df.duplicated()`",
        "explanation": "`duplicated()` returns a boolean Series indicating whether a row is a repeat."
      },
      {
        "id": 11,
        "question": "How do you remove duplicate rows from DataFrame `df`?",
        "options": [
          "`df.remove_repeats()`",
          "`df.dedupe()`",
          "`df.unique_rows()`",
          "`df.drop_duplicates()`"
        ],
        "correct": "`df.drop_duplicates()`",
        "explanation": "`drop_duplicates()` keeps only the first occurrence of unique rows."
      },
      {
        "id": 12,
        "question": "How do you remove duplicates based only on a subset of columns `['email']`?",
        "options": [
          "`df.drop_duplicates(subset=['email'])`",
          "`df.drop_duplicates(by='email')`",
          "`df.dedupe(columns=['email'])`",
          "`df.unique(on=['email'])`"
        ],
        "correct": "`df.drop_duplicates(subset=['email'])`",
        "explanation": "The `subset` argument specifies columns to check for uniqueness."
      },
      {
        "id": 13,
        "question": "How do you convert a column's data type from `float64` to `int64` in Pandas?",
        "options": [
          "`df['col'].to_int()`",
          "`int(df['col'])`",
          "`df['col'] = df['col'].astype('int64')`",
          "`df['col'].cast(int)`"
        ],
        "correct": "`df['col'] = df['col'].astype('int64')`",
        "explanation": "`astype()` changes column dtype."
      },
      {
        "id": 14,
        "question": "What does `pd.to_datetime(df['date_str'])` do?",
        "options": [
          "Parses strings into Pandas `Timestamp` datetime objects",
          "Extracts the year only",
          "Formats as Unix timestamp integer",
          "Converts datetimes to strings"
        ],
        "correct": "Parses strings into Pandas `Timestamp` datetime objects",
        "explanation": "`pd.to_datetime` converts various string formats into datetime64 dtypes."
      },
      {
        "id": 15,
        "question": "How do you access datetime properties (like `.dt.year` or `.dt.day_name()`) on a datetime Series?",
        "options": [
          "Using `.datetime`",
          "Using `.time`",
          "Calling `year(df['date'])`",
          "Using the `.dt` accessor (e.g., `df['date'].dt.year`)"
        ],
        "correct": "Using the `.dt` accessor (e.g., `df['date'].dt.year`)",
        "explanation": "The `.dt` accessor exposes datetime attributes and methods."
      },
      {
        "id": 16,
        "question": "How do you convert all string values in column `'name'` to lowercase?",
        "options": [
          "`df['name'] = df['name'].str.lower()`",
          "`df['name'].apply_lower()`",
          "`df['name'].lower()`",
          "`lowercase(df['name'])`"
        ],
        "correct": "`df['name'] = df['name'].str.lower()`",
        "explanation": "The `.str` accessor provides vectorized string operations."
      },
      {
        "id": 17,
        "question": "How do you replace specific values (e.g., replace '?' with NaN) in DataFrame `df`?",
        "options": [
          "`df.replace('?', np.nan)`",
          "`df.clean('?')`",
          "`df.swap('?', np.nan)`",
          "`df.change('?', np.nan)`"
        ],
        "correct": "`df.replace('?', np.nan)`",
        "explanation": "`replace()` swaps exact target values with replacements."
      },
      {
        "id": 18,
        "question": "What does `df.dropna(thresh=5)` accomplish?",
        "options": [
          "Keeps 5 columns only",
          "Keeps only rows that have at least 5 non-null values",
          "Drops 5 rows randomly",
          "Drops rows with more than 5 NaNs"
        ],
        "correct": "Keeps only rows that have at least 5 non-null values",
        "explanation": "`thresh` specifies the minimum number of non-null observations required to retain a row."
      },
      {
        "id": 19,
        "question": "How do you strip leading and trailing whitespace from string column `'city'`?",
        "options": [
          "`df['city'] = df['city'].str.strip()`",
          "`df['city'].clean_spaces()`",
          "`strip(df['city'])`",
          "`df['city'].strip()`"
        ],
        "correct": "`df['city'] = df['city'].str.strip()`",
        "explanation": "`.str.strip()` removes whitespace on each element."
      },
      {
        "id": 20,
        "question": "What is the data type of `np.nan` in Python?",
        "options": [
          "float",
          "str",
          "NoneType",
          "NaNType"
        ],
        "correct": "float",
        "explanation": "NaN is technically a special floating-point value defined by IEEE-754 standard."
      }
    ]
  },
  {
    "week": 15,
    "title": "Week 15: Pandas Merging & Aggregation",
    "topics": "merge, concat, join, groupby, aggregate, pivot_table, apply lambda",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W15-Q1] What is the foundational role of merge in the context of Pandas Merging & Aggregation?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for merge.",
          "It restricts processing strictly to 1D integer arrays.",
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for merge.",
        "explanation": "merge establishes the foundational behavior and properties in Pandas Merging & Aggregation."
      },
      {
        "id": 2,
        "question": "[W15-Q2] How is concat typically implemented or configured in Pandas Merging & Aggregation?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for concat.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for concat.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for concat."
      },
      {
        "id": 3,
        "question": "[W15-Q3] What is the asymptotic time or space complexity characteristic of join?",
        "options": [
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Pandas Merging & Aggregation bounds computational footprint for join."
      },
      {
        "id": 4,
        "question": "[W15-Q4] What trade-off arises when increasing the complexity or sensitivity of groupby?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It removes the need for validation datasets.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning groupby directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W15-Q5] Which diagnostic indicator reveals that aggregate is poorly configured in Pandas Merging & Aggregation?",
        "options": [
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A confusion matrix with non-zero diagonals.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of aggregate."
      },
      {
        "id": 6,
        "question": "[W15-Q6] What mathematical property must pivot_table satisfy in Pandas Merging & Aggregation?",
        "options": [
          "The determinant must be undefined.",
          "It must only accept imaginary numbers.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Pandas Merging & Aggregation relies on well-behaved mathematical properties of pivot_table."
      },
      {
        "id": 7,
        "question": "[W15-Q7] How does apply lambda affect gradient flow during backpropagation?",
        "options": [
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of apply lambda stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W15-Q8] When working with high-dimensional datasets, how does merge mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "merge reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W15-Q9] In supervised learning pipelines, what preprocessing step is essential before applying concat?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in concat."
      },
      {
        "id": 10,
        "question": "[W15-Q10] What is the effect of applying L2 regularization to join in Pandas Merging & Aggregation?",
        "options": [
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W15-Q11] How is groupby evaluated on an independent test dataset in Pandas Merging & Aggregation?",
        "options": [
          "By inspecting the file size of the saved model.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By counting the number of comments in source code."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W15-Q12] What happens when aggregate encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention.",
          "The dataset dimensions are halved."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W15-Q13] In modern machine learning frameworks, how is pivot_table accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for pivot_table."
      },
      {
        "id": 14,
        "question": "[W15-Q14] What assumption does apply lambda typically make regarding feature distributions in Pandas Merging & Aggregation?",
        "options": [
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W15-Q15] What hyperparameter directly governs the behavior of merge in Pandas Merging & Aggregation?",
        "options": [
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of merge."
      },
      {
        "id": 16,
        "question": "[W15-Q16] Why is cross-validation critical when benchmarking concat?",
        "options": [
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W15-Q17] How does join handle non-linear decision boundaries in Pandas Merging & Aggregation?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W15-Q18] In multi-class settings, how does groupby generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W15-Q19] What is the primary risk of data leakage when implementing aggregate?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W15-Q20] In production AI architectures, how is pivot_table monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value.",
          "By disabling all incoming user requests.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 16,
    "title": "Week 16: Data Visualization: Matplotlib & Seaborn",
    "topics": "plt.plot, scatter, hist, boxplot, heatmap, pairplot, styling",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W16-Q1] What is the foundational role of plt.plot in the context of Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization.",
          "It provides rigorous mathematical or algorithmic guarantees for plt.plot."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for plt.plot.",
        "explanation": "plt.plot establishes the foundational behavior and properties in Data Visualization: Matplotlib & Seaborn."
      },
      {
        "id": 2,
        "question": "[W16-Q2] How is scatter typically implemented or configured in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for scatter.",
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for scatter.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for scatter."
      },
      {
        "id": 3,
        "question": "[W16-Q3] What is the asymptotic time or space complexity characteristic of hist?",
        "options": [
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Data Visualization: Matplotlib & Seaborn bounds computational footprint for hist."
      },
      {
        "id": 4,
        "question": "[W16-Q4] What trade-off arises when increasing the complexity or sensitivity of boxplot?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning boxplot directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W16-Q5] Which diagnostic indicator reveals that heatmap is poorly configured in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of heatmap."
      },
      {
        "id": 6,
        "question": "[W16-Q6] What mathematical property must pairplot satisfy in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "The determinant must be undefined.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Data Visualization: Matplotlib & Seaborn relies on well-behaved mathematical properties of pairplot."
      },
      {
        "id": 7,
        "question": "[W16-Q7] How does styling affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of styling stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W16-Q8] When working with high-dimensional datasets, how does plt.plot mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "plt.plot reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W16-Q9] In supervised learning pipelines, what preprocessing step is essential before applying scatter?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in scatter."
      },
      {
        "id": 10,
        "question": "[W16-Q10] What is the effect of applying L2 regularization to hist in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W16-Q11] How is boxplot evaluated on an independent test dataset in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W16-Q12] What happens when heatmap encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W16-Q13] In modern machine learning frameworks, how is pairplot accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for pairplot."
      },
      {
        "id": 14,
        "question": "[W16-Q14] What assumption does styling typically make regarding feature distributions in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W16-Q15] What hyperparameter directly governs the behavior of plt.plot in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "The number of characters in the dataset filename.",
          "The operating system version number.",
          "The monitor screen resolution.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of plt.plot."
      },
      {
        "id": 16,
        "question": "[W16-Q16] Why is cross-validation critical when benchmarking scatter?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W16-Q17] How does hist handle non-linear decision boundaries in Data Visualization: Matplotlib & Seaborn?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W16-Q18] In multi-class settings, how does boxplot generalize binary classification?",
        "options": [
          "By training only on class 0 and ignoring others.",
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W16-Q19] What is the primary risk of data leakage when implementing heatmap?",
        "options": [
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W16-Q20] In production AI architectures, how is pairplot monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 17,
    "title": "Week 17: Exploratory Data Analysis (EDA)",
    "topics": "Univariate, bivariate analysis, outliers, skewness, correlation matrix",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W17-Q1] What is the foundational role of Univariate in the context of Exploratory Data Analysis (EDA)?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It provides rigorous mathematical or algorithmic guarantees for Univariate."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Univariate.",
        "explanation": "Univariate establishes the foundational behavior and properties in Exploratory Data Analysis (EDA)."
      },
      {
        "id": 2,
        "question": "[W17-Q2] How is bivariate analysis typically implemented or configured in Exploratory Data Analysis (EDA)?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for bivariate analysis."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for bivariate analysis.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for bivariate analysis."
      },
      {
        "id": 3,
        "question": "[W17-Q3] What is the asymptotic time or space complexity characteristic of outliers?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Exploratory Data Analysis (EDA) bounds computational footprint for outliers."
      },
      {
        "id": 4,
        "question": "[W17-Q4] What trade-off arises when increasing the complexity or sensitivity of skewness?",
        "options": [
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning skewness directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W17-Q5] Which diagnostic indicator reveals that correlation matrix is poorly configured in Exploratory Data Analysis (EDA)?",
        "options": [
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of correlation matrix."
      },
      {
        "id": 6,
        "question": "[W17-Q6] What mathematical property must Univariate satisfy in Exploratory Data Analysis (EDA)?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Exploratory Data Analysis (EDA) relies on well-behaved mathematical properties of Univariate."
      },
      {
        "id": 7,
        "question": "[W17-Q7] How does bivariate analysis affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of bivariate analysis stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W17-Q8] When working with high-dimensional datasets, how does outliers mitigate the curse of dimensionality?",
        "options": [
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By mapping all features to a single scalar zero.",
          "By randomly deleting 90% of samples without replacement."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "outliers reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W17-Q9] In supervised learning pipelines, what preprocessing step is essential before applying skewness?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256.",
          "Sorting the entire dataset in descending order."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in skewness."
      },
      {
        "id": 10,
        "question": "[W17-Q10] What is the effect of applying L2 regularization to correlation matrix in Exploratory Data Analysis (EDA)?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W17-Q11] How is Univariate evaluated on an independent test dataset in Exploratory Data Analysis (EDA)?",
        "options": [
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W17-Q12] What happens when bivariate analysis encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W17-Q13] In modern machine learning frameworks, how is outliers accelerated on hardware?",
        "options": [
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for outliers."
      },
      {
        "id": 14,
        "question": "[W17-Q14] What assumption does skewness typically make regarding feature distributions in Exploratory Data Analysis (EDA)?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W17-Q15] What hyperparameter directly governs the behavior of correlation matrix in Exploratory Data Analysis (EDA)?",
        "options": [
          "The number of characters in the dataset filename.",
          "The operating system version number.",
          "The monitor screen resolution.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of correlation matrix."
      },
      {
        "id": 16,
        "question": "[W17-Q16] Why is cross-validation critical when benchmarking Univariate?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W17-Q17] How does bivariate analysis handle non-linear decision boundaries in Exploratory Data Analysis (EDA)?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W17-Q18] In multi-class settings, how does outliers generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W17-Q19] What is the primary risk of data leakage when implementing skewness?",
        "options": [
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W17-Q20] In production AI architectures, how is correlation matrix monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 18,
    "title": "Week 18: Linear Algebra: Vectors & Spaces",
    "topics": "Vector spaces, linear combination, span, linear independence, dot product",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is the geometric dot product formula between vectors u and v?",
        "options": [
          "`|u| + |v| + cos(theta)`",
          "`|u| * |v| * sin(theta)`",
          "`|u| * |v| * cos(theta)`",
          "`|u| / |v|`"
        ],
        "correct": "`|u| * |v| * cos(theta)`",
        "explanation": "Dot product equals the product of magnitudes times the cosine of the angle."
      },
      {
        "id": 2,
        "question": "What is the dot product of two non-zero orthogonal vectors?",
        "options": [
          "0",
          "1",
          "Undefined",
          "-1"
        ],
        "correct": "0",
        "explanation": "Orthogonal vectors have theta = 90 deg, where cos(90) = 0."
      },
      {
        "id": 3,
        "question": "What does the L2 norm (Euclidean norm) of a vector `[3, 4]` equal?",
        "options": [
          "25",
          "7",
          "1",
          "5"
        ],
        "correct": "5",
        "explanation": "sqrt(3^2 + 4^2) = sqrt(25) = 5."
      },
      {
        "id": 4,
        "question": "What does the L1 norm (Manhattan norm) of vector `[3, -4]` equal?",
        "options": [
          "5",
          "7",
          "-1",
          "1"
        ],
        "correct": "7",
        "explanation": "L1 norm is the sum of absolute values: |3| + |-4| = 7."
      },
      {
        "id": 5,
        "question": "What is a unit vector?",
        "options": [
          "A vector of dimension 1",
          "A vector with all elements equal to 1",
          "A vector whose length (L2 norm) is strictly 1",
          "A zero vector"
        ],
        "correct": "A vector whose length (L2 norm) is strictly 1",
        "explanation": "Unit vectors have magnitude 1, obtained by dividing a vector by its norm."
      },
      {
        "id": 6,
        "question": "When is a set of vectors {v1, v2, ..., vk} linearly independent?",
        "options": [
          "When all vectors are parallel",
          "When their dot products are all 1",
          "When their sum is non-zero",
          "When c1*v1 + ... + ck*vk = 0 implies all coefficients c_i must be 0"
        ],
        "correct": "When c1*v1 + ... + ck*vk = 0 implies all coefficients c_i must be 0",
        "explanation": "No vector in an independent set can be written as a linear combination of the others."
      },
      {
        "id": 7,
        "question": "What is the span of a set of vectors?",
        "options": [
          "The set of all possible linear combinations of those vectors",
          "The maximum distance between them",
          "The determinant of their matrix",
          "Their orthogonal projection"
        ],
        "correct": "The set of all possible linear combinations of those vectors",
        "explanation": "The span represents all points reachable via linear combinations."
      },
      {
        "id": 8,
        "question": "What is the dimension of a vector space?",
        "options": [
          "The number of rows in the matrix",
          "The maximum element magnitude",
          "The number of vectors in any basis for that space",
          "The determinant of the vectors"
        ],
        "correct": "The number of vectors in any basis for that space",
        "explanation": "Basis vectors are linearly independent and span the space; their count is the dimension."
      },
      {
        "id": 9,
        "question": "What is the Cauchy-Schwarz inequality for vectors u and v?",
        "options": [
          "`|u . v| >= |u| * |v|`",
          "`|u + v| <= |u . v|`",
          "`|u . v| <= |u| * |v|`",
          "`u . v = 0`"
        ],
        "correct": "`|u . v| <= |u| * |v|`",
        "explanation": "The absolute dot product is bounded by the product of individual Euclidean norms."
      },
      {
        "id": 10,
        "question": "What is cosine similarity between identical direction vectors?",
        "options": [
          "1.0",
          "0.0",
          "0.5",
          "-1.0"
        ],
        "correct": "1.0",
        "explanation": "cos(0 degrees) = 1.0."
      },
      {
        "id": 11,
        "question": "What is cosine similarity between opposing collinear vectors?",
        "options": [
          "0.0",
          "1.0",
          "-1.0",
          "Undefined"
        ],
        "correct": "-1.0",
        "explanation": "cos(180 degrees) = -1.0."
      },
      {
        "id": 12,
        "question": "What is the cross product of two parallel vectors in 3D space?",
        "options": [
          "The zero vector `[0, 0, 0]`",
          "A vector of length 1",
          "A unit vector",
          "The dot product scalar"
        ],
        "correct": "The zero vector `[0, 0, 0]`",
        "explanation": "Parallel vectors have angle 0; sin(0) = 0, so cross product is zero."
      },
      {
        "id": 13,
        "question": "In vector projection, what is the projection of vector `a` onto unit vector `u`?",
        "options": [
          "`(a . u) * u`",
          "`a / u`",
          "`a + u`",
          "`|a| * u`"
        ],
        "correct": "`(a . u) * u`",
        "explanation": "Scalar projection is `a . u`; vector projection scales direction `u` by that scalar."
      },
      {
        "id": 14,
        "question": "What is a vector space basis?",
        "options": [
          "Any set of orthogonal vectors",
          "The set of all unit vectors",
          "A matrix with determinant 1",
          "A linearly independent set of vectors that spans the vector space"
        ],
        "correct": "A linearly independent set of vectors that spans the vector space",
        "explanation": "A basis must be both linearly independent and fully spanning."
      },
      {
        "id": 15,
        "question": "What is the rank of a matrix?",
        "options": [
          "The trace of the matrix",
          "The value of its diagonal sum",
          "The total number of elements",
          "The maximum number of linearly independent row (or column) vectors"
        ],
        "correct": "The maximum number of linearly independent row (or column) vectors",
        "explanation": "Rank corresponds to the dimension of the vector space spanned by rows/columns."
      },
      {
        "id": 16,
        "question": "What is the null space (kernel) of a matrix A?",
        "options": [
          "The diagonal elements",
          "The inverted matrix space",
          "The set of vectors where A * x = 1",
          "The set of all vectors x such that A * x = 0"
        ],
        "correct": "The set of all vectors x such that A * x = 0",
        "explanation": "The null space contains all vectors mapped to the zero vector by transformation A."
      },
      {
        "id": 17,
        "question": "According to the Rank-Nullity Theorem for an m x n matrix A, what equals n?",
        "options": [
          "`rank(A) * nullity(A) = n`",
          "`rank(A) + nullity(A) = m`",
          "`rank(A) + nullity(A) = n` (number of columns)",
          "`rank(A) - nullity(A) = n`"
        ],
        "correct": "`rank(A) + nullity(A) = n` (number of columns)",
        "explanation": "Dimension of domain n equals column space rank plus null space dimension."
      },
      {
        "id": 18,
        "question": "What is an affine space?",
        "options": [
          "A space where dot product is undefined",
          "A vector space shifted by a constant translation vector",
          "A one-dimensional subspace",
          "A vector space with only unit vectors"
        ],
        "correct": "A vector space shifted by a constant translation vector",
        "explanation": "Affine spaces are parallel displacements of linear vector subspaces."
      },
      {
        "id": 19,
        "question": "What is an orthonormal set of vectors?",
        "options": [
          "Collinear vectors",
          "Vectors whose sum equals zero",
          "Vectors with integer components",
          "Vectors that are mutually orthogonal and all have unit norm (|v| = 1)"
        ],
        "correct": "Vectors that are mutually orthogonal and all have unit norm (|v| = 1)",
        "explanation": "Orthonormal vectors satisfy `vi . vj = 1` if i=j, and `0` otherwise."
      },
      {
        "id": 20,
        "question": "What is the triangle inequality for vector norms?",
        "options": [
          "`|u - v| <= |u + v|`",
          "`|u + v| = |u| + |v|`",
          "`|u + v| >= |u| + |v|`",
          "`|u + v| <= |u| + |v|`"
        ],
        "correct": "`|u + v| <= |u| + |v|`",
        "explanation": "The norm of a sum cannot exceed the sum of individual norms."
      }
    ]
  },
  {
    "week": 19,
    "title": "Week 19: Matrix Operations & Inverses",
    "topics": "Matrix addition, multiplication, transpose, determinant, inverse, rank",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W19-Q1] What is the foundational role of Matrix addition in the context of Matrix Operations & Inverses?",
        "options": [
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Matrix addition.",
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Matrix addition.",
        "explanation": "Matrix addition establishes the foundational behavior and properties in Matrix Operations & Inverses."
      },
      {
        "id": 2,
        "question": "[W19-Q2] How is multiplication typically implemented or configured in Matrix Operations & Inverses?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for multiplication.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for multiplication.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for multiplication."
      },
      {
        "id": 3,
        "question": "[W19-Q3] What is the asymptotic time or space complexity characteristic of transpose?",
        "options": [
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Matrix Operations & Inverses bounds computational footprint for transpose."
      },
      {
        "id": 4,
        "question": "[W19-Q4] What trade-off arises when increasing the complexity or sensitivity of determinant?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning determinant directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W19-Q5] Which diagnostic indicator reveals that inverse is poorly configured in Matrix Operations & Inverses?",
        "options": [
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of inverse."
      },
      {
        "id": 6,
        "question": "[W19-Q6] What mathematical property must rank satisfy in Matrix Operations & Inverses?",
        "options": [
          "It must only accept imaginary numbers.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Matrix Operations & Inverses relies on well-behaved mathematical properties of rank."
      },
      {
        "id": 7,
        "question": "[W19-Q7] How does Matrix addition affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It multiplies gradients by NaN on every epoch.",
          "It permanently sets all partial derivatives to zero.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Matrix addition stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W19-Q8] When working with high-dimensional datasets, how does multiplication mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "multiplication reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W19-Q9] In supervised learning pipelines, what preprocessing step is essential before applying transpose?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in transpose."
      },
      {
        "id": 10,
        "question": "[W19-Q10] What is the effect of applying L2 regularization to determinant in Matrix Operations & Inverses?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W19-Q11] How is inverse evaluated on an independent test dataset in Matrix Operations & Inverses?",
        "options": [
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W19-Q12] What happens when rank encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention.",
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W19-Q13] In modern machine learning frameworks, how is Matrix addition accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Matrix addition."
      },
      {
        "id": 14,
        "question": "[W19-Q14] What assumption does multiplication typically make regarding feature distributions in Matrix Operations & Inverses?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W19-Q15] What hyperparameter directly governs the behavior of transpose in Matrix Operations & Inverses?",
        "options": [
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of transpose."
      },
      {
        "id": 16,
        "question": "[W19-Q16] Why is cross-validation critical when benchmarking determinant?",
        "options": [
          "To artificially double the reported accuracy score.",
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W19-Q17] How does inverse handle non-linear decision boundaries in Matrix Operations & Inverses?",
        "options": [
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W19-Q18] In multi-class settings, how does rank generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W19-Q19] What is the primary risk of data leakage when implementing Matrix addition?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W19-Q20] In production AI architectures, how is multiplication monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 20,
    "title": "Week 20: Eigenvalues & SVD Decomposition",
    "topics": "Characteristic equation, eigenvectors, diagonalisation, Singular Value Decomposition",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W20-Q1] What is the foundational role of Characteristic equation in the context of Eigenvalues & SVD Decomposition?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization.",
          "It provides rigorous mathematical or algorithmic guarantees for Characteristic equation.",
          "It restricts processing strictly to 1D integer arrays."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Characteristic equation.",
        "explanation": "Characteristic equation establishes the foundational behavior and properties in Eigenvalues & SVD Decomposition."
      },
      {
        "id": 2,
        "question": "[W20-Q2] How is eigenvectors typically implemented or configured in Eigenvalues & SVD Decomposition?",
        "options": [
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for eigenvectors."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for eigenvectors.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for eigenvectors."
      },
      {
        "id": 3,
        "question": "[W20-Q3] What is the asymptotic time or space complexity characteristic of diagonalisation?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds.",
          "It is non-computable and undecidable.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Eigenvalues & SVD Decomposition bounds computational footprint for diagonalisation."
      },
      {
        "id": 4,
        "question": "[W20-Q4] What trade-off arises when increasing the complexity or sensitivity of Singular Value Decomposition?",
        "options": [
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning Singular Value Decomposition directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W20-Q5] Which diagnostic indicator reveals that Characteristic equation is poorly configured in Eigenvalues & SVD Decomposition?",
        "options": [
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Characteristic equation."
      },
      {
        "id": 6,
        "question": "[W20-Q6] What mathematical property must eigenvectors satisfy in Eigenvalues & SVD Decomposition?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Eigenvalues & SVD Decomposition relies on well-behaved mathematical properties of eigenvectors."
      },
      {
        "id": 7,
        "question": "[W20-Q7] How does diagonalisation affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of diagonalisation stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W20-Q8] When working with high-dimensional datasets, how does Singular Value Decomposition mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "Singular Value Decomposition reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W20-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Characteristic equation?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Characteristic equation."
      },
      {
        "id": 10,
        "question": "[W20-Q10] What is the effect of applying L2 regularization to eigenvectors in Eigenvalues & SVD Decomposition?",
        "options": [
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W20-Q11] How is diagonalisation evaluated on an independent test dataset in Eigenvalues & SVD Decomposition?",
        "options": [
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W20-Q12] What happens when Singular Value Decomposition encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W20-Q13] In modern machine learning frameworks, how is Characteristic equation accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Characteristic equation."
      },
      {
        "id": 14,
        "question": "[W20-Q14] What assumption does eigenvectors typically make regarding feature distributions in Eigenvalues & SVD Decomposition?",
        "options": [
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W20-Q15] What hyperparameter directly governs the behavior of diagonalisation in Eigenvalues & SVD Decomposition?",
        "options": [
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of diagonalisation."
      },
      {
        "id": 16,
        "question": "[W20-Q16] Why is cross-validation critical when benchmarking Singular Value Decomposition?",
        "options": [
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W20-Q17] How does Characteristic equation handle non-linear decision boundaries in Eigenvalues & SVD Decomposition?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W20-Q18] In multi-class settings, how does eigenvectors generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W20-Q19] What is the primary risk of data leakage when implementing diagonalisation?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W20-Q20] In production AI architectures, how is Singular Value Decomposition monitored after deployment?",
        "options": [
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 21,
    "title": "Week 21: Probability Theory & Bayes Theorem",
    "topics": "Sample space, independent events, conditional probability, Bayes rule",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is the definition of Sample Space S in probability theory?",
        "options": [
          "The sample mean",
          "The subset of favorable outcomes",
          "The set of all possible outcomes of a random experiment",
          "The probability of an event"
        ],
        "correct": "The set of all possible outcomes of a random experiment",
        "explanation": "The sample space represents the universal set of all experiment outcomes."
      },
      {
        "id": 2,
        "question": "What are the Kolmogorov Probability Axioms?",
        "options": [
          "P(E) >= 0; P(S) = 1; P(union of disjoint events) = sum of their probabilities",
          "P(E) can be negative; P(S) = 0",
          "Probabilities must be integers",
          "Events cannot be disjoint"
        ],
        "correct": "P(E) >= 0; P(S) = 1; P(union of disjoint events) = sum of their probabilities",
        "explanation": "Kolmogorov established non-negativity, unit measure, and countable additivity."
      },
      {
        "id": 3,
        "question": "What is the formula for Conditional Probability P(A|B) when P(B) > 0?",
        "options": [
          "`P(A or B) / P(B)`",
          "`P(A and B) / P(B)`",
          "`P(A) * P(B)`",
          "`P(B|A) / P(A)`"
        ],
        "correct": "`P(A and B) / P(B)`",
        "explanation": "Conditional probability restricts the universe to event B: `P(A and B) / P(B)`."
      },
      {
        "id": 4,
        "question": "When are two events A and B statistically independent?",
        "options": [
          "When `P(A and B) = P(A) * P(B)` or `P(A|B) = P(A)`",
          "When `P(A) + P(B) = 1`",
          "When A causes B",
          "When `P(A and B) = 0`"
        ],
        "correct": "When `P(A and B) = P(A) * P(B)` or `P(A|B) = P(A)`",
        "explanation": "Independence means the occurrence of B gives no information about A."
      },
      {
        "id": 5,
        "question": "When are two events A and B mutually exclusive (disjoint)?",
        "options": [
          "When `P(A and B) = P(A) * P(B)`",
          "When `P(A) = P(B)`",
          "When `P(A|B) = 1`",
          "When they cannot occur simultaneously: `P(A and B) = 0`"
        ],
        "correct": "When they cannot occur simultaneously: `P(A and B) = 0`",
        "explanation": "Mutually exclusive events have an empty intersection: `A intersect B = empty`."
      },
      {
        "id": 6,
        "question": "Can two independent events with non-zero probabilities be mutually exclusive?",
        "options": [
          "Yes, always",
          "Only if both probabilities equal 0.5",
          "Only in continuous distributions",
          "No, because independent events have `P(A and B) = P(A)*P(B) > 0`, while mutually exclusive requires `P(A and B) = 0`"
        ],
        "correct": "No, because independent events have `P(A and B) = P(A)*P(B) > 0`, while mutually exclusive requires `P(A and B) = 0`",
        "explanation": "If two events are mutually exclusive and one occurs, the probability of the other is 0, so they are dependent."
      },
      {
        "id": 7,
        "question": "What is Bayes' Theorem formula?",
        "options": [
          "`P(A|B) = P(A and B) / P(A)`",
          "`P(A|B) = P(B|A) * P(B)`",
          "`P(A|B) = [P(A) * P(B)] / P(B|A)`",
          "`P(A|B) = [P(B|A) * P(A)] / P(B)`"
        ],
        "correct": "`P(A|B) = [P(B|A) * P(A)] / P(B)`",
        "explanation": "Bayes' rule updates prior belief P(A) given observed evidence B."
      },
      {
        "id": 8,
        "question": "In Bayes' Theorem, what is P(A) called?",
        "options": [
          "Prior probability (belief before observing evidence)",
          "Posterior probability",
          "Likelihood",
          "Evidence"
        ],
        "correct": "Prior probability (belief before observing evidence)",
        "explanation": "Prior probability reflects initial belief before new evidence is acquired."
      },
      {
        "id": 9,
        "question": "In Bayes' Theorem, what is P(B|A) called?",
        "options": [
          "Marginal probability",
          "Prior probability",
          "Likelihood (probability of evidence given hypothesis A is true)",
          "Posterior probability"
        ],
        "correct": "Likelihood (probability of evidence given hypothesis A is true)",
        "explanation": "Likelihood assesses how well hypothesis A explains observed data B."
      },
      {
        "id": 10,
        "question": "In Bayes' Theorem, what is P(A|B) called?",
        "options": [
          "Standard error",
          "Posterior probability (updated belief after observing evidence B)",
          "Likelihood",
          "Prior probability"
        ],
        "correct": "Posterior probability (updated belief after observing evidence B)",
        "explanation": "Posterior probability is the final computed probability of hypothesis given evidence."
      },
      {
        "id": 11,
        "question": "In Bayes' Theorem, what is the denominator P(B) called?",
        "options": [
          "Prior probability",
          "Odds ratio",
          "Marginal likelihood or Evidence (normalizing constant)",
          "Posterior probability"
        ],
        "correct": "Marginal likelihood or Evidence (normalizing constant)",
        "explanation": "Evidence normalizes the posterior distribution so it sums/integrates to 1."
      },
      {
        "id": 12,
        "question": "What is the Law of Total Probability for a partition {A1, A2, ..., An}?",
        "options": [
          "`P(B) = sum(P(Ai))`",
          "`P(B) = sum(P(B|Ai) * P(Ai))`",
          "`P(B) = max(P(B|Ai))`",
          "`P(B) = prod(P(B|Ai))`"
        ],
        "correct": "`P(B) = sum(P(B|Ai) * P(Ai))`",
        "explanation": "Total probability computes marginal P(B) by conditioning across all exhaustive partitioned states."
      },
      {
        "id": 13,
        "question": "What is the probability of obtaining at least one Head when tossing two fair coins?",
        "options": [
          "3/4 (0.75)",
          "1/3 (0.33)",
          "1/4 (0.25)",
          "1/2 (0.50)"
        ],
        "correct": "3/4 (0.75)",
        "explanation": "Sample space is {HH, HT, TH, TT}. Three out of four outcomes have at least one head."
      },
      {
        "id": 14,
        "question": "If a medical test has 99% sensitivity (true positive rate) and 5% false positive rate for a disease with 0.1% prevalence, what is the approximate posterior probability P(Disease|Positive)?",
        "options": [
          "50%",
          "Approximately 2% (due to base rate fallacy)",
          "95%",
          "99%"
        ],
        "correct": "Approximately 2% (due to base rate fallacy)",
        "explanation": "Because the base rate (0.1%) is so low, false positives outnumber true positives."
      },
      {
        "id": 15,
        "question": "What is the Base Rate Fallacy?",
        "options": [
          "Assuming events are always Gaussian",
          "Confusing sample variance with population variance",
          "Dividing by zero",
          "Ignoring the prior probability of an event when evaluating conditional probability"
        ],
        "correct": "Ignoring the prior probability of an event when evaluating conditional probability",
        "explanation": "Failing to account for the low base rate leads to vastly overstated conditional probabilities."
      },
      {
        "id": 16,
        "question": "What is the Maximum Likelihood Estimation (MLE) principle?",
        "options": [
          "Choosing parameter values that maximize the likelihood of the observed sample data",
          "Minimizing degrees of freedom",
          "Selecting parameters that yield zero variance",
          "Maximizing the prior probability"
        ],
        "correct": "Choosing parameter values that maximize the likelihood of the observed sample data",
        "explanation": "MLE selects parameter theta that maximizes `L(theta | X) = P(X | theta)`."
      },
      {
        "id": 17,
        "question": "What is Maximum A Posteriori (MAP) estimation?",
        "options": [
          "A non-probabilistic heuristic",
          "Finding parameter theta that maximizes `P(theta | X) proportional to P(X | theta) * P(theta)`",
          "Estimating mean using median",
          "Using only sample evidence without priors"
        ],
        "correct": "Finding parameter theta that maximizes `P(theta | X) proportional to P(X | theta) * P(theta)`",
        "explanation": "MAP incorporates a prior distribution P(theta) into parameter optimization."
      },
      {
        "id": 18,
        "question": "What does MLE correspond to in terms of MAP estimation?",
        "options": [
          "MAP with a uniform (flat/non-informative) prior distribution",
          "MAP on infinite data",
          "MAP with zero evidence",
          "MAP with Gaussian prior"
        ],
        "correct": "MAP with a uniform (flat/non-informative) prior distribution",
        "explanation": "When P(theta) is constant, maximizing MAP is mathematically identical to MLE."
      },
      {
        "id": 19,
        "question": "What is the expected value E[X] of a discrete random variable X?",
        "options": [
          "`sum(x_i) / N`",
          "`sum(x_i * P(X = x_i))`",
          "`prod(x_i * P(x_i))`",
          "`max(x_i)`"
        ],
        "correct": "`sum(x_i * P(X = x_i))`",
        "explanation": "Expected value is the probability-weighted sum of all possible outcomes."
      },
      {
        "id": 20,
        "question": "What is the variance formula Var(X) in terms of expectations?",
        "options": [
          "`sqrt(E[X])`",
          "`E[X^2] + (E[X])^2`",
          "`E[X^2] - (E[X])^2`",
          "`E[X] - E[X^2]`"
        ],
        "correct": "`E[X^2] - (E[X])^2`",
        "explanation": "Variance measures spread: `Var(X) = E[(X - mu)^2] = E[X^2] - (E[X])^2`."
      }
    ]
  },
  {
    "week": 22,
    "title": "Week 22: Probability Distributions",
    "topics": "Bernoulli, Binomial, Poisson, Gaussian Normal distribution, Central Limit Theorem",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W22-Q1] What is the foundational role of Bernoulli in the context of Probability Distributions?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for Bernoulli.",
          "It restricts processing strictly to 1D integer arrays.",
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Bernoulli.",
        "explanation": "Bernoulli establishes the foundational behavior and properties in Probability Distributions."
      },
      {
        "id": 2,
        "question": "[W22-Q2] How is Binomial typically implemented or configured in Probability Distributions?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity.",
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for Binomial."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for Binomial.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for Binomial."
      },
      {
        "id": 3,
        "question": "[W22-Q3] What is the asymptotic time or space complexity characteristic of Poisson?",
        "options": [
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Probability Distributions bounds computational footprint for Poisson."
      },
      {
        "id": 4,
        "question": "[W22-Q4] What trade-off arises when increasing the complexity or sensitivity of Gaussian Normal distribution?",
        "options": [
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning Gaussian Normal distribution directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W22-Q5] Which diagnostic indicator reveals that Central Limit Theorem is poorly configured in Probability Distributions?",
        "options": [
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals.",
          "A constant learning rate across epochs.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Central Limit Theorem."
      },
      {
        "id": 6,
        "question": "[W22-Q6] What mathematical property must Bernoulli satisfy in Probability Distributions?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Probability Distributions relies on well-behaved mathematical properties of Bernoulli."
      },
      {
        "id": 7,
        "question": "[W22-Q7] How does Binomial affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Binomial stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W22-Q8] When working with high-dimensional datasets, how does Poisson mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "Poisson reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W22-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Gaussian Normal distribution?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Gaussian Normal distribution."
      },
      {
        "id": 10,
        "question": "[W22-Q10] What is the effect of applying L2 regularization to Central Limit Theorem in Probability Distributions?",
        "options": [
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W22-Q11] How is Bernoulli evaluated on an independent test dataset in Probability Distributions?",
        "options": [
          "By counting the number of comments in source code.",
          "By inspecting the file size of the saved model.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W22-Q12] What happens when Binomial encounters extreme outliers in training features?",
        "options": [
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The dataset dimensions are halved."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W22-Q13] In modern machine learning frameworks, how is Poisson accelerated on hardware?",
        "options": [
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Poisson."
      },
      {
        "id": 14,
        "question": "[W22-Q14] What assumption does Gaussian Normal distribution typically make regarding feature distributions in Probability Distributions?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W22-Q15] What hyperparameter directly governs the behavior of Central Limit Theorem in Probability Distributions?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The operating system version number.",
          "The monitor screen resolution.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of Central Limit Theorem."
      },
      {
        "id": 16,
        "question": "[W22-Q16] Why is cross-validation critical when benchmarking Bernoulli?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W22-Q17] How does Binomial handle non-linear decision boundaries in Probability Distributions?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W22-Q18] In multi-class settings, how does Poisson generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W22-Q19] What is the primary risk of data leakage when implementing Gaussian Normal distribution?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W22-Q20] In production AI architectures, how is Central Limit Theorem monitored after deployment?",
        "options": [
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 23,
    "title": "Week 23: Statistical Inference & Testing",
    "topics": "Population vs sample, standard error, z-score, t-test, p-value, confidence intervals",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W23-Q1] What is the foundational role of Population vs sample in the context of Statistical Inference & Testing?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for Population vs sample.",
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Population vs sample.",
        "explanation": "Population vs sample establishes the foundational behavior and properties in Statistical Inference & Testing."
      },
      {
        "id": 2,
        "question": "[W23-Q2] How is standard error typically implemented or configured in Statistical Inference & Testing?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for standard error.",
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for standard error.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for standard error."
      },
      {
        "id": 3,
        "question": "[W23-Q3] What is the asymptotic time or space complexity characteristic of z-score?",
        "options": [
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It always requires exponential O(2^N) space.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Statistical Inference & Testing bounds computational footprint for z-score."
      },
      {
        "id": 4,
        "question": "[W23-Q4] What trade-off arises when increasing the complexity or sensitivity of t-test?",
        "options": [
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning t-test directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W23-Q5] Which diagnostic indicator reveals that p-value is poorly configured in Statistical Inference & Testing?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of p-value."
      },
      {
        "id": 6,
        "question": "[W23-Q6] What mathematical property must confidence intervals satisfy in Statistical Inference & Testing?",
        "options": [
          "It must only accept imaginary numbers.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Statistical Inference & Testing relies on well-behaved mathematical properties of confidence intervals."
      },
      {
        "id": 7,
        "question": "[W23-Q7] How does Population vs sample affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch.",
          "It permanently sets all partial derivatives to zero."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Population vs sample stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W23-Q8] When working with high-dimensional datasets, how does standard error mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times.",
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "standard error reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W23-Q9] In supervised learning pipelines, what preprocessing step is essential before applying z-score?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in z-score."
      },
      {
        "id": 10,
        "question": "[W23-Q10] What is the effect of applying L2 regularization to t-test in Statistical Inference & Testing?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W23-Q11] How is p-value evaluated on an independent test dataset in Statistical Inference & Testing?",
        "options": [
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W23-Q12] What happens when confidence intervals encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention.",
          "Loss gradients become mathematically zero.",
          "The dataset dimensions are halved."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W23-Q13] In modern machine learning frameworks, how is Population vs sample accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Population vs sample."
      },
      {
        "id": 14,
        "question": "[W23-Q14] What assumption does standard error typically make regarding feature distributions in Statistical Inference & Testing?",
        "options": [
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W23-Q15] What hyperparameter directly governs the behavior of z-score in Statistical Inference & Testing?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename.",
          "The operating system version number.",
          "The monitor screen resolution."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of z-score."
      },
      {
        "id": 16,
        "question": "[W23-Q16] Why is cross-validation critical when benchmarking t-test?",
        "options": [
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W23-Q17] How does p-value handle non-linear decision boundaries in Statistical Inference & Testing?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W23-Q18] In multi-class settings, how does confidence intervals generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W23-Q19] What is the primary risk of data leakage when implementing Population vs sample?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Model weights being printed to the console.",
          "GPU temperature exceeding safe thresholds.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W23-Q20] In production AI architectures, how is standard error monitored after deployment?",
        "options": [
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By restarting the server every 10 seconds."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 24,
    "title": "Week 24: Multivariable Calculus & Gradients",
    "topics": "Partial derivatives, gradient vector, Jacobian matrix, Hessian matrix",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W24-Q1] What is the foundational role of Partial derivatives in the context of Multivariable Calculus & Gradients?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Partial derivatives.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Partial derivatives.",
        "explanation": "Partial derivatives establishes the foundational behavior and properties in Multivariable Calculus & Gradients."
      },
      {
        "id": 2,
        "question": "[W24-Q2] How is gradient vector typically implemented or configured in Multivariable Calculus & Gradients?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By applying standard library abstractions with calibrated hyperparameters for gradient vector.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for gradient vector.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for gradient vector."
      },
      {
        "id": 3,
        "question": "[W24-Q3] What is the asymptotic time or space complexity characteristic of Jacobian matrix?",
        "options": [
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Multivariable Calculus & Gradients bounds computational footprint for Jacobian matrix."
      },
      {
        "id": 4,
        "question": "[W24-Q4] What trade-off arises when increasing the complexity or sensitivity of Hessian matrix?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately.",
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning Hessian matrix directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W24-Q5] Which diagnostic indicator reveals that Partial derivatives is poorly configured in Multivariable Calculus & Gradients?",
        "options": [
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Partial derivatives."
      },
      {
        "id": 6,
        "question": "[W24-Q6] What mathematical property must gradient vector satisfy in Multivariable Calculus & Gradients?",
        "options": [
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Multivariable Calculus & Gradients relies on well-behaved mathematical properties of gradient vector."
      },
      {
        "id": 7,
        "question": "[W24-Q7] How does Jacobian matrix affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Jacobian matrix stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W24-Q8] When working with high-dimensional datasets, how does Hessian matrix mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "Hessian matrix reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W24-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Partial derivatives?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Partial derivatives."
      },
      {
        "id": 10,
        "question": "[W24-Q10] What is the effect of applying L2 regularization to gradient vector in Multivariable Calculus & Gradients?",
        "options": [
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W24-Q11] How is Jacobian matrix evaluated on an independent test dataset in Multivariable Calculus & Gradients?",
        "options": [
          "By counting the number of comments in source code.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W24-Q12] What happens when Hessian matrix encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W24-Q13] In modern machine learning frameworks, how is Partial derivatives accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Partial derivatives."
      },
      {
        "id": 14,
        "question": "[W24-Q14] What assumption does gradient vector typically make regarding feature distributions in Multivariable Calculus & Gradients?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W24-Q15] What hyperparameter directly governs the behavior of Jacobian matrix in Multivariable Calculus & Gradients?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of Jacobian matrix."
      },
      {
        "id": 16,
        "question": "[W24-Q16] Why is cross-validation critical when benchmarking Hessian matrix?",
        "options": [
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W24-Q17] How does Partial derivatives handle non-linear decision boundaries in Multivariable Calculus & Gradients?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W24-Q18] In multi-class settings, how does gradient vector generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W24-Q19] What is the primary risk of data leakage when implementing Jacobian matrix?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Model weights being printed to the console.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W24-Q20] In production AI architectures, how is Hessian matrix monitored after deployment?",
        "options": [
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 25,
    "title": "Week 25: Optimization: Gradient Descent",
    "topics": "Cost functions, learning rate, Batch GD, Stochastic GD, Mini-batch GD",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W25-Q1] What is the foundational role of Cost functions in the context of Optimization: Gradient Descent?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for Cost functions.",
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Cost functions.",
        "explanation": "Cost functions establishes the foundational behavior and properties in Optimization: Gradient Descent."
      },
      {
        "id": 2,
        "question": "[W25-Q2] How is learning rate typically implemented or configured in Optimization: Gradient Descent?",
        "options": [
          "By writing manual assembly language instructions.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity.",
          "By applying standard library abstractions with calibrated hyperparameters for learning rate."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for learning rate.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for learning rate."
      },
      {
        "id": 3,
        "question": "[W25-Q3] What is the asymptotic time or space complexity characteristic of Batch GD?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It requires zero time and executes in negative milliseconds.",
          "It is non-computable and undecidable."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Optimization: Gradient Descent bounds computational footprint for Batch GD."
      },
      {
        "id": 4,
        "question": "[W25-Q4] What trade-off arises when increasing the complexity or sensitivity of Stochastic GD?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning Stochastic GD directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W25-Q5] Which diagnostic indicator reveals that Mini-batch GD is poorly configured in Optimization: Gradient Descent?",
        "options": [
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Mini-batch GD."
      },
      {
        "id": 6,
        "question": "[W25-Q6] What mathematical property must Cost functions satisfy in Optimization: Gradient Descent?",
        "options": [
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Optimization: Gradient Descent relies on well-behaved mathematical properties of Cost functions."
      },
      {
        "id": 7,
        "question": "[W25-Q7] How does learning rate affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of learning rate stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W25-Q8] When working with high-dimensional datasets, how does Batch GD mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times.",
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "Batch GD reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W25-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Stochastic GD?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Stochastic GD."
      },
      {
        "id": 10,
        "question": "[W25-Q10] What is the effect of applying L2 regularization to Mini-batch GD in Optimization: Gradient Descent?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W25-Q11] How is Cost functions evaluated on an independent test dataset in Optimization: Gradient Descent?",
        "options": [
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By counting the number of comments in source code.",
          "By inspecting the file size of the saved model."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W25-Q12] What happens when learning rate encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W25-Q13] In modern machine learning frameworks, how is Batch GD accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Batch GD."
      },
      {
        "id": 14,
        "question": "[W25-Q14] What assumption does Stochastic GD typically make regarding feature distributions in Optimization: Gradient Descent?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W25-Q15] What hyperparameter directly governs the behavior of Mini-batch GD in Optimization: Gradient Descent?",
        "options": [
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of Mini-batch GD."
      },
      {
        "id": 16,
        "question": "[W25-Q16] Why is cross-validation critical when benchmarking Cost functions?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W25-Q17] How does learning rate handle non-linear decision boundaries in Optimization: Gradient Descent?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W25-Q18] In multi-class settings, how does Batch GD generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W25-Q19] What is the primary risk of data leakage when implementing Stochastic GD?",
        "options": [
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W25-Q20] In production AI architectures, how is Mini-batch GD monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 26,
    "title": "Week 26: Stage 1 & Math Benchmark Exam",
    "topics": "Comprehensive assessment covering linear algebra, calculus, stats & EDA",
    "stage": 1,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W26-Q1] What is the foundational role of Comprehensive assessment covering linear algebra in the context of Stage 1 & Math Benchmark Exam?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Comprehensive assessment covering linear algebra.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Comprehensive assessment covering linear algebra.",
        "explanation": "Comprehensive assessment covering linear algebra establishes the foundational behavior and properties in Stage 1 & Math Benchmark Exam."
      },
      {
        "id": 2,
        "question": "[W26-Q2] How is calculus typically implemented or configured in Stage 1 & Math Benchmark Exam?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for calculus.",
          "By setting all parameters to positive infinity.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for calculus.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for calculus."
      },
      {
        "id": 3,
        "question": "[W26-Q3] What is the asymptotic time or space complexity characteristic of stats & EDA?",
        "options": [
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Stage 1 & Math Benchmark Exam bounds computational footprint for stats & EDA."
      },
      {
        "id": 4,
        "question": "[W26-Q4] What trade-off arises when increasing the complexity or sensitivity of Comprehensive assessment covering linear algebra?",
        "options": [
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning Comprehensive assessment covering linear algebra directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W26-Q5] Which diagnostic indicator reveals that calculus is poorly configured in Stage 1 & Math Benchmark Exam?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of calculus."
      },
      {
        "id": 6,
        "question": "[W26-Q6] What mathematical property must stats & EDA satisfy in Stage 1 & Math Benchmark Exam?",
        "options": [
          "The determinant must be undefined.",
          "It must only accept imaginary numbers.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Stage 1 & Math Benchmark Exam relies on well-behaved mathematical properties of stats & EDA."
      },
      {
        "id": 7,
        "question": "[W26-Q7] How does Comprehensive assessment covering linear algebra affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Comprehensive assessment covering linear algebra stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W26-Q8] When working with high-dimensional datasets, how does calculus mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "calculus reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W26-Q9] In supervised learning pipelines, what preprocessing step is essential before applying stats & EDA?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in stats & EDA."
      },
      {
        "id": 10,
        "question": "[W26-Q10] What is the effect of applying L2 regularization to Comprehensive assessment covering linear algebra in Stage 1 & Math Benchmark Exam?",
        "options": [
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W26-Q11] How is calculus evaluated on an independent test dataset in Stage 1 & Math Benchmark Exam?",
        "options": [
          "By checking how fast the model compiles on CPU.",
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W26-Q12] What happens when stats & EDA encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention.",
          "The dataset dimensions are halved."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W26-Q13] In modern machine learning frameworks, how is Comprehensive assessment covering linear algebra accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Comprehensive assessment covering linear algebra."
      },
      {
        "id": 14,
        "question": "[W26-Q14] What assumption does calculus typically make regarding feature distributions in Stage 1 & Math Benchmark Exam?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W26-Q15] What hyperparameter directly governs the behavior of stats & EDA in Stage 1 & Math Benchmark Exam?",
        "options": [
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of stats & EDA."
      },
      {
        "id": 16,
        "question": "[W26-Q16] Why is cross-validation critical when benchmarking Comprehensive assessment covering linear algebra?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "To force the model to memorize the entire test set.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W26-Q17] How does calculus handle non-linear decision boundaries in Stage 1 & Math Benchmark Exam?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By rejecting non-linear datasets at runtime.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W26-Q18] In multi-class settings, how does stats & EDA generalize binary classification?",
        "options": [
          "By training only on class 0 and ignoring others.",
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W26-Q19] What is the primary risk of data leakage when implementing Comprehensive assessment covering linear algebra?",
        "options": [
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W26-Q20] In production AI architectures, how is calculus monitored after deployment?",
        "options": [
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 27,
    "title": "Week 27: Introduction to Machine Learning",
    "topics": "Supervised, unsupervised, reinforcement learning, ML workflow, bias vs variance",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What characterizes Supervised Learning?",
        "options": [
          "An agent interacts with an environment via trial and reward",
          "Data has no labels and the algorithm groups patterns",
          "Training data contains input features paired with ground-truth target labels",
          "Algorithms only execute rule-based SQL queries"
        ],
        "correct": "Training data contains input features paired with ground-truth target labels",
        "explanation": "Supervised models learn a mapping function f(X) -> y from labeled examples."
      },
      {
        "id": 2,
        "question": "What characterizes Unsupervised Learning?",
        "options": [
          "Finding intrinsic patterns, clusters, or structures in unlabeled data",
          "Predicting labeled target continuous variables",
          "Memorizing input strings",
          "Optimizing a policy via discount factors"
        ],
        "correct": "Finding intrinsic patterns, clusters, or structures in unlabeled data",
        "explanation": "Unsupervised algorithms learn representations without explicit supervising labels."
      },
      {
        "id": 3,
        "question": "What is the primary goal of Reinforcement Learning?",
        "options": [
          "Fitting OLS lines through points",
          "Classifying cat and dog pictures with cross-entropy",
          "Sorting databases by key",
          "An agent learns a policy to maximize cumulative numerical reward through environment interactions"
        ],
        "correct": "An agent learns a policy to maximize cumulative numerical reward through environment interactions",
        "explanation": "RL optimizes sequential decision policies via state-action-reward loops."
      },
      {
        "id": 4,
        "question": "What does the Bias-Variance tradeoff state?",
        "options": [
          "Models should minimize training error to zero at all costs",
          "Total test error is composed of squared bias, variance, and irreducible noise",
          "Bias and variance can both be driven to zero simultaneously",
          "High variance models underfit data"
        ],
        "correct": "Total test error is composed of squared bias, variance, and irreducible noise",
        "explanation": "Complex models have low bias but high variance; simple models have high bias."
      },
      {
        "id": 5,
        "question": "What are symptoms of High Bias in a machine learning model?",
        "options": [
          "High sensitivity to training data fluctuations",
          "Overfitting: 100% training accuracy but poor test accuracy",
          "Underfitting: poor performance on both training set and test set",
          "Deep decision tree branches"
        ],
        "correct": "Underfitting: poor performance on both training set and test set",
        "explanation": "High bias models make overly simplistic assumptions about data distribution."
      },
      {
        "id": 6,
        "question": "What are symptoms of High Variance in a machine learning model?",
        "options": [
          "Linear boundaries on non-linear data",
          "Underfitting: poor training and test accuracy",
          "Very small weight parameters",
          "Overfitting: high training accuracy but poor generalization on validation data"
        ],
        "correct": "Overfitting: high training accuracy but poor generalization on validation data",
        "explanation": "High variance models over-memorize training noise and fail on unseen test sets."
      },
      {
        "id": 7,
        "question": "Why do we split datasets into Training, Validation, and Test sets?",
        "options": [
          "To train parameters on Train, tune hyperparameters on Validation, and evaluate final generalization on Test",
          "To make training faster",
          "Because neural networks require 3 copies of data",
          "To eliminate the need for cross-validation"
        ],
        "correct": "To train parameters on Train, tune hyperparameters on Validation, and evaluate final generalization on Test",
        "explanation": "Separating sets prevents data leakage and gives an unbiased generalization estimate."
      },
      {
        "id": 8,
        "question": "What is K-Fold Cross-Validation?",
        "options": [
          "Multiplying the dataset by K",
          "Training K separate models in production",
          "Splitting data into K folds, training on K-1 folds and validating on the remaining fold K times",
          "Clustering data into K groups"
        ],
        "correct": "Splitting data into K folds, training on K-1 folds and validating on the remaining fold K times",
        "explanation": "K-fold cross-validation averages validation performance across K independent rotations."
      },
      {
        "id": 9,
        "question": "What is Data Leakage in machine learning?",
        "options": [
          "A physical hard drive failure during training",
          "Loss function becoming NaN",
          "Information from outside the training dataset being inappropriately used to train the model",
          "Overclocking GPU processors"
        ],
        "correct": "Information from outside the training dataset being inappropriately used to train the model",
        "explanation": "Data leakage causes overly optimistic validation metrics that collapse in production."
      },
      {
        "id": 10,
        "question": "Why should feature scaling (e.g. StandardScaler) be fit ONLY on the training split?",
        "options": [
          "To prevent test set distribution information from leaking into training preprocessing",
          "Because the test set does not have numeric columns",
          "Because Scikit-Learn will throw an exception otherwise",
          "To speed up matrix math"
        ],
        "correct": "To prevent test set distribution information from leaking into training preprocessing",
        "explanation": "Fitting transformers on test data constitutes data leakage."
      },
      {
        "id": 11,
        "question": "What is the difference between Regression and Classification?",
        "options": [
          "Regression only uses linear models",
          "Regression is unsupervised; Classification is supervised",
          "Regression predicts continuous numerical quantities; Classification predicts discrete class labels",
          "Classification cannot use accuracy as a metric"
        ],
        "correct": "Regression predicts continuous numerical quantities; Classification predicts discrete class labels",
        "explanation": "Continuous outputs vs categorical outputs defines the task distinction."
      },
      {
        "id": 12,
        "question": "What is Occam's Razor principle in model selection?",
        "options": [
          "Among competing hypotheses that explain observations equally well, the simplest is preferred",
          "Deep models are always superior to linear models",
          "Always select the model with the most parameters",
          "Ensembles are always better than single trees"
        ],
        "correct": "Among competing hypotheses that explain observations equally well, the simplest is preferred",
        "explanation": "Simpler models generalize better and are less prone to overfitting."
      },
      {
        "id": 13,
        "question": "What does 'Generalization Error' mean?",
        "options": [
          "The expected error of a trained model on previously unseen samples drawn from the same distribution",
          "The error on the training set after 100 epochs",
          "The syntax errors in python code",
          "The difference between weights and gradients"
        ],
        "correct": "The expected error of a trained model on previously unseen samples drawn from the same distribution",
        "explanation": "Generalization error measures real-world prediction ability."
      },
      {
        "id": 14,
        "question": "What is an Inductive Bias in a machine learning algorithm?",
        "options": [
          "Human cultural prejudice in dataset labels",
          "Systematic hardware floating-point error",
          "A fixed intercept weight added to linear combinations",
          "The set of assumptions an algorithm uses to predict outputs for unseen inputs"
        ],
        "correct": "The set of assumptions an algorithm uses to predict outputs for unseen inputs",
        "explanation": "Every ML algorithm relies on assumptions (e.g. linearity, locality) to generalize."
      },
      {
        "id": 15,
        "question": "What is a parametric machine learning model?",
        "options": [
          "A model without a loss function",
          "A decision tree with infinite depth",
          "A model where parameters grow indefinitely with training data size",
          "A model that summarizes data with a fixed set of parameters independent of training sample size"
        ],
        "correct": "A model that summarizes data with a fixed set of parameters independent of training sample size",
        "explanation": "Linear and logistic regression are parametric; KNN is non-parametric."
      },
      {
        "id": 16,
        "question": "What is a non-parametric model?",
        "options": [
          "A model strictly restricted to clustering",
          "A model that cannot be trained with gradient descent",
          "A model that has zero parameters",
          "A model whose parameter count can grow dynamically with the amount of training data (e.g., KNN, Decision Trees)"
        ],
        "correct": "A model whose parameter count can grow dynamically with the amount of training data (e.g., KNN, Decision Trees)",
        "explanation": "Non-parametric models do not assume a rigid predetermined functional form."
      },
      {
        "id": 17,
        "question": "What is the purpose of a Baseline Model in ML workflows?",
        "options": [
          "The production model deployed to Kubernetes",
          "An encrypted deep learning model",
          "A simple benchmark (e.g. predicting mean or majority class) to prove more complex models add real value",
          "A GPU architecture template"
        ],
        "correct": "A simple benchmark (e.g. predicting mean or majority class) to prove more complex models add real value",
        "explanation": "Baselines ensure algorithmic complexity is justified by tangible metric gains."
      },
      {
        "id": 18,
        "question": "What is the curse of dimensionality?",
        "options": [
          "When loss gradients vanish in deep networks",
          "As feature dimensions grow, volume grows exponentially and data points become sparse and equidistant",
          "Having more than 1,000 training samples",
          "Arrays exceeding RAM memory size"
        ],
        "correct": "As feature dimensions grow, volume grows exponentially and data points become sparse and equidistant",
        "explanation": "In high dimensions, distance metrics lose discriminative power as all points become equidistant."
      },
      {
        "id": 19,
        "question": "What is the No Free Lunch theorem in machine learning?",
        "options": [
          "GPU compute cannot be parallelized without cost",
          "Training models always requires monetary cloud expense",
          "Open-source ML libraries must remain free",
          "No single learning algorithm outperforms all others when averaged over all possible problem distributions"
        ],
        "correct": "No single learning algorithm outperforms all others when averaged over all possible problem distributions",
        "explanation": "Model choice must be tailored to the specific inductive biases of the problem domain."
      },
      {
        "id": 20,
        "question": "What is target distribution imbalance?",
        "options": [
          "When training data contains duplicate rows",
          "When the loss curve fluctuates wildly",
          "When features have different scales",
          "When one class vastly outnumbers other classes in the dataset"
        ],
        "correct": "When one class vastly outnumbers other classes in the dataset",
        "explanation": "Class imbalance (e.g. 99% negative, 1% positive) distorts accuracy metrics."
      }
    ]
  },
  {
    "week": 28,
    "title": "Week 28: Feature Engineering & Preprocessing",
    "topics": "StandardScaler, MinMaxScaler, OneHotEncoder, train_test_split",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W28-Q1] What is the foundational role of StandardScaler in the context of Feature Engineering & Preprocessing?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for StandardScaler.",
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for StandardScaler.",
        "explanation": "StandardScaler establishes the foundational behavior and properties in Feature Engineering & Preprocessing."
      },
      {
        "id": 2,
        "question": "[W28-Q2] How is MinMaxScaler typically implemented or configured in Feature Engineering & Preprocessing?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for MinMaxScaler.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for MinMaxScaler.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for MinMaxScaler."
      },
      {
        "id": 3,
        "question": "[W28-Q3] What is the asymptotic time or space complexity characteristic of OneHotEncoder?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It requires zero time and executes in negative milliseconds.",
          "It is non-computable and undecidable."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Feature Engineering & Preprocessing bounds computational footprint for OneHotEncoder."
      },
      {
        "id": 4,
        "question": "[W28-Q4] What trade-off arises when increasing the complexity or sensitivity of train_test_split?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning train_test_split directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W28-Q5] Which diagnostic indicator reveals that StandardScaler is poorly configured in Feature Engineering & Preprocessing?",
        "options": [
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of StandardScaler."
      },
      {
        "id": 6,
        "question": "[W28-Q6] What mathematical property must MinMaxScaler satisfy in Feature Engineering & Preprocessing?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Feature Engineering & Preprocessing relies on well-behaved mathematical properties of MinMaxScaler."
      },
      {
        "id": 7,
        "question": "[W28-Q7] How does OneHotEncoder affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of OneHotEncoder stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W28-Q8] When working with high-dimensional datasets, how does train_test_split mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "train_test_split reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W28-Q9] In supervised learning pipelines, what preprocessing step is essential before applying StandardScaler?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Encrypting training labels with SHA-256.",
          "Sorting the entire dataset in descending order."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in StandardScaler."
      },
      {
        "id": 10,
        "question": "[W28-Q10] What is the effect of applying L2 regularization to MinMaxScaler in Feature Engineering & Preprocessing?",
        "options": [
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W28-Q11] How is OneHotEncoder evaluated on an independent test dataset in Feature Engineering & Preprocessing?",
        "options": [
          "By checking how fast the model compiles on CPU.",
          "By counting the number of comments in source code.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W28-Q12] What happens when train_test_split encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W28-Q13] In modern machine learning frameworks, how is StandardScaler accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for StandardScaler."
      },
      {
        "id": 14,
        "question": "[W28-Q14] What assumption does MinMaxScaler typically make regarding feature distributions in Feature Engineering & Preprocessing?",
        "options": [
          "All features must be negative fractions.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W28-Q15] What hyperparameter directly governs the behavior of OneHotEncoder in Feature Engineering & Preprocessing?",
        "options": [
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of OneHotEncoder."
      },
      {
        "id": 16,
        "question": "[W28-Q16] Why is cross-validation critical when benchmarking train_test_split?",
        "options": [
          "To force the model to memorize the entire test set.",
          "Because single train-test splits crash Python memory.",
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W28-Q17] How does StandardScaler handle non-linear decision boundaries in Feature Engineering & Preprocessing?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W28-Q18] In multi-class settings, how does MinMaxScaler generalize binary classification?",
        "options": [
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers.",
          "By multiplying class labels together."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W28-Q19] What is the primary risk of data leakage when implementing OneHotEncoder?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W28-Q20] In production AI architectures, how is train_test_split monitored after deployment?",
        "options": [
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 29,
    "title": "Week 29: Simple Linear Regression",
    "topics": "Hypothesis function, Ordinary Least Squares (OLS), loss formulation, slope calculation",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W29-Q1] What is the foundational role of Hypothesis function in the context of Simple Linear Regression?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It provides rigorous mathematical or algorithmic guarantees for Hypothesis function.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Hypothesis function.",
        "explanation": "Hypothesis function establishes the foundational behavior and properties in Simple Linear Regression."
      },
      {
        "id": 2,
        "question": "[W29-Q2] How is Ordinary Least Squares (OLS) typically implemented or configured in Simple Linear Regression?",
        "options": [
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for Ordinary Least Squares (OLS).",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for Ordinary Least Squares (OLS).",
        "explanation": "Standard frameworks provide optimized, modular abstractions for Ordinary Least Squares (OLS)."
      },
      {
        "id": 3,
        "question": "[W29-Q3] What is the asymptotic time or space complexity characteristic of loss formulation?",
        "options": [
          "It requires zero time and executes in negative milliseconds.",
          "It is non-computable and undecidable.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Simple Linear Regression bounds computational footprint for loss formulation."
      },
      {
        "id": 4,
        "question": "[W29-Q4] What trade-off arises when increasing the complexity or sensitivity of slope calculation?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning slope calculation directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W29-Q5] Which diagnostic indicator reveals that Hypothesis function is poorly configured in Simple Linear Regression?",
        "options": [
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Hypothesis function."
      },
      {
        "id": 6,
        "question": "[W29-Q6] What mathematical property must Ordinary Least Squares (OLS) satisfy in Simple Linear Regression?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Simple Linear Regression relies on well-behaved mathematical properties of Ordinary Least Squares (OLS)."
      },
      {
        "id": 7,
        "question": "[W29-Q7] How does loss formulation affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of loss formulation stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W29-Q8] When working with high-dimensional datasets, how does slope calculation mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "slope calculation reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W29-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Hypothesis function?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Hypothesis function."
      },
      {
        "id": 10,
        "question": "[W29-Q10] What is the effect of applying L2 regularization to Ordinary Least Squares (OLS) in Simple Linear Regression?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W29-Q11] How is loss formulation evaluated on an independent test dataset in Simple Linear Regression?",
        "options": [
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W29-Q12] What happens when slope calculation encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W29-Q13] In modern machine learning frameworks, how is Hypothesis function accelerated on hardware?",
        "options": [
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Hypothesis function."
      },
      {
        "id": 14,
        "question": "[W29-Q14] What assumption does Ordinary Least Squares (OLS) typically make regarding feature distributions in Simple Linear Regression?",
        "options": [
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W29-Q15] What hyperparameter directly governs the behavior of loss formulation in Simple Linear Regression?",
        "options": [
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of loss formulation."
      },
      {
        "id": 16,
        "question": "[W29-Q16] Why is cross-validation critical when benchmarking slope calculation?",
        "options": [
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W29-Q17] How does Hypothesis function handle non-linear decision boundaries in Simple Linear Regression?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W29-Q18] In multi-class settings, how does Ordinary Least Squares (OLS) generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others.",
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W29-Q19] What is the primary risk of data leakage when implementing loss formulation?",
        "options": [
          "Model weights being printed to the console.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W29-Q20] In production AI architectures, how is slope calculation monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 30,
    "title": "Week 30: Multiple & Polynomial Regression",
    "topics": "Multiple features, polynomial basis expansion, feature interaction terms",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W30-Q1] What is the foundational role of Multiple features in the context of Multiple & Polynomial Regression?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for Multiple features.",
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Multiple features.",
        "explanation": "Multiple features establishes the foundational behavior and properties in Multiple & Polynomial Regression."
      },
      {
        "id": 2,
        "question": "[W30-Q2] How is polynomial basis expansion typically implemented or configured in Multiple & Polynomial Regression?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for polynomial basis expansion.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for polynomial basis expansion.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for polynomial basis expansion."
      },
      {
        "id": 3,
        "question": "[W30-Q3] What is the asymptotic time or space complexity characteristic of feature interaction terms?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Multiple & Polynomial Regression bounds computational footprint for feature interaction terms."
      },
      {
        "id": 4,
        "question": "[W30-Q4] What trade-off arises when increasing the complexity or sensitivity of Multiple features?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning Multiple features directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W30-Q5] Which diagnostic indicator reveals that polynomial basis expansion is poorly configured in Multiple & Polynomial Regression?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of polynomial basis expansion."
      },
      {
        "id": 6,
        "question": "[W30-Q6] What mathematical property must feature interaction terms satisfy in Multiple & Polynomial Regression?",
        "options": [
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Multiple & Polynomial Regression relies on well-behaved mathematical properties of feature interaction terms."
      },
      {
        "id": 7,
        "question": "[W30-Q7] How does Multiple features affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Multiple features stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W30-Q8] When working with high-dimensional datasets, how does polynomial basis expansion mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "polynomial basis expansion reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W30-Q9] In supervised learning pipelines, what preprocessing step is essential before applying feature interaction terms?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Sorting the entire dataset in descending order.",
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in feature interaction terms."
      },
      {
        "id": 10,
        "question": "[W30-Q10] What is the effect of applying L2 regularization to Multiple features in Multiple & Polynomial Regression?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W30-Q11] How is polynomial basis expansion evaluated on an independent test dataset in Multiple & Polynomial Regression?",
        "options": [
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W30-Q12] What happens when feature interaction terms encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention.",
          "The dataset dimensions are halved."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W30-Q13] In modern machine learning frameworks, how is Multiple features accelerated on hardware?",
        "options": [
          "By converting floating point numbers into Roman numerals.",
          "By storing weights on optical CDs.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Multiple features."
      },
      {
        "id": 14,
        "question": "[W30-Q14] What assumption does polynomial basis expansion typically make regarding feature distributions in Multiple & Polynomial Regression?",
        "options": [
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W30-Q15] What hyperparameter directly governs the behavior of feature interaction terms in Multiple & Polynomial Regression?",
        "options": [
          "The number of characters in the dataset filename.",
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of feature interaction terms."
      },
      {
        "id": 16,
        "question": "[W30-Q16] Why is cross-validation critical when benchmarking Multiple features?",
        "options": [
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W30-Q17] How does polynomial basis expansion handle non-linear decision boundaries in Multiple & Polynomial Regression?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By rejecting non-linear datasets at runtime.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W30-Q18] In multi-class settings, how does feature interaction terms generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers.",
          "By training only on class 0 and ignoring others.",
          "By multiplying class labels together."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W30-Q19] What is the primary risk of data leakage when implementing Multiple features?",
        "options": [
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W30-Q20] In production AI architectures, how is polynomial basis expansion monitored after deployment?",
        "options": [
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 31,
    "title": "Week 31: Regularization: Ridge & Lasso",
    "topics": "L2 weight penalty, L1 sparsity, lambda hyperparameter, elastic net",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W31-Q1] What is the foundational role of L2 weight penalty in the context of Regularization: Ridge & Lasso?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for L2 weight penalty."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for L2 weight penalty.",
        "explanation": "L2 weight penalty establishes the foundational behavior and properties in Regularization: Ridge & Lasso."
      },
      {
        "id": 2,
        "question": "[W31-Q2] How is L1 sparsity typically implemented or configured in Regularization: Ridge & Lasso?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for L1 sparsity.",
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for L1 sparsity.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for L1 sparsity."
      },
      {
        "id": 3,
        "question": "[W31-Q3] What is the asymptotic time or space complexity characteristic of lambda hyperparameter?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Regularization: Ridge & Lasso bounds computational footprint for lambda hyperparameter."
      },
      {
        "id": 4,
        "question": "[W31-Q4] What trade-off arises when increasing the complexity or sensitivity of elastic net?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning elastic net directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W31-Q5] Which diagnostic indicator reveals that L2 weight penalty is poorly configured in Regularization: Ridge & Lasso?",
        "options": [
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of L2 weight penalty."
      },
      {
        "id": 6,
        "question": "[W31-Q6] What mathematical property must L1 sparsity satisfy in Regularization: Ridge & Lasso?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Regularization: Ridge & Lasso relies on well-behaved mathematical properties of L1 sparsity."
      },
      {
        "id": 7,
        "question": "[W31-Q7] How does lambda hyperparameter affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of lambda hyperparameter stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W31-Q8] When working with high-dimensional datasets, how does elastic net mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "elastic net reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W31-Q9] In supervised learning pipelines, what preprocessing step is essential before applying L2 weight penalty?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in L2 weight penalty."
      },
      {
        "id": 10,
        "question": "[W31-Q10] What is the effect of applying L2 regularization to L1 sparsity in Regularization: Ridge & Lasso?",
        "options": [
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W31-Q11] How is lambda hyperparameter evaluated on an independent test dataset in Regularization: Ridge & Lasso?",
        "options": [
          "By counting the number of comments in source code.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W31-Q12] What happens when elastic net encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W31-Q13] In modern machine learning frameworks, how is L2 weight penalty accelerated on hardware?",
        "options": [
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs.",
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for L2 weight penalty."
      },
      {
        "id": 14,
        "question": "[W31-Q14] What assumption does L1 sparsity typically make regarding feature distributions in Regularization: Ridge & Lasso?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W31-Q15] What hyperparameter directly governs the behavior of lambda hyperparameter in Regularization: Ridge & Lasso?",
        "options": [
          "The operating system version number.",
          "The monitor screen resolution.",
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of lambda hyperparameter."
      },
      {
        "id": 16,
        "question": "[W31-Q16] Why is cross-validation critical when benchmarking elastic net?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W31-Q17] How does L2 weight penalty handle non-linear decision boundaries in Regularization: Ridge & Lasso?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W31-Q18] In multi-class settings, how does L1 sparsity generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others.",
          "By converting class labels to negative numbers.",
          "By multiplying class labels together."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W31-Q19] What is the primary risk of data leakage when implementing lambda hyperparameter?",
        "options": [
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console.",
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W31-Q20] In production AI architectures, how is elastic net monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 32,
    "title": "Week 32: Regression Evaluation Metrics",
    "topics": "Mean Squared Error (MSE), RMSE, Mean Absolute Error (MAE), R^2 score",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W32-Q1] What is the foundational role of Mean Squared Error (MSE) in the context of Regression Evaluation Metrics?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Mean Squared Error (MSE)."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Mean Squared Error (MSE).",
        "explanation": "Mean Squared Error (MSE) establishes the foundational behavior and properties in Regression Evaluation Metrics."
      },
      {
        "id": 2,
        "question": "[W32-Q2] How is RMSE typically implemented or configured in Regression Evaluation Metrics?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for RMSE.",
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for RMSE.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for RMSE."
      },
      {
        "id": 3,
        "question": "[W32-Q3] What is the asymptotic time or space complexity characteristic of Mean Absolute Error (MAE)?",
        "options": [
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds.",
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Regression Evaluation Metrics bounds computational footprint for Mean Absolute Error (MAE)."
      },
      {
        "id": 4,
        "question": "[W32-Q4] What trade-off arises when increasing the complexity or sensitivity of R^2 score?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning R^2 score directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W32-Q5] Which diagnostic indicator reveals that Mean Squared Error (MSE) is poorly configured in Regression Evaluation Metrics?",
        "options": [
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals.",
          "A constant learning rate across epochs.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Mean Squared Error (MSE)."
      },
      {
        "id": 6,
        "question": "[W32-Q6] What mathematical property must RMSE satisfy in Regression Evaluation Metrics?",
        "options": [
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Regression Evaluation Metrics relies on well-behaved mathematical properties of RMSE."
      },
      {
        "id": 7,
        "question": "[W32-Q7] How does Mean Absolute Error (MAE) affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Mean Absolute Error (MAE) stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W32-Q8] When working with high-dimensional datasets, how does R^2 score mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "R^2 score reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W32-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Mean Squared Error (MSE)?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Mean Squared Error (MSE)."
      },
      {
        "id": 10,
        "question": "[W32-Q10] What is the effect of applying L2 regularization to RMSE in Regression Evaluation Metrics?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W32-Q11] How is Mean Absolute Error (MAE) evaluated on an independent test dataset in Regression Evaluation Metrics?",
        "options": [
          "By counting the number of comments in source code.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W32-Q12] What happens when R^2 score encounters extreme outliers in training features?",
        "options": [
          "The model automatically deletes the outliers without user intervention.",
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W32-Q13] In modern machine learning frameworks, how is Mean Squared Error (MSE) accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Mean Squared Error (MSE)."
      },
      {
        "id": 14,
        "question": "[W32-Q14] What assumption does RMSE typically make regarding feature distributions in Regression Evaluation Metrics?",
        "options": [
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W32-Q15] What hyperparameter directly governs the behavior of Mean Absolute Error (MAE) in Regression Evaluation Metrics?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of Mean Absolute Error (MAE)."
      },
      {
        "id": 16,
        "question": "[W32-Q16] Why is cross-validation critical when benchmarking R^2 score?",
        "options": [
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "Because single train-test splits crash Python memory.",
          "To artificially double the reported accuracy score."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W32-Q17] How does Mean Squared Error (MSE) handle non-linear decision boundaries in Regression Evaluation Metrics?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By rejecting non-linear datasets at runtime.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W32-Q18] In multi-class settings, how does RMSE generalize binary classification?",
        "options": [
          "By training only on class 0 and ignoring others.",
          "By converting class labels to negative numbers.",
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W32-Q19] What is the primary risk of data leakage when implementing Mean Absolute Error (MAE)?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W32-Q20] In production AI architectures, how is R^2 score monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 33,
    "title": "Week 33: Logistic Regression",
    "topics": "Sigmoid activation, odds ratio, decision boundary, log-likelihood loss",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What activation function is used in standard Binary Logistic Regression?",
        "options": [
          "Softmax function",
          "ReLU function: max(0, z)",
          "Sigmoid function: sigma(z) = 1 / (1 + exp(-z))",
          "Tanh function"
        ],
        "correct": "Sigmoid function: sigma(z) = 1 / (1 + exp(-z))",
        "explanation": "Sigmoid maps any real number to a valid probability in (0, 1)."
      },
      {
        "id": 2,
        "question": "What is the output range of the standard logistic sigmoid function?",
        "options": [
          "(0, 1)",
          "[-1, 1]",
          "[0, +infinity)",
          "[-infinity, +infinity]"
        ],
        "correct": "(0, 1)",
        "explanation": "The sigmoid asymptote approaches 0 as z -> -inf, and 1 as z -> +inf."
      },
      {
        "id": 3,
        "question": "What is the Log-Odds (Logit) formulation in logistic regression?",
        "options": [
          "`ln(p) = w^T * x`",
          "`p / (1 - p) = w^T * x`",
          "`exp(p) = w * x`",
          "`ln(p / (1 - p)) = w^T * x + b`"
        ],
        "correct": "`ln(p / (1 - p)) = w^T * x + b`",
        "explanation": "The natural logarithm of odds is modeled as a linear combination of input features."
      },
      {
        "id": 4,
        "question": "What loss function is minimized when training a Binary Logistic Regression model?",
        "options": [
          "Mean Squared Error (MSE)",
          "Binary Cross-Entropy Loss (Log Loss)",
          "Mean Absolute Error (MAE)",
          "Hinge Loss"
        ],
        "correct": "Binary Cross-Entropy Loss (Log Loss)",
        "explanation": "Log Loss derives from Maximum Likelihood Estimation for Bernoulli trials."
      },
      {
        "id": 5,
        "question": "Why is Mean Squared Error generally avoided as a loss function for Logistic Regression?",
        "options": [
          "It requires matrix inversion",
          "It cannot be computed for decimals",
          "It creates a non-convex loss surface with multiple suboptimal local minima",
          "It always evaluates to zero"
        ],
        "correct": "It creates a non-convex loss surface with multiple suboptimal local minima",
        "explanation": "Squaring sigmoid outputs results in a non-convex optimization surface."
      },
      {
        "id": 6,
        "question": "What is the decision boundary of standard Logistic Regression?",
        "options": [
          "Parabolic curve",
          "Non-linear circle",
          "Fractal boundary",
          "Linear hyperplane: `w^T * x + b = 0`"
        ],
        "correct": "Linear hyperplane: `w^T * x + b = 0`",
        "explanation": "The boundary where probability p = 0.5 corresponds to the linear plane `w^T * x + b = 0`."
      },
      {
        "id": 7,
        "question": "What is the default classification probability threshold in binary logistic regression?",
        "options": [
          "0.5",
          "0.0",
          "1.0",
          "0.75"
        ],
        "correct": "0.5",
        "explanation": "Instances with predicted probability >= 0.5 are assigned to the positive class."
      },
      {
        "id": 8,
        "question": "How does increasing the classification threshold from 0.5 to 0.8 affect Precision and Recall?",
        "options": [
          "Recall increases while Precision decreases",
          "Neither Precision nor Recall change",
          "Precision generally increases while Recall decreases",
          "Both Precision and Recall reach 100%"
        ],
        "correct": "Precision generally increases while Recall decreases",
        "explanation": "A higher threshold requires higher confidence for positive predictions, reducing false positives."
      },
      {
        "id": 9,
        "question": "What happens to the sigmoid output when input `z = 0`?",
        "options": [
          "0.0",
          "1.0",
          "0.5",
          "-1.0"
        ],
        "correct": "0.5",
        "explanation": "1 / (1 + exp(0)) = 1 / (1 + 1) = 0.5."
      },
      {
        "id": 10,
        "question": "What optimization algorithm is commonly used to train Logistic Regression?",
        "options": [
          "Gradient Descent or Quasi-Newton methods (e.g. L-BFGS)",
          "Closed-form OLS Normal Equation",
          "K-Means Lloyd algorithm",
          "Analytical matrix determinant inversion"
        ],
        "correct": "Gradient Descent or Quasi-Newton methods (e.g. L-BFGS)",
        "explanation": "Logistic regression has no closed-form solution and requires iterative gradient optimization."
      },
      {
        "id": 11,
        "question": "How is Logistic Regression extended to Multi-Class classification?",
        "options": [
          "Decision Tree chaining",
          "Linear Regression averaging",
          "One-vs-Rest (OvR) or Multinomial Softmax Regression",
          "KNN voting"
        ],
        "correct": "One-vs-Rest (OvR) or Multinomial Softmax Regression",
        "explanation": "Multinomial Softmax normalizes exponential scores across K distinct classes."
      },
      {
        "id": 12,
        "question": "What does the odds ratio `p / (1 - p)` represent if `p = 0.8`?",
        "options": [
          "4.0 (4 to 1 odds)",
          "5.0",
          "0.8",
          "0.2"
        ],
        "correct": "4.0 (4 to 1 odds)",
        "explanation": "0.8 / (1 - 0.8) = 0.8 / 0.2 = 4."
      },
      {
        "id": 13,
        "question": "What does an L2 penalty (Ridge) do in Logistic Regression?",
        "options": [
          "Penalizes large weights by adding lambda * sum(w_i^2) to prevent extreme probabilities",
          "Forces weights strictly to 0",
          "Disables the sigmoid function",
          "Transforms data into principal components"
        ],
        "correct": "Penalizes large weights by adding lambda * sum(w_i^2) to prevent extreme probabilities",
        "explanation": "L2 prevents weights from diverging to infinity on linearly separable data."
      },
      {
        "id": 14,
        "question": "What happens when logistic regression is trained on perfectly linearly separable data without regularization?",
        "options": [
          "The loss becomes negative",
          "The decision boundary collapses",
          "The algorithm halts with zero weights",
          "Weights can grow towards infinity attempting to produce probabilities of 0 and 1"
        ],
        "correct": "Weights can grow towards infinity attempting to produce probabilities of 0 and 1",
        "explanation": "Without regularization, gradient descent continues pushing weights higher to drive log loss lower."
      },
      {
        "id": 15,
        "question": "What is the derivative of the sigmoid function `sigma(z)` with respect to `z`?",
        "options": [
          "`1 - sigma(z)`",
          "`exp(-z)`",
          "`sigma(z)^2`",
          "`sigma(z) * (1 - sigma(z))`"
        ],
        "correct": "`sigma(z) * (1 - sigma(z))`",
        "explanation": "The elegant derivative formula is `sigma'(z) = sigma(z) * (1 - sigma(z))`."
      },
      {
        "id": 16,
        "question": "What is the gradient of the binary cross-entropy loss with respect to weight `w_j`?",
        "options": [
          "`w_j^2`",
          "`y_hat_i * (1 - y_hat_i)`",
          "`sum(y_hat_i - y_i)`",
          "`sum((y_hat_i - y_i) * x_ij)`"
        ],
        "correct": "`sum((y_hat_i - y_i) * x_ij)`",
        "explanation": "The gradient of log loss shares the same functional form as linear regression gradient."
      },
      {
        "id": 17,
        "question": "Can standard Logistic Regression solve the non-linear XOR problem directly?",
        "options": [
          "Yes, logistic regression inherently solves all non-linear problems",
          "Only with batch size 1",
          "No, because XOR is not linearly separable without polynomial feature transformations",
          "Only if learning rate is very small"
        ],
        "correct": "No, because XOR is not linearly separable without polynomial feature transformations",
        "explanation": "Logistic regression can only form linear decision hyperplanes in input space."
      },
      {
        "id": 18,
        "question": "What does `C` represent in Scikit-Learn's `LogisticRegression(C=1.0)`?",
        "options": [
          "Number of clusters",
          "Inverse of regularization strength (smaller C means stronger regularization)",
          "Convergence tolerance",
          "Cost of false positives"
        ],
        "correct": "Inverse of regularization strength (smaller C means stronger regularization)",
        "explanation": "`C = 1 / lambda`; smaller values impose heavier weight penalties."
      },
      {
        "id": 19,
        "question": "What assumption does Logistic Regression make about features and log-odds?",
        "options": [
          "Features must be positive integers",
          "All features must be independent of the target",
          "Features must be normally distributed",
          "A linear relationship exists between the independent features and the log-odds of the dependent variable"
        ],
        "correct": "A linear relationship exists between the independent features and the log-odds of the dependent variable",
        "explanation": "Logistic regression assumes linearity in the logit link space."
      },
      {
        "id": 20,
        "question": "How does multicollinearity affect Logistic Regression?",
        "options": [
          "Converts the model into a neural network",
          "Prevents the model from computing predictions",
          "Guarantees 100% test accuracy",
          "Inflates standard errors of coefficients, making parameter estimates unstable and uninterpretable"
        ],
        "correct": "Inflates standard errors of coefficients, making parameter estimates unstable and uninterpretable",
        "explanation": "High correlation among predictors leads to unstable weight coefficients."
      }
    ]
  },
  {
    "week": 34,
    "title": "Week 34: Classification Evaluation Metrics",
    "topics": "Confusion matrix, True Positive Rate, False Positive Rate, Precision, Recall, F1",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W34-Q1] What is the foundational role of Confusion matrix in the context of Classification Evaluation Metrics?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It provides rigorous mathematical or algorithmic guarantees for Confusion matrix.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Confusion matrix.",
        "explanation": "Confusion matrix establishes the foundational behavior and properties in Classification Evaluation Metrics."
      },
      {
        "id": 2,
        "question": "[W34-Q2] How is True Positive Rate typically implemented or configured in Classification Evaluation Metrics?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for True Positive Rate.",
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for True Positive Rate.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for True Positive Rate."
      },
      {
        "id": 3,
        "question": "[W34-Q3] What is the asymptotic time or space complexity characteristic of False Positive Rate?",
        "options": [
          "It is non-computable and undecidable.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Classification Evaluation Metrics bounds computational footprint for False Positive Rate."
      },
      {
        "id": 4,
        "question": "[W34-Q4] What trade-off arises when increasing the complexity or sensitivity of Precision?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning Precision directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W34-Q5] Which diagnostic indicator reveals that Recall is poorly configured in Classification Evaluation Metrics?",
        "options": [
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Recall."
      },
      {
        "id": 6,
        "question": "[W34-Q6] What mathematical property must F1 satisfy in Classification Evaluation Metrics?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Classification Evaluation Metrics relies on well-behaved mathematical properties of F1."
      },
      {
        "id": 7,
        "question": "[W34-Q7] How does Confusion matrix affect gradient flow during backpropagation?",
        "options": [
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch.",
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Confusion matrix stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W34-Q8] When working with high-dimensional datasets, how does True Positive Rate mitigate the curse of dimensionality?",
        "options": [
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero.",
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "True Positive Rate reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W34-Q9] In supervised learning pipelines, what preprocessing step is essential before applying False Positive Rate?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in False Positive Rate."
      },
      {
        "id": 10,
        "question": "[W34-Q10] What is the effect of applying L2 regularization to Precision in Classification Evaluation Metrics?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W34-Q11] How is Recall evaluated on an independent test dataset in Classification Evaluation Metrics?",
        "options": [
          "By counting the number of comments in source code.",
          "By inspecting the file size of the saved model.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W34-Q12] What happens when F1 encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W34-Q13] In modern machine learning frameworks, how is Confusion matrix accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Confusion matrix."
      },
      {
        "id": 14,
        "question": "[W34-Q14] What assumption does True Positive Rate typically make regarding feature distributions in Classification Evaluation Metrics?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W34-Q15] What hyperparameter directly governs the behavior of False Positive Rate in Classification Evaluation Metrics?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of False Positive Rate."
      },
      {
        "id": 16,
        "question": "[W34-Q16] Why is cross-validation critical when benchmarking Precision?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W34-Q17] How does Recall handle non-linear decision boundaries in Classification Evaluation Metrics?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W34-Q18] In multi-class settings, how does F1 generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others.",
          "By multiplying class labels together.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W34-Q19] What is the primary risk of data leakage when implementing Confusion matrix?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W34-Q20] In production AI architectures, how is True Positive Rate monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 35,
    "title": "Week 35: ROC-AUC & Precision-Recall Curves",
    "topics": "ROC curve generation, AUC score interpretation, threshold selection",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W35-Q1] What is the foundational role of ROC curve generation in the context of ROC-AUC & Precision-Recall Curves?",
        "options": [
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization.",
          "It provides rigorous mathematical or algorithmic guarantees for ROC curve generation."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for ROC curve generation.",
        "explanation": "ROC curve generation establishes the foundational behavior and properties in ROC-AUC & Precision-Recall Curves."
      },
      {
        "id": 2,
        "question": "[W35-Q2] How is AUC score interpretation typically implemented or configured in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "By writing manual assembly language instructions.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for AUC score interpretation.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for AUC score interpretation.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for AUC score interpretation."
      },
      {
        "id": 3,
        "question": "[W35-Q3] What is the asymptotic time or space complexity characteristic of threshold selection?",
        "options": [
          "It is non-computable and undecidable.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It requires zero time and executes in negative milliseconds.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in ROC-AUC & Precision-Recall Curves bounds computational footprint for threshold selection."
      },
      {
        "id": 4,
        "question": "[W35-Q4] What trade-off arises when increasing the complexity or sensitivity of ROC curve generation?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning ROC curve generation directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W35-Q5] Which diagnostic indicator reveals that AUC score interpretation is poorly configured in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of AUC score interpretation."
      },
      {
        "id": 6,
        "question": "[W35-Q6] What mathematical property must threshold selection satisfy in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "It must only accept imaginary numbers.",
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of ROC-AUC & Precision-Recall Curves relies on well-behaved mathematical properties of threshold selection."
      },
      {
        "id": 7,
        "question": "[W35-Q7] How does ROC curve generation affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of ROC curve generation stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W35-Q8] When working with high-dimensional datasets, how does AUC score interpretation mitigate the curse of dimensionality?",
        "options": [
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "AUC score interpretation reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W35-Q9] In supervised learning pipelines, what preprocessing step is essential before applying threshold selection?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in threshold selection."
      },
      {
        "id": 10,
        "question": "[W35-Q10] What is the effect of applying L2 regularization to ROC curve generation in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W35-Q11] How is AUC score interpretation evaluated on an independent test dataset in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By checking how fast the model compiles on CPU.",
          "By counting the number of comments in source code."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W35-Q12] What happens when threshold selection encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W35-Q13] In modern machine learning frameworks, how is ROC curve generation accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for ROC curve generation."
      },
      {
        "id": 14,
        "question": "[W35-Q14] What assumption does AUC score interpretation typically make regarding feature distributions in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W35-Q15] What hyperparameter directly governs the behavior of threshold selection in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "The operating system version number.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of threshold selection."
      },
      {
        "id": 16,
        "question": "[W35-Q16] Why is cross-validation critical when benchmarking ROC curve generation?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W35-Q17] How does AUC score interpretation handle non-linear decision boundaries in ROC-AUC & Precision-Recall Curves?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W35-Q18] In multi-class settings, how does threshold selection generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W35-Q19] What is the primary risk of data leakage when implementing ROC curve generation?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W35-Q20] In production AI architectures, how is AUC score interpretation monitored after deployment?",
        "options": [
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 36,
    "title": "Week 36: K-Nearest Neighbors (KNN)",
    "topics": "Distance metrics (Euclidean, Manhattan), choosing K, curse of dimensionality",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W36-Q1] What is the foundational role of Distance metrics (Euclidean in the context of K-Nearest Neighbors (KNN)?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for Distance metrics (Euclidean.",
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Distance metrics (Euclidean.",
        "explanation": "Distance metrics (Euclidean establishes the foundational behavior and properties in K-Nearest Neighbors (KNN)."
      },
      {
        "id": 2,
        "question": "[W36-Q2] How is Manhattan) typically implemented or configured in K-Nearest Neighbors (KNN)?",
        "options": [
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for Manhattan).",
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for Manhattan).",
        "explanation": "Standard frameworks provide optimized, modular abstractions for Manhattan)."
      },
      {
        "id": 3,
        "question": "[W36-Q3] What is the asymptotic time or space complexity characteristic of choosing K?",
        "options": [
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds.",
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in K-Nearest Neighbors (KNN) bounds computational footprint for choosing K."
      },
      {
        "id": 4,
        "question": "[W36-Q4] What trade-off arises when increasing the complexity or sensitivity of curse of dimensionality?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning curse of dimensionality directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W36-Q5] Which diagnostic indicator reveals that Distance metrics (Euclidean is poorly configured in K-Nearest Neighbors (KNN)?",
        "options": [
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Distance metrics (Euclidean."
      },
      {
        "id": 6,
        "question": "[W36-Q6] What mathematical property must Manhattan) satisfy in K-Nearest Neighbors (KNN)?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of K-Nearest Neighbors (KNN) relies on well-behaved mathematical properties of Manhattan)."
      },
      {
        "id": 7,
        "question": "[W36-Q7] How does choosing K affect gradient flow during backpropagation?",
        "options": [
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of choosing K stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W36-Q8] When working with high-dimensional datasets, how does curse of dimensionality mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "curse of dimensionality reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W36-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Distance metrics (Euclidean?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Distance metrics (Euclidean."
      },
      {
        "id": 10,
        "question": "[W36-Q10] What is the effect of applying L2 regularization to Manhattan) in K-Nearest Neighbors (KNN)?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W36-Q11] How is choosing K evaluated on an independent test dataset in K-Nearest Neighbors (KNN)?",
        "options": [
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W36-Q12] What happens when curse of dimensionality encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W36-Q13] In modern machine learning frameworks, how is Distance metrics (Euclidean accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Distance metrics (Euclidean."
      },
      {
        "id": 14,
        "question": "[W36-Q14] What assumption does Manhattan) typically make regarding feature distributions in K-Nearest Neighbors (KNN)?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W36-Q15] What hyperparameter directly governs the behavior of choosing K in K-Nearest Neighbors (KNN)?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of choosing K."
      },
      {
        "id": 16,
        "question": "[W36-Q16] Why is cross-validation critical when benchmarking curse of dimensionality?",
        "options": [
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W36-Q17] How does Distance metrics (Euclidean handle non-linear decision boundaries in K-Nearest Neighbors (KNN)?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W36-Q18] In multi-class settings, how does Manhattan) generalize binary classification?",
        "options": [
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W36-Q19] What is the primary risk of data leakage when implementing choosing K?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W36-Q20] In production AI architectures, how is curse of dimensionality monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 37,
    "title": "Week 37: Decision Trees & Splitting Criteria",
    "topics": "Information Gain, Shannon Entropy, Gini Impurity, tree pruning, max_depth",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is Shannon Entropy H(S) for a binary classification problem with probabilities p and (1-p)?",
        "options": [
          "`1 - p^2`",
          "`p * log2(p) + (1-p)`",
          "`-p * log2(p) - (1-p) * log2(1-p)`",
          "`p / (1-p)`"
        ],
        "correct": "`-p * log2(p) - (1-p) * log2(1-p)`",
        "explanation": "Entropy measures impurity/uncertainty in bits: `-sum(p_i * log2(p_i))`."
      },
      {
        "id": 2,
        "question": "What is the Entropy of a pure node where all samples belong to a single class?",
        "options": [
          "Infinity",
          "1.0",
          "0.0",
          "0.5"
        ],
        "correct": "0.0",
        "explanation": "Pure nodes have zero uncertainty, so Entropy = 0."
      },
      {
        "id": 3,
        "question": "What is the maximum possible Entropy for a binary classification node?",
        "options": [
          "0.0 bit",
          "1.0 bit (when classes are evenly split 50-50)",
          "0.5 bit",
          "100.0 bits"
        ],
        "correct": "1.0 bit (when classes are evenly split 50-50)",
        "explanation": "Maximum uncertainty occurs at equal probability: `-0.5*log2(0.5) - 0.5*log2(0.5) = 1.0`."
      },
      {
        "id": 4,
        "question": "What is Gini Impurity formula for a node with K classes?",
        "options": [
          "`1 / sum(p_i)`",
          "`sqrt(sum(p_i))`",
          "`sum(p_i * log2(p_i))`",
          "`1 - sum(p_i^2)`"
        ],
        "correct": "`1 - sum(p_i^2)`",
        "explanation": "Gini impurity measures the probability of misclassifying a randomly chosen element."
      },
      {
        "id": 5,
        "question": "What is the maximum Gini Impurity for a balanced binary classification node?",
        "options": [
          "1.0",
          "0.25",
          "0.0",
          "0.5"
        ],
        "correct": "0.5",
        "explanation": "For two classes with p = 0.5: `1 - (0.5^2 + 0.5^2) = 1 - 0.5 = 0.5`."
      },
      {
        "id": 6,
        "question": "What is Information Gain in decision tree learning?",
        "options": [
          "The reduction in Entropy achieved by splitting a node on a particular feature",
          "The accuracy on test set",
          "The total number of leaves created",
          "The depth of the tree"
        ],
        "correct": "The reduction in Entropy achieved by splitting a node on a particular feature",
        "explanation": "Information Gain = Entropy(Parent) - Weighted Average Entropy(Children)."
      },
      {
        "id": 7,
        "question": "Which algorithm traditionally uses Information Gain and Entropy to construct decision trees?",
        "options": [
          "ID3 (Iterative Dichotomiser 3)",
          "Linear Discriminant Analysis",
          "K-Means",
          "CART (Classification and Regression Trees)"
        ],
        "correct": "ID3 (Iterative Dichotomiser 3)",
        "explanation": "ID3 uses Shannon Entropy and Information Gain for categorical splits."
      },
      {
        "id": 8,
        "question": "Which impurity metric does the CART algorithm use by default for classification trees?",
        "options": [
          "Mean Squared Error",
          "Cross-Entropy only",
          "Gini Impurity",
          "Shannon Entropy"
        ],
        "correct": "Gini Impurity",
        "explanation": "CART uses Gini Impurity for classification and Mean Squared Error for regression."
      },
      {
        "id": 9,
        "question": "Why is Gini Impurity computationally faster than Shannon Entropy?",
        "options": [
          "It skips multiplications",
          "It produces shallower trees",
          "It eliminates the need for sorting",
          "It does not require calculating logarithmic functions (`log2`)"
        ],
        "correct": "It does not require calculating logarithmic functions (`log2`)",
        "explanation": "Gini avoids expensive transcendental log evaluations."
      },
      {
        "id": 10,
        "question": "What is a common drawback of Information Gain when features have many distinct categories (e.g. ID numbers)?",
        "options": [
          "It cannot handle numeric data",
          "It always evaluates to zero",
          "It is heavily biased toward choosing features with many unique values",
          "It causes underfitting"
        ],
        "correct": "It is heavily biased toward choosing features with many unique values",
        "explanation": "Splitting on unique IDs yields pure single-item leaves with maximum gain but zero generalization."
      },
      {
        "id": 11,
        "question": "How does Information Gain Ratio (used in C4.5) address the bias toward many-valued features?",
        "options": [
          "It divides Information Gain by the Split Information (intrinsic entropy of the split)",
          "It switches to Gini impurity",
          "It randomly deletes categories",
          "It caps max depth to 2"
        ],
        "correct": "It divides Information Gain by the Split Information (intrinsic entropy of the split)",
        "explanation": "Gain Ratio penalizes splits that create large numbers of tiny branches."
      },
      {
        "id": 12,
        "question": "What splitting criterion is used in Decision Tree Regressors?",
        "options": [
          "Shannon Entropy",
          "Mean Squared Error (reduction in variance) or MAE",
          "Log-loss",
          "Gini Impurity"
        ],
        "correct": "Mean Squared Error (reduction in variance) or MAE",
        "explanation": "Regression trees split to minimize the sum of squared errors from branch means."
      },
      {
        "id": 13,
        "question": "What is Tree Pruning?",
        "options": [
          "Converting trees to neural nets",
          "Deleting the root node",
          "Normalizing feature scales",
          "A technique to remove branches that provide little predictive power to reduce overfitting"
        ],
        "correct": "A technique to remove branches that provide little predictive power to reduce overfitting",
        "explanation": "Pruning replaces complex noisy subtrees with leaf nodes to improve generalization."
      },
      {
        "id": 14,
        "question": "What is Cost-Complexity Pruning (minimal cost-complexity pruning)?",
        "options": [
          "Stopping tree growth at epoch 10",
          "Counting the dollar cost of cloud computing",
          "Limiting training samples to 100",
          "Pruning controlled by hyperparameter `ccp_alpha` balancing tree size against error"
        ],
        "correct": "Pruning controlled by hyperparameter `ccp_alpha` balancing tree size against error",
        "explanation": "`ccp_alpha` penalizes the number of terminal leaves: `Cost = R(T) + alpha * |T|`."
      },
      {
        "id": 15,
        "question": "What hyperparameter in Scikit-Learn limits the vertical growth of a decision tree?",
        "options": [
          "`max_features`",
          "`min_samples_split`",
          "`criterion`",
          "`max_depth`"
        ],
        "correct": "`max_depth`",
        "explanation": "`max_depth` specifies the maximum depth from root to furthest leaf."
      },
      {
        "id": 16,
        "question": "What hyperparameter specifies the minimum number of samples required to split an internal node?",
        "options": [
          "`max_leaf_nodes`",
          "`min_samples_split`",
          "`min_samples_leaf`",
          "`min_impurity_decrease`"
        ],
        "correct": "`min_samples_split`",
        "explanation": "Prevents splitting nodes containing fewer than `min_samples_split` instances."
      },
      {
        "id": 17,
        "question": "What hyperparameter specifies the minimum number of samples required to be at a leaf node?",
        "options": [
          "`min_samples_split`",
          "`ccp_alpha`",
          "`max_leaf_nodes`",
          "`min_samples_leaf`"
        ],
        "correct": "`min_samples_leaf`",
        "explanation": "Ensures terminal leaf nodes contain at least `min_samples_leaf` training samples."
      },
      {
        "id": 18,
        "question": "Do Decision Trees require feature scaling (like StandardScaler or MinMaxScaler)?",
        "options": [
          "Only when depth > 5",
          "Only for categorical variables",
          "No, decision trees are scale-invariant because splits evaluate thresholds monotonically",
          "Yes, trees fail if features are unscaled"
        ],
        "correct": "No, decision trees are scale-invariant because splits evaluate thresholds monotonically",
        "explanation": "Splits depend only on feature value order, not linear distance."
      },
      {
        "id": 19,
        "question": "What is a primary disadvantage of individual unpruned Decision Trees?",
        "options": [
          "High bias and underfitting",
          "High variance and extreme vulnerability to overfitting",
          "Extremely slow inference time",
          "Cannot model non-linear relationships"
        ],
        "correct": "High variance and extreme vulnerability to overfitting",
        "explanation": "Deep unpruned trees memorize individual training samples and create jagged boundaries."
      },
      {
        "id": 20,
        "question": "What is the prediction of a Decision Tree Regressor for a new sample that falls into a given leaf?",
        "options": [
          "The majority class vote",
          "The mean (or median) of the target values of training samples in that leaf",
          "Zero",
          "A linear interpolation line"
        ],
        "correct": "The mean (or median) of the target values of training samples in that leaf",
        "explanation": "Regression leaves output the average target value of training instances in that partition."
      }
    ]
  },
  {
    "week": 38,
    "title": "Week 38: Random Forests & Bagging",
    "topics": "Bootstrap aggregating, out-of-bag error, feature randomness, ensemble variance",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W38-Q1] What is the foundational role of Bootstrap aggregating in the context of Random Forests & Bagging?",
        "options": [
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It provides rigorous mathematical or algorithmic guarantees for Bootstrap aggregating.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Bootstrap aggregating.",
        "explanation": "Bootstrap aggregating establishes the foundational behavior and properties in Random Forests & Bagging."
      },
      {
        "id": 2,
        "question": "[W38-Q2] How is out-of-bag error typically implemented or configured in Random Forests & Bagging?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for out-of-bag error.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for out-of-bag error.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for out-of-bag error."
      },
      {
        "id": 3,
        "question": "[W38-Q3] What is the asymptotic time or space complexity characteristic of feature randomness?",
        "options": [
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It always requires exponential O(2^N) space.",
          "It is non-computable and undecidable."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Random Forests & Bagging bounds computational footprint for feature randomness."
      },
      {
        "id": 4,
        "question": "[W38-Q4] What trade-off arises when increasing the complexity or sensitivity of ensemble variance?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning ensemble variance directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W38-Q5] Which diagnostic indicator reveals that Bootstrap aggregating is poorly configured in Random Forests & Bagging?",
        "options": [
          "A constant learning rate across epochs.",
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Bootstrap aggregating."
      },
      {
        "id": 6,
        "question": "[W38-Q6] What mathematical property must out-of-bag error satisfy in Random Forests & Bagging?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Random Forests & Bagging relies on well-behaved mathematical properties of out-of-bag error."
      },
      {
        "id": 7,
        "question": "[W38-Q7] How does feature randomness affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It permanently sets all partial derivatives to zero.",
          "It reverses the direction of gradient descent to ascent.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of feature randomness stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W38-Q8] When working with high-dimensional datasets, how does ensemble variance mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "ensemble variance reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W38-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Bootstrap aggregating?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Bootstrap aggregating."
      },
      {
        "id": 10,
        "question": "[W38-Q10] What is the effect of applying L2 regularization to out-of-bag error in Random Forests & Bagging?",
        "options": [
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W38-Q11] How is feature randomness evaluated on an independent test dataset in Random Forests & Bagging?",
        "options": [
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W38-Q12] What happens when ensemble variance encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W38-Q13] In modern machine learning frameworks, how is Bootstrap aggregating accelerated on hardware?",
        "options": [
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Bootstrap aggregating."
      },
      {
        "id": 14,
        "question": "[W38-Q14] What assumption does out-of-bag error typically make regarding feature distributions in Random Forests & Bagging?",
        "options": [
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W38-Q15] What hyperparameter directly governs the behavior of feature randomness in Random Forests & Bagging?",
        "options": [
          "The operating system version number.",
          "The monitor screen resolution.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of feature randomness."
      },
      {
        "id": 16,
        "question": "[W38-Q16] Why is cross-validation critical when benchmarking ensemble variance?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W38-Q17] How does Bootstrap aggregating handle non-linear decision boundaries in Random Forests & Bagging?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W38-Q18] In multi-class settings, how does out-of-bag error generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "By training only on class 0 and ignoring others.",
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W38-Q19] What is the primary risk of data leakage when implementing feature randomness?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W38-Q20] In production AI architectures, how is ensemble variance monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 39,
    "title": "Week 39: Boosting Algorithms",
    "topics": "AdaBoost weight update, Gradient Boosting, XGBoost fundamentals",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W39-Q1] What is the foundational role of AdaBoost weight update in the context of Boosting Algorithms?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for AdaBoost weight update."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for AdaBoost weight update.",
        "explanation": "AdaBoost weight update establishes the foundational behavior and properties in Boosting Algorithms."
      },
      {
        "id": 2,
        "question": "[W39-Q2] How is Gradient Boosting typically implemented or configured in Boosting Algorithms?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for Gradient Boosting.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for Gradient Boosting.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for Gradient Boosting."
      },
      {
        "id": 3,
        "question": "[W39-Q3] What is the asymptotic time or space complexity characteristic of XGBoost fundamentals?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Boosting Algorithms bounds computational footprint for XGBoost fundamentals."
      },
      {
        "id": 4,
        "question": "[W39-Q4] What trade-off arises when increasing the complexity or sensitivity of AdaBoost weight update?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It reduces bias but risks increasing variance and overfitting."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning AdaBoost weight update directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W39-Q5] Which diagnostic indicator reveals that Gradient Boosting is poorly configured in Boosting Algorithms?",
        "options": [
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Gradient Boosting."
      },
      {
        "id": 6,
        "question": "[W39-Q6] What mathematical property must XGBoost fundamentals satisfy in Boosting Algorithms?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Boosting Algorithms relies on well-behaved mathematical properties of XGBoost fundamentals."
      },
      {
        "id": 7,
        "question": "[W39-Q7] How does AdaBoost weight update affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It permanently sets all partial derivatives to zero.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of AdaBoost weight update stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W39-Q8] When working with high-dimensional datasets, how does Gradient Boosting mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "Gradient Boosting reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W39-Q9] In supervised learning pipelines, what preprocessing step is essential before applying XGBoost fundamentals?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in XGBoost fundamentals."
      },
      {
        "id": 10,
        "question": "[W39-Q10] What is the effect of applying L2 regularization to AdaBoost weight update in Boosting Algorithms?",
        "options": [
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W39-Q11] How is Gradient Boosting evaluated on an independent test dataset in Boosting Algorithms?",
        "options": [
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W39-Q12] What happens when XGBoost fundamentals encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W39-Q13] In modern machine learning frameworks, how is AdaBoost weight update accelerated on hardware?",
        "options": [
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for AdaBoost weight update."
      },
      {
        "id": 14,
        "question": "[W39-Q14] What assumption does Gradient Boosting typically make regarding feature distributions in Boosting Algorithms?",
        "options": [
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W39-Q15] What hyperparameter directly governs the behavior of XGBoost fundamentals in Boosting Algorithms?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The operating system version number.",
          "The monitor screen resolution.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of XGBoost fundamentals."
      },
      {
        "id": 16,
        "question": "[W39-Q16] Why is cross-validation critical when benchmarking AdaBoost weight update?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To artificially double the reported accuracy score.",
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W39-Q17] How does Gradient Boosting handle non-linear decision boundaries in Boosting Algorithms?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W39-Q18] In multi-class settings, how does XGBoost fundamentals generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By converting class labels to negative numbers.",
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W39-Q19] What is the primary risk of data leakage when implementing AdaBoost weight update?",
        "options": [
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W39-Q20] In production AI architectures, how is Gradient Boosting monitored after deployment?",
        "options": [
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 40,
    "title": "Week 40: K-Means Clustering",
    "topics": "Centroid initialization, assignment step, update step, elbow method, inertia",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W40-Q1] What is the foundational role of Centroid initialization in the context of K-Means Clustering?",
        "options": [
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Centroid initialization.",
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Centroid initialization.",
        "explanation": "Centroid initialization establishes the foundational behavior and properties in K-Means Clustering."
      },
      {
        "id": 2,
        "question": "[W40-Q2] How is assignment step typically implemented or configured in K-Means Clustering?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for assignment step.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for assignment step.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for assignment step."
      },
      {
        "id": 3,
        "question": "[W40-Q3] What is the asymptotic time or space complexity characteristic of update step?",
        "options": [
          "It requires zero time and executes in negative milliseconds.",
          "It always requires exponential O(2^N) space.",
          "It is non-computable and undecidable.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in K-Means Clustering bounds computational footprint for update step."
      },
      {
        "id": 4,
        "question": "[W40-Q4] What trade-off arises when increasing the complexity or sensitivity of elbow method?",
        "options": [
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning elbow method directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W40-Q5] Which diagnostic indicator reveals that inertia is poorly configured in K-Means Clustering?",
        "options": [
          "A constant learning rate across epochs.",
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of inertia."
      },
      {
        "id": 6,
        "question": "[W40-Q6] What mathematical property must Centroid initialization satisfy in K-Means Clustering?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "It must only accept imaginary numbers.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of K-Means Clustering relies on well-behaved mathematical properties of Centroid initialization."
      },
      {
        "id": 7,
        "question": "[W40-Q7] How does assignment step affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of assignment step stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W40-Q8] When working with high-dimensional datasets, how does update step mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "update step reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W40-Q9] In supervised learning pipelines, what preprocessing step is essential before applying elbow method?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Sorting the entire dataset in descending order.",
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in elbow method."
      },
      {
        "id": 10,
        "question": "[W40-Q10] What is the effect of applying L2 regularization to inertia in K-Means Clustering?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W40-Q11] How is Centroid initialization evaluated on an independent test dataset in K-Means Clustering?",
        "options": [
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W40-Q12] What happens when assignment step encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W40-Q13] In modern machine learning frameworks, how is update step accelerated on hardware?",
        "options": [
          "By converting floating point numbers into Roman numerals.",
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for update step."
      },
      {
        "id": 14,
        "question": "[W40-Q14] What assumption does elbow method typically make regarding feature distributions in K-Means Clustering?",
        "options": [
          "All features must be negative fractions.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W40-Q15] What hyperparameter directly governs the behavior of inertia in K-Means Clustering?",
        "options": [
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of inertia."
      },
      {
        "id": 16,
        "question": "[W40-Q16] Why is cross-validation critical when benchmarking Centroid initialization?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To artificially double the reported accuracy score.",
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W40-Q17] How does assignment step handle non-linear decision boundaries in K-Means Clustering?",
        "options": [
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets.",
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W40-Q18] In multi-class settings, how does update step generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others.",
          "By converting class labels to negative numbers.",
          "By multiplying class labels together."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W40-Q19] What is the primary risk of data leakage when implementing elbow method?",
        "options": [
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W40-Q20] In production AI architectures, how is inertia monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 41,
    "title": "Week 41: DBSCAN & Hierarchical Clustering",
    "topics": "Eps, MinPts, core/border/noise points, dendrograms, linkage methods",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W41-Q1] What is the foundational role of Eps in the context of DBSCAN & Hierarchical Clustering?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Eps.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Eps.",
        "explanation": "Eps establishes the foundational behavior and properties in DBSCAN & Hierarchical Clustering."
      },
      {
        "id": 2,
        "question": "[W41-Q2] How is MinPts typically implemented or configured in DBSCAN & Hierarchical Clustering?",
        "options": [
          "By setting all parameters to positive infinity.",
          "By applying standard library abstractions with calibrated hyperparameters for MinPts.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for MinPts.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for MinPts."
      },
      {
        "id": 3,
        "question": "[W41-Q3] What is the asymptotic time or space complexity characteristic of core/border/noise points?",
        "options": [
          "It is non-computable and undecidable.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It requires zero time and executes in negative milliseconds.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in DBSCAN & Hierarchical Clustering bounds computational footprint for core/border/noise points."
      },
      {
        "id": 4,
        "question": "[W41-Q4] What trade-off arises when increasing the complexity or sensitivity of dendrograms?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning dendrograms directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W41-Q5] Which diagnostic indicator reveals that linkage methods is poorly configured in DBSCAN & Hierarchical Clustering?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of linkage methods."
      },
      {
        "id": 6,
        "question": "[W41-Q6] What mathematical property must Eps satisfy in DBSCAN & Hierarchical Clustering?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of DBSCAN & Hierarchical Clustering relies on well-behaved mathematical properties of Eps."
      },
      {
        "id": 7,
        "question": "[W41-Q7] How does MinPts affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of MinPts stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W41-Q8] When working with high-dimensional datasets, how does core/border/noise points mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "core/border/noise points reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W41-Q9] In supervised learning pipelines, what preprocessing step is essential before applying dendrograms?",
        "options": [
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in dendrograms."
      },
      {
        "id": 10,
        "question": "[W41-Q10] What is the effect of applying L2 regularization to linkage methods in DBSCAN & Hierarchical Clustering?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W41-Q11] How is Eps evaluated on an independent test dataset in DBSCAN & Hierarchical Clustering?",
        "options": [
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W41-Q12] What happens when MinPts encounters extreme outliers in training features?",
        "options": [
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W41-Q13] In modern machine learning frameworks, how is core/border/noise points accelerated on hardware?",
        "options": [
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals.",
          "By storing weights on optical CDs.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for core/border/noise points."
      },
      {
        "id": 14,
        "question": "[W41-Q14] What assumption does dendrograms typically make regarding feature distributions in DBSCAN & Hierarchical Clustering?",
        "options": [
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W41-Q15] What hyperparameter directly governs the behavior of linkage methods in DBSCAN & Hierarchical Clustering?",
        "options": [
          "The number of characters in the dataset filename.",
          "The monitor screen resolution.",
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of linkage methods."
      },
      {
        "id": 16,
        "question": "[W41-Q16] Why is cross-validation critical when benchmarking Eps?",
        "options": [
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W41-Q17] How does MinPts handle non-linear decision boundaries in DBSCAN & Hierarchical Clustering?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By rejecting non-linear datasets at runtime.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W41-Q18] In multi-class settings, how does core/border/noise points generalize binary classification?",
        "options": [
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W41-Q19] What is the primary risk of data leakage when implementing dendrograms?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W41-Q20] In production AI architectures, how is linkage methods monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 42,
    "title": "Week 42: Dimensionality Reduction: PCA",
    "topics": "Covariance matrix, principal components, explained variance ratio, scree plot",
    "stage": 2,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W42-Q1] What is the foundational role of Covariance matrix in the context of Dimensionality Reduction: PCA?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Covariance matrix.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Covariance matrix.",
        "explanation": "Covariance matrix establishes the foundational behavior and properties in Dimensionality Reduction: PCA."
      },
      {
        "id": 2,
        "question": "[W42-Q2] How is principal components typically implemented or configured in Dimensionality Reduction: PCA?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for principal components.",
          "By setting all parameters to positive infinity.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for principal components.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for principal components."
      },
      {
        "id": 3,
        "question": "[W42-Q3] What is the asymptotic time or space complexity characteristic of explained variance ratio?",
        "options": [
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Dimensionality Reduction: PCA bounds computational footprint for explained variance ratio."
      },
      {
        "id": 4,
        "question": "[W42-Q4] What trade-off arises when increasing the complexity or sensitivity of scree plot?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning scree plot directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W42-Q5] Which diagnostic indicator reveals that Covariance matrix is poorly configured in Dimensionality Reduction: PCA?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Covariance matrix."
      },
      {
        "id": 6,
        "question": "[W42-Q6] What mathematical property must principal components satisfy in Dimensionality Reduction: PCA?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Dimensionality Reduction: PCA relies on well-behaved mathematical properties of principal components."
      },
      {
        "id": 7,
        "question": "[W42-Q7] How does explained variance ratio affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of explained variance ratio stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W42-Q8] When working with high-dimensional datasets, how does scree plot mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "scree plot reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W42-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Covariance matrix?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Covariance matrix."
      },
      {
        "id": 10,
        "question": "[W42-Q10] What is the effect of applying L2 regularization to principal components in Dimensionality Reduction: PCA?",
        "options": [
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W42-Q11] How is explained variance ratio evaluated on an independent test dataset in Dimensionality Reduction: PCA?",
        "options": [
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By checking how fast the model compiles on CPU.",
          "By counting the number of comments in source code."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W42-Q12] What happens when scree plot encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W42-Q13] In modern machine learning frameworks, how is Covariance matrix accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Covariance matrix."
      },
      {
        "id": 14,
        "question": "[W42-Q14] What assumption does principal components typically make regarding feature distributions in Dimensionality Reduction: PCA?",
        "options": [
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W42-Q15] What hyperparameter directly governs the behavior of explained variance ratio in Dimensionality Reduction: PCA?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of explained variance ratio."
      },
      {
        "id": 16,
        "question": "[W42-Q16] Why is cross-validation critical when benchmarking scree plot?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W42-Q17] How does Covariance matrix handle non-linear decision boundaries in Dimensionality Reduction: PCA?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W42-Q18] In multi-class settings, how does principal components generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W42-Q19] What is the primary risk of data leakage when implementing explained variance ratio?",
        "options": [
          "Model weights being printed to the console.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W42-Q20] In production AI architectures, how is scree plot monitored after deployment?",
        "options": [
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 43,
    "title": "Week 43: Neural Networks: Perceptron & MLP",
    "topics": "Perceptron model, Multi-Layer Perceptrons, hidden layers, weights and biases",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W43-Q1] What is the foundational role of Perceptron model in the context of Neural Networks: Perceptron & MLP?",
        "options": [
          "It restricts processing strictly to 1D integer arrays.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization.",
          "It provides rigorous mathematical or algorithmic guarantees for Perceptron model."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Perceptron model.",
        "explanation": "Perceptron model establishes the foundational behavior and properties in Neural Networks: Perceptron & MLP."
      },
      {
        "id": 2,
        "question": "[W43-Q2] How is Multi-Layer Perceptrons typically implemented or configured in Neural Networks: Perceptron & MLP?",
        "options": [
          "By writing manual assembly language instructions.",
          "By applying standard library abstractions with calibrated hyperparameters for Multi-Layer Perceptrons.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for Multi-Layer Perceptrons.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for Multi-Layer Perceptrons."
      },
      {
        "id": 3,
        "question": "[W43-Q3] What is the asymptotic time or space complexity characteristic of hidden layers?",
        "options": [
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds.",
          "It is non-computable and undecidable."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Neural Networks: Perceptron & MLP bounds computational footprint for hidden layers."
      },
      {
        "id": 4,
        "question": "[W43-Q4] What trade-off arises when increasing the complexity or sensitivity of weights and biases?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning weights and biases directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W43-Q5] Which diagnostic indicator reveals that Perceptron model is poorly configured in Neural Networks: Perceptron & MLP?",
        "options": [
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Perceptron model."
      },
      {
        "id": 6,
        "question": "[W43-Q6] What mathematical property must Multi-Layer Perceptrons satisfy in Neural Networks: Perceptron & MLP?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Neural Networks: Perceptron & MLP relies on well-behaved mathematical properties of Multi-Layer Perceptrons."
      },
      {
        "id": 7,
        "question": "[W43-Q7] How does hidden layers affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It permanently sets all partial derivatives to zero."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of hidden layers stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W43-Q8] When working with high-dimensional datasets, how does weights and biases mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times.",
          "By randomly deleting 90% of samples without replacement."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "weights and biases reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W43-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Perceptron model?",
        "options": [
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Perceptron model."
      },
      {
        "id": 10,
        "question": "[W43-Q10] What is the effect of applying L2 regularization to Multi-Layer Perceptrons in Neural Networks: Perceptron & MLP?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Eliminates the bias intercept term entirely.",
          "Doubles the training set error artificially.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W43-Q11] How is hidden layers evaluated on an independent test dataset in Neural Networks: Perceptron & MLP?",
        "options": [
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W43-Q12] What happens when weights and biases encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W43-Q13] In modern machine learning frameworks, how is Perceptron model accelerated on hardware?",
        "options": [
          "By converting floating point numbers into Roman numerals.",
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Perceptron model."
      },
      {
        "id": 14,
        "question": "[W43-Q14] What assumption does Multi-Layer Perceptrons typically make regarding feature distributions in Neural Networks: Perceptron & MLP?",
        "options": [
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W43-Q15] What hyperparameter directly governs the behavior of hidden layers in Neural Networks: Perceptron & MLP?",
        "options": [
          "The operating system version number.",
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of hidden layers."
      },
      {
        "id": 16,
        "question": "[W43-Q16] Why is cross-validation critical when benchmarking weights and biases?",
        "options": [
          "To artificially double the reported accuracy score.",
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W43-Q17] How does Perceptron model handle non-linear decision boundaries in Neural Networks: Perceptron & MLP?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W43-Q18] In multi-class settings, how does Multi-Layer Perceptrons generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others.",
          "By multiplying class labels together.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W43-Q19] What is the primary risk of data leakage when implementing hidden layers?",
        "options": [
          "Model weights being printed to the console.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W43-Q20] In production AI architectures, how is weights and biases monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 44,
    "title": "Week 44: Activation Functions & Vanishing Gradient",
    "topics": "Sigmoid, Tanh, ReLU, LeakyReLU, ELU, exploding/vanishing gradients",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W44-Q1] What is the foundational role of Sigmoid in the context of Activation Functions & Vanishing Gradient?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It provides rigorous mathematical or algorithmic guarantees for Sigmoid.",
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Sigmoid.",
        "explanation": "Sigmoid establishes the foundational behavior and properties in Activation Functions & Vanishing Gradient."
      },
      {
        "id": 2,
        "question": "[W44-Q2] How is Tanh typically implemented or configured in Activation Functions & Vanishing Gradient?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for Tanh.",
          "By writing manual assembly language instructions.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for Tanh.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for Tanh."
      },
      {
        "id": 3,
        "question": "[W44-Q3] What is the asymptotic time or space complexity characteristic of ReLU?",
        "options": [
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It requires zero time and executes in negative milliseconds.",
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Activation Functions & Vanishing Gradient bounds computational footprint for ReLU."
      },
      {
        "id": 4,
        "question": "[W44-Q4] What trade-off arises when increasing the complexity or sensitivity of LeakyReLU?",
        "options": [
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning LeakyReLU directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W44-Q5] Which diagnostic indicator reveals that ELU is poorly configured in Activation Functions & Vanishing Gradient?",
        "options": [
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of ELU."
      },
      {
        "id": 6,
        "question": "[W44-Q6] What mathematical property must exploding/vanishing gradients satisfy in Activation Functions & Vanishing Gradient?",
        "options": [
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "All matrix eigenvalues must strictly equal -1.",
          "The determinant must be undefined.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Activation Functions & Vanishing Gradient relies on well-behaved mathematical properties of exploding/vanishing gradients."
      },
      {
        "id": 7,
        "question": "[W44-Q7] How does Sigmoid affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Sigmoid stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W44-Q8] When working with high-dimensional datasets, how does Tanh mitigate the curse of dimensionality?",
        "options": [
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "Tanh reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W44-Q9] In supervised learning pipelines, what preprocessing step is essential before applying ReLU?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in ReLU."
      },
      {
        "id": 10,
        "question": "[W44-Q10] What is the effect of applying L2 regularization to LeakyReLU in Activation Functions & Vanishing Gradient?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W44-Q11] How is ELU evaluated on an independent test dataset in Activation Functions & Vanishing Gradient?",
        "options": [
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By inspecting the file size of the saved model.",
          "By checking how fast the model compiles on CPU.",
          "By counting the number of comments in source code."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W44-Q12] What happens when exploding/vanishing gradients encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention.",
          "The dataset dimensions are halved."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W44-Q13] In modern machine learning frameworks, how is Sigmoid accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By running sequential while-loops on a single CPU thread.",
          "By storing weights on optical CDs.",
          "By converting floating point numbers into Roman numerals."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Sigmoid."
      },
      {
        "id": 14,
        "question": "[W44-Q14] What assumption does Tanh typically make regarding feature distributions in Activation Functions & Vanishing Gradient?",
        "options": [
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W44-Q15] What hyperparameter directly governs the behavior of ReLU in Activation Functions & Vanishing Gradient?",
        "options": [
          "The operating system version number.",
          "The monitor screen resolution.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of ReLU."
      },
      {
        "id": 16,
        "question": "[W44-Q16] Why is cross-validation critical when benchmarking LeakyReLU?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W44-Q17] How does ELU handle non-linear decision boundaries in Activation Functions & Vanishing Gradient?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W44-Q18] In multi-class settings, how does exploding/vanishing gradients generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W44-Q19] What is the primary risk of data leakage when implementing Sigmoid?",
        "options": [
          "Model weights being printed to the console.",
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W44-Q20] In production AI architectures, how is Tanh monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 45,
    "title": "Week 45: Backpropagation & Loss Optimization",
    "topics": "Chain rule of calculus, computational graph, weight update, learning rate",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W45-Q1] What is the foundational role of Chain rule of calculus in the context of Backpropagation & Loss Optimization?",
        "options": [
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays.",
          "It provides rigorous mathematical or algorithmic guarantees for Chain rule of calculus.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Chain rule of calculus.",
        "explanation": "Chain rule of calculus establishes the foundational behavior and properties in Backpropagation & Loss Optimization."
      },
      {
        "id": 2,
        "question": "[W45-Q2] How is computational graph typically implemented or configured in Backpropagation & Loss Optimization?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for computational graph.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity.",
          "By writing manual assembly language instructions."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for computational graph.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for computational graph."
      },
      {
        "id": 3,
        "question": "[W45-Q3] What is the asymptotic time or space complexity characteristic of weight update?",
        "options": [
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable.",
          "It requires zero time and executes in negative milliseconds.",
          "It always requires exponential O(2^N) space."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Backpropagation & Loss Optimization bounds computational footprint for weight update."
      },
      {
        "id": 4,
        "question": "[W45-Q4] What trade-off arises when increasing the complexity or sensitivity of learning rate?",
        "options": [
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning learning rate directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W45-Q5] Which diagnostic indicator reveals that Chain rule of calculus is poorly configured in Backpropagation & Loss Optimization?",
        "options": [
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss.",
          "A confusion matrix with non-zero diagonals.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Chain rule of calculus."
      },
      {
        "id": 6,
        "question": "[W45-Q6] What mathematical property must computational graph satisfy in Backpropagation & Loss Optimization?",
        "options": [
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "The determinant must be undefined.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Backpropagation & Loss Optimization relies on well-behaved mathematical properties of computational graph."
      },
      {
        "id": 7,
        "question": "[W45-Q7] How does weight update affect gradient flow during backpropagation?",
        "options": [
          "It multiplies gradients by NaN on every epoch.",
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of weight update stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W45-Q8] When working with high-dimensional datasets, how does learning rate mitigate the curse of dimensionality?",
        "options": [
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "learning rate reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W45-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Chain rule of calculus?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Chain rule of calculus."
      },
      {
        "id": 10,
        "question": "[W45-Q10] What is the effect of applying L2 regularization to computational graph in Backpropagation & Loss Optimization?",
        "options": [
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W45-Q11] How is weight update evaluated on an independent test dataset in Backpropagation & Loss Optimization?",
        "options": [
          "By inspecting the file size of the saved model.",
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W45-Q12] What happens when learning rate encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W45-Q13] In modern machine learning frameworks, how is Chain rule of calculus accelerated on hardware?",
        "options": [
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Chain rule of calculus."
      },
      {
        "id": 14,
        "question": "[W45-Q14] What assumption does computational graph typically make regarding feature distributions in Backpropagation & Loss Optimization?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions.",
          "The dataset must contain exactly 1,000 samples."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W45-Q15] What hyperparameter directly governs the behavior of weight update in Backpropagation & Loss Optimization?",
        "options": [
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The operating system version number.",
          "The number of characters in the dataset filename.",
          "The monitor screen resolution."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of weight update."
      },
      {
        "id": 16,
        "question": "[W45-Q16] Why is cross-validation critical when benchmarking learning rate?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "To force the model to memorize the entire test set."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W45-Q17] How does Chain rule of calculus handle non-linear decision boundaries in Backpropagation & Loss Optimization?",
        "options": [
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W45-Q18] In multi-class settings, how does computational graph generalize binary classification?",
        "options": [
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers.",
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W45-Q19] What is the primary risk of data leakage when implementing weight update?",
        "options": [
          "Model weights being printed to the console.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W45-Q20] In production AI architectures, how is learning rate monitored after deployment?",
        "options": [
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By disabling all incoming user requests.",
          "By restarting the server every 10 seconds."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 46,
    "title": "Week 46: PyTorch Tensors & Datasets",
    "topics": "torch.Tensor, requires_grad, autograd, DataLoader, Dataset, GPU CUDA",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What is a `torch.Tensor` in PyTorch?",
        "options": [
          "A compiled C++ executable",
          "A Python dictionary mapping layer names",
          "A multi-dimensional matrix containing elements of a single data type, supporting GPU acceleration and autograd",
          "A scalar floating point value only"
        ],
        "correct": "A multi-dimensional matrix containing elements of a single data type, supporting GPU acceleration and autograd",
        "explanation": "PyTorch tensors generalize matrices to N-dimensions with CUDA and autograd support."
      },
      {
        "id": 2,
        "question": "What argument enables gradient tracking on a PyTorch tensor?",
        "options": [
          "`requires_grad=True`",
          "`track=True`",
          "`autograd=True`",
          "`grad=True`"
        ],
        "correct": "`requires_grad=True`",
        "explanation": "`requires_grad=True` instructs PyTorch's computational graph to record operations for backpropagation."
      },
      {
        "id": 3,
        "question": "How do you move a tensor `x` to GPU in PyTorch?",
        "options": [
          "`torch.gpu(x)`",
          "`x.set_gpu()`",
          "`x.device('gpu')`",
          "`x = x.to('cuda')` or `x = x.cuda()`"
        ],
        "correct": "`x = x.to('cuda')` or `x = x.cuda()`",
        "explanation": "The `.to(device)` method transfers tensor memory to the specified hardware device."
      },
      {
        "id": 4,
        "question": "What does `loss.backward()` compute in PyTorch?",
        "options": [
          "Updates weight values directly",
          "Gradients of the loss with respect to all leaf tensors with `requires_grad=True` via backprop",
          "Saves model weights to disk",
          "Zeros out all existing gradients"
        ],
        "correct": "Gradients of the loss with respect to all leaf tensors with `requires_grad=True` via backprop",
        "explanation": "`backward()` traverses the computational graph calculating partial derivatives via the chain rule."
      },
      {
        "id": 5,
        "question": "Why is `optimizer.zero_grad()` called before `loss.backward()` in a training loop?",
        "options": [
          "To reset model weights to random initializations",
          "To delete unused memory buffers",
          "PyTorch accumulates gradients by default; zeroing prevents gradients from previous steps summing up",
          "To set the learning rate to 0"
        ],
        "correct": "PyTorch accumulates gradients by default; zeroing prevents gradients from previous steps summing up",
        "explanation": "Without zeroing, gradients accumulate across training batches."
      },
      {
        "id": 6,
        "question": "What does `optimizer.step()` do in PyTorch?",
        "options": [
          "Calculates loss function value",
          "Computes forward activations",
          "Saves a checkpoint",
          "Updates model weights using the calculated gradients according to the optimizer rule"
        ],
        "correct": "Updates model weights using the calculated gradients according to the optimizer rule",
        "explanation": "`step()` applies the weight update rule (e.g., `w := w - lr * grad`)."
      },
      {
        "id": 7,
        "question": "What context manager disables gradient computation during model evaluation to save memory?",
        "options": [
          "`with torch.no_grad():`",
          "`with torch.freeze():`",
          "`with torch.eval_mode():`",
          "`with torch.disable_grad():`"
        ],
        "correct": "`with torch.no_grad():`",
        "explanation": "`torch.no_grad()` deactivates autograd recording, saving memory during inference."
      },
      {
        "id": 8,
        "question": "What is the difference between `model.eval()` and `torch.no_grad()`?",
        "options": [
          "They are identical aliases",
          "`torch.no_grad()` is only for CPUs",
          "`model.eval()` sets layers like Dropout and BatchNorm to evaluation behavior; `torch.no_grad()` disables gradient tracking",
          "`model.eval()` deletes model weights"
        ],
        "correct": "`model.eval()` sets layers like Dropout and BatchNorm to evaluation behavior; `torch.no_grad()` disables gradient tracking",
        "explanation": "`eval()` changes module behavior; `no_grad()` is an autograd memory context."
      },
      {
        "id": 9,
        "question": "What abstract methods must a custom PyTorch `Dataset` implement?",
        "options": [
          "`__init__` and `__forward__`",
          "`__train__` and `__test__`",
          "`__len__(self)` and `__getitem__(self, idx)`",
          "`__iter__` only"
        ],
        "correct": "`__len__(self)` and `__getitem__(self, idx)`",
        "explanation": "PyTorch map-style datasets must implement `__len__` and `__getitem__`."
      },
      {
        "id": 10,
        "question": "What is the role of `torch.utils.data.DataLoader`?",
        "options": [
          "Handles mini-batching, shuffling, multi-process data loading, and memory pinning",
          "Compiles CUDA kernels",
          "Performs gradient descent",
          "Computes validation loss"
        ],
        "correct": "Handles mini-batching, shuffling, multi-process data loading, and memory pinning",
        "explanation": "`DataLoader` wraps a `Dataset` to provide iterable batches with parallel workers."
      },
      {
        "id": 11,
        "question": "How do you convert a PyTorch tensor `t` back to a NumPy array?",
        "options": [
          "`t.to_numpy()`",
          "`np.array(t)`",
          "`t.detach().cpu().numpy()`",
          "`t.numpy_cast()`"
        ],
        "correct": "`t.detach().cpu().numpy()`",
        "explanation": "Tensors with gradient tracking on GPU must be detached and moved to CPU before converting to NumPy."
      },
      {
        "id": 12,
        "question": "What does `tensor.view(-1, 28*28)` do?",
        "options": [
          "Reshapes the tensor so the second dimension is 784, inferring the first dimension automatically",
          "Deletes unneeded rows",
          "Transposes the matrix",
          "Creates a 3D volume"
        ],
        "correct": "Reshapes the tensor so the second dimension is 784, inferring the first dimension automatically",
        "explanation": "`-1` tells PyTorch to compute the dimension size dynamically based on total element count."
      },
      {
        "id": 13,
        "question": "What does `torch.cat([t1, t2], dim=0)` do?",
        "options": [
          "Concatenates tensors t1 and t2 along dimension 0",
          "Computes element-wise sum",
          "Computes dot product",
          "Splits the tensor into two halves"
        ],
        "correct": "Concatenates tensors t1 and t2 along dimension 0",
        "explanation": "`torch.cat` joins a sequence of tensors along an existing axis."
      },
      {
        "id": 14,
        "question": "What is `torch.nn.CrossEntropyLoss()` in PyTorch mathematically combining?",
        "options": [
          "Sigmoid and MSE",
          "Softmax and Huber Loss",
          "ReLU and L1 Loss",
          "LogSoftmax and Negative Log-Likelihood Loss (NLLLoss)"
        ],
        "correct": "LogSoftmax and Negative Log-Likelihood Loss (NLLLoss)",
        "explanation": "PyTorch combines LogSoftmax and NLLLoss in one numerically stable layer."
      },
      {
        "id": 15,
        "question": "What does `torch.cuda.is_available()` return?",
        "options": [
          "Current GPU temperature",
          "Version of Python",
          "The number of CPU cores",
          "True if an NVIDIA CUDA-enabled GPU and matching drivers are detected"
        ],
        "correct": "True if an NVIDIA CUDA-enabled GPU and matching drivers are detected",
        "explanation": "Checks whether GPU acceleration is ready for tensor execution."
      },
      {
        "id": 16,
        "question": "What does `torch.matmul(A, B)` or `A @ B` perform?",
        "options": [
          "Cross product",
          "Kronecker product",
          "Element-wise multiplication",
          "Matrix multiplication between tensors A and B"
        ],
        "correct": "Matrix multiplication between tensors A and B",
        "explanation": "`@` or `torch.matmul` computes standard linear algebraic matrix products."
      },
      {
        "id": 17,
        "question": "What is the difference between `tensor.clone()` and `tensor.detach()`?",
        "options": [
          "They perform identical deep copies",
          "`clone()` only works on CPU",
          "`clone()` copies data and keeps autograd history; `detach()` shares data but disconnects from graph",
          "`detach()` deletes the original tensor"
        ],
        "correct": "`clone()` copies data and keeps autograd history; `detach()` shares data but disconnects from graph",
        "explanation": "`clone()` creates a new memory buffer; `detach()` produces a view unlinked from autograd."
      },
      {
        "id": 18,
        "question": "What does `torch.squeeze()` do to a tensor?",
        "options": [
          "Expands dimensions with size 1",
          "Removes all dimensions of size 1 from the tensor shape",
          "Compresses tensor into zip format",
          "Flattens the entire tensor into 1D"
        ],
        "correct": "Removes all dimensions of size 1 from the tensor shape",
        "explanation": "`squeeze()` removes singular dimensions (e.g., shape `[1, 28, 1, 28]` becomes `[28, 28]`)."
      },
      {
        "id": 19,
        "question": "What does `torch.unsqueeze(dim=0)` do?",
        "options": [
          "Transposes rows and columns",
          "Flattens the tensor",
          "Deletes dimension 0",
          "Inserts a new singleton dimension of size 1 at the specified index position"
        ],
        "correct": "Inserts a new singleton dimension of size 1 at the specified index position",
        "explanation": "Commonly used to add batch dimensions: shape `[C, H, W]` becomes `[1, C, H, W]`."
      },
      {
        "id": 20,
        "question": "What method saves a PyTorch model's learned weights dictionary to disk?",
        "options": [
          "`model.save_weights()`",
          "`torch.dump(model)`",
          "`model.export('model.pth')`",
          "`torch.save(model.state_dict(), 'model.pth')`"
        ],
        "correct": "`torch.save(model.state_dict(), 'model.pth')`",
        "explanation": "`state_dict()` maps parameter names to weight tensors, recommended for clean serialization."
      }
    ]
  },
  {
    "week": 47,
    "title": "Week 47: Convolutional Neural Networks (CNNs)",
    "topics": "Conv2D, kernel size, padding (valid/same), stride, MaxPool2d, receptive field",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W47-Q1] What is the foundational role of Conv2D in the context of Convolutional Neural Networks (CNNs)?",
        "options": [
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It provides rigorous mathematical or algorithmic guarantees for Conv2D.",
          "It restricts processing strictly to 1D integer arrays.",
          "It is an obsolete concept replaced by random initialization."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Conv2D.",
        "explanation": "Conv2D establishes the foundational behavior and properties in Convolutional Neural Networks (CNNs)."
      },
      {
        "id": 2,
        "question": "[W47-Q2] How is kernel size typically implemented or configured in Convolutional Neural Networks (CNNs)?",
        "options": [
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity.",
          "By applying standard library abstractions with calibrated hyperparameters for kernel size.",
          "By disabling all compiler optimizations and GPU acceleration."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for kernel size.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for kernel size."
      },
      {
        "id": 3,
        "question": "[W47-Q3] What is the asymptotic time or space complexity characteristic of padding (valid/same)?",
        "options": [
          "It is non-computable and undecidable.",
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Convolutional Neural Networks (CNNs) bounds computational footprint for padding (valid/same)."
      },
      {
        "id": 4,
        "question": "[W47-Q4] What trade-off arises when increasing the complexity or sensitivity of stride?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets.",
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning stride directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W47-Q5] Which diagnostic indicator reveals that MaxPool2d is poorly configured in Convolutional Neural Networks (CNNs)?",
        "options": [
          "High generalization gap between training loss and validation loss.",
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of MaxPool2d."
      },
      {
        "id": 6,
        "question": "[W47-Q6] What mathematical property must receptive field satisfy in Convolutional Neural Networks (CNNs)?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Convolutional Neural Networks (CNNs) relies on well-behaved mathematical properties of receptive field."
      },
      {
        "id": 7,
        "question": "[W47-Q7] How does Conv2D affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Conv2D stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W47-Q8] When working with high-dimensional datasets, how does kernel size mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "kernel size reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W47-Q9] In supervised learning pipelines, what preprocessing step is essential before applying padding (valid/same)?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Converting continuous variables to random string tokens.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Sorting the entire dataset in descending order."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in padding (valid/same)."
      },
      {
        "id": 10,
        "question": "[W47-Q10] What is the effect of applying L2 regularization to stride in Convolutional Neural Networks (CNNs)?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W47-Q11] How is MaxPool2d evaluated on an independent test dataset in Convolutional Neural Networks (CNNs)?",
        "options": [
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
          "By checking how fast the model compiles on CPU.",
          "By counting the number of comments in source code."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W47-Q12] What happens when receptive field encounters extreme outliers in training features?",
        "options": [
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W47-Q13] In modern machine learning frameworks, how is Conv2D accelerated on hardware?",
        "options": [
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By storing weights on optical CDs.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Conv2D."
      },
      {
        "id": 14,
        "question": "[W47-Q14] What assumption does kernel size typically make regarding feature distributions in Convolutional Neural Networks (CNNs)?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must be negative fractions."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W47-Q15] What hyperparameter directly governs the behavior of padding (valid/same) in Convolutional Neural Networks (CNNs)?",
        "options": [
          "The monitor screen resolution.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of padding (valid/same)."
      },
      {
        "id": 16,
        "question": "[W47-Q16] Why is cross-validation critical when benchmarking stride?",
        "options": [
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W47-Q17] How does MaxPool2d handle non-linear decision boundaries in Convolutional Neural Networks (CNNs)?",
        "options": [
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets.",
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W47-Q18] In multi-class settings, how does receptive field generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By converting class labels to negative numbers."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W47-Q19] What is the primary risk of data leakage when implementing Conv2D?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "GPU temperature exceeding safe thresholds.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W47-Q20] In production AI architectures, how is kernel size monitored after deployment?",
        "options": [
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 48,
    "title": "Week 48: Computer Vision & Transfer Learning",
    "topics": "ResNet, VGG, transfer learning with pretrained weights, fine-tuning",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W48-Q1] What is the foundational role of ResNet in the context of Computer Vision & Transfer Learning?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for ResNet.",
          "It restricts processing strictly to 1D integer arrays.",
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for ResNet.",
        "explanation": "ResNet establishes the foundational behavior and properties in Computer Vision & Transfer Learning."
      },
      {
        "id": 2,
        "question": "[W48-Q2] How is VGG typically implemented or configured in Computer Vision & Transfer Learning?",
        "options": [
          "By applying standard library abstractions with calibrated hyperparameters for VGG.",
          "By writing manual assembly language instructions.",
          "By disabling all compiler optimizations and GPU acceleration.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for VGG.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for VGG."
      },
      {
        "id": 3,
        "question": "[W48-Q3] What is the asymptotic time or space complexity characteristic of transfer learning with pretrained weights?",
        "options": [
          "It always requires exponential O(2^N) space.",
          "It requires zero time and executes in negative milliseconds.",
          "It is non-computable and undecidable.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Computer Vision & Transfer Learning bounds computational footprint for transfer learning with pretrained weights."
      },
      {
        "id": 4,
        "question": "[W48-Q4] What trade-off arises when increasing the complexity or sensitivity of fine-tuning?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It removes the need for validation datasets."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning fine-tuning directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W48-Q5] Which diagnostic indicator reveals that ResNet is poorly configured in Computer Vision & Transfer Learning?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "High generalization gap between training loss and validation loss.",
          "The presence of positive weights in the model.",
          "A constant learning rate across epochs."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of ResNet."
      },
      {
        "id": 6,
        "question": "[W48-Q6] What mathematical property must VGG satisfy in Computer Vision & Transfer Learning?",
        "options": [
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "It must only accept imaginary numbers.",
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Computer Vision & Transfer Learning relies on well-behaved mathematical properties of VGG."
      },
      {
        "id": 7,
        "question": "[W48-Q7] How does transfer learning with pretrained weights affect gradient flow during backpropagation?",
        "options": [
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero.",
          "It multiplies gradients by NaN on every epoch."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of transfer learning with pretrained weights stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W48-Q8] When working with high-dimensional datasets, how does fine-tuning mitigate the curse of dimensionality?",
        "options": [
          "By randomly deleting 90% of samples without replacement.",
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "fine-tuning reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W48-Q9] In supervised learning pipelines, what preprocessing step is essential before applying ResNet?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Encrypting training labels with SHA-256.",
          "Sorting the entire dataset in descending order.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in ResNet."
      },
      {
        "id": 10,
        "question": "[W48-Q10] What is the effect of applying L2 regularization to VGG in Computer Vision & Transfer Learning?",
        "options": [
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Doubles the training set error artificially.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Eliminates the bias intercept term entirely."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W48-Q11] How is transfer learning with pretrained weights evaluated on an independent test dataset in Computer Vision & Transfer Learning?",
        "options": [
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W48-Q12] What happens when fine-tuning encounters extreme outliers in training features?",
        "options": [
          "Loss gradients become mathematically zero.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "The model automatically deletes the outliers without user intervention."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W48-Q13] In modern machine learning frameworks, how is ResNet accelerated on hardware?",
        "options": [
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By running sequential while-loops on a single CPU thread.",
          "By converting floating point numbers into Roman numerals.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for ResNet."
      },
      {
        "id": 14,
        "question": "[W48-Q14] What assumption does VGG typically make regarding feature distributions in Computer Vision & Transfer Learning?",
        "options": [
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples.",
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W48-Q15] What hyperparameter directly governs the behavior of transfer learning with pretrained weights in Computer Vision & Transfer Learning?",
        "options": [
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The monitor screen resolution.",
          "The operating system version number."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of transfer learning with pretrained weights."
      },
      {
        "id": 16,
        "question": "[W48-Q16] Why is cross-validation critical when benchmarking fine-tuning?",
        "options": [
          "To force the model to memorize the entire test set.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To artificially double the reported accuracy score.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W48-Q17] How does ResNet handle non-linear decision boundaries in Computer Vision & Transfer Learning?",
        "options": [
          "By rejecting non-linear datasets at runtime.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By calculating only the arithmetic mean of targets.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W48-Q18] In multi-class settings, how does VGG generalize binary classification?",
        "options": [
          "By converting class labels to negative numbers.",
          "By training only on class 0 and ignoring others.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By multiplying class labels together."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W48-Q19] What is the primary risk of data leakage when implementing transfer learning with pretrained weights?",
        "options": [
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console.",
          "GPU temperature exceeding safe thresholds.",
          "Physical loss of data due to disk drive failure."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W48-Q20] In production AI architectures, how is fine-tuning monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests.",
          "By freezing the model output to a constant value.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 49,
    "title": "Week 49: Natural Language Processing (NLP)",
    "topics": "Tokenization, stop words, stemming, lemmatization, Bag-of-Words, TF-IDF",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W49-Q1] What is the foundational role of Tokenization in the context of Natural Language Processing (NLP)?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for Tokenization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It is an obsolete concept replaced by random initialization.",
          "It restricts processing strictly to 1D integer arrays."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Tokenization.",
        "explanation": "Tokenization establishes the foundational behavior and properties in Natural Language Processing (NLP)."
      },
      {
        "id": 2,
        "question": "[W49-Q2] How is stop words typically implemented or configured in Natural Language Processing (NLP)?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By applying standard library abstractions with calibrated hyperparameters for stop words.",
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for stop words.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for stop words."
      },
      {
        "id": 3,
        "question": "[W49-Q3] What is the asymptotic time or space complexity characteristic of stemming?",
        "options": [
          "It requires zero time and executes in negative milliseconds.",
          "It always requires exponential O(2^N) space.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It is non-computable and undecidable."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in Natural Language Processing (NLP) bounds computational footprint for stemming."
      },
      {
        "id": 4,
        "question": "[W49-Q4] What trade-off arises when increasing the complexity or sensitivity of lemmatization?",
        "options": [
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It removes the need for validation datasets.",
          "It reduces bias but risks increasing variance and overfitting.",
          "It causes the loss function to become strictly zero immediately."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning lemmatization directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W49-Q5] Which diagnostic indicator reveals that Bag-of-Words is poorly configured in Natural Language Processing (NLP)?",
        "options": [
          "A constant learning rate across epochs.",
          "A confusion matrix with non-zero diagonals.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Bag-of-Words."
      },
      {
        "id": 6,
        "question": "[W49-Q6] What mathematical property must TF-IDF satisfy in Natural Language Processing (NLP)?",
        "options": [
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "All matrix eigenvalues must strictly equal -1.",
          "It must only accept imaginary numbers.",
          "The determinant must be undefined."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of Natural Language Processing (NLP) relies on well-behaved mathematical properties of TF-IDF."
      },
      {
        "id": 7,
        "question": "[W49-Q7] How does Tokenization affect gradient flow during backpropagation?",
        "options": [
          "It reverses the direction of gradient descent to ascent.",
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It multiplies gradients by NaN on every epoch."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of Tokenization stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W49-Q8] When working with high-dimensional datasets, how does stop words mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero.",
          "By duplicating duplicate columns 10 times."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "stop words reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W49-Q9] In supervised learning pipelines, what preprocessing step is essential before applying stemming?",
        "options": [
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling.",
          "Sorting the entire dataset in descending order.",
          "Converting continuous variables to random string tokens."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in stemming."
      },
      {
        "id": 10,
        "question": "[W49-Q10] What is the effect of applying L2 regularization to lemmatization in Natural Language Processing (NLP)?",
        "options": [
          "Eliminates the bias intercept term entirely.",
          "Doubles the training set error artificially.",
          "Drives weights strictly to exact mathematical zero for feature selection.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W49-Q11] How is Bag-of-Words evaluated on an independent test dataset in Natural Language Processing (NLP)?",
        "options": [
          "By checking how fast the model compiles on CPU.",
          "By counting the number of comments in source code.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W49-Q12] What happens when TF-IDF encounters extreme outliers in training features?",
        "options": [
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "Loss gradients become mathematically zero.",
          "The dataset dimensions are halved."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W49-Q13] In modern machine learning frameworks, how is Tokenization accelerated on hardware?",
        "options": [
          "By storing weights on optical CDs.",
          "By converting floating point numbers into Roman numerals.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By running sequential while-loops on a single CPU thread."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Tokenization."
      },
      {
        "id": 14,
        "question": "[W49-Q14] What assumption does stop words typically make regarding feature distributions in Natural Language Processing (NLP)?",
        "options": [
          "The dataset must contain exactly 1,000 samples.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W49-Q15] What hyperparameter directly governs the behavior of stemming in Natural Language Processing (NLP)?",
        "options": [
          "The monitor screen resolution.",
          "The operating system version number.",
          "The number of characters in the dataset filename.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of stemming."
      },
      {
        "id": 16,
        "question": "[W49-Q16] Why is cross-validation critical when benchmarking lemmatization?",
        "options": [
          "Because single train-test splits crash Python memory.",
          "To force the model to memorize the entire test set.",
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W49-Q17] How does Bag-of-Words handle non-linear decision boundaries in Natural Language Processing (NLP)?",
        "options": [
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "By rejecting non-linear datasets at runtime.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By calculating only the arithmetic mean of targets."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W49-Q18] In multi-class settings, how does TF-IDF generalize binary classification?",
        "options": [
          "By training only on class 0 and ignoring others.",
          "By converting class labels to negative numbers.",
          "By multiplying class labels together.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W49-Q19] What is the primary risk of data leakage when implementing Tokenization?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console.",
          "GPU temperature exceeding safe thresholds."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W49-Q20] In production AI architectures, how is stop words monitored after deployment?",
        "options": [
          "By restarting the server every 10 seconds.",
          "By freezing the model output to a constant value.",
          "By disabling all incoming user requests.",
          "By tracking prediction drift, data distribution shift, latency, and throughput."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  },
  {
    "week": 50,
    "title": "Week 50: Transformers & Self-Attention",
    "topics": "Query, Key, Value vectors, scaled dot-product attention, multi-head attention",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What seminal research paper introduced the Transformer architecture?",
        "options": [
          "'Mastering the Game of Go'",
          "'Deep Residual Learning for Image Recognition'",
          "'BERT: Pre-training of Deep Bidirectional Transformers'",
          "'Attention Is All You Need' (Vaswani et al., 2017)"
        ],
        "correct": "'Attention Is All You Need' (Vaswani et al., 2017)",
        "explanation": "Vaswani et al. introduced the transformer relying solely on self-attention."
      },
      {
        "id": 2,
        "question": "What are the three fundamental projection vectors in Self-Attention?",
        "options": [
          "Weights, Biases, Activations",
          "Query (Q), Key (K), Value (V)",
          "Source, Target, Context",
          "Input, Hidden, Output"
        ],
        "correct": "Query (Q), Key (K), Value (V)",
        "explanation": "Every token embedding is linearly projected into Query, Key, and Value vectors."
      },
      {
        "id": 3,
        "question": "What is the formula for Scaled Dot-Product Attention?",
        "options": [
          "`Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V`",
          "`Attention = Q * K * V`",
          "`Attention = norm(Q - K) * V`",
          "`Attention = sigmoid(Q + K) * V`"
        ],
        "correct": "`Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V`",
        "explanation": "Scores query-key compatibility, scales by 1/sqrt(d_k), applies softmax, and weights values."
      },
      {
        "id": 4,
        "question": "Why is the dot product of Query and Key scaled by `1 / sqrt(d_k)`?",
        "options": [
          "To prevent dot products from growing excessively large, which pushes softmax into regions with vanishing gradients",
          "To double GPU memory bandwidth",
          "To ensure matrices are invertible",
          "To convert values to integers"
        ],
        "correct": "To prevent dot products from growing excessively large, which pushes softmax into regions with vanishing gradients",
        "explanation": "For large d_k, dot products grow large, making softmax extremely sharp with tiny gradients."
      },
      {
        "id": 5,
        "question": "What is Multi-Head Attention?",
        "options": [
          "A recurrent loop across heads",
          "Projecting Q, K, V into multiple representation subspaces to attend to information at different positions jointly",
          "Using multiple loss functions",
          "Running attention on multiple GPUs"
        ],
        "correct": "Projecting Q, K, V into multiple representation subspaces to attend to information at different positions jointly",
        "explanation": "Multiple heads capture diverse syntactic and semantic relationship patterns simultaneously."
      },
      {
        "id": 6,
        "question": "Why do Transformers need Positional Encodings?",
        "options": [
          "To speed up matrix multiplication",
          "To prevent overfitting on short text",
          "Self-attention operations are permutation-equivariant and possess no inherent concept of token order",
          "To compress vocabulary size"
        ],
        "correct": "Self-attention operations are permutation-equivariant and possess no inherent concept of token order",
        "explanation": "Without positional encoding, 'dog bites man' and 'man bites dog' would appear identical to attention."
      },
      {
        "id": 7,
        "question": "How are sinusoidal positional encodings calculated in the original Transformer?",
        "options": [
          "Using timestamp integers",
          "Using sine and cosine functions of varying frequencies across embedding dimensions",
          "Using random Gaussian vectors",
          "Using learned integer lookup tables"
        ],
        "correct": "Using sine and cosine functions of varying frequencies across embedding dimensions",
        "explanation": "Sinusoidal functions allow the model to easily learn relative positions."
      },
      {
        "id": 8,
        "question": "What is a Causal Attention Mask (look-ahead mask) in Transformer decoders?",
        "options": [
          "A vocabulary filter",
          "A mask that sets future token attention weights to -infinity before softmax so tokens cannot attend to subsequent words",
          "A dropout mask on weights",
          "A mask that hides punctuation"
        ],
        "correct": "A mask that sets future token attention weights to -infinity before softmax so tokens cannot attend to subsequent words",
        "explanation": "Causal masking enforces autoregressive generation by preventing information flow from future positions."
      },
      {
        "id": 9,
        "question": "What is the time complexity of standard full Self-Attention with respect to sequence length N?",
        "options": [
          "O(N * d)",
          "O(log N)",
          "O(N^3)",
          "O(N^2 * d)"
        ],
        "correct": "O(N^2 * d)",
        "explanation": "Computing N x N attention pairwise similarity matrix scales quadratically with sequence length."
      },
      {
        "id": 10,
        "question": "What normalization layer is typically used between Transformer blocks?",
        "options": [
          "Layer Normalization (LayerNorm)",
          "Instance Normalization",
          "Group Normalization",
          "Batch Normalization"
        ],
        "correct": "Layer Normalization (LayerNorm)",
        "explanation": "LayerNorm normalizes across feature dimensions independently for each sequence token."
      },
      {
        "id": 11,
        "question": "What is the difference between Post-LN and Pre-LN Transformer architectures?",
        "options": [
          "Pre-LN applies LayerNorm before sub-layers inside the residual stream, providing more stable gradient flow",
          "Pre-LN eliminates activation functions",
          "Post-LN is only for decoders",
          "They produce identical outputs"
        ],
        "correct": "Pre-LN applies LayerNorm before sub-layers inside the residual stream, providing more stable gradient flow",
        "explanation": "Pre-LN stabilizes deep transformers and often removes the need for warm-up learning rate schedules."
      },
      {
        "id": 12,
        "question": "What activation function was introduced in modern Transformers like BERT and GPT instead of standard ReLU?",
        "options": [
          "Linear identity",
          "Step function",
          "Sigmoid",
          "GELU (Gaussian Error Linear Unit)"
        ],
        "correct": "GELU (Gaussian Error Linear Unit)",
        "explanation": "GELU weights inputs by their value rather than hard gating at zero."
      },
      {
        "id": 13,
        "question": "What architecture does BERT utilize?",
        "options": [
          "Recurrent LSTM",
          "Encoder-Only Bidirectional Transformer",
          "Decoder-Only Autoregressive Transformer",
          "Encoder-Decoder Seq2Seq"
        ],
        "correct": "Encoder-Only Bidirectional Transformer",
        "explanation": "BERT uses bidirectional encoder representations to model surrounding context."
      },
      {
        "id": 14,
        "question": "What architecture does GPT utilize?",
        "options": [
          "Decoder-Only Autoregressive Causal Transformer",
          "Bidirectional Encoder-Decoder",
          "Graph Neural Network",
          "Encoder-Only Transformer"
        ],
        "correct": "Decoder-Only Autoregressive Causal Transformer",
        "explanation": "GPT models use causal decoders trained on next-token prediction."
      },
      {
        "id": 15,
        "question": "What architecture did the original 2017 Transformer use for Machine Translation?",
        "options": [
          "Encoder-Decoder (Seq2Seq) Transformer",
          "Decoder-Only",
          "Recurrent CNN",
          "Encoder-Only"
        ],
        "correct": "Encoder-Decoder (Seq2Seq) Transformer",
        "explanation": "The translation model coupled an encoder reading source text with a decoder generating target text."
      },
      {
        "id": 16,
        "question": "What is Cross-Attention in an Encoder-Decoder Transformer?",
        "options": [
          "Attention across consecutive sentences",
          "Element-wise matrix multiplication",
          "Attention where Queries come from the decoder, while Keys and Values come from the encoder output",
          "Attention between two different GPUs"
        ],
        "correct": "Attention where Queries come from the decoder, while Keys and Values come from the encoder output",
        "explanation": "Cross-attention aligns target output tokens with encoded source representation."
      },
      {
        "id": 17,
        "question": "What is KV-Caching in Transformer inference?",
        "options": [
          "Quantizing activations",
          "Saving model weights in RAM",
          "Storing computed Key and Value vectors of past tokens so they do not need to be recomputed at each generation step",
          "Caching web API responses"
        ],
        "correct": "Storing computed Key and Value vectors of past tokens so they do not need to be recomputed at each generation step",
        "explanation": "KV-caching transforms autoregressive generation from O(N^3) to O(N^2) total operations."
      },
      {
        "id": 18,
        "question": "What is FlashAttention?",
        "options": [
          "An FP8 quantization format",
          "An IO-aware exact attention algorithm that minimizes memory reads/writes between GPU HBM and SRAM",
          "A lightweight model for phones",
          "An approximation that drops 50% of tokens"
        ],
        "correct": "An IO-aware exact attention algorithm that minimizes memory reads/writes between GPU HBM and SRAM",
        "explanation": "FlashAttention tiles computation to drastically accelerate attention without mathematical approximation."
      },
      {
        "id": 19,
        "question": "What is Rotary Position Embedding (RoPE)?",
        "options": [
          "Permuting sentence words",
          "A circular buffer in memory",
          "Encoding relative positions by multiplying representations with rotation matrices in complex coordinate space",
          "Rotating input images"
        ],
        "correct": "Encoding relative positions by multiplying representations with rotation matrices in complex coordinate space",
        "explanation": "RoPE naturally captures relative token distance and decays with length."
      },
      {
        "id": 20,
        "question": "What is the Feed-Forward Network (FFN) inside each Transformer block?",
        "options": [
          "A recurrent LSTM cell",
          "Two linear transformations with an activation function (e.g. GELU or SwiGLU) in between: `FFN(x) = W2 * act(W1 * x + b1) + b2`",
          "A softmax classifier",
          "A 2D convolution filter"
        ],
        "correct": "Two linear transformations with an activation function (e.g. GELU or SwiGLU) in between: `FFN(x) = W2 * act(W1 * x + b1) + b2`",
        "explanation": "The FFN processes each token position independently and identically."
      }
    ]
  },
  {
    "week": 51,
    "title": "Week 51: Generative AI & LLMs",
    "topics": "Large language models, prompt engineering, RAG architecture, vector databases",
    "stage": 3,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "What architecture forms the backbone of modern Large Language Models like GPT?",
        "options": [
          "Recurrent LSTM Network",
          "Encoder-Only BERT Transformer",
          "Decoder-Only Autoregressive Transformer",
          "Convolutional ResNet"
        ],
        "correct": "Decoder-Only Autoregressive Transformer",
        "explanation": "Modern generative LLMs use causal masked decoder transformers."
      },
      {
        "id": 2,
        "question": "What does the 'Autoregressive' property of an LLM mean?",
        "options": [
          "The model generates text token-by-token, using previously generated tokens as context for the next",
          "It trains without backpropagation",
          "It requires regression target variables",
          "It can only process audio signals"
        ],
        "correct": "The model generates text token-by-token, using previously generated tokens as context for the next",
        "explanation": "Autoregressive generation predicts P(token_t | token_1, ..., token_{t-1})."
      },
      {
        "id": 3,
        "question": "What does the Temperature parameter control during LLM inference?",
        "options": [
          "The learning rate of the model",
          "The GPU cooling fan speed",
          "The maximum sequence length limit",
          "The randomness/entropy of the softmax probability distribution over vocabulary tokens"
        ],
        "correct": "The randomness/entropy of the softmax probability distribution over vocabulary tokens",
        "explanation": "Lower temperature sharpens probabilities (deterministic); higher temperature flattens them (creative)."
      },
      {
        "id": 4,
        "question": "What happens when temperature is set close to 0 (e.g., 0.01)?",
        "options": [
          "The model outputs completely random noise",
          "Greedy decoding: the model almost always selects the single most probable token",
          "Token generation stops immediately",
          "The model enters an infinite loop"
        ],
        "correct": "Greedy decoding: the model almost always selects the single most probable token",
        "explanation": "Temperature -> 0 approximates argmax selection."
      },
      {
        "id": 5,
        "question": "What is Top-P (Nucleus) Sampling?",
        "options": [
          "Sampling uniformly across the dictionary",
          "Selecting the top P fixed number of words",
          "Sampling from the smallest subset of candidate tokens whose cumulative probability exceeds P",
          "Filtering out non-English tokens"
        ],
        "correct": "Sampling from the smallest subset of candidate tokens whose cumulative probability exceeds P",
        "explanation": "Nucleus sampling dynamically adjusts candidate pool size based on cumulative probability mass P."
      },
      {
        "id": 6,
        "question": "What does RAG stand for in enterprise AI architecture?",
        "options": [
          "Residual Autoencoding Generative",
          "Recursive Attention Gradient",
          "Randomized Association Graph",
          "Retrieval-Augmented Generation"
        ],
        "correct": "Retrieval-Augmented Generation",
        "explanation": "RAG retrieves external factual documents to condition generative LLM prompts."
      },
      {
        "id": 7,
        "question": "Why is RAG used instead of fine-tuning for knowledge-intensive question answering?",
        "options": [
          "Provides verifiable citations, avoids hallucinations, and updates knowledge without expensive retraining",
          "Requires no GPU hardware",
          "Works only with image models",
          "Guarantees 100% token compression"
        ],
        "correct": "Provides verifiable citations, avoids hallucinations, and updates knowledge without expensive retraining",
        "explanation": "RAG grounds answers in current proprietary databases without retraining model weights."
      },
      {
        "id": 8,
        "question": "What is the role of an Embedding Model in vector search and RAG?",
        "options": [
          "Translates Python code to C++",
          "Generates audio waveforms",
          "Converts text passages into dense mathematical vectors that encode semantic meaning",
          "Compresses text into zip files"
        ],
        "correct": "Converts text passages into dense mathematical vectors that encode semantic meaning",
        "explanation": "Embedding vectors allow semantic similarity lookup via cosine distance."
      },
      {
        "id": 9,
        "question": "What vector similarity metric is most commonly used in Vector Databases?",
        "options": [
          "Hamming Distance",
          "Jaccard Index",
          "Cosine Similarity",
          "L-infinity Chebyshev norm"
        ],
        "correct": "Cosine Similarity",
        "explanation": "Cosine similarity measures directional alignment irrespective of vector magnitude."
      },
      {
        "id": 10,
        "question": "What is a Context Window in LLMs?",
        "options": [
          "The maximum number of tokens the model can process simultaneously across prompt and output",
          "The IDE screen layout",
          "The training batch size",
          "The GPU VRAM limit in gigabytes"
        ],
        "correct": "The maximum number of tokens the model can process simultaneously across prompt and output",
        "explanation": "The context window bounds the combined length of input prompt and generated response."
      },
      {
        "id": 11,
        "question": "What is 'Hallucination' in Large Language Models?",
        "options": [
          "Underfitting on training data",
          "A CUDA out-of-memory exception",
          "Generating plausible-sounding but factually false or ungrounded statements with high confidence",
          "A corrupted checkpoint file"
        ],
        "correct": "Generating plausible-sounding but factually false or ungrounded statements with high confidence",
        "explanation": "Hallucination occurs when generative probability produces unverified factual claims."
      },
      {
        "id": 12,
        "question": "What is System Prompting in LLM APIs?",
        "options": [
          "High-priority instructions defining the persona, behavioral rules, constraints, and format of the model",
          "Compiling CUDA drivers",
          "Operating system boot script",
          "Hardware bios command"
        ],
        "correct": "High-priority instructions defining the persona, behavioral rules, constraints, and format of the model",
        "explanation": "System prompts set foundational constraints that govern the interaction."
      },
      {
        "id": 13,
        "question": "What is Few-Shot Prompting?",
        "options": [
          "Providing a few demonstrations of input-output pairs inside the prompt before the target query",
          "Fine-tuning weights on 3 epochs",
          "Training models with small batch sizes",
          "Using an ensemble of 3 models"
        ],
        "correct": "Providing a few demonstrations of input-output pairs inside the prompt before the target query",
        "explanation": "In-context examples guide the LLM's output format and reasoning style without weight updates."
      },
      {
        "id": 14,
        "question": "What is Chain-of-Thought (CoT) Prompting?",
        "options": [
          "Connecting multiple GPUs in series",
          "Linking decision trees together",
          "Chaining API calls in Python",
          "Encouraging the model to generate intermediate reasoning steps before providing the final answer"
        ],
        "correct": "Encouraging the model to generate intermediate reasoning steps before providing the final answer",
        "explanation": "Explicit step-by-step reasoning improves performance on complex multi-step problems."
      },
      {
        "id": 15,
        "question": "What tokenization algorithm is widely used by GPT models?",
        "options": [
          "Word-level white-space splitting",
          "Huffman coding",
          "Character-level ASCII mapping",
          "Byte-Pair Encoding (BPE)"
        ],
        "correct": "Byte-Pair Encoding (BPE)",
        "explanation": "BPE iteratively merges the most frequent pairs of bytes or subwords."
      },
      {
        "id": 16,
        "question": "What does RLHF stand for in aligning foundation LLMs?",
        "options": [
          "Randomized Loss Hyperparameter Function",
          "Residual Linear Hidden Formulation",
          "Recursive Layer High Frequency",
          "Reinforcement Learning from Human Feedback"
        ],
        "correct": "Reinforcement Learning from Human Feedback",
        "explanation": "RLHF trains reward models on human preference comparisons to align LLM helpfulness and safety."
      },
      {
        "id": 17,
        "question": "What is Direct Preference Optimization (DPO)?",
        "options": [
          "A GPU kernel optimizer",
          "A hyperparameter tuning loop",
          "An alignment method that optimizes policy directly on human preferences without a separate reward model",
          "A vector search algorithm"
        ],
        "correct": "An alignment method that optimizes policy directly on human preferences without a separate reward model",
        "explanation": "DPO simplifies alignment by expressing reward implicitly in closed form."
      },
      {
        "id": 18,
        "question": "What is Quantization (e.g., INT8 or INT4) in LLM deployment?",
        "options": [
          "Converting English to binary",
          "Reducing weight precision from 16-bit float to 8-bit or 4-bit integers to reduce memory and speed inference",
          "Increasing parameter count",
          "Deleting layers from the transformer"
        ],
        "correct": "Reducing weight precision from 16-bit float to 8-bit or 4-bit integers to reduce memory and speed inference",
        "explanation": "Quantization shrinks memory footprint drastically, enabling local execution on consumer GPUs."
      },
      {
        "id": 19,
        "question": "What is LoRA (Low-Rank Adaptation) in PEFT?",
        "options": [
          "Quantizing activations to 1-bit",
          "Pruning 90% of model parameters",
          "Training all weights with low learning rates",
          "Freezing pretrained weights and injecting trainable rank-decomposition matrices into attention layers"
        ],
        "correct": "Freezing pretrained weights and injecting trainable rank-decomposition matrices into attention layers",
        "explanation": "LoRA allows efficient fine-tuning by updating < 1% of total parameters."
      },
      {
        "id": 20,
        "question": "Which of the following is a popular open-source Vector Database for RAG pipelines?",
        "options": [
          "Apache Kafka",
          "SQLite3 without extensions",
          "PostgreSQL basic B-Tree",
          "ChromaDB / Pinecone / Milvus / Qdrant"
        ],
        "correct": "ChromaDB / Pinecone / Milvus / Qdrant",
        "explanation": "Specialized vector databases index high-dimensional embeddings with HNSW for fast nearest-neighbor search."
      }
    ]
  },
  {
    "week": 52,
    "title": "Week 52: MLOps & Final Academic Benchmark",
    "topics": "Model deployment with FastAPI, Docker containerization, monitoring, viva exam",
    "stage": 4,
    "total_questions": 20,
    "time_minutes": 25,
    "pass_percentage": 70,
    "questions": [
      {
        "id": 1,
        "question": "[W52-Q1] What is the foundational role of Model deployment with FastAPI in the context of MLOps & Final Academic Benchmark?",
        "options": [
          "It provides rigorous mathematical or algorithmic guarantees for Model deployment with FastAPI.",
          "It is an obsolete concept replaced by random initialization.",
          "It forces memory allocation into unmanaged C pointers causing memory leaks.",
          "It restricts processing strictly to 1D integer arrays."
        ],
        "correct": "It provides rigorous mathematical or algorithmic guarantees for Model deployment with FastAPI.",
        "explanation": "Model deployment with FastAPI establishes the foundational behavior and properties in MLOps & Final Academic Benchmark."
      },
      {
        "id": 2,
        "question": "[W52-Q2] How is Docker containerization typically implemented or configured in MLOps & Final Academic Benchmark?",
        "options": [
          "By disabling all compiler optimizations and GPU acceleration.",
          "By writing manual assembly language instructions.",
          "By setting all parameters to positive infinity.",
          "By applying standard library abstractions with calibrated hyperparameters for Docker containerization."
        ],
        "correct": "By applying standard library abstractions with calibrated hyperparameters for Docker containerization.",
        "explanation": "Standard frameworks provide optimized, modular abstractions for Docker containerization."
      },
      {
        "id": 3,
        "question": "[W52-Q3] What is the asymptotic time or space complexity characteristic of monitoring?",
        "options": [
          "It requires zero time and executes in negative milliseconds.",
          "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
          "It always requires exponential O(2^N) space.",
          "It is non-computable and undecidable."
        ],
        "correct": "It scales polynomial O(N^d) or logarithmic O(log N) depending on dataset dimensions.",
        "explanation": "Algorithmic design in MLOps & Final Academic Benchmark bounds computational footprint for monitoring."
      },
      {
        "id": 4,
        "question": "[W52-Q4] What trade-off arises when increasing the complexity or sensitivity of viva exam?",
        "options": [
          "It removes the need for validation datasets.",
          "It guarantees 100% test accuracy across all unseen distributions.",
          "It causes the loss function to become strictly zero immediately.",
          "It reduces bias but risks increasing variance and overfitting."
        ],
        "correct": "It reduces bias but risks increasing variance and overfitting.",
        "explanation": "Tuning viva exam directly influences the bias-variance trade-off."
      },
      {
        "id": 5,
        "question": "[W52-Q5] Which diagnostic indicator reveals that Model deployment with FastAPI is poorly configured in MLOps & Final Academic Benchmark?",
        "options": [
          "A confusion matrix with non-zero diagonals.",
          "A constant learning rate across epochs.",
          "The presence of positive weights in the model.",
          "High generalization gap between training loss and validation loss."
        ],
        "correct": "High generalization gap between training loss and validation loss.",
        "explanation": "Generalization failure signals sub-optimal configuration of Model deployment with FastAPI."
      },
      {
        "id": 6,
        "question": "[W52-Q6] What mathematical property must Docker containerization satisfy in MLOps & Final Academic Benchmark?",
        "options": [
          "The determinant must be undefined.",
          "All matrix eigenvalues must strictly equal -1.",
          "Continuity, differentiability, or positive semi-definiteness where appropriate.",
          "It must only accept imaginary numbers."
        ],
        "correct": "Continuity, differentiability, or positive semi-definiteness where appropriate.",
        "explanation": "Theoretical convergence of MLOps & Final Academic Benchmark relies on well-behaved mathematical properties of Docker containerization."
      },
      {
        "id": 7,
        "question": "[W52-Q7] How does monitoring affect gradient flow during backpropagation?",
        "options": [
          "It permanently sets all partial derivatives to zero.",
          "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
          "It reverses the direction of gradient descent to ascent.",
          "It multiplies gradients by NaN on every epoch."
        ],
        "correct": "It scales gradients cleanly, preventing severe vanishing or exploding gradients.",
        "explanation": "Proper formulation of monitoring stabilizes gradient propagation."
      },
      {
        "id": 8,
        "question": "[W52-Q8] When working with high-dimensional datasets, how does viva exam mitigate the curse of dimensionality?",
        "options": [
          "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
          "By duplicating duplicate columns 10 times.",
          "By randomly deleting 90% of samples without replacement.",
          "By mapping all features to a single scalar zero."
        ],
        "correct": "By projecting data onto informative lower-dimensional manifolds or regularizing weights.",
        "explanation": "viva exam reduces sparsity and preserves key geometric structures."
      },
      {
        "id": 9,
        "question": "[W52-Q9] In supervised learning pipelines, what preprocessing step is essential before applying Model deployment with FastAPI?",
        "options": [
          "Converting continuous variables to random string tokens.",
          "Sorting the entire dataset in descending order.",
          "Encrypting training labels with SHA-256.",
          "Handling missing values, outlier detection, and appropriate feature scaling."
        ],
        "correct": "Handling missing values, outlier detection, and appropriate feature scaling.",
        "explanation": "Data hygiene and scaling prevent distortions in Model deployment with FastAPI."
      },
      {
        "id": 10,
        "question": "[W52-Q10] What is the effect of applying L2 regularization to Docker containerization in MLOps & Final Academic Benchmark?",
        "options": [
          "Doubles the training set error artificially.",
          "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
          "Eliminates the bias intercept term entirely.",
          "Drives weights strictly to exact mathematical zero for feature selection."
        ],
        "correct": "Shrinks parameter weights smoothly toward zero, penalizing extreme magnitudes.",
        "explanation": "L2 weight decay penalizes large coefficient norms to control model variance."
      },
      {
        "id": 11,
        "question": "[W52-Q11] How is monitoring evaluated on an independent test dataset in MLOps & Final Academic Benchmark?",
        "options": [
          "By counting the number of comments in source code.",
          "By checking how fast the model compiles on CPU.",
          "By inspecting the file size of the saved model.",
          "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type."
        ],
        "correct": "Using objective evaluation metrics like MSE, ROC-AUC, or F1-Score depending on task type.",
        "explanation": "Domain-appropriate quantitative metrics reflect true generalization performance."
      },
      {
        "id": 12,
        "question": "[W52-Q12] What happens when viva exam encounters extreme outliers in training features?",
        "options": [
          "The model automatically deletes the outliers without user intervention.",
          "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
          "The dataset dimensions are halved.",
          "Loss gradients become mathematically zero."
        ],
        "correct": "Outliers can exert disproportionate leverage, pulling parameters and distorting predictions.",
        "explanation": "Unless robust loss functions or scaling are used, outliers skew estimation."
      },
      {
        "id": 13,
        "question": "[W52-Q13] In modern machine learning frameworks, how is Model deployment with FastAPI accelerated on hardware?",
        "options": [
          "By running sequential while-loops on a single CPU thread.",
          "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
          "By converting floating point numbers into Roman numerals.",
          "By storing weights on optical CDs."
        ],
        "correct": "Through vectorized SIMD instructions and parallel CUDA GPU tensor cores.",
        "explanation": "BLAS and CUDA libraries parallelize matrix calculations for Model deployment with FastAPI."
      },
      {
        "id": 14,
        "question": "[W52-Q14] What assumption does Docker containerization typically make regarding feature distributions in MLOps & Final Academic Benchmark?",
        "options": [
          "All features must be negative fractions.",
          "Features are independently distributed or conditionally linearly correlated.",
          "All features must follow a Poisson distribution with lambda = 100.",
          "The dataset must contain exactly 1,000 samples."
        ],
        "correct": "Features are independently distributed or conditionally linearly correlated.",
        "explanation": "Understanding distributional assumptions prevents algorithmic misuse."
      },
      {
        "id": 15,
        "question": "[W52-Q15] What hyperparameter directly governs the behavior of monitoring in MLOps & Final Academic Benchmark?",
        "options": [
          "The monitor screen resolution.",
          "The operating system version number.",
          "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
          "The number of characters in the dataset filename."
        ],
        "correct": "The learning rate, regularization coefficient alpha, or neighborhood parameter K.",
        "explanation": "Hyperparameters calibrate the optimization dynamics and structural capacity of monitoring."
      },
      {
        "id": 16,
        "question": "[W52-Q16] Why is cross-validation critical when benchmarking viva exam?",
        "options": [
          "To artificially double the reported accuracy score.",
          "To obtain an unbiased estimate of generalization across multiple validation splits.",
          "To force the model to memorize the entire test set.",
          "Because single train-test splits crash Python memory."
        ],
        "correct": "To obtain an unbiased estimate of generalization across multiple validation splits.",
        "explanation": "K-fold cross-validation mitigates sampling bias and variance in evaluation."
      },
      {
        "id": 17,
        "question": "[W52-Q17] How does Model deployment with FastAPI handle non-linear decision boundaries in MLOps & Final Academic Benchmark?",
        "options": [
          "By calculating only the arithmetic mean of targets.",
          "By forcing all boundaries to remain strictly linear hyperplanes.",
          "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
          "By rejecting non-linear datasets at runtime."
        ],
        "correct": "Via kernel transformations, polynomial expansions, or multi-layer neural activations.",
        "explanation": "Kernel methods and non-linear activations expand representational capacity."
      },
      {
        "id": 18,
        "question": "[W52-Q18] In multi-class settings, how does Docker containerization generalize binary classification?",
        "options": [
          "By multiplying class labels together.",
          "By converting class labels to negative numbers.",
          "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
          "By training only on class 0 and ignoring others."
        ],
        "correct": "Through One-vs-Rest (OvR), One-vs-One (OvO), or Softmax probability normalization.",
        "explanation": "OvR and Softmax formulate multi-class likelihoods systematically."
      },
      {
        "id": 19,
        "question": "[W52-Q19] What is the primary risk of data leakage when implementing monitoring?",
        "options": [
          "Physical loss of data due to disk drive failure.",
          "GPU temperature exceeding safe thresholds.",
          "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
          "Model weights being printed to the console."
        ],
        "correct": "Information from test or validation sets contaminating training preprocessing, yielding overly optimistic metrics.",
        "explanation": "Data leakage gives false confidence in validation while failing in real-world deployment."
      },
      {
        "id": 20,
        "question": "[W52-Q20] In production AI architectures, how is viva exam monitored after deployment?",
        "options": [
          "By tracking prediction drift, data distribution shift, latency, and throughput.",
          "By freezing the model output to a constant value.",
          "By restarting the server every 10 seconds.",
          "By disabling all incoming user requests."
        ],
        "correct": "By tracking prediction drift, data distribution shift, latency, and throughput.",
        "explanation": "Continuous monitoring detects covariate shift and performance degradation over time."
      }
    ]
  }
];
