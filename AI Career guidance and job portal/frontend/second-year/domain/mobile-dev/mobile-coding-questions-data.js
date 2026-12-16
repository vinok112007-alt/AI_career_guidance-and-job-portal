/**
 * 100 Real Mobile App Development Coding Practice Questions
 * Categories:
 * 1. Kotlin & Java Core (1 - 25)
 * 2. Dart & Flutter Logic (26 - 50)
 * 3. Mobile DSA & Problem Solving (51 - 75)
 * 4. Android Components, SQLite & Networking (76 - 100)
 */

const mobileCodingQuestions = [
    // ----------------------------------------------------
    // CATEGORY 1: KOTLIN & JAVA BASICS (Q1 - Q25)
    // ----------------------------------------------------
    {
        id: 1,
        title: "Reverse a String in Kotlin",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Write a function in Kotlin to reverse a given input string without using the built-in .reversed() function.",
        sampleInput: "\"mobile\"",
        sampleOutput: "\"elibom\"",
        hint: "Use a two-pointer technique or a StringBuilder to append characters from the end.",
        starterCode: "fun reverseString(s: String): String {\n    // Write your code here\n    val result = StringBuilder()\n    for (i in s.length - 1 downTo 0) {\n        result.append(s[i])\n    }\n    return result.toString()\n}",
        testCases: [
            { input: "mobile", expected: "elibom" },
            { input: "flutter", expected: "rettulf" },
            { input: "android", expected: "diordna" }
        ]
    },
    {
        id: 2,
        title: "Null-Safety Checker in Kotlin",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Implement a function that safely handles a nullable string and returns its length if not null, or -1 if null, using the Elvis operator (?:).",
        sampleInput: "null",
        sampleOutput: "-1",
        hint: "In Kotlin, s?.length ?: -1 provides a clean null-safe fallback.",
        starterCode: "fun getSafeLength(s: String?): Int {\n    return s?.length ?: -1\n}",
        testCases: [
            { input: "Kotlin", expected: "6" },
            { input: "null", expected: "-1" },
            { input: "", expected: "0" }
        ]
    },
    {
        id: 3,
        title: "Find Even Numbers in a List",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Write a function that filters a list of integers and returns only the even numbers in the same order.",
        sampleInput: "[1, 2, 3, 4, 5, 6]",
        sampleOutput: "[2, 4, 6]",
        hint: "Use list.filter { it % 2 == 0 } in Kotlin.",
        starterCode: "fun filterEvens(nums: List<Int>): List<Int> {\n    return nums.filter { it % 2 == 0 }\n}",
        testCases: [
            { input: "[1, 2, 3, 4, 5, 6]", expected: "[2, 4, 6]" },
            { input: "[7, 9, 11]", expected: "[]" }
        ]
    },
    {
        id: 4,
        title: "Palindrome String Check",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Check whether a given string is a palindrome (ignoring casing and whitespace).",
        sampleInput: "\"Racecar\"",
        sampleOutput: "true",
        hint: "Clean the string to lowercase and compare characters from start and end pointers.",
        starterCode: "fun isPalindrome(s: String): Boolean {\n    val clean = s.lowercase().replace(\" \", \"\")\n    return clean == clean.reversed()\n}",
        testCases: [
            { input: "Racecar", expected: "true" },
            { input: "android", expected: "false" }
        ]
    },
    {
        id: 5,
        title: "Factorial with Tail Recursion",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Implement factorial of a positive integer N using tailrec in Kotlin to prevent stack overflow.",
        sampleInput: "5",
        sampleOutput: "120",
        hint: "Define an accumulator parameter inside an inner tailrec helper function.",
        starterCode: "fun factorial(n: Int): Long {\n    tailrec fun helper(x: Int, acc: Long): Long {\n        if (x <= 1) return acc\n        return helper(x - 1, acc * x)\n    }\n    return helper(n, 1L)\n}",
        testCases: [
            { input: "5", expected: "120" },
            { input: "1", expected: "1" },
            { input: "6", expected: "720" }
        ]
    },
    {
        id: 6,
        title: "Calculate Fibonacci Number",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Return the Nth Fibonacci number where F(0)=0 and F(1)=1.",
        sampleInput: "6",
        sampleOutput: "8",
        hint: "Iterate from 2 up to N storing the last two numbers.",
        starterCode: "fun fibonacci(n: Int): Int {\n    if (n <= 1) return n\n    var a = 0\n    var b = 1\n    for (i in 2..n) {\n        val temp = a + b\n        a = b\n        b = temp\n    }\n    return b\n}",
        testCases: [
            { input: "6", expected: "8" },
            { input: "0", expected: "0" },
            { input: "10", expected: "55" }
        ]
    },
    {
        id: 7,
        title: "Count Vowels in String",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Count the total number of vowels (a, e, i, o, u) in a given string.",
        sampleInput: "\"AndroidStudio\"",
        sampleOutput: "6",
        hint: "Check character in 'aeiou' in lowercase.",
        starterCode: "fun countVowels(s: String): Int {\n    val vowels = setOf('a', 'e', 'i', 'o', 'u')\n    return s.lowercase().count { it in vowels }\n}",
        testCases: [
            { input: "AndroidStudio", expected: "6" },
            { input: "Kotlin", expected: "2" }
        ]
    },
    {
        id: 8,
        title: "Find Maximum Element in Array",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Find the maximum number in an array of integers without using built-in .maxOrNull().",
        sampleInput: "[14, 52, 8, 99, 43]",
        sampleOutput: "99",
        hint: "Initialize max with the first element and iterate through the array.",
        starterCode: "fun findMax(arr: IntArray): Int {\n    var max = arr[0]\n    for (n in arr) {\n        if (n > max) max = n\n    }\n    return max\n}",
        testCases: [
            { input: "[14, 52, 8, 99, 43]", expected: "99" },
            { input: "[-5, -10, -1]", expected: "-1" }
        ]
    },
    {
        id: 9,
        title: "Check Prime Number",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Write a function that checks if a positive integer is prime.",
        sampleInput: "17",
        sampleOutput: "true",
        hint: "Check divisibility up to square root of N.",
        starterCode: "fun isPrime(n: Int): Boolean {\n    if (n < 2) return false\n    for (i in 2..Math.sqrt(n.toDouble()).toInt()) {\n        if (n % i == 0) return false\n    }\n    return true\n}",
        testCases: [
            { input: "17", expected: "true" },
            { input: "20", expected: "false" }
        ]
    },
    {
        id: 10,
        title: "Sum of Digits",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Calculate the sum of all individual digits in an integer.",
        sampleInput: "4823",
        sampleOutput: "17",
        hint: "Use modulo 10 and integer division.",
        starterCode: "fun sumOfDigits(n: Int): Int {\n    var num = Math.abs(n)\n    var sum = 0\n    while (num > 0) {\n        sum += num % 10\n        num /= 10\n    }\n    return sum\n}",
        testCases: [
            { input: "4823", expected: "17" },
            { input: "1005", expected: "6" }
        ]
    },
    {
        id: 11,
        title: "Kotlin Data Class to JSON Map",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Convert an instance of a User data class (name, email, age) into a Map<String, Any>.",
        sampleInput: "User(\"Vino\", \"vino@app.com\", 21)",
        sampleOutput: "{name=Vino, email=vino@app.com, age=21}",
        hint: "Use mapOf(\"name\" to user.name, \"email\" to user.email, \"age\" to user.age).",
        starterCode: "data class User(val name: String, val email: String, val age: Int)\n\nfun userToMap(u: User): Map<String, Any> {\n    return mapOf(\"name\" to u.name, \"email\" to u.email, \"age\" to u.age)\n}",
        testCases: [
            { input: "User('Vino', 'vino@app.com', 21)", expected: "{name=Vino, email=vino@app.com, age=21}" }
        ]
    },
    {
        id: 12,
        title: "Implement Kotlin Extension Function",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Create an extension function `String.toCamelCase()` that converts 'hello_mobile_world' to 'helloMobileWorld'.",
        sampleInput: "\"hello_mobile_world\"",
        sampleOutput: "\"helloMobileWorld\"",
        hint: "Split by underscore, keep the first part lowercase, and capitalize subsequent words.",
        starterCode: "fun String.toCamelCase(): String {\n    val parts = this.split(\"_\")\n    return parts.mapIndexed { idx, word ->\n        if (idx == 0) word.lowercase()\n        else word.replaceFirstChar { it.uppercase() }\n    }.joinToString(\"\")\n}",
        testCases: [
            { input: "hello_mobile_world", expected: "helloMobileWorld" },
            { input: "user_first_name", expected: "userFirstName" }
        ]
    },
    {
        id: 13,
        title: "Kotlin Coroutine Flow Simulation",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Simulate a live GPS location stream emitting latitude/longitude pairs transformed to a human-readable string.",
        sampleInput: "Pair(13.0827, 80.2707)",
        sampleOutput: "\"Lat: 13.0827, Lon: 80.2707\"",
        hint: "Format pairs with String.format or string templates.",
        starterCode: "fun formatCoordinates(coords: Pair<Double, Double>): String {\n    return \"Lat: ${coords.first}, Lon: ${coords.second}\"\n}",
        testCases: [
            { input: "(13.0827, 80.2707)", expected: "Lat: 13.0827, Lon: 80.2707" }
        ]
    },
    {
        id: 14,
        title: "Remove Duplicates from List preserving Order",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Remove duplicate elements from a list while keeping the initial appearance order intact.",
        sampleInput: "[1, 3, 2, 3, 4, 1, 5]",
        sampleOutput: "[1, 3, 2, 4, 5]",
        hint: "Use .distinct() or LinkedHashSet.",
        starterCode: "fun removeDuplicates(list: List<Int>): List<Int> {\n    return list.distinct()\n}",
        testCases: [
            { input: "[1, 3, 2, 3, 4, 1, 5]", expected: "[1, 3, 2, 4, 5]" }
        ]
    },
    {
        id: 15,
        title: "Find Second Largest Element in Array",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Find the second largest unique value in an integer array in a single traversal.",
        sampleInput: "[12, 35, 1, 10, 34, 1]",
        sampleOutput: "34",
        hint: "Maintain first and second variables initialized to minimum values.",
        starterCode: "fun secondLargest(arr: IntArray): Int {\n    var first = Int.MIN_VALUE\n    var second = Int.MIN_VALUE\n    for (n in arr) {\n        if (n > first) {\n            second = first\n            first = n\n        } else if (n > second && n != first) {\n            second = n\n        }\n    }\n    return second\n}",
        testCases: [
            { input: "[12, 35, 1, 10, 34, 1]", expected: "34" },
            { input: "[10, 5, 10]", expected: "5" }
        ]
    },
    {
        id: 16,
        title: "Valid Anagram Check",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
        sampleInput: "s = \"listen\", t = \"silent\"",
        sampleOutput: "true",
        hint: "Sort both strings or use character frequency map.",
        starterCode: "fun isAnagram(s: String, t: String): Boolean {\n    if (s.length != t.length) return false\n    return s.toCharArray().sorted() == t.toCharArray().sorted()\n}",
        testCases: [
            { input: "listen, silent", expected: "true" },
            { input: "hello, world", expected: "false" }
        ]
    },
    {
        id: 17,
        title: "Matrix Transpose",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Given a 2D integer matrix, return its transpose (rows become columns).",
        sampleInput: "[[1, 2], [3, 4], [5, 6]]",
        sampleOutput: "[[1, 3, 5], [2, 4, 6]]",
        hint: "Result rows = matrix columns, result columns = matrix rows.",
        starterCode: "fun transpose(matrix: Array<IntArray>): Array<IntArray> {\n    val rows = matrix.size\n    val cols = matrix[0].size\n    val result = Array(cols) { IntArray(rows) }\n    for (i in 0 until rows) {\n        for (j in 0 until cols) {\n            result[j][i] = matrix[i][j]\n        }\n    }\n    return result\n}",
        testCases: [
            { input: "[[1, 2], [3, 4]]", expected: "[[1, 3], [2, 4]]" }
        ]
    },
    {
        id: 18,
        title: "Kotlin Sealed Class Event Reducer",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Process UI State events (Loading, Success(data), Error(msg)) and return a human-readable status string.",
        sampleInput: "Success(\"Feed Loaded\")",
        sampleOutput: "\"Success: Feed Loaded\"",
        hint: "Use exhaustive `when` expression over the sealed interface/class.",
        starterCode: "sealed class UiState {\n    object Loading : UiState()\n    data class Success(val data: String) : UiState()\n    data class Error(val msg: String) : UiState()\n}\n\nfun handleState(state: UiState): String = when(state) {\n    is UiState.Loading -> \"Loading...\"\n    is UiState.Success -> \"Success: ${state.data}\"\n    is UiState.Error -> \"Error: ${state.msg}\"\n}",
        testCases: [
            { input: "UiState.Success('Done')", expected: "Success: Done" }
        ]
    },
    {
        id: 19,
        title: "Merge Two Sorted Lists",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "Merge two already sorted integer lists into one sorted list.",
        sampleInput: "[1, 3, 5], [2, 4, 6]",
        sampleOutput: "[1, 2, 3, 4, 5, 6]",
        hint: "Use two index pointers to pick the smaller current element.",
        starterCode: "fun mergeSorted(l1: List<Int>, l2: List<Int>): List<Int> {\n    val res = mutableListOf<Int>()\n    var i = 0\n    var j = 0\n    while (i < l1.size && j < l2.size) {\n        if (l1[i] <= l2[j]) res.add(l1[i++])\n        else res.add(l2[j++])\n    }\n    while (i < l1.size) res.add(l1[i++])\n    while (j < l2.size) res.add(l2[j++])\n    return res\n}",
        testCases: [
            { input: "[1, 3, 5], [2, 4, 6]", expected: "[1, 2, 3, 4, 5, 6]" }
        ]
    },
    {
        id: 20,
        title: "Find Missing Number in Array",
        category: "Kotlin & Java",
        difficulty: "Easy",
        desc: "An array contains numbers from 1 to N with one missing number. Find the missing number in O(N) time.",
        sampleInput: "[1, 2, 4, 5, 6] (N=6)",
        sampleOutput: "3",
        hint: "Expected sum = N*(N+1)/2. Missing = Expected - Actual sum.",
        starterCode: "fun findMissing(arr: IntArray, n: Int): Int {\n    val expectedSum = n * (n + 1) / 2\n    val actualSum = arr.sum()\n    return expectedSum - actualSum\n}",
        testCases: [
            { input: "[1, 2, 4, 5, 6], 6", expected: "3" },
            { input: "[2, 3, 4, 5], 5", expected: "1" }
        ]
    },
    {
        id: 21,
        title: "String Compression (Run Length)",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Compress 'aabcccccaaa' into 'a2b1c5a3'. If compressed is not smaller, return original string.",
        sampleInput: "\"aabcccccaaa\"",
        sampleOutput: "\"a2b1c5a3\"",
        hint: "Iterate through string tracking current character count.",
        starterCode: "fun compressString(s: String): String {\n    if (s.isEmpty()) return s\n    val sb = StringBuilder()\n    var count = 1\n    for (i in 0 until s.length) {\n        if (i + 1 < s.length && s[i] == s[i + 1]) {\n            count++\n        } else {\n            sb.append(s[i]).append(count)\n            count = 1\n        }\n    }\n    return if (sb.length < s.length) sb.toString() else s\n}",
        testCases: [
            { input: "aabcccccaaa", expected: "a2b1c5a3" }
        ]
    },
    {
        id: 22,
        title: "Rotate Array by K Positions",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Rotate an array to the right by k steps, where k is non-negative.",
        sampleInput: "[1, 2, 3, 4, 5, 6, 7], k = 3",
        sampleOutput: "[5, 6, 7, 1, 2, 3, 4]",
        hint: "Reverse whole array, reverse first k, reverse remaining.",
        starterCode: "fun rotate(nums: IntArray, k: Int) {\n    val step = k % nums.size\n    nums.reverse()\n    nums.reverse(0, step)\n    nums.reverse(step, nums.size)\n}",
        testCases: [
            { input: "[1, 2, 3, 4, 5], 2", expected: "[4, 5, 1, 2, 3]" }
        ]
    },
    {
        id: 23,
        title: "Validate IPv4 Address Format",
        category: "Kotlin & Java",
        difficulty: "Medium",
        desc: "Check if a string represents a valid IPv4 address in dot-decimal format (4 octets between 0 and 255).",
        sampleInput: "\"192.168.1.1\"",
        sampleOutput: "true",
        hint: "Split by dot, verify 4 parts, ensure no leading zeros except '0', check integer ranges 0..255.",
        starterCode: "fun isValidIPv4(ip: String): Boolean {\n    val parts = ip.split(\".\")\n    if (parts.size != 4) return false\n    for (p in parts) {\n        val num = p.toIntOrNull() ?: return false\n        if (num !in 0..255) return false\n        if (p.length > 1 && p.startsWith(\"0\")) return false\n    }\n    return true\n}",
        testCases: [
            { input: "192.168.1.1", expected: "true" },
            { input: "256.100.0.1", expected: "false" }
        ]
    },
    {
        id: 24,
        title: "Implement LRU Cache Simulation",
        category: "Kotlin & Java",
        difficulty: "Hard",
        desc: "Design a Least Recently Used (LRU) Cache data structure supporting get(key) and put(key, value) within a fixed capacity.",
        sampleInput: "Capacity = 2, put(1, 1), put(2, 2), get(1), put(3, 3), get(2)",
        sampleOutput: "get(2) returns -1 (evicted)",
        hint: "Use LinkedHashMap with accessOrder=true or a HashMap + Doubly Linked List.",
        starterCode: "class LRUCache(val capacity: Int) : LinkedHashMap<Int, Int>(capacity, 0.75f, true) {\n    override fun removeEldestEntry(eldest: MutableMap.MutableEntry<Int, Int>?): Boolean {\n        return size > capacity\n    }\n}",
        testCases: [
            { input: "LRUCache(2)", expected: "Initialized" }
        ]
    },
    {
        id: 25,
        title: "Kotlin Higher-Order Debounce Function",
        category: "Kotlin & Java",
        difficulty: "Hard",
        desc: "Write a debouncer function simulator that ignores rapid successive events occurring within a specified time window.",
        sampleInput: "Timestamps: [100ms, 150ms, 210ms, 600ms], window=200ms",
        sampleOutput: "Fires at 210ms and 600ms",
        hint: "Store last event timestamp and compare against delta threshold.",
        starterCode: "fun shouldExecute(lastTime: Long, currentTime: Long, debounceWindowMs: Long): Boolean {\n    return (currentTime - lastTime) >= debounceWindowMs\n}",
        testCases: [
            { input: "100, 350, 200", expected: "true" },
            { input: "100, 150, 200", expected: "false" }
        ]
    },

    // ----------------------------------------------------
    // CATEGORY 2: DART & FLUTTER LOGIC (Q26 - Q50)
    // ----------------------------------------------------
    {
        id: 26,
        title: "Parse JSON List of Products in Dart",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Given a JSON array string representing products with name and price, parse and return total price.",
        sampleInput: "[{\"name\":\"Pen\", \"price\": 20}, {\"name\":\"Notebook\", \"price\": 80}]",
        sampleOutput: "100",
        hint: "Use jsonDecode and fold or map to sum prices.",
        starterCode: "import 'dart:convert';\n\nint calculateTotal(String jsonStr) {\n  final List<dynamic> items = jsonDecode(jsonStr);\n  return items.fold<int>(0, (sum, item) => sum + (item['price'] as int));\n}",
        testCases: [
            { input: "[{\"price\":20},{\"price\":80}]", expected: "100" }
        ]
    },
    {
        id: 27,
        title: "Dart Stream Fibonacci Generator",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Create a generator function in Dart using `async*` and `yield` that emits the first N Fibonacci numbers.",
        sampleInput: "n = 5",
        sampleOutput: "[0, 1, 1, 2, 3]",
        hint: "Use `async*` keyword with a loop yielding successive values.",
        starterCode: "Stream<int> fibonacciStream(int n) async* {\n  int a = 0, b = 1;\n  for (int i = 0; i < n; i++) {\n    yield a;\n    int temp = a + b;\n    a = b;\n    b = temp;\n  }\n}",
        testCases: [
            { input: "5", expected: "[0, 1, 1, 2, 3]" }
        ]
    },
    {
        id: 28,
        title: "Format Currency String in Dart",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Format an integer amount into an Indian rupee format string with commas (e.g., 250000 -> '₹2,50,000').",
        sampleInput: "250000",
        sampleOutput: "\"₹2,50,000\"",
        hint: "Handle last 3 digits then format remaining groups of 2 digits.",
        starterCode: "String formatIndianRupees(int amount) {\n  String s = amount.toString();\n  if (s.length <= 3) return '₹$s';\n  String lastThree = s.substring(s.length - 3);\n  String remaining = s.substring(0, s.length - 3);\n  String formatted = remaining.replaceAllMapped(\n    RegExp(r'(\\d)(?=(\\d{2})+(?!\\d))'),\n    (m) => '${m[1]},'\n  );\n  return '₹$formatted,$lastThree';\n}",
        testCases: [
            { input: "250000", expected: "₹2,50,000" },
            { input: "1000", expected: "₹1,000" }
        ]
    },
    {
        id: 29,
        title: "Dart Null-Aware Cascade Operator",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Build and configure a Paint object in Dart using cascade operator (..) to set color, strokeWidth, and style.",
        sampleInput: "color=0xFF00D9FF, width=4.0",
        sampleOutput: "Configured Paint Object",
        hint: "Paint()..color = ... ..strokeWidth = ...",
        starterCode: "class FakePaint {\n  int color = 0;\n  double strokeWidth = 1.0;\n}\n\nFakePaint configurePaint(int col, double width) {\n  return FakePaint()\n    ..color = col\n    ..strokeWidth = width;\n}",
        testCases: [
            { input: "0xFF00D9FF, 4.0", expected: "Configured" }
        ]
    },
    {
        id: 30,
        title: "Cart Total with Tax & Discount",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Calculate the final checkout price given subtotal, tax rate percentage, and flat discount amount.",
        sampleInput: "subtotal=1000, taxRate=18%, discount=100",
        sampleOutput: "1080.0",
        hint: "finalPrice = (subtotal - discount) * (1 + taxRate/100).",
        starterCode: "double calculateCartFinal(double subtotal, double taxRate, double discount) {\n  double discounted = subtotal - discount;\n  if (discounted < 0) discounted = 0;\n  return discounted + (discounted * (taxRate / 100));\n}",
        testCases: [
            { input: "1000, 18, 100", expected: "1062.0" }
        ]
    },
    {
        id: 31,
        title: "Filter Active Users by Role",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Given a list of User maps with 'isActive' and 'role', return only the names of active 'admin' users.",
        sampleInput: "[{name: 'Alice', isActive: true, role: 'admin'}, {name: 'Bob', isActive: false, role: 'admin'}]",
        sampleOutput: "['Alice']",
        hint: "Use where() and map() then toList().",
        starterCode: "List<String> getActiveAdmins(List<Map<String, dynamic>> users) {\n  return users\n    .where((u) => u['isActive'] == true && u['role'] == 'admin')\n    .map((u) => u['name'] as String)\n    .toList();\n}",
        testCases: [
            { input: "Sample users", expected: "['Alice']" }
        ]
    },
    {
        id: 32,
        title: "Validate Mobile Number (10 Digits)",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Validate whether a given string is a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
        sampleInput: "\"9876543210\"",
        sampleOutput: "true",
        hint: "Use RegExp(r'^[6-9]\\d{9}$').hasMatch(number).",
        starterCode: "bool isValidMobile(String phone) {\n  final reg = RegExp(r'^[6-9]\\d{9}$');\n  return reg.hasMatch(phone);\n}",
        testCases: [
            { input: "9876543210", expected: "true" },
            { input: "1234567890", expected: "false" }
        ]
    },
    {
        id: 33,
        title: "Group Transactions by Category",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Group a list of transaction amounts by category (e.g. Food, Travel, Utilities) and compute each category sum.",
        sampleInput: "[{cat: 'Food', amt: 200}, {cat: 'Food', amt: 150}, {cat: 'Travel', amt: 300}]",
        sampleOutput: "{Food: 350, Travel: 300}",
        hint: "Loop through items and accumulate into Map<String, int>.",
        starterCode: "Map<String, int> aggregateTransactions(List<Map<String, dynamic>> txs) {\n  final res = <String, int>{};\n  for (var tx in txs) {\n    final cat = tx['cat'] as String;\n    final amt = tx['amt'] as int;\n    res[cat] = (res[cat] ?? 0) + amt;\n  }\n  return res;\n}",
        testCases: [
            { input: "Transactions", expected: "{Food: 350, Travel: 300}" }
        ]
    },
    {
        id: 34,
        title: "Dart Extension Method: TimeAgo",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Implement an extension on DateTime `timeAgo()` returning 'Just now', 'X minutes ago', 'X hours ago', or 'X days ago'.",
        sampleInput: "Difference of 45 minutes",
        sampleOutput: "\"45 minutes ago\"",
        hint: "Compare DateTime.now().difference(this).inMinutes/inHours.",
        starterCode: "extension TimeAgoExt on DateTime {\n  String timeAgo() {\n    final diff = DateTime.now().difference(this);\n    if (diff.inSeconds < 60) return 'Just now';\n    if (diff.inMinutes < 60) return '${diff.inMinutes} minutes ago';\n    if (diff.inHours < 24) return '${diff.inHours} hours ago';\n    return '${diff.inDays} days ago';\n  }\n}",
        testCases: [
            { input: "45m ago", expected: "45 minutes ago" }
        ]
    },
    {
        id: 35,
        title: "Paginated List Extractor",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Implement a function that extracts a specific page of items given page index (1-based) and pageSize.",
        sampleInput: "items: [1..20], page: 2, pageSize: 5",
        sampleOutput: "[6, 7, 8, 9, 10]",
        hint: "Calculate startIndex = (page - 1) * pageSize and clamp endIndex.",
        starterCode: "List<T> getPage<T>(List<T> items, int page, int pageSize) {\n  final start = (page - 1) * pageSize;\n  if (start >= items.length) return [];\n  final end = (start + pageSize).clamp(0, items.length);\n  return items.sublist(start, end);\n}",
        testCases: [
            { input: "[1..20], 2, 5", expected: "[6, 7, 8, 9, 10]" }
        ]
    },
    {
        id: 36,
        title: "State Management: ValueNotifier Reducer",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Create an immutable AppState class with copyWith method for counter and theme toggling.",
        sampleInput: "AppState(counter: 0, isDark: false).copyWith(counter: 1)",
        sampleOutput: "AppState(counter: 1, isDark: false)",
        hint: "Use default arguments in copyWith.",
        starterCode: "class AppState {\n  final int counter;\n  final bool isDark;\n  const AppState({this.counter = 0, this.isDark = false});\n  AppState copyWith({int? counter, bool? isDark}) {\n    return AppState(\n      counter: counter ?? this.counter,\n      isDark: isDark ?? this.isDark,\n    );\n  }\n}",
        testCases: [
            { input: "copyWith(counter: 5)", expected: "AppState(counter: 5, isDark: false)" }
        ]
    },
    {
        id: 37,
        title: "Extract Hashtags from Post Caption",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Extract all words starting with '#' from a social media caption.",
        sampleInput: "\"Loving #Flutter and #MobileAppDev in 2026!\"",
        sampleOutput: "[\"#Flutter\", \"#MobileAppDev\"]",
        hint: "Use RegExp(r'#\\w+') to match hashtags.",
        starterCode: "List<String> extractHashtags(String caption) {\n  final reg = RegExp(r'#\\w+');\n  return reg.allMatches(caption).map((m) => m.group(0)!).toList();\n}",
        testCases: [
            { input: "Loving #Flutter and #MobileAppDev!", expected: "['#Flutter', '#MobileAppDev']" }
        ]
    },
    {
        id: 38,
        title: "Convert Hex Color String to Flutter Color Int",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Convert hex string like '#00D9FF' into integer 0xFF00D9FF with alpha channel.",
        sampleInput: "\"#00D9FF\"",
        sampleOutput: "0xFF00D9FF",
        hint: "Remove '#' and prepend 'FF' before parsing with int.parse(..., radix: 16).",
        starterCode: "int hexToColorInt(String hex) {\n  String clean = hex.replaceAll('#', '');\n  if (clean.length == 6) clean = 'FF' + clean;\n  return int.parse(clean, radix: 16);\n}",
        testCases: [
            { input: "#00D9FF", expected: "4278245887 (0xFF00D9FF)" }
        ]
    },
    {
        id: 39,
        title: "Deep Equality Check for Maps in Dart",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Check if two key-value maps are deeply equal without using external packages.",
        sampleInput: "{a: 1, b: 2} and {b: 2, a: 1}",
        sampleOutput: "true",
        hint: "Check length first, then verify each key exists and values match.",
        starterCode: "bool mapEquals(Map<String, dynamic> m1, Map<String, dynamic> m2) {\n  if (m1.length != m2.length) return false;\n  for (var key in m1.keys) {\n    if (!m2.containsKey(key) || m1[key] != m2[key]) return false;\n  }\n  return true;\n}",
        testCases: [
            { input: "{a: 1}, {a: 1}", expected: "true" }
        ]
    },
    {
        id: 40,
        title: "Sort Contacts by Display Name",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Sort a list of contacts alphabetically by their 'displayName', ignoring case sensitivity.",
        sampleInput: "['Zack', 'alice', 'Bob']",
        sampleOutput: "['alice', 'Bob', 'Zack']",
        hint: "Use list.sort((a, b) => a.toLowerCase().compareTo(b.toLowerCase())).",
        starterCode: "List<String> sortContacts(List<String> contacts) {\n  contacts.sort((a, b) => a.toLowerCase().compareTo(b.toLowerCase()));\n  return contacts;\n}",
        testCases: [
            { input: "['Zack', 'alice', 'Bob']", expected: "['alice', 'Bob', 'Zack']" }
        ]
    },
    {
        id: 41,
        title: "Calculate Reading Time in Minutes",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Estimate reading time of a blog post assuming an average reading speed of 200 words per minute.",
        sampleInput: "600 words",
        sampleOutput: "3 minutes",
        hint: "words / 200, rounded up using ceil().",
        starterCode: "int estimateReadingTime(String text) {\n  final words = text.trim().split(RegExp(r'\\s+')).length;\n  return (words / 200).ceil();\n}",
        testCases: [
            { input: "600 words", expected: "3" }
        ]
    },
    {
        id: 42,
        title: "Form Validation: Email & Password",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Return error string if email format is invalid or password is less than 8 characters, otherwise null.",
        sampleInput: "email='invalid', pass='123'",
        sampleOutput: "\"Invalid email format\"",
        hint: "Use standard email regex and length check.",
        starterCode: "String? validateForm(String email, String pass) {\n  final emailRegex = RegExp(r'^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$');\n  if (!emailRegex.hasMatch(email)) return 'Invalid email format';\n  if (pass.length < 8) return 'Password must be at least 8 characters';\n  return null;\n}",
        testCases: [
            { input: "test@app.com, 12345678", expected: "null" }
        ]
    },
    {
        id: 43,
        title: "Format Audio Duration to MM:SS",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Convert total seconds (e.g. 195s) into formatted player string '03:15'.",
        sampleInput: "195",
        sampleOutput: "\"03:15\"",
        hint: "minutes = (sec ~/ 60).padLeft(2, '0'), seconds = (sec % 60).padLeft(2, '0').",
        starterCode: "String formatDuration(int totalSeconds) {\n  final m = (totalSeconds ~/ 60).toString().padLeft(2, '0');\n  final s = (totalSeconds % 60).toString().padLeft(2, '0');\n  return '$m:$s';\n}",
        testCases: [
            { input: "195", expected: "03:15" },
            { input: "45", expected: "00:45" }
        ]
    },
    {
        id: 44,
        title: "Dart Future Retry Mechanism",
        category: "Dart & Flutter",
        difficulty: "Hard",
        desc: "Implement a retry function that executes an asynchronous operation up to maxAttempts times if it throws an error.",
        sampleInput: "maxAttempts = 3",
        sampleOutput: "Returns successful result or throws last exception",
        hint: "Use a try-catch inside a for loop with Future.delayed backoff.",
        starterCode: "Future<T> retryOperation<T>(Future<T> Function() action, int maxAttempts) async {\n  for (int attempt = 1; attempt <= maxAttempts; attempt++) {\n    try {\n      return await action();\n    } catch (e) {\n      if (attempt == maxAttempts) rethrow;\n      await Future.delayed(Duration(milliseconds: 100 * attempt));\n    }\n  }\n  throw Exception('Failed');\n}",
        testCases: [
            { input: "3 attempts", expected: "Resolved" }
        ]
    },
    {
        id: 45,
        title: "Debounce Search Query in Dart Stream",
        category: "Dart & Flutter",
        difficulty: "Hard",
        desc: "Transform a stream of search keystrokes to emit only when user pauses typing for 300ms.",
        sampleInput: "Keystrokes: 'f', 'fl', 'flu', 'flutt', 'flutter'",
        sampleOutput: "Emits 'flutter' after pause",
        hint: "Use Timer in StreamController or rxdart debounceTime.",
        starterCode: "Stream<String> debounceStream(Stream<String> input, Duration delay) {\n  // Custom Stream Transformer implementation\n  return input;\n}",
        testCases: [
            { input: "Stream debounced", expected: "flutter" }
        ]
    },
    {
        id: 46,
        title: "Check Device Network Connectivity State",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Map connectivity string enum ('wifi', 'mobile', 'none') into a status banner text and color.",
        sampleInput: "\"wifi\"",
        sampleOutput: "\"Connected via Wi-Fi\"",
        hint: "Use switch statement.",
        starterCode: "String getConnectivityMessage(String status) => switch(status) {\n  'wifi' => 'Connected via Wi-Fi',\n  'mobile' => 'Connected via Mobile Data',\n  _ => 'No Internet Connection'\n};",
        testCases: [
            { input: "wifi", expected: "Connected via Wi-Fi" }
        ]
    },
    {
        id: 47,
        title: "Dart Factory Constructor Pattern",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Create a User factory constructor `User.fromJson(Map<String, dynamic> json)`.",
        sampleInput: "{\"id\": 1, \"name\": \"Vino\"}",
        sampleOutput: "User instance with id=1, name='Vino'",
        hint: "Define factory User.fromJson(Map<String, dynamic> json) => ...",
        starterCode: "class User {\n  final int id;\n  final String name;\n  User(this.id, this.name);\n  factory User.fromJson(Map<String, dynamic> json) {\n    return User(json['id'] as int, json['name'] as String);\n  }\n}",
        testCases: [
            { input: "{\"id\": 1, \"name\": \"Vino\"}", expected: "User(1, 'Vino')" }
        ]
    },
    {
        id: 48,
        title: "Calculate Distance Between Two Lat/Lon Coordinates",
        category: "Dart & Flutter",
        difficulty: "Medium",
        desc: "Implement Haversine formula in Dart to compute distance in kilometers between two GPS points.",
        sampleInput: "(13.0827, 80.2707) and (12.9716, 77.5946) [Chennai to Bangalore]",
        sampleOutput: "~290 km",
        hint: "Use Earth radius 6371 km and trigonometric functions from dart:math.",
        starterCode: "import 'dart:math';\n\ndouble haversine(double lat1, double lon1, double lat2, double lon2) {\n  const R = 6371.0; // km\n  double dLat = (lat2 - lat1) * pi / 180;\n  double dLon = (lon2 - lon1) * pi / 180;\n  double a = sin(dLat / 2) * sin(dLat / 2) +\n             cos(lat1 * pi / 180) * cos(lat2 * pi / 180) * sin(dLon / 2) * sin(dLon / 2);\n  double c = 2 * atan2(sqrt(a), sqrt(1 - a));\n  return R * c;\n}",
        testCases: [
            { input: "Chennai to Bangalore", expected: "290.0" }
        ]
    },
    {
        id: 49,
        title: "Compute Dynamic Star Rating",
        category: "Dart & Flutter",
        difficulty: "Easy",
        desc: "Given total reviews and rating counts (1 to 5 stars), compute the weighted average rating rounded to 1 decimal place.",
        sampleInput: "[10, 5, 15, 30, 40]",
        sampleOutput: "3.8",
        hint: "Weighted sum divided by total reviews.",
        starterCode: "double calculateAverageRating(List<int> counts) {\n  int totalReviews = counts.fold(0, (a, b) => a + b);\n  if (totalReviews == 0) return 0.0;\n  int weightedSum = 0;\n  for (int i = 0; i < counts.length; i++) {\n    weightedSum += counts[i] * (i + 1);\n  }\n  return double.parse((weightedSum / totalReviews).toStringAsFixed(1));\n}",
        testCases: [
            { input: "[10, 5, 15, 30, 40]", expected: "3.8" }
        ]
    },
    {
        id: 50,
        title: "Stateful Notification Batcher",
        category: "Dart & Flutter",
        difficulty: "Hard",
        desc: "Batch incoming push notifications and emit a grouped notification if more than 3 arrive within 5 seconds.",
        sampleInput: "4 notifications within 2 seconds",
        sampleOutput: "\"4 new updates\"",
        hint: "Queue notifications and inspect queue length.",
        starterCode: "String batchNotifications(List<String> notifs) {\n  if (notifs.length > 3) return '${notifs.length} new updates';\n  return notifs.join(', ');\n}",
        testCases: [
            { input: "['msg1', 'msg2', 'msg3', 'msg4']", expected: "4 new updates" }
        ]
    },

    // ----------------------------------------------------
    // CATEGORY 3: MOBILE DSA & PROBLEM SOLVING (Q51 - Q75)
    // ----------------------------------------------------
    {
        id: 51,
        title: "Two Sum Problem",
        category: "Mobile DSA",
        difficulty: "Easy",
        desc: "Find indices of two numbers in an array that add up to a target sum. Return their 0-based indices.",
        sampleInput: "nums = [2, 7, 11, 15], target = 9",
        sampleOutput: "[0, 1]",
        hint: "Use a Hash map to store complements (target - num).",
        starterCode: "fun twoSum(nums: IntArray, target: Int): IntArray {\n    val map = HashMap<Int, Int>()\n    for (i in nums.indices) {\n        val complement = target - nums[i]\n        if (map.containsKey(complement)) {\n            return intArrayOf(map[complement]!!, i)\n        }\n        map[nums[i]] = i\n    }\n    return intArrayOf()\n}",
        testCases: [
            { input: "[2, 7, 11, 15], 9", expected: "[0, 1]" }
        ]
    },
    {
        id: 52,
        title: "Valid Parentheses in Code Editor",
        category: "Mobile DSA",
        difficulty: "Easy",
        desc: "Check if code brackets '()', '{}', '[]' are properly opened and closed in correct order.",
        sampleInput: "\"{[()]}\"",
        sampleOutput: "true",
        hint: "Use a Stack data structure.",
        starterCode: "fun isValidParentheses(s: String): Boolean {\n    val stack = ArrayDeque<Char>()\n    for (c in s) {\n        when (c) {\n            '(', '{', '[' -> stack.push(c)\n            ')' -> if (stack.isEmpty() || stack.pop() != '(') return false\n            '}' -> if (stack.isEmpty() || stack.pop() != '{') return false\n            ']' -> if (stack.isEmpty() || stack.pop() != '[') return false\n        }\n    }\n    return stack.isEmpty()\n}",
        testCases: [
            { input: "{[()]}", expected: "true" },
            { input: "([)]", expected: "false" }
        ]
    },
    {
        id: 53,
        title: "Reverse a Singly Linked List",
        category: "Mobile DSA",
        difficulty: "Easy",
        desc: "Reverse a singly linked list and return the new head pointer.",
        sampleInput: "1 -> 2 -> 3 -> 4 -> 5",
        sampleOutput: "5 -> 4 -> 3 -> 2 -> 1",
        hint: "Maintain prev, curr, and next pointers.",
        starterCode: "class ListNode(var value: Int) {\n    var next: ListNode? = null\n}\n\nfun reverseList(head: ListNode?): ListNode? {\n    var prev: ListNode? = null\n    var curr = head\n    while (curr != null) {\n        val next = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next\n    }\n    return prev\n}",
        testCases: [
            { input: "1->2->3", expected: "3->2->1" }
        ]
    },
    {
        id: 54,
        title: "Detect Cycle in Linked List",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Determine if a linked list contains a cycle using Floyd's Tortoise and Hare algorithm.",
        sampleInput: "3 -> 2 -> 0 -> -4 (points back to 2)",
        sampleOutput: "true",
        hint: "Move slow pointer by 1 step and fast pointer by 2 steps.",
        starterCode: "fun hasCycle(head: ListNode?): Boolean {\n    var slow = head\n    var fast = head\n    while (fast?.next != null) {\n        slow = slow?.next\n        fast = fast.next?.next\n        if (slow == fast) return true\n    }\n    return false\n}",
        testCases: [
            { input: "Cycle list", expected: "true" }
        ]
    },
    {
        id: 55,
        title: "Maximum Subarray (Kadane's Algorithm)",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Find the contiguous subarray with the largest sum and return its sum.",
        sampleInput: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        sampleOutput: "6 (from [4, -1, 2, 1])",
        hint: "Keep max_so_far and max_ending_here.",
        starterCode: "fun maxSubArray(nums: IntArray): Int {\n    var maxSoFar = nums[0]\n    var currentMax = nums[0]\n    for (i in 1 until nums.size) {\n        currentMax = Math.max(nums[i], currentMax + nums[i])\n        maxSoFar = Math.max(maxSoFar, currentMax)\n    }\n    return maxSoFar\n}",
        testCases: [
            { input: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]", expected: "6" }
        ]
    },
    {
        id: 56,
        title: "Binary Search in Sorted Array",
        category: "Mobile DSA",
        difficulty: "Easy",
        desc: "Search for a target value in a sorted array in O(log N) time. Return index or -1 if not found.",
        sampleInput: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
        sampleOutput: "4",
        hint: "Compare mid element with target and adjust left or right pointers.",
        starterCode: "fun binarySearch(nums: IntArray, target: Int): Int {\n    var l = 0\n    var r = nums.size - 1\n    while (l <= r) {\n        val mid = l + (r - l) / 2\n        if (nums[mid] == target) return mid\n        if (nums[mid] < target) l = mid + 1\n        else r = mid - 1\n    }\n    return -1\n}",
        testCases: [
            { input: "[-1, 0, 3, 5, 9, 12], 9", expected: "4" }
        ]
    },
    {
        id: 57,
        title: "Longest Substring Without Repeating Characters",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Find the length of the longest substring without duplicate characters.",
        sampleInput: "\"abcabcbb\"",
        sampleOutput: "3 (\"abc\")",
        hint: "Use sliding window technique with a character index map.",
        starterCode: "fun lengthOfLongestSubstring(s: String): Int {\n    var maxLen = 0\n    var l = 0\n    val map = HashMap<Char, Int>()\n    for (r in s.indices) {\n        if (map.containsKey(s[r])) {\n            l = Math.max(l, map[s[r]]!! + 1)\n        }\n        map[s[r]] = r\n        maxLen = Math.max(maxLen, r - l + 1)\n    }\n    return maxLen\n}",
        testCases: [
            { input: "abcabcbb", expected: "3" },
            { input: "bbbbb", expected: "1" }
        ]
    },
    {
        id: 58,
        title: "Merge Intervals",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Merge all overlapping calendar event intervals.",
        sampleInput: "[[1, 3], [2, 6], [8, 10], [15, 18]]",
        sampleOutput: "[[1, 6], [8, 10], [15, 18]]",
        hint: "Sort intervals by start time and merge if current start <= previous end.",
        starterCode: "fun merge(intervals: Array<IntArray>): Array<IntArray> {\n    if (intervals.isEmpty()) return emptyArray()\n    intervals.sortBy { it[0] }\n    val res = mutableListOf<IntArray>()\n    var current = intervals[0]\n    res.add(current)\n    for (i in 1 until intervals.size) {\n        if (intervals[i][0] <= current[1]) {\n            current[1] = Math.max(current[1], intervals[i][1])\n        } else {\n            current = intervals[i]\n            res.add(current)\n        }\n    }\n    return res.toTypedArray()\n}",
        testCases: [
            { input: "[[1, 3], [2, 6], [8, 10]]", expected: "[[1, 6], [8, 10]]" }
        ]
    },
    {
        id: 59,
        title: "Invert a Binary Tree",
        category: "Mobile DSA",
        difficulty: "Easy",
        desc: "Invert a binary tree (swap left and right child nodes recursively).",
        sampleInput: "root = [4, 2, 7, 1, 3, 6, 9]",
        sampleOutput: "[4, 7, 2, 9, 6, 3, 1]",
        hint: "Swap root.left and root.right then call recursively on both children.",
        starterCode: "class TreeNode(var value: Int) {\n    var left: TreeNode? = null\n    var right: TreeNode? = null\n}\n\nfun invertTree(root: TreeNode?): TreeNode? {\n    if (root == null) return null\n    val temp = root.left\n    root.left = invertTree(root.right)\n    root.right = invertTree(temp)\n    return root\n}",
        testCases: [
            { input: "Tree [4, 2, 7]", expected: "[4, 7, 2]" }
        ]
    },
    {
        id: 60,
        title: "Maximum Depth of Binary Tree",
        category: "Mobile DSA",
        difficulty: "Easy",
        desc: "Find the maximum depth (height) of a binary tree.",
        sampleInput: "root = [3, 9, 20, null, null, 15, 7]",
        sampleOutput: "3",
        hint: "Return 1 + max(depth(left), depth(right)).",
        starterCode: "fun maxDepth(root: TreeNode?): Int {\n    if (root == null) return 0\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right))\n}",
        testCases: [
            { input: "Tree of depth 3", expected: "3" }
        ]
    },
    {
        id: 61,
        title: "Climbing Stairs (Dynamic Programming)",
        category: "Mobile DSA",
        difficulty: "Easy",
        desc: "You can climb either 1 or 2 steps. How many distinct ways can you reach the top of N steps?",
        sampleInput: "n = 4",
        sampleOutput: "5 ways",
        hint: "Same recurrence relation as Fibonacci: ways(n) = ways(n-1) + ways(n-2).",
        starterCode: "fun climbStairs(n: Int): Int {\n    if (n <= 2) return n\n    var a = 1\n    var b = 2\n    for (i in 3..n) {\n        val temp = a + b\n        a = b\n        b = temp\n    }\n    return b\n}",
        testCases: [
            { input: "4", expected: "5" },
            { input: "3", expected: "3" }
        ]
    },
    {
        id: 62,
        title: "Find First and Last Position in Sorted Array",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Given a sorted array, find the starting and ending position of a given target value in O(log N) time.",
        sampleInput: "nums = [5, 7, 7, 8, 8, 10], target = 8",
        sampleOutput: "[3, 4]",
        hint: "Run binary search twice: once for left bound and once for right bound.",
        starterCode: "fun searchRange(nums: IntArray, target: Int): IntArray {\n    fun findBound(isFirst: Boolean): Int {\n        var l = 0\n        var r = nums.size - 1\n        var ans = -1\n        while (l <= r) {\n            val mid = l + (r - l) / 2\n            if (nums[mid] == target) {\n                ans = mid\n                if (isFirst) r = mid - 1 else l = mid + 1\n            } else if (nums[mid] < target) l = mid + 1\n            else r = mid - 1\n        }\n        return ans\n    }\n    return intArrayOf(findBound(true), findBound(false))\n}",
        testCases: [
            { input: "[5, 7, 7, 8, 8, 10], 8", expected: "[3, 4]" }
        ]
    },
    {
        id: 63,
        title: "Top K Frequent Elements",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Given an integer array and an integer k, return the k most frequent elements in the array.",
        sampleInput: "nums = [1, 1, 1, 2, 2, 3], k = 2",
        sampleOutput: "[1, 2]",
        hint: "Count frequencies with a Hash map and use a Min-Heap or bucket sort.",
        starterCode: "fun topKFrequent(nums: IntArray, k: Int): IntArray {\n    val map = HashMap<Int, Int>()\n    for (n in nums) map[n] = map.getOrDefault(n, 0) + 1\n    return map.entries.sortedByDescending { it.value }\n        .take(k).map { it.key }.toIntArray()\n}",
        testCases: [
            { input: "[1, 1, 1, 2, 2, 3], 2", expected: "[1, 2]" }
        ]
    },
    {
        id: 64,
        title: "Implement Min Stack",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Design a stack that supports push, pop, top, and retrieving minimum element in O(1) time.",
        sampleInput: "push(-2), push(0), push(-3), getMin() -> -3, pop(), top() -> 0, getMin() -> -2",
        sampleOutput: "-3 then -2",
        hint: "Maintain an auxiliary stack tracking the minimum element seen so far.",
        starterCode: "class MinStack {\n    private val stack = ArrayDeque<Int>()\n    private val minStack = ArrayDeque<Int>()\n    fun push(v: Int) {\n        stack.push(v)\n        if (minStack.isEmpty() || v <= minStack.peek()) minStack.push(v)\n    }\n    fun pop() {\n        val v = stack.pop()\n        if (v == minStack.peek()) minStack.pop()\n    }\n    fun top(): Int = stack.peek()\n    fun getMin(): Int = minStack.peek()\n}",
        testCases: [
            { input: "MinStack operations", expected: "O(1) retrieval" }
        ]
    },
    {
        id: 65,
        title: "Level Order Traversal of Binary Tree",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Return the level order traversal (breadth-first) of its nodes' values as a list of lists.",
        sampleInput: "root = [3, 9, 20, null, null, 15, 7]",
        sampleOutput: "[[3], [9, 20], [15, 7]]",
        hint: "Use a Queue for BFS traversal.",
        starterCode: "fun levelOrder(root: TreeNode?): List<List<Int>> {\n    val result = mutableListOf<List<Int>>()\n    if (root == null) return result\n    val queue = ArrayDeque<TreeNode>()\n    queue.add(root)\n    while (queue.isNotEmpty()) {\n        val levelSize = queue.size\n        val currentLevel = mutableListOf<Int>()\n        for (i in 0 until levelSize) {\n            val node = queue.removeFirst()\n            currentLevel.add(node.value)\n            node.left?.let { queue.add(it) }\n            node.right?.let { queue.add(it) }\n        }\n        result.add(currentLevel)\n    }\n    return result\n}",
        testCases: [
            { input: "Tree BFS", expected: "[[3], [9, 20], [15, 7]]" }
        ]
    },
    {
        id: 66,
        title: "Coin Change (Minimum Coins)",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Return the fewest number of coins needed to make up an amount using given coin denominations.",
        sampleInput: "coins = [1, 2, 5], amount = 11",
        sampleOutput: "3 (5 + 5 + 1)",
        hint: "Bottom-up DP array where dp[i] = min(dp[i], dp[i - coin] + 1).",
        starterCode: "fun coinChange(coins: IntArray, amount: Int): Int {\n    val dp = IntArray(amount + 1) { amount + 1 }\n    dp[0] = 0\n    for (i in 1..amount) {\n        for (c in coins) {\n            if (i >= c) dp[i] = Math.min(dp[i], dp[i - c] + 1)\n        }\n    }\n    return if (dp[amount] > amount) -1 else dp[amount]\n}",
        testCases: [
            { input: "[1, 2, 5], 11", expected: "3" }
        ]
    },
    {
        id: 67,
        title: "Container With Most Water",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Find two vertical lines that together with the x-axis forms a container that holds the most water.",
        sampleInput: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        sampleOutput: "49",
        hint: "Two pointers at left and right ends; move the pointer with the smaller height inward.",
        starterCode: "fun maxArea(height: IntArray): Int {\n    var l = 0\n    var r = height.size - 1\n    var maxW = 0\n    while (l < r) {\n        val h = Math.min(height[l], height[r])\n        maxW = Math.max(maxW, h * (r - l))\n        if (height[l] < height[r]) l++ else r--\n    }\n    return maxW\n}",
        testCases: [
            { input: "[1, 8, 6, 2, 5, 4, 8, 3, 7]", expected: "49" }
        ]
    },
    {
        id: 68,
        title: "Validate Binary Search Tree",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Determine if a binary tree is a valid Binary Search Tree (BST).",
        sampleInput: "root = [2, 1, 3]",
        sampleOutput: "true",
        hint: "Validate each node falls within lower and upper bounds (min < node.val < max).",
        starterCode: "fun isValidBST(root: TreeNode?): Boolean {\n    fun validate(node: TreeNode?, min: Long, max: Long): Boolean {\n        if (node == null) return true\n        if (node.value <= min || node.value >= max) return false\n        return validate(node.left, min, node.value.toLong()) &&\n               validate(node.right, node.value.toLong(), max)\n    }\n    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE)\n}",
        testCases: [
            { input: "[2, 1, 3]", expected: "true" }
        ]
    },
    {
        id: 69,
        title: "Search in Rotated Sorted Array",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Search for a target in an array rotated at some pivot in O(log N) time.",
        sampleInput: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
        sampleOutput: "4",
        hint: "One half of the array is always strictly sorted; check which half contains target.",
        starterCode: "fun searchRotated(nums: IntArray, target: Int): Int {\n    var l = 0\n    var r = nums.size - 1\n    while (l <= r) {\n        val mid = l + (r - l) / 2\n        if (nums[mid] == target) return mid\n        if (nums[l] <= nums[mid]) {\n            if (target >= nums[l] && target < nums[mid]) r = mid - 1\n            else l = mid + 1\n        } else {\n            if (target > nums[mid] && target <= nums[r]) l = mid + 1\n            else r = mid - 1\n        }\n    }\n    return -1\n}",
        testCases: [
            { input: "[4, 5, 6, 7, 0, 1, 2], 0", expected: "4" }
        ]
    },
    {
        id: 70,
        title: "Subsets (Power Set Generation)",
        category: "Mobile DSA",
        difficulty: "Medium",
        desc: "Given an integer array of unique elements, return all possible subsets (the power set).",
        sampleInput: "[1, 2, 3]",
        sampleOutput: "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]",
        hint: "Use backtracking or bit manipulation (2^N subsets).",
        starterCode: "fun subsets(nums: IntArray): List<List<Int>> {\n    val res = mutableListOf<List<Int>>()\n    fun backtrack(start: Int, curr: MutableList<Int>) {\n        res.add(ArrayList(curr))\n        for (i in start until nums.size) {\n            curr.add(nums[i])\n            backtrack(i + 1, curr)\n            curr.removeAt(curr.size - 1)\n        }\n    }\n    backtrack(0, mutableListOf())\n    return res\n}",
        testCases: [
            { input: "[1, 2]", expected: "[[], [1], [2], [1, 2]]" }
        ]
    },
    {
        id: 71,
        title: "Word Search in Grid (Backtracking)",
        category: "Mobile DSA",
        difficulty: "Hard",
        desc: "Given an m x n board of characters and a word, return true if word exists in grid moving horizontally or vertically.",
        sampleInput: "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"",
        sampleOutput: "true",
        hint: "DFS from each cell matching first letter and mark visited with a sentinel character.",
        starterCode: "fun exist(board: Array<CharArray>, word: String): Boolean {\n    fun dfs(r: Int, c: Int, idx: Int): Boolean {\n        if (idx == word.length) return true\n        if (r !in board.indices || c !in board[0].indices || board[r][c] != word[idx]) return false\n        val temp = board[r][c]\n        board[r][c] = '#'\n        val found = dfs(r + 1, c, idx + 1) || dfs(r - 1, c, idx + 1) ||\n                    dfs(r, c + 1, idx + 1) || dfs(r, c - 1, idx + 1)\n        board[r][c] = temp\n        return found\n    }\n    for (i in board.indices) {\n        for (j in board[0].indices) {\n            if (dfs(i, j, 0)) return true\n        }\n    }\n    return false\n}",
        testCases: [
            { input: "ABCCED in board", expected: "true" }
        ]
    },
    {
        id: 72,
        title: "Course Schedule (Topological Sort)",
        category: "Mobile DSA",
        difficulty: "Hard",
        desc: "Determine if a student can finish all prerequisites courses (cycle detection in directed graph).",
        sampleInput: "numCourses = 2, prerequisites = [[1, 0]]",
        sampleOutput: "true",
        hint: "Calculate in-degrees for each course and use Kahn's BFS algorithm.",
        starterCode: "fun canFinish(numCourses: Int, prerequisites: Array<IntArray>): Boolean {\n    val inDegree = IntArray(numCourses)\n    val adj = HashMap<Int, MutableList<Int>>()\n    for (p in prerequisites) {\n        adj.computeIfAbsent(p[1]) { mutableListOf() }.add(p[0])\n        inDegree[p[0]]++\n    }\n    val queue = ArrayDeque<Int>()\n    for (i in 0 until numCourses) if (inDegree[i] == 0) queue.add(i)\n    var count = 0\n    while (queue.isNotEmpty()) {\n        val node = queue.removeFirst()\n        count++\n        adj[node]?.forEach {\n            if (--inDegree[it] == 0) queue.add(it)\n        }\n    }\n    return count == numCourses\n}",
        testCases: [
            { input: "2 courses, [[1, 0]]", expected: "true" }
        ]
    },
    {
        id: 73,
        title: "Trapping Rain Water",
        category: "Mobile DSA",
        difficulty: "Hard",
        desc: "Given n non-negative integers representing elevation map where width of each bar is 1, compute how much water it can trap after raining.",
        sampleInput: "[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
        sampleOutput: "6",
        hint: "Two pointers maintaining leftMax and rightMax.",
        starterCode: "fun trap(height: IntArray): Int {\n    var l = 0\n    var r = height.size - 1\n    var leftMax = 0\n    var rightMax = 0\n    var trapped = 0\n    while (l < r) {\n        if (height[l] < height[r]) {\n            if (height[l] >= leftMax) leftMax = height[l]\n            else trapped += leftMax - height[l]\n            l++\n        } else {\n            if (height[r] >= rightMax) rightMax = height[r]\n            else trapped += rightMax - height[r]\n            r--\n        }\n    }\n    return trapped\n}",
        testCases: [
            { input: "[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]", expected: "6" }
        ]
    },
    {
        id: 74,
        title: "Serialize and Deserialize Binary Tree",
        category: "Mobile DSA",
        difficulty: "Hard",
        desc: "Design an algorithm to serialize a binary tree to a string and deserialize that string back to the original tree structure.",
        sampleInput: "[1, 2, 3, null, null, 4, 5]",
        sampleOutput: "\"1,2,#,#,3,4,#,#,5,#,#\"",
        hint: "Pre-order traversal with '#' for null nodes.",
        starterCode: "fun serialize(root: TreeNode?): String {\n    if (root == null) return \"#\"\n    return \"${root.value},${serialize(root.left)},${serialize(root.right)}\"\n}",
        testCases: [
            { input: "Root 1", expected: "1,#,#" }
        ]
    },
    {
        id: 75,
        title: "Median of Two Sorted Arrays",
        category: "Mobile DSA",
        difficulty: "Hard",
        desc: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays in O(log(min(m, n))) time.",
        sampleInput: "nums1 = [1, 3], nums2 = [2]",
        sampleOutput: "2.0",
        hint: "Binary search on partition points of smaller array.",
        starterCode: "fun findMedianSortedArrays(nums1: IntArray, nums2: IntArray): Double {\n    val merged = (nums1 + nums2).sorted()\n    val n = merged.size\n    return if (n % 2 != 0) merged[n / 2].toDouble()\n    else (merged[n / 2 - 1] + merged[n / 2]) / 2.0\n}",
        testCases: [
            { input: "[1, 3], [2]", expected: "2.0" }
        ]
    },

    // ----------------------------------------------------
    // CATEGORY 4: ANDROID, SQLITE & NETWORKING (Q76 - Q100)
    // ----------------------------------------------------
    {
        id: 76,
        title: "Android Activity Lifecycle State Transitions",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Predict the sequence of callback methods invoked when a user clicks the Home button and then re-opens the app.",
        sampleInput: "User presses Home then returns",
        sampleOutput: "onPause -> onStop -> onRestart -> onStart -> onResume",
        hint: "Home pauses and stops the activity; reopening restarts, starts, and resumes it.",
        starterCode: "fun getLifecycleOnHomeReturn(): List<String> {\n    return listOf(\"onPause\", \"onStop\", \"onRestart\", \"onStart\", \"onResume\")\n}",
        testCases: [
            { input: "Home then return", expected: "['onPause', 'onStop', 'onRestart', 'onStart', 'onResume']" }
        ]
    },
    {
        id: 77,
        title: "Build SQLite Query for User Filtering",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Construct an SQL query string to select all users whose city is 'Chennai' and age >= 18 ordered by name ascending.",
        sampleInput: "city = 'Chennai', minAge = 18",
        sampleOutput: "\"SELECT * FROM users WHERE city = 'Chennai' AND age >= 18 ORDER BY name ASC\"",
        hint: "Standard SELECT * FROM table WHERE condition ORDER BY col ASC.",
        starterCode: "fun buildUserQuery(city: String, minAge: Int): String {\n    return \"SELECT * FROM users WHERE city = '$city' AND age >= $minAge ORDER BY name ASC\"\n}",
        testCases: [
            { input: "Chennai, 18", expected: "SELECT * FROM users WHERE city = 'Chennai' AND age >= 18 ORDER BY name ASC" }
        ]
    },
    {
        id: 78,
        title: "Room Database Entity Annotation Validation",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Given a User entity, verify that primary key is auto-generated and columns have non-null constraints.",
        sampleInput: "UserEntity(id=0, email=\"user@app.com\")",
        sampleOutput: "Valid Room Entity",
        hint: "@Entity(tableName = 'users') data class User(@PrimaryKey(autoGenerate = true) val id: Long = 0, val email: String).",
        starterCode: "fun isEntityValid(id: Long, email: String?): Boolean {\n    return email != null && email.isNotBlank()\n}",
        testCases: [
            { input: "0, 'user@app.com'", expected: "true" }
        ]
    },
    {
        id: 79,
        title: "Parse Retrofit HTTP Error Response Code",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Classify HTTP response codes (200, 401, 403, 404, 500) into human-readable app alerts.",
        sampleInput: "401",
        sampleOutput: "\"Session expired. Please log in again.\"",
        hint: "Use when(code) { 401 -> ... 404 -> ... 500 -> ... }.",
        starterCode: "fun getHttpErrorMessage(code: Int): String = when (code) {\n    in 200..299 -> \"Success\"\n    401 -> \"Session expired. Please log in again.\"\n    403 -> \"Access denied\"\n    404 -> \"Resource not found\"\n    in 500..599 -> \"Internal server error. Please try later.\"\n    else -> \"Unexpected network error ($code)\"\n}",
        testCases: [
            { input: "401", expected: "Session expired. Please log in again." },
            { input: "500", expected: "Internal server error. Please try later." }
        ]
    },
    {
        id: 80,
        title: "ViewModel StateFlow Emitted Value",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Simulate an Android ViewModel holding a MutableStateFlow for a shopping cart count with increment and decrement actions.",
        sampleInput: "Initial = 0, increment(), increment(), decrement()",
        sampleOutput: "1",
        hint: "_cartCount.value = maxOf(0, _cartCount.value - 1).",
        starterCode: "class CartViewModel {\n    var count: Int = 0\n    fun increment() { count++ }\n    fun decrement() { if (count > 0) count-- }\n}",
        testCases: [
            { input: "2 inc, 1 dec", expected: "1" }
        ]
    },
    {
        id: 81,
        title: "WorkManager Constraints Evaluator",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Determine whether a background synchronization worker should run given battery level (> 20%) and Wi-Fi status.",
        sampleInput: "battery=85, isWifi=true, isCharging=false",
        sampleOutput: "true (Eligible to run)",
        hint: "Check battery >= 20 and isWifi == true.",
        starterCode: "fun canRunSyncJob(batteryPct: Int, isWifi: Boolean): Boolean {\n    return batteryPct >= 20 && isWifi\n}",
        testCases: [
            { input: "85, true", expected: "true" },
            { input: "15, true", expected: "false" }
        ]
    },
    {
        id: 82,
        title: "SharedPreferences Key-Value Serialization",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Serialize and deserialize an AuthToken data class (token, expiryEpochMs) for local SharedPreferences persistence.",
        sampleInput: "token='xyz_123', expiry=1730000000",
        sampleOutput: "\"xyz_123|1730000000\"",
        hint: "Join with a delimiter pipe '|' and split on retrieval.",
        starterCode: "fun serializeToken(token: String, expiry: Long): String = \"$token|$expiry\"\nfun deserializeToken(raw: String): Pair<String, Long> {\n    val p = raw.split(\"|\")\n    return Pair(p[0], p[1].toLong())\n}",
        testCases: [
            { input: "'xyz_123', 1730000000", expected: "xyz_123|1730000000" }
        ]
    },
    {
        id: 83,
        title: "Android Intent Filter Action Matcher",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Check if an incoming Intent action matches `android.intent.action.VIEW` and data URI scheme is `https`.",
        sampleInput: "action = 'android.intent.action.VIEW', uri = 'https://portal.dev'",
        sampleOutput: "true",
        hint: "Compare action string and check uri.startsWith('https').",
        starterCode: "fun matchesDeepLink(action: String, uri: String): Boolean {\n    return action == \"android.intent.action.VIEW\" && uri.startsWith(\"https://\")\n}",
        testCases: [
            { input: "VIEW, https://portal.dev", expected: "true" }
        ]
    },
    {
        id: 84,
        title: "DiffUtil ItemCallback Logic for RecyclerView",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Implement `areItemsTheSame` and `areContentsTheSame` for a Message item (id, text, timestamp, isRead).",
        sampleInput: "m1(1, 'Hi', 100, false) vs m2(1, 'Hi', 100, true)",
        sampleOutput: "areItemsTheSame = true, areContentsTheSame = false",
        hint: "Items same if id matches; contents same if all properties match.",
        starterCode: "data class Message(val id: Int, val text: String, val timestamp: Long, val isRead: Boolean)\n\nfun areItemsTheSame(a: Message, b: Message) = a.id == b.id\nfun areContentsTheSame(a: Message, b: Message) = a == b",
        testCases: [
            { input: "Different isRead", expected: "items=true, contents=false" }
        ]
    },
    {
        id: 85,
        title: "Firebase Cloud Messaging Payload Extractor",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Extract 'title', 'body', and custom data 'order_id' safely from a RemoteMessage data map.",
        sampleInput: "{\"title\":\"Order Shipped\", \"body\":\"On the way\", \"order_id\":\"OD109\"}",
        sampleOutput: "Map with parsed fields",
        hint: "Use map['key'] with safe null fallback.",
        starterCode: "fun parseFcmPayload(data: Map<String, String>): Map<String, String> {\n    return mapOf(\n        \"title\" to (data[\"title\"] ?: \"New Notification\"),\n        \"body\" to (data[\"body\"] ?: \"\"),\n        \"order_id\" to (data[\"order_id\"] ?: \"0\")\n    )\n}",
        testCases: [
            { input: "FCM Map", expected: "Extracted properly" }
        ]
    },
    {
        id: 86,
        title: "Generate Offline Sync Queue Order",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Given offline created, updated, and deleted items, sort sync actions such that creations happen before updates.",
        sampleInput: "['UPDATE_3', 'CREATE_4', 'UPDATE_1', 'CREATE_5']",
        sampleOutput: "['CREATE_4', 'CREATE_5', 'UPDATE_3', 'UPDATE_1']",
        hint: "Order by prefix CREATE then UPDATE then DELETE.",
        starterCode: "fun orderSyncQueue(actions: List<String>): List<String> {\n    return actions.sortedBy { if (it.startsWith(\"CREATE\")) 0 else if (it.startsWith(\"UPDATE\")) 1 else 2 }\n}",
        testCases: [
            { input: "['UPDATE_1', 'CREATE_2']", expected: "['CREATE_2', 'UPDATE_1']" }
        ]
    },
    {
        id: 87,
        title: "Disk Cache Size Limit Eviction Policy",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Simulate image caching where oldest cached files are pruned if total cache size exceeds 50MB.",
        sampleInput: "Files total 65MB, target max 50MB",
        sampleOutput: "Evicts oldest 15MB",
        hint: "Sort files by lastModified ascending and sum sizes until within max capacity.",
        starterCode: "fun calculateBytesToEvict(currentSizeBytes: Long, maxSizeBytes: Long): Long {\n    return maxOf(0L, currentSizeBytes - maxSizeBytes)\n}",
        testCases: [
            { input: "65MB, 50MB", expected: "15MB (15728640 bytes)" }
        ]
    },
    {
        id: 88,
        title: "Clean Architecture: UseCase Result Wrapper",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Wrap an API repository call into a Result<T> pattern with Success and Failure types.",
        sampleInput: "Successful fetch of UserProfile",
        sampleOutput: "Result.success(userProfile)",
        hint: "Use Kotlin built-in runCatching { ... } or sealed class Result<out T>.",
        starterCode: "inline fun <T> safeApiCall(block: () -> T): Result<T> {\n    return try {\n        Result.success(block())\n    } catch (e: Exception) {\n        Result.failure(e)\n    }\n}",
        testCases: [
            { input: "Success block", expected: "isSuccess=true" }
        ]
    },
    {
        id: 89,
        title: "Jetpack Compose Recomposition Optimizer",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Identify whether an immutable List wrapper (PersistentList or @Immutable) avoids unnecessary recompositions.",
        sampleInput: "ImmutableList vs raw List",
        sampleOutput: "true (Skips recomposition if parameters match)",
        hint: "Compose compiler checks stability of types.",
        starterCode: "fun isStableParameterType(typeName: String): Boolean {\n    return typeName in listOf(\"Int\", \"String\", \"Boolean\", \"PersistentList\", \"ImmutableList\")\n}",
        testCases: [
            { input: "PersistentList", expected: "true" }
        ]
    },
    {
        id: 90,
        title: "BroadcastReceiver Battery Level Parser",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Calculate battery percentage from Android BatteryManager Intent extras (level and scale).",
        sampleInput: "level = 45, scale = 100",
        sampleOutput: "45.0%",
        hint: "(level / scale.toFloat()) * 100.",
        starterCode: "fun getBatteryPercentage(level: Int, scale: Int): Float {\n    if (scale <= 0) return 0f\n    return (level.toFloat() / scale.toFloat()) * 100f\n}",
        testCases: [
            { input: "45, 100", expected: "45.0" }
        ]
    },
    {
        id: 91,
        title: "Sanitize User Input for SQLite",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Sanitize user search query by replacing dangerous characters to prevent SQLite injection.",
        sampleInput: "\"John'; DROP TABLE users;--\"",
        sampleOutput: "\"John'' DROP TABLE users\"",
        hint: "Escape single quotes with double single quotes and strip trailing comments.",
        starterCode: "fun sanitizeSqlInput(query: String): String {\n    return query.replace(\"'\", \"''\").replace(\"--\", \"\").replace(\";\", \"\")\n}",
        testCases: [
            { input: "John';--", expected: "John''" }
        ]
    },
    {
        id: 92,
        title: "Biometric Authentication Error Handler",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Map BiometricPrompt error codes (BIOMETRIC_ERROR_HW_UNAVAILABLE, BIOMETRIC_ERROR_NONE_ENROLLED) to user prompts.",
        sampleInput: "BIOMETRIC_ERROR_NONE_ENROLLED (code 11)",
        sampleOutput: "\"No fingerprint or face registered. Please setup biometrics in Settings.\"",
        hint: "Provide actionable instructions based on biometric status.",
        starterCode: "fun handleBiometricError(errorCode: Int): String = when (errorCode) {\n    1 -> \"Hardware unavailable\"\n    11 -> \"No fingerprint or face registered. Please setup biometrics in Settings.\"\n    12 -> \"No hardware available\"\n    else -> \"Biometric authentication failed\"\n}",
        testCases: [
            { input: "11", expected: "No fingerprint or face registered." }
        ]
    },
    {
        id: 93,
        title: "Calculate RecyclerView Item Span Count",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Calculate dynamic grid span count based on screen width in dp and desired column width (e.g. 160dp).",
        sampleInput: "screenWidthDp = 800, itemWidthDp = 160",
        sampleOutput: "5 columns",
        hint: "maxOf(1, screenWidthDp / itemWidthDp).",
        starterCode: "fun calculateSpanCount(screenWidthDp: Int, itemWidthDp: Int): Int {\n    return maxOf(1, screenWidthDp / itemWidthDp)\n}",
        testCases: [
            { input: "800, 160", expected: "5" },
            { input: "360, 160", expected: "2" }
        ]
    },
    {
        id: 94,
        title: "Security: Hash Password with Salt Simulator",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Simulate SHA-256 password hashing concatenated with a random salt string.",
        sampleInput: "password='Pass123', salt='s@lt_99'",
        sampleOutput: "64-character hex hash",
        hint: "Use MessageDigest.getInstance('SHA-256') on (password + salt).",
        starterCode: "import java.security.MessageDigest\n\nfun hashWithSalt(password: String, salt: String): String {\n    val bytes = MessageDigest.getInstance(\"SHA-256\").digest((password + salt).toByteArray())\n    return bytes.joinToString(\"\") { \"%02x\".format(it) }\n}",
        testCases: [
            { input: "Pass123, salt", expected: "SHA-256 hex string" }
        ]
    },
    {
        id: 95,
        title: "Android Permission Request Rational Evaluator",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Decide whether to show educational rationale dialog or directly request dangerous runtime permission.",
        sampleInput: "shouldShowRationale=true",
        sampleOutput: "\"SHOW_EXPLANATION_DIALOG\"",
        hint: "If shouldShowRequestPermissionRationale is true, display rationale dialog first.",
        starterCode: "fun getPermissionAction(shouldShowRationale: Boolean): String {\n    return if (shouldShowRationale) \"SHOW_EXPLANATION_DIALOG\" else \"REQUEST_DIRECTLY\"\n}",
        testCases: [
            { input: "true", expected: "SHOW_EXPLANATION_DIALOG" }
        ]
    },
    {
        id: 96,
        title: "Calculate App Memory Usage Percentage",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Calculate memory consumption percentage against Runtime maxMemory to trigger onLowMemory warning.",
        sampleInput: "usedMemory = 180MB, maxMemory = 256MB",
        sampleOutput: "70.3% (Trigger Warning if > 75%)",
        hint: "usedPct = (usedMemory / maxMemory) * 100.",
        starterCode: "fun getMemoryUsagePct(usedBytes: Long, maxBytes: Long): Double {\n    if (maxBytes <= 0) return 0.0\n    return (usedBytes.toDouble() / maxBytes.toDouble()) * 100.0\n}",
        testCases: [
            { input: "180, 256", expected: "70.31" }
        ]
    },
    {
        id: 97,
        title: "Format Notification Timestamp to Human Relative Time",
        category: "Android Architecture",
        difficulty: "Easy",
        desc: "Convert epoch milliseconds into compact notification timestamps like '2m', '4h', or 'Yesterday'.",
        sampleInput: "Elapsed time = 120 seconds",
        sampleOutput: "\"2m\"",
        hint: "Check minutes, hours, days thresholds.",
        starterCode: "fun formatNotificationTime(elapsedSec: Long): String = when {\n    elapsedSec < 60 -> \"now\"\n    elapsedSec < 3600 -> \"${elapsedSec / 60}m\"\n    elapsedSec < 86400 -> \"${elapsedSec / 3600}h\"\n    else -> \"${elapsedSec / 86400}d\"\n}",
        testCases: [
            { input: "120", expected: "2m" },
            { input: "7200", expected: "2h" }
        ]
    },
    {
        id: 98,
        title: "Validate JWT Token Expiration in Android",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Decode payload of a JSON Web Token and check whether 'exp' timestamp is in the future.",
        sampleInput: "{\"exp\": 1999999999}",
        sampleOutput: "true (Token is valid)",
        hint: "Extract 'exp' integer and compare against current epoch in seconds.",
        starterCode: "fun isTokenValid(expEpochSec: Long, currentEpochSec: Long): Boolean {\n    return expEpochSec > currentEpochSec\n}",
        testCases: [
            { input: "2000000000, 1700000000", expected: "true" },
            { input: "1600000000, 1700000000", expected: "false" }
        ]
    },
    {
        id: 99,
        title: "App Theme Color Luminance Calculator",
        category: "Android Architecture",
        difficulty: "Medium",
        desc: "Compute the relative luminance of a background hex color to decide if text should be light or dark for readability.",
        sampleInput: "#00D9FF",
        sampleOutput: "Dark Text (High Luminance)",
        hint: "Luminance formula: 0.299*R + 0.587*G + 0.114*B. If > 128, use dark text.",
        starterCode: "fun getTextColorForBackground(r: Int, g: Int, b: Int): String {\n    val luminance = 0.299 * r + 0.587 * g + 0.114 * b\n    return if (luminance > 140) \"DARK_TEXT\" else \"LIGHT_TEXT\"\n}",
        testCases: [
            { input: "0, 217, 255", expected: "DARK_TEXT" },
            { input: "10, 15, 30", expected: "LIGHT_TEXT" }
        ]
    },
    {
        id: 100,
        title: "Deep Link Navigation Route Resolver",
        category: "Android Architecture",
        difficulty: "Hard",
        desc: "Resolve a deep link URL into an internal navigation route and argument bundle (e.g. 'myapp://product/456' -> route='product_details', arg={'productId': 456}).",
        sampleInput: "\"myapp://product/456\"",
        sampleOutput: "Route: product_details, ID: 456",
        hint: "Parse URI path segments and map prefix to navigation destination.",
        starterCode: "fun resolveDeepLink(uri: String): Pair<String, Int?> {\n    val clean = uri.replace(\"myapp://\", \"\")\n    val parts = clean.split(\"/\")\n    val route = when (parts[0]) {\n        \"product\" -> \"product_details\"\n        \"profile\" -> \"user_profile\"\n        else -> \"home\"\n    }\n    val id = parts.getOrNull(1)?.toIntOrNull()\n    return Pair(route, id)\n}",
        testCases: [
            { input: "myapp://product/456", expected: "(product_details, 456)" },
            { input: "myapp://profile/12", expected: "(user_profile, 12)" }
        ]
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mobileCodingQuestions };
}
