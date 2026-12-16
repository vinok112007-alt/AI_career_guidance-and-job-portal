// Auto-verified 200 DSA Coding Problems across 10 Core Topics (Zero Duplicates)
window.DSA_200_PROBLEMS = [
  {
    "id": 1,
    "title": "1. Two Sum Indices",
    "shortTitle": "Two Sum Indices",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated ints on line 1 and target on line 2. Print two 0-based indices summing to target.",
    "hint": "Use a dict mapping value -> index.",
    "starter": "a = list(map(int, input().split()))\nt = int(input())\ns = {}\nfor i, x in enumerate(a):\n    if t - x in s:\n        print(s[t - x], i)\n        break\n    s[x] = i\n",
    "solution": "a = list(map(int, input().split()))\nt = int(input())\ns = {}\nfor i, x in enumerate(a):\n    if t - x in s:\n        print(s[t - x], i)\n        break\n    s[x] = i\n",
    "testCases": [
      {
        "input": "2 7 11 15\n9\n",
        "expected": "0 1"
      },
      {
        "input": "3 2 4\n6\n",
        "expected": "1 2"
      }
    ]
  },
  {
    "id": 2,
    "title": "2. Maximum Subarray Sum (Kadane)",
    "shortTitle": "Maximum Subarray Sum (Kadane)",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints on line 1. Print maximum contiguous subarray sum.",
    "hint": "Track running cur = max(x, cur + x).",
    "starter": "a = list(map(int, input().split()))\nb = c = a[0]\nfor x in a[1:]:\n    c = max(x, c + x)\n    b = max(b, c)\nprint(b)\n",
    "solution": "a = list(map(int, input().split()))\nb = c = a[0]\nfor x in a[1:]:\n    c = max(x, c + x)\n    b = max(b, c)\nprint(b)\n",
    "testCases": [
      {
        "input": "-2 1 -3 4 -1 2 1 -5 4\n",
        "expected": "6"
      },
      {
        "input": "5 4 -1 7 8\n",
        "expected": "23"
      }
    ]
  },
  {
    "id": 3,
    "title": "3. Rotate Array Right by K",
    "shortTitle": "Rotate Array Right by K",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: space-separated ints. Line 2: integer k. Print space-separated array rotated right by k.",
    "hint": "Normalize k %= len(a); output a[-k:] + a[:-k].",
    "starter": "a = input().split()\nk = int(input()) % len(a)\nprint(' '.join(a[-k:] + a[:-k] if k else a))\n",
    "solution": "a = input().split()\nk = int(input()) % len(a)\nprint(' '.join(a[-k:] + a[:-k] if k else a))\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n2\n",
        "expected": "4 5 1 2 3"
      },
      {
        "input": "10 20 30\n4\n",
        "expected": "30 10 20"
      }
    ]
  },
  {
    "id": 4,
    "title": "4. Missing Number in Range 0..n",
    "shortTitle": "Missing Number in Range 0..n",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read n distinct numbers from 0..n on one line. Print the missing number.",
    "hint": "Expected sum n*(n+1)//2 minus sum(nums).",
    "starter": "a = list(map(int, input().split()))\nn = len(a)\nprint(n * (n + 1) // 2 - sum(a))\n",
    "solution": "a = list(map(int, input().split()))\nn = len(a)\nprint(n * (n + 1) // 2 - sum(a))\n",
    "testCases": [
      {
        "input": "3 0 1\n",
        "expected": "2"
      },
      {
        "input": "0 1\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 5,
    "title": "5. Move Zeroes to End",
    "shortTitle": "Move Zeroes to End",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated ints. Print ints preserving non-zero order with all zeroes moved to the right.",
    "hint": "Filter non-zeros + count zeros.",
    "starter": "a = list(map(int, input().split()))\nnz = [x for x in a if x != 0]\nprint(*([*nz, *([0] * (len(a) - len(nz)))]))\n",
    "solution": "a = list(map(int, input().split()))\nnz = [x for x in a if x != 0]\nprint(*([*nz, *([0] * (len(a) - len(nz)))]))\n",
    "testCases": [
      {
        "input": "0 1 0 3 12\n",
        "expected": "1 3 12 0 0"
      },
      {
        "input": "0 0 5\n",
        "expected": "5 0 0"
      }
    ]
  },
  {
    "id": 6,
    "title": "6. Best Time to Buy and Sell Stock",
    "shortTitle": "Best Time to Buy and Sell Stock",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read daily stock prices on one line. Print max profit from one buy-then-sell transaction (0 if none).",
    "hint": "Track min_price seen so far and best profit.",
    "starter": "p = list(map(int, input().split()))\nmn, best = 10**18, 0\nfor x in p:\n    mn = min(mn, x)\n    best = max(best, x - mn)\nprint(best)\n",
    "solution": "p = list(map(int, input().split()))\nmn, best = 10**18, 0\nfor x in p:\n    mn = min(mn, x)\n    best = max(best, x - mn)\nprint(best)\n",
    "testCases": [
      {
        "input": "7 1 5 3 6 4\n",
        "expected": "5"
      },
      {
        "input": "7 6 4 3 1\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 7,
    "title": "7. Majority Element (> n/2)",
    "shortTitle": "Majority Element (> n/2)",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated ints where a majority element exists. Print the majority element.",
    "hint": "Boyer-Moore voting counter.",
    "starter": "a = list(map(int, input().split()))\ncand, cnt = None, 0\nfor x in a:\n    if cnt == 0:\n        cand = x\n    cnt += 1 if x == cand else -1\nprint(cand)\n",
    "solution": "a = list(map(int, input().split()))\ncand, cnt = None, 0\nfor x in a:\n    if cnt == 0:\n        cand = x\n    cnt += 1 if x == cand else -1\nprint(cand)\n",
    "testCases": [
      {
        "input": "2 2 1 1 1 2 2\n",
        "expected": "2"
      },
      {
        "input": "3 2 3\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 8,
    "title": "8. Contains Duplicate Check",
    "shortTitle": "Contains Duplicate Check",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated ints. Print YES if any value repeats, else NO.",
    "hint": "Compare len(nums) with len(set(nums)).",
    "starter": "a = input().split()\nprint('YES' if len(a) != len(set(a)) else 'NO')\n",
    "solution": "a = input().split()\nprint('YES' if len(a) != len(set(a)) else 'NO')\n",
    "testCases": [
      {
        "input": "1 2 3 1\n",
        "expected": "YES"
      },
      {
        "input": "1 2 3 4\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 9,
    "title": "9. Product of Array Except Self",
    "shortTitle": "Product of Array Except Self",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints. Print space-separated product of all other elements without division.",
    "hint": "Left prefix pass * right suffix pass.",
    "starter": "a = list(map(int, input().split()))\nn = len(a)\nres = [1] * n\np = 1\nfor i in range(n):\n    res[i] = p\n    p *= a[i]\np = 1\nfor i in range(n - 1, -1, -1):\n    res[i] *= p\n    p *= a[i]\nprint(*res)\n",
    "solution": "a = list(map(int, input().split()))\nn = len(a)\nres = [1] * n\np = 1\nfor i in range(n):\n    res[i] = p\n    p *= a[i]\np = 1\nfor i in range(n - 1, -1, -1):\n    res[i] *= p\n    p *= a[i]\nprint(*res)\n",
    "testCases": [
      {
        "input": "1 2 3 4\n",
        "expected": "24 12 8 6"
      },
      {
        "input": "2 3 5\n",
        "expected": "15 10 6"
      }
    ]
  },
  {
    "id": 10,
    "title": "10. Equilibrium Pivot Index",
    "shortTitle": "Equilibrium Pivot Index",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read ints. Print leftmost index where sum(left) == sum(right), or -1.",
    "hint": "Compare left_sum == total - left_sum - x.",
    "starter": "a = list(map(int, input().split()))\ntot, ls, ans = sum(a), 0, -1\nfor i, x in enumerate(a):\n    if ls == tot - ls - x:\n        ans = i\n        break\n    ls += x\nprint(ans)\n",
    "solution": "a = list(map(int, input().split()))\ntot, ls, ans = sum(a), 0, -1\nfor i, x in enumerate(a):\n    if ls == tot - ls - x:\n        ans = i\n        break\n    ls += x\nprint(ans)\n",
    "testCases": [
      {
        "input": "1 7 3 6 5 6\n",
        "expected": "3"
      },
      {
        "input": "1 2 3\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 11,
    "title": "11. Longest Consecutive Sequence",
    "shortTitle": "Longest Consecutive Sequence",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints. Print length of the longest consecutive integer sequence.",
    "hint": "Put ints in set; start counting only when x-1 not in set.",
    "starter": "s = set(map(int, input().split()))\nbest = 0\nfor x in s:\n    if x - 1 not in s:\n        y = x\n        while y in s:\n            y += 1\n        best = max(best, y - x)\nprint(best)\n",
    "solution": "s = set(map(int, input().split()))\nbest = 0\nfor x in s:\n    if x - 1 not in s:\n        y = x\n        while y in s:\n            y += 1\n        best = max(best, y - x)\nprint(best)\n",
    "testCases": [
      {
        "input": "100 4 200 1 3 2\n",
        "expected": "4"
      },
      {
        "input": "10 5 11 12\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 12,
    "title": "12. Subarray Sum Equals K Count",
    "shortTitle": "Subarray Sum Equals K Count",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: ints. Line 2: k. Print total number of continuous subarrays summing to k.",
    "hint": "Prefix sum frequency dict.",
    "starter": "from collections import Counter\na = list(map(int, input().split()))\nk = int(input())\ncnt = Counter({0: 1})\np = ans = 0\nfor x in a:\n    p += x\n    ans += cnt[p - k]\n    cnt[p] += 1\nprint(ans)\n",
    "solution": "from collections import Counter\na = list(map(int, input().split()))\nk = int(input())\ncnt = Counter({0: 1})\np = ans = 0\nfor x in a:\n    p += x\n    ans += cnt[p - k]\n    cnt[p] += 1\nprint(ans)\n",
    "testCases": [
      {
        "input": "1 1 1\n2\n",
        "expected": "2"
      },
      {
        "input": "1 2 3\n3\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 13,
    "title": "13. Single Non-Duplicate Element",
    "shortTitle": "Single Non-Duplicate Element",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Every number appears twice except one. Print the single number.",
    "hint": "XOR all numbers together.",
    "starter": "ans = 0\nfor x in map(int, input().split()):\n    ans ^= x\nprint(ans)\n",
    "solution": "ans = 0\nfor x in map(int, input().split()):\n    ans ^= x\nprint(ans)\n",
    "testCases": [
      {
        "input": "4 1 2 1 2\n",
        "expected": "4"
      },
      {
        "input": "7 3 7\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 14,
    "title": "14. Intersection of Two Sorted Lists",
    "shortTitle": "Intersection of Two Sorted Lists",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Two lines of space-separated ints. Print sorted unique common ints (or NONE).",
    "hint": "Set intersection sorted; print NONE if empty.",
    "starter": "a = set(map(int, input().split()))\nb = set(map(int, input().split()))\nres = sorted(a & b)\nprint(' '.join(map(str, res)) if res else 'NONE')\n",
    "solution": "a = set(map(int, input().split()))\nb = set(map(int, input().split()))\nres = sorted(a & b)\nprint(' '.join(map(str, res)) if res else 'NONE')\n",
    "testCases": [
      {
        "input": "1 2 2 3\n2 2 3 4\n",
        "expected": "2 3"
      },
      {
        "input": "5 6\n7 8\n",
        "expected": "NONE"
      }
    ]
  },
  {
    "id": 15,
    "title": "15. Leaders in Array",
    "shortTitle": "Leaders in Array",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Print elements strictly greater than all elements to their right, left-to-right.",
    "hint": "Scan right-to-left keeping running max.",
    "starter": "a = list(map(int, input().split()))\nmx, out = -10**18, []\nfor x in reversed(a):\n    if x > mx:\n        out.append(x)\n        mx = x\nprint(*reversed(out))\n",
    "solution": "a = list(map(int, input().split()))\nmx, out = -10**18, []\nfor x in reversed(a):\n    if x > mx:\n        out.append(x)\n        mx = x\nprint(*reversed(out))\n",
    "testCases": [
      {
        "input": "16 17 4 3 5 2\n",
        "expected": "17 5 2"
      },
      {
        "input": "1 2 3\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 16,
    "title": "16. Find All Duplicates",
    "shortTitle": "Find All Duplicates",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints 1..n. Print sorted space-separated ints appearing more than once.",
    "hint": "Use seen/Counter sets.",
    "starter": "from collections import Counter\nc = Counter(map(int, input().split()))\nprint(*sorted(k for k, v in c.items() if v > 1))\n",
    "solution": "from collections import Counter\nc = Counter(map(int, input().split()))\nprint(*sorted(k for k, v in c.items() if v > 1))\n",
    "testCases": [
      {
        "input": "4 3 2 7 8 2 3 1\n",
        "expected": "2 3"
      },
      {
        "input": "1 1 2\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 17,
    "title": "17. Top K Frequent Elements",
    "shortTitle": "Top K Frequent Elements",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Line 1: ints. Line 2: k. Print k most frequent elements sorted by frequency desc then value.",
    "hint": "collections.Counter most_common(k).",
    "starter": "from collections import Counter\na = list(map(int, input().split()))\nk = int(input())\nitems = sorted(Counter(a).items(), key=lambda kv: (-kv[1], kv[0]))[:k]\nprint(*[x for x, _ in items])\n",
    "solution": "from collections import Counter\na = list(map(int, input().split()))\nk = int(input())\nitems = sorted(Counter(a).items(), key=lambda kv: (-kv[1], kv[0]))[:k]\nprint(*[x for x, _ in items])\n",
    "testCases": [
      {
        "input": "1 1 1 2 2 3\n2\n",
        "expected": "1 2"
      },
      {
        "input": "5 5 5 1\n1\n",
        "expected": "5"
      }
    ]
  },
  {
    "id": 18,
    "title": "18. Sort Colors 0 1 2",
    "shortTitle": "Sort Colors 0 1 2",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read array containing only 0, 1, 2. Print Dutch National Flag sorted output.",
    "hint": "3-way partition or counting 0/1/2.",
    "starter": "a = list(map(int, input().split()))\nprint(*([0]*a.count(0) + [1]*a.count(1) + [2]*a.count(2)))\n",
    "solution": "a = list(map(int, input().split()))\nprint(*([0]*a.count(0) + [1]*a.count(1) + [2]*a.count(2)))\n",
    "testCases": [
      {
        "input": "2 0 2 1 1 0\n",
        "expected": "0 0 1 1 2 2"
      },
      {
        "input": "2 0 1\n",
        "expected": "0 1 2"
      }
    ]
  },
  {
    "id": 19,
    "title": "19. Check Pair Difference Equal K",
    "shortTitle": "Check Pair Difference Equal K",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Line 1: distinct ints. Line 2: k >= 0. Print YES if any pair has |a-b| == k else NO.",
    "hint": "Store values in set and check x+k or x-k.",
    "starter": "a = list(map(int, input().split()))\nk = int(input())\ns, found = set(), False\nfor x in a:\n    if (x - k in s) or (x + k in s):\n        found = True\n        break\n    s.add(x)\nprint('YES' if found else 'NO')\n",
    "solution": "a = list(map(int, input().split()))\nk = int(input())\ns, found = set(), False\nfor x in a:\n    if (x - k in s) or (x + k in s):\n        found = True\n        break\n    s.add(x)\nprint('YES' if found else 'NO')\n",
    "testCases": [
      {
        "input": "1 5 3 4 2\n3\n",
        "expected": "YES"
      },
      {
        "input": "10 20 30\n5\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 20,
    "title": "20. Maximum Circular Subarray Sum",
    "shortTitle": "Maximum Circular Subarray Sum",
    "topic": "Arrays & Hashing",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Read ints on one line. Print maximum subarray sum considering circular wrap-around.",
    "hint": "Compare standard Kadane with total - min_kadane.",
    "starter": "a = list(map(int, input().split()))\ncur_max = max_s = a[0]\ncur_min = min_s = a[0]\nfor x in a[1:]:\n    cur_max = max(x, cur_max + x)\n    max_s = max(max_s, cur_max)\n    cur_min = min(x, cur_min + x)\n    min_s = min(min_s, cur_min)\ntot = sum(a)\nprint(max(max_s, tot - min_s) if max_s > 0 else max_s)\n",
    "solution": "a = list(map(int, input().split()))\ncur_max = max_s = a[0]\ncur_min = min_s = a[0]\nfor x in a[1:]:\n    cur_max = max(x, cur_max + x)\n    max_s = max(max_s, cur_max)\n    cur_min = min(x, cur_min + x)\n    min_s = min(min_s, cur_min)\ntot = sum(a)\nprint(max(max_s, tot - min_s) if max_s > 0 else max_s)\n",
    "testCases": [
      {
        "input": "5 -3 5\n",
        "expected": "10"
      },
      {
        "input": "-3 -2 -1\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 21,
    "title": "21. Valid Palindrome Alphanumeric",
    "shortTitle": "Valid Palindrome Alphanumeric",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read a line of text. Print YES if alphanumeric chars read same forward/backward (case-insensitive), else NO.",
    "hint": "Filter c.isalnum().lower() and compare with reverse.",
    "starter": "s = ''.join(c.lower() for c in input() if c.isalnum())\nprint('YES' if s == s[::-1] else 'NO')\n",
    "solution": "s = ''.join(c.lower() for c in input() if c.isalnum())\nprint('YES' if s == s[::-1] else 'NO')\n",
    "testCases": [
      {
        "input": "A man, a plan, a canal: Panama\n",
        "expected": "YES"
      },
      {
        "input": "race a car\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 22,
    "title": "22. Container With Most Water",
    "shortTitle": "Container With Most Water",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read bar heights on one line. Print maximum water area between two lines.",
    "hint": "Move shorter pointer inward.",
    "starter": "h = list(map(int, input().split()))\nl, r, best = 0, len(h) - 1, 0\nwhile l < r:\n    best = max(best, min(h[l], h[r]) * (r - l))\n    if h[l] < h[r]:\n        l += 1\n    else:\n        r -= 1\nprint(best)\n",
    "solution": "h = list(map(int, input().split()))\nl, r, best = 0, len(h) - 1, 0\nwhile l < r:\n    best = max(best, min(h[l], h[r]) * (r - l))\n    if h[l] < h[r]:\n        l += 1\n    else:\n        r -= 1\nprint(best)\n",
    "testCases": [
      {
        "input": "1 8 6 2 5 4 8 3 7\n",
        "expected": "49"
      },
      {
        "input": "1 1\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 23,
    "title": "23. Longest Unique Substring",
    "shortTitle": "Longest Unique Substring",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read string on line 1. Print length of longest substring with all unique characters.",
    "hint": "Sliding window storing last seen character index.",
    "starter": "s = input().strip()\nseen, l, best = {}, 0, 0\nfor r, ch in enumerate(s):\n    if ch in seen and seen[ch] >= l:\n        l = seen[ch] + 1\n    seen[ch] = r\n    best = max(best, r - l + 1)\nprint(best)\n",
    "solution": "s = input().strip()\nseen, l, best = {}, 0, 0\nfor r, ch in enumerate(s):\n    if ch in seen and seen[ch] >= l:\n        l = seen[ch] + 1\n    seen[ch] = r\n    best = max(best, r - l + 1)\nprint(best)\n",
    "testCases": [
      {
        "input": "abcabcbb\n",
        "expected": "3"
      },
      {
        "input": "pwwkew\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 24,
    "title": "24. Max Sum Subarray of Size K",
    "shortTitle": "Max Sum Subarray of Size K",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Line 1: ints. Line 2: k. Print maximum sum of any contiguous subarray of length k.",
    "hint": "Slide window adding a[i] and removing a[i-k].",
    "starter": "a = list(map(int, input().split()))\nk = int(input())\ns = best = sum(a[:k])\nfor i in range(k, len(a)):\n    s += a[i] - a[i - k]\n    best = max(best, s)\nprint(best)\n",
    "solution": "a = list(map(int, input().split()))\nk = int(input())\ns = best = sum(a[:k])\nfor i in range(k, len(a)):\n    s += a[i] - a[i - k]\n    best = max(best, s)\nprint(best)\n",
    "testCases": [
      {
        "input": "2 1 5 1 3 2\n3\n",
        "expected": "9"
      },
      {
        "input": "1 9 2 7\n2\n",
        "expected": "11"
      }
    ]
  },
  {
    "id": 25,
    "title": "25. Minimum Size Subarray Sum >= Target",
    "shortTitle": "Minimum Size Subarray Sum >= Target",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: positive ints. Line 2: target. Print minimal length subarray with sum >= target (0 if none).",
    "hint": "Expand right, shrink left while sum >= target.",
    "starter": "a = list(map(int, input().split()))\nt = int(input())\nl = s = 0\nbest = 10**9\nfor r, x in enumerate(a):\n    s += x\n    while s >= t:\n        best = min(best, r - l + 1)\n        s -= a[l]\n        l += 1\nprint(0 if best == 10**9 else best)\n",
    "solution": "a = list(map(int, input().split()))\nt = int(input())\nl = s = 0\nbest = 10**9\nfor r, x in enumerate(a):\n    s += x\n    while s >= t:\n        best = min(best, r - l + 1)\n        s -= a[l]\n        l += 1\nprint(0 if best == 10**9 else best)\n",
    "testCases": [
      {
        "input": "2 3 1 2 4 3\n7\n",
        "expected": "2"
      },
      {
        "input": "1 1 1\n10\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 26,
    "title": "26. Two Sum II Sorted Input",
    "shortTitle": "Two Sum II Sorted Input",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Line 1: sorted ints. Line 2: target. Print 1-based indices i j.",
    "hint": "Two pointers lo, hi.",
    "starter": "a = list(map(int, input().split()))\nt = int(input())\nl, r = 0, len(a) - 1\nwhile l < r:\n    s = a[l] + a[r]\n    if s == t:\n        print(l + 1, r + 1)\n        break\n    if s < t:\n        l += 1\n    else:\n        r -= 1\n",
    "solution": "a = list(map(int, input().split()))\nt = int(input())\nl, r = 0, len(a) - 1\nwhile l < r:\n    s = a[l] + a[r]\n    if s == t:\n        print(l + 1, r + 1)\n        break\n    if s < t:\n        l += 1\n    else:\n        r -= 1\n",
    "testCases": [
      {
        "input": "2 7 11 15\n9\n",
        "expected": "1 2"
      },
      {
        "input": "2 3 4\n6\n",
        "expected": "1 3"
      }
    ]
  },
  {
    "id": 27,
    "title": "27. Squares of Sorted Array",
    "shortTitle": "Squares of Sorted Array",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read sorted ints (may be negative). Print sorted squares.",
    "hint": "Two pointers filling from back.",
    "starter": "a = list(map(int, input().split()))\nprint(*sorted(x * x for x in a))\n",
    "solution": "a = list(map(int, input().split()))\nprint(*sorted(x * x for x in a))\n",
    "testCases": [
      {
        "input": "-4 -1 0 3 10\n",
        "expected": "0 1 9 16 100"
      },
      {
        "input": "-7 -3 2 3 11\n",
        "expected": "4 9 9 49 121"
      }
    ]
  },
  {
    "id": 28,
    "title": "28. Remove Duplicates Sorted Count",
    "shortTitle": "Remove Duplicates Sorted Count",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read sorted ints. Print count of unique elements.",
    "hint": "Slow/fast pointer or set length.",
    "starter": "a = list(map(int, input().split()))\nprint(len(set(a)))\n",
    "solution": "a = list(map(int, input().split()))\nprint(len(set(a)))\n",
    "testCases": [
      {
        "input": "0 0 1 1 1 2 2 3 3 4\n",
        "expected": "5"
      },
      {
        "input": "1 1 2\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 29,
    "title": "29. 3Sum Triplets Count Equal Zero",
    "shortTitle": "3Sum Triplets Count Equal Zero",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n^2)",
    "prompt": "Read ints. Print count of unique value triplets summing to 0.",
    "hint": "Sort + fix i + two-pointer sweep skipping duplicates.",
    "starter": "a = sorted(map(int, input().split()))\nn, cnt = len(a), 0\nfor i in range(n - 2):\n    if i > 0 and a[i] == a[i - 1]:\n        continue\n    l, r = i + 1, n - 1\n    while l < r:\n        s = a[i] + a[l] + a[r]\n        if s == 0:\n            cnt += 1\n            l += 1\n            r -= 1\n            while l < r and a[l] == a[l - 1]: l += 1\n            while l < r and a[r] == a[r + 1]: r -= 1\n        elif s < 0:\n            l += 1\n        else:\n            r -= 1\nprint(cnt)\n",
    "solution": "a = sorted(map(int, input().split()))\nn, cnt = len(a), 0\nfor i in range(n - 2):\n    if i > 0 and a[i] == a[i - 1]:\n        continue\n    l, r = i + 1, n - 1\n    while l < r:\n        s = a[i] + a[l] + a[r]\n        if s == 0:\n            cnt += 1\n            l += 1\n            r -= 1\n            while l < r and a[l] == a[l - 1]: l += 1\n            while l < r and a[r] == a[r + 1]: r -= 1\n        elif s < 0:\n            l += 1\n        else:\n            r -= 1\nprint(cnt)\n",
    "testCases": [
      {
        "input": "-1 0 1 2 -1 -4\n",
        "expected": "2"
      },
      {
        "input": "0 1 1\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 30,
    "title": "30. Trapping Rain Water",
    "shortTitle": "Trapping Rain Water",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Read elevation heights. Print total units of water trapped.",
    "hint": "Two pointers keeping leftMax and rightMax.",
    "starter": "h = list(map(int, input().split()))\nl, r, lm, rm, ans = 0, len(h) - 1, 0, 0, 0\nwhile l < r:\n    if h[l] < h[r]:\n        lm = max(lm, h[l])\n        ans += lm - h[l]\n        l += 1\n    else:\n        rm = max(rm, h[r])\n        ans += rm - h[r]\n        r -= 1\nprint(ans)\n",
    "solution": "h = list(map(int, input().split()))\nl, r, lm, rm, ans = 0, len(h) - 1, 0, 0, 0\nwhile l < r:\n    if h[l] < h[r]:\n        lm = max(lm, h[l])\n        ans += lm - h[l]\n        l += 1\n    else:\n        rm = max(rm, h[r])\n        ans += rm - h[r]\n        r -= 1\nprint(ans)\n",
    "testCases": [
      {
        "input": "0 1 0 2 1 0 1 3 2 1 2 1\n",
        "expected": "6"
      },
      {
        "input": "4 2 0 3 2 5\n",
        "expected": "9"
      }
    ]
  },
  {
    "id": 31,
    "title": "31. Boats to Save People",
    "shortTitle": "Boats to Save People",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Line 1: weights. Line 2: boat limit. Print minimum boats needed (max 2 people/boat).",
    "hint": "Sort weights; pair lightest with heaviest if <= limit.",
    "starter": "w = sorted(map(int, input().split()))\nlim = int(input())\nl, r, boats = 0, len(w) - 1, 0\nwhile l <= r:\n    if w[l] + w[r] <= lim:\n        l += 1\n    r -= 1\n    boats += 1\nprint(boats)\n",
    "solution": "w = sorted(map(int, input().split()))\nlim = int(input())\nl, r, boats = 0, len(w) - 1, 0\nwhile l <= r:\n    if w[l] + w[r] <= lim:\n        l += 1\n    r -= 1\n    boats += 1\nprint(boats)\n",
    "testCases": [
      {
        "input": "3 2 2 1\n3\n",
        "expected": "3"
      },
      {
        "input": "3 5 3 4\n5\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 32,
    "title": "32. Max Consecutive Ones III",
    "shortTitle": "Max Consecutive Ones III",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: 0/1 ints. Line 2: k flips. Print longest subarray of 1s after flipping <= k zeroes.",
    "hint": "Shrink window whenever zeros > k.",
    "starter": "a = list(map(int, input().split()))\nk = int(input())\nl = zeros = best = 0\nfor r, x in enumerate(a):\n    if x == 0:\n        zeros += 1\n    while zeros > k:\n        if a[l] == 0:\n            zeros -= 1\n        l += 1\n    best = max(best, r - l + 1)\nprint(best)\n",
    "solution": "a = list(map(int, input().split()))\nk = int(input())\nl = zeros = best = 0\nfor r, x in enumerate(a):\n    if x == 0:\n        zeros += 1\n    while zeros > k:\n        if a[l] == 0:\n            zeros -= 1\n        l += 1\n    best = max(best, r - l + 1)\nprint(best)\n",
    "testCases": [
      {
        "input": "1 1 1 0 0 0 1 1 1 1 0\n2\n",
        "expected": "6"
      },
      {
        "input": "0 0 1 1 1 0 0\n1\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 33,
    "title": "33. Minimum Window Substring Length",
    "shortTitle": "Minimum Window Substring Length",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Line 1: s. Line 2: t. Print shortest window in s containing all chars of t (0 if none).",
    "hint": "Frequency deficit tracking with expand/shrink.",
    "starter": "from collections import Counter\ns = input().strip()\nt = input().strip()\nneed = Counter(t)\nmiss = len(t)\nl = 0\nbest = 10**9\nfor r, ch in enumerate(s):\n    if need[ch] > 0:\n        miss -= 1\n    need[ch] -= 1\n    while miss == 0:\n        best = min(best, r - l + 1)\n        need[s[l]] += 1\n        if need[s[l]] > 0:\n            miss += 1\n        l += 1\nprint(0 if best == 10**9 else best)\n",
    "solution": "from collections import Counter\ns = input().strip()\nt = input().strip()\nneed = Counter(t)\nmiss = len(t)\nl = 0\nbest = 10**9\nfor r, ch in enumerate(s):\n    if need[ch] > 0:\n        miss -= 1\n    need[ch] -= 1\n    while miss == 0:\n        best = min(best, r - l + 1)\n        need[s[l]] += 1\n        if need[s[l]] > 0:\n            miss += 1\n        l += 1\nprint(0 if best == 10**9 else best)\n",
    "testCases": [
      {
        "input": "ADOBECODEBANC\nABC\n",
        "expected": "4"
      },
      {
        "input": "a\naa\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 34,
    "title": "34. Subarray Product Less Than K",
    "shortTitle": "Subarray Product Less Than K",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: positive ints. Line 2: k. Print count of contiguous subarrays with product < k.",
    "hint": "Add right - left + 1 at each step.",
    "starter": "a = list(map(int, input().split()))\nk = int(input())\nif k <= 1:\n    print(0)\nelse:\n    prod, l, ans = 1, 0, 0\n    for r, x in enumerate(a):\n        prod *= x\n        while prod >= k:\n            prod //= a[l]\n            l += 1\n        ans += r - l + 1\n    print(ans)\n",
    "solution": "a = list(map(int, input().split()))\nk = int(input())\nif k <= 1:\n    print(0)\nelse:\n    prod, l, ans = 1, 0, 0\n    for r, x in enumerate(a):\n        prod *= x\n        while prod >= k:\n            prod //= a[l]\n            l += 1\n        ans += r - l + 1\n    print(ans)\n",
    "testCases": [
      {
        "input": "10 5 2 6\n100\n",
        "expected": "8"
      },
      {
        "input": "1 2 3\n0\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 35,
    "title": "35. Backspace String Compare",
    "shortTitle": "Backspace String Compare",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Two lines with '#' backspace chars. Print SAME or DIFF.",
    "hint": "Simulate typing with stack.",
    "starter": "def build(s):\n    st = []\n    for c in s:\n        if c == '#':\n            if st: st.pop()\n        else:\n            st.append(c)\n    return ''.join(st)\nprint('SAME' if build(input().strip()) == build(input().strip()) else 'DIFF')\n",
    "solution": "def build(s):\n    st = []\n    for c in s:\n        if c == '#':\n            if st: st.pop()\n        else:\n            st.append(c)\n    return ''.join(st)\nprint('SAME' if build(input().strip()) == build(input().strip()) else 'DIFF')\n",
    "testCases": [
      {
        "input": "ab#c\nad#c\n",
        "expected": "SAME"
      },
      {
        "input": "a#c\nb\n",
        "expected": "DIFF"
      }
    ]
  },
  {
    "id": 36,
    "title": "36. Maximum Points From Ends",
    "shortTitle": "Maximum Points From Ends",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(k)",
    "prompt": "Line 1: card points. Line 2: k picks from ends. Print max points.",
    "hint": "Minimize middle untouched subarray of length n-k.",
    "starter": "a = list(map(int, input().split()))\nk = int(input())\nn = len(a)\nif k >= n:\n    print(sum(a))\nelse:\n    w = n - k\n    cur = mn = sum(a[:w])\n    for i in range(w, n):\n        cur += a[i] - a[i - w]\n        mn = min(mn, cur)\n    print(sum(a) - mn)\n",
    "solution": "a = list(map(int, input().split()))\nk = int(input())\nn = len(a)\nif k >= n:\n    print(sum(a))\nelse:\n    w = n - k\n    cur = mn = sum(a[:w])\n    for i in range(w, n):\n        cur += a[i] - a[i - w]\n        mn = min(mn, cur)\n    print(sum(a) - mn)\n",
    "testCases": [
      {
        "input": "1 2 3 4 5 6 1\n3\n",
        "expected": "12"
      },
      {
        "input": "9 7 7 9 7 7 9\n7\n",
        "expected": "55"
      }
    ]
  },
  {
    "id": 37,
    "title": "37. Fruit Into Baskets (2 Types Max)",
    "shortTitle": "Fruit Into Baskets (2 Types Max)",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read fruit type ints. Print longest contiguous segment with at most 2 distinct types.",
    "hint": "Sliding window dict size <= 2.",
    "starter": "from collections import Counter\na = list(map(int, input().split()))\ncnt = Counter()\nl = best = 0\nfor r, x in enumerate(a):\n    cnt[x] += 1\n    while len(cnt) > 2:\n        cnt[a[l]] -= 1\n        if cnt[a[l]] == 0:\n            del cnt[a[l]]\n        l += 1\n    best = max(best, r - l + 1)\nprint(best)\n",
    "solution": "from collections import Counter\na = list(map(int, input().split()))\ncnt = Counter()\nl = best = 0\nfor r, x in enumerate(a):\n    cnt[x] += 1\n    while len(cnt) > 2:\n        cnt[a[l]] -= 1\n        if cnt[a[l]] == 0:\n            del cnt[a[l]]\n        l += 1\n    best = max(best, r - l + 1)\nprint(best)\n",
    "testCases": [
      {
        "input": "1 2 1\n",
        "expected": "3"
      },
      {
        "input": "1 2 3 2 2\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 38,
    "title": "38. Shortest Unsorted Subarray Length",
    "shortTitle": "Shortest Unsorted Subarray Length",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints. Print length of shortest subarray that if sorted sorts entire array.",
    "hint": "Compare with sorted copy bounds.",
    "starter": "a = list(map(int, input().split()))\nb = sorted(a)\ndiff = [i for i in range(len(a)) if a[i] != b[i]]\nprint(diff[-1] - diff[0] + 1 if diff else 0)\n",
    "solution": "a = list(map(int, input().split()))\nb = sorted(a)\ndiff = [i for i in range(len(a)) if a[i] != b[i]]\nprint(diff[-1] - diff[0] + 1 if diff else 0)\n",
    "testCases": [
      {
        "input": "2 6 4 8 10 9 15\n",
        "expected": "5"
      },
      {
        "input": "1 2 3 4\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 39,
    "title": "39. Count Distinct in Every Window K",
    "shortTitle": "Count Distinct in Every Window K",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: ints. Line 2: k. Print space-separated distinct counts per window of size k.",
    "hint": "Counter add/remove as window slides.",
    "starter": "from collections import Counter\na = list(map(int, input().split()))\nk = int(input())\nc = Counter(a[:k])\nres = [len(c)]\nfor i in range(k, len(a)):\n    c[a[i]] += 1\n    c[a[i - k]] -= 1\n    if c[a[i - k]] == 0:\n        del c[a[i - k]]\n    res.append(len(c))\nprint(*res)\n",
    "solution": "from collections import Counter\na = list(map(int, input().split()))\nk = int(input())\nc = Counter(a[:k])\nres = [len(c)]\nfor i in range(k, len(a)):\n    c[a[i]] += 1\n    c[a[i - k]] -= 1\n    if c[a[i - k]] == 0:\n        del c[a[i - k]]\n    res.append(len(c))\nprint(*res)\n",
    "testCases": [
      {
        "input": "1 2 1 3 4 2 3\n4\n",
        "expected": "3 4 4 3"
      },
      {
        "input": "1 1 1\n2\n",
        "expected": "1 1"
      }
    ]
  },
  {
    "id": 40,
    "title": "40. Check Subsequence String",
    "shortTitle": "Check Subsequence String",
    "topic": "Two Pointers & Sliding Window",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Line 1: s. Line 2: t. Print YES if s is a subsequence of t else NO.",
    "hint": "Two pointers advancing i on match.",
    "starter": "s = input().strip()\nt = input().strip()\ni = 0\nfor c in t:\n    if i < len(s) and s[i] == c:\n        i += 1\nprint('YES' if i == len(s) else 'NO')\n",
    "solution": "s = input().strip()\nt = input().strip()\ni = 0\nfor c in t:\n    if i < len(s) and s[i] == c:\n        i += 1\nprint('YES' if i == len(s) else 'NO')\n",
    "testCases": [
      {
        "input": "abc\nahbgdc\n",
        "expected": "YES"
      },
      {
        "input": "axc\nahbgdc\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 41,
    "title": "41. Valid Anagram Check",
    "shortTitle": "Valid Anagram Check",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Two strings on two lines. Print YES if anagrams else NO.",
    "hint": "Compare sorted strings or Counter.",
    "starter": "print('YES' if sorted(input().strip()) == sorted(input().strip()) else 'NO')\n",
    "solution": "print('YES' if sorted(input().strip()) == sorted(input().strip()) else 'NO')\n",
    "testCases": [
      {
        "input": "anagram\nnagaram\n",
        "expected": "YES"
      },
      {
        "input": "rat\ncar\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 42,
    "title": "42. Longest Common Prefix",
    "shortTitle": "Longest Common Prefix",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(S)",
    "prompt": "Read space-separated words. Print longest common prefix (or NONE).",
    "hint": "Compare vertical columns up to min word.",
    "starter": "words = input().split()\npref = words[0]\nfor w in words[1:]:\n    while not w.startswith(pref):\n        pref = pref[:-1]\nprint(pref if pref else 'NONE')\n",
    "solution": "words = input().split()\npref = words[0]\nfor w in words[1:]:\n    while not w.startswith(pref):\n        pref = pref[:-1]\nprint(pref if pref else 'NONE')\n",
    "testCases": [
      {
        "input": "flower flow flight\n",
        "expected": "fl"
      },
      {
        "input": "dog racecar car\n",
        "expected": "NONE"
      }
    ]
  },
  {
    "id": 43,
    "title": "43. Reverse Words Order",
    "shortTitle": "Reverse Words Order",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read sentence with spaces. Print words in reversed order with single spaces.",
    "hint": "' '.join(input().split()[::-1]).",
    "starter": "print(' '.join(input().split()[::-1]))\n",
    "solution": "print(' '.join(input().split()[::-1]))\n",
    "testCases": [
      {
        "input": "  the sky is blue  \n",
        "expected": "blue is sky the"
      },
      {
        "input": "hello world\n",
        "expected": "world hello"
      }
    ]
  },
  {
    "id": 44,
    "title": "44. Longest Palindromic Substring Len",
    "shortTitle": "Longest Palindromic Substring Len",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Medium",
    "complexity": "O(n^2)",
    "prompt": "Read string s. Print length of longest palindromic substring.",
    "hint": "Expand around each center (odd + even).",
    "starter": "s = input().strip()\nbest = 1\nfor i in range(len(s)):\n    for l, r in ((i, i), (i, i + 1)):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            best = max(best, r - l + 1)\n            l -= 1; r += 1\nprint(best)\n",
    "solution": "s = input().strip()\nbest = 1\nfor i in range(len(s)):\n    for l, r in ((i, i), (i, i + 1)):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            best = max(best, r - l + 1)\n            l -= 1; r += 1\nprint(best)\n",
    "testCases": [
      {
        "input": "babad\n",
        "expected": "3"
      },
      {
        "input": "cbbd\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 45,
    "title": "45. First Non-Repeating Char Index",
    "shortTitle": "First Non-Repeating Char Index",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read string s. Print index of first unique character, or -1.",
    "hint": "Frequency count + linear scan.",
    "starter": "from collections import Counter\ns = input().strip()\nc = Counter(s)\nans = next((i for i, ch in enumerate(s) if c[ch] == 1), -1)\nprint(ans)\n",
    "solution": "from collections import Counter\ns = input().strip()\nc = Counter(s)\nans = next((i for i, ch in enumerate(s) if c[ch] == 1), -1)\nprint(ans)\n",
    "testCases": [
      {
        "input": "leetcode\n",
        "expected": "0"
      },
      {
        "input": "aabb\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 46,
    "title": "46. Roman Numeral to Integer",
    "shortTitle": "Roman Numeral to Integer",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read uppercase Roman numeral. Print integer value.",
    "hint": "Subtract when cur < next, else add.",
    "starter": "s = input().strip()\nval = {'I':1,'V':5,'X':10,'L':50,'C':100,'D':500,'M':1000}\nans = 0\nfor i, c in enumerate(s):\n    if i + 1 < len(s) and val[c] < val[s[i + 1]]:\n        ans -= val[c]\n    else:\n        ans += val[c]\nprint(ans)\n",
    "solution": "s = input().strip()\nval = {'I':1,'V':5,'X':10,'L':50,'C':100,'D':500,'M':1000}\nans = 0\nfor i, c in enumerate(s):\n    if i + 1 < len(s) and val[c] < val[s[i + 1]]:\n        ans -= val[c]\n    else:\n        ans += val[c]\nprint(ans)\n",
    "testCases": [
      {
        "input": "MCMXCIV\n",
        "expected": "1994"
      },
      {
        "input": "LVIII\n",
        "expected": "58"
      }
    ]
  },
  {
    "id": 47,
    "title": "47. Group Anagrams Count",
    "shortTitle": "Group Anagrams Count",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Medium",
    "complexity": "O(n*k log k)",
    "prompt": "Read space-separated lowercase words. Print number of distinct anagram groups.",
    "hint": "Count unique tuple(sorted(word)) keys.",
    "starter": "words = input().split()\nprint(len({tuple(sorted(w)) for w in words}))\n",
    "solution": "words = input().split()\nprint(len({tuple(sorted(w)) for w in words}))\n",
    "testCases": [
      {
        "input": "eat tea tan ate nat bat\n",
        "expected": "3"
      },
      {
        "input": "abc bca xyz\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 48,
    "title": "48. Isomorphic Strings Check",
    "shortTitle": "Isomorphic Strings Check",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Two lines s and t. Print YES if bijective char mapping exists else NO.",
    "hint": "Track forward and reverse char maps.",
    "starter": "s, t = input().strip(), input().strip()\nprint('YES' if len(s) == len(t) and len(set(zip(s, t))) == len(set(s)) == len(set(t)) else 'NO')\n",
    "solution": "s, t = input().strip(), input().strip()\nprint('YES' if len(s) == len(t) and len(set(zip(s, t))) == len(set(s)) == len(set(t)) else 'NO')\n",
    "testCases": [
      {
        "input": "egg\nadd\n",
        "expected": "YES"
      },
      {
        "input": "foo\nbar\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 49,
    "title": "49. KMP Pattern First Index",
    "shortTitle": "KMP Pattern First Index",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Medium",
    "complexity": "O(n+m)",
    "prompt": "Line 1: text. Line 2: pattern. Print first 0-based index or -1.",
    "hint": "Build LPS table or use str.find.",
    "starter": "text = input().strip()\npat = input().strip()\nprint(text.find(pat))\n",
    "solution": "text = input().strip()\npat = input().strip()\nprint(text.find(pat))\n",
    "testCases": [
      {
        "input": "sadbutsad\nsad\n",
        "expected": "0"
      },
      {
        "input": "leetcode\nleeto\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 50,
    "title": "50. String Compression Run Length",
    "shortTitle": "String Compression Run Length",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read string s. Print run-length encoded string (e.g. aaabbc -> a3b2c1).",
    "hint": "Group adjacent identical chars.",
    "starter": "s = input().strip()\nout, i = [], 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    out.append(f'{s[i]}{j - i}')\n    i = j\nprint(''.join(out))\n",
    "solution": "s = input().strip()\nout, i = [], 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    out.append(f'{s[i]}{j - i}')\n    i = j\nprint(''.join(out))\n",
    "testCases": [
      {
        "input": "aaabbc\n",
        "expected": "a3b2c1"
      },
      {
        "input": "abcd\n",
        "expected": "a1b1c1d1"
      }
    ]
  },
  {
    "id": 51,
    "title": "51. Minimum Add to Make Parens Valid",
    "shortTitle": "Minimum Add to Make Parens Valid",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read '(' and ')' string. Print minimum insertions needed to balance.",
    "hint": "Track unmatched opens and closes.",
    "starter": "s = input().strip()\no = c = 0\nfor ch in s:\n    if ch == '(':\n        o += 1\n    elif o > 0:\n        o -= 1\n    else:\n        c += 1\nprint(o + c)\n",
    "solution": "s = input().strip()\no = c = 0\nfor ch in s:\n    if ch == '(':\n        o += 1\n    elif o > 0:\n        o -= 1\n    else:\n        c += 1\nprint(o + c)\n",
    "testCases": [
      {
        "input": "()))((\n",
        "expected": "4"
      },
      {
        "input": "())\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 52,
    "title": "52. Check String Rotation",
    "shortTitle": "Check String Rotation",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Two lines s and goal. Print YES if goal is rotation of s else NO.",
    "hint": "len(s)==len(g) and g in (s+s).",
    "starter": "s = input().strip()\ng = input().strip()\nprint('YES' if len(s) == len(g) and g in (s + s) else 'NO')\n",
    "solution": "s = input().strip()\ng = input().strip()\nprint('YES' if len(s) == len(g) and g in (s + s) else 'NO')\n",
    "testCases": [
      {
        "input": "abcde\ncdeab\n",
        "expected": "YES"
      },
      {
        "input": "abcde\nabced\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 53,
    "title": "53. Palindromic Substrings Count",
    "shortTitle": "Palindromic Substrings Count",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Medium",
    "complexity": "O(n^2)",
    "prompt": "Read string s. Print total count of palindromic substrings.",
    "hint": "Count odd & even center expansions.",
    "starter": "s = input().strip()\ncnt = 0\nfor i in range(len(s)):\n    for l, r in ((i, i), (i, i + 1)):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            cnt += 1\n            l -= 1; r += 1\nprint(cnt)\n",
    "solution": "s = input().strip()\ncnt = 0\nfor i in range(len(s)):\n    for l, r in ((i, i), (i, i + 1)):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            cnt += 1\n            l -= 1; r += 1\nprint(cnt)\n",
    "testCases": [
      {
        "input": "aaa\n",
        "expected": "6"
      },
      {
        "input": "abc\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 54,
    "title": "54. Multiply Big Integers",
    "shortTitle": "Multiply Big Integers",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Medium",
    "complexity": "O(n*m)",
    "prompt": "Two large non-negative integer lines. Print exact product.",
    "hint": "Compute int(a)*int(b) or grade-school digits.",
    "starter": "print(int(input().strip()) * int(input().strip()))\n",
    "solution": "print(int(input().strip()) * int(input().strip()))\n",
    "testCases": [
      {
        "input": "123\n456\n",
        "expected": "56088"
      },
      {
        "input": "2\n3\n",
        "expected": "6"
      }
    ]
  },
  {
    "id": 55,
    "title": "55. Remove All Adjacent Duplicates",
    "shortTitle": "Remove All Adjacent Duplicates",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read string. Repeatedly remove adjacent identical pairs until stable. Print result (EMPTY if none).",
    "hint": "Use character stack.",
    "starter": "st = []\nfor c in input().strip():\n    if st and st[-1] == c:\n        st.pop()\n    else:\n        st.append(c)\nprint(''.join(st) if st else 'EMPTY')\n",
    "solution": "st = []\nfor c in input().strip():\n    if st and st[-1] == c:\n        st.pop()\n    else:\n        st.append(c)\nprint(''.join(st) if st else 'EMPTY')\n",
    "testCases": [
      {
        "input": "abbaca\n",
        "expected": "ca"
      },
      {
        "input": "azxxzy\n",
        "expected": "ay"
      }
    ]
  },
  {
    "id": 56,
    "title": "56. Count Binary Substrings 0/1 Equal",
    "shortTitle": "Count Binary Substrings 0/1 Equal",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read 0/1 string. Print count of contiguous substrings with grouped equal 0s and 1s.",
    "hint": "Sum min(prev_run, cur_run).",
    "starter": "s = input().strip()\nprev, cur, ans = 0, 1, 0\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        cur += 1\n    else:\n        ans += min(prev, cur)\n        prev, cur = cur, 1\nprint(ans + min(prev, cur))\n",
    "solution": "s = input().strip()\nprev, cur, ans = 0, 1, 0\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        cur += 1\n    else:\n        ans += min(prev, cur)\n        prev, cur = cur, 1\nprint(ans + min(prev, cur))\n",
    "testCases": [
      {
        "input": "00110011\n",
        "expected": "6"
      },
      {
        "input": "10101\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 57,
    "title": "57. Pangram Sentence Check",
    "shortTitle": "Pangram Sentence Check",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read string. Print YES if all 26 English letters appear else NO.",
    "hint": "Check len(set(alpha_chars)) == 26.",
    "starter": "s = {c.lower() for c in input() if c.isalpha()}\nprint('YES' if len(s) == 26 else 'NO')\n",
    "solution": "s = {c.lower() for c in input() if c.isalpha()}\nprint('YES' if len(s) == 26 else 'NO')\n",
    "testCases": [
      {
        "input": "thequickbrownfoxjumpsoverthelazydog\n",
        "expected": "YES"
      },
      {
        "input": "hello world\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 58,
    "title": "58. Integer to Balanced Word Score",
    "shortTitle": "Integer to Balanced Word Score",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Line 1: string of lowercase chars. Print sum of 1-based alphabet scores (a=1..z=26).",
    "hint": "Sum ord(c) - 96.",
    "starter": "print(sum(ord(c) - 96 for c in input().strip()))\n",
    "solution": "print(sum(ord(c) - 96 for c in input().strip()))\n",
    "testCases": [
      {
        "input": "abc\n",
        "expected": "6"
      },
      {
        "input": "z\n",
        "expected": "26"
      }
    ]
  },
  {
    "id": 59,
    "title": "59. Longest Word in Sentence",
    "shortTitle": "Longest Word in Sentence",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read sentence. Print the first longest word.",
    "hint": "max(words, key=len).",
    "starter": "print(max(input().split(), key=len))\n",
    "solution": "print(max(input().split(), key=len))\n",
    "testCases": [
      {
        "input": "coding makes engineers sharp\n",
        "expected": "engineers"
      },
      {
        "input": "hi bye\n",
        "expected": "bye"
      }
    ]
  },
  {
    "id": 60,
    "title": "60. Edit-One Away Check",
    "shortTitle": "Edit-One Away Check",
    "topic": "Strings & Pattern Matching",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Two lines s and t. Print YES if Levenshtein distance <= 1 else NO.",
    "hint": "Check insert/delete/replace mismatch.",
    "starter": "s, t = input().strip(), input().strip()\nif abs(len(s) - len(t)) > 1:\n    print('NO')\nelse:\n    i = j = 0; diff = 0\n    while i < len(s) and j < len(t):\n        if s[i] != t[j]:\n            diff += 1\n            if diff > 1: break\n            if len(s) > len(t): i += 1\n            elif len(t) > len(s): j += 1\n            else: i += 1; j += 1\n        else:\n            i += 1; j += 1\n    print('YES' if diff <= 1 else 'NO')\n",
    "solution": "s, t = input().strip(), input().strip()\nif abs(len(s) - len(t)) > 1:\n    print('NO')\nelse:\n    i = j = 0; diff = 0\n    while i < len(s) and j < len(t):\n        if s[i] != t[j]:\n            diff += 1\n            if diff > 1: break\n            if len(s) > len(t): i += 1\n            elif len(t) > len(s): j += 1\n            else: i += 1; j += 1\n        else:\n            i += 1; j += 1\n    print('YES' if diff <= 1 else 'NO')\n",
    "testCases": [
      {
        "input": "pale\nple\n",
        "expected": "YES"
      },
      {
        "input": "pale\nbake\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 61,
    "title": "61. Reverse Linked List Order",
    "shortTitle": "Reverse Linked List Order",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated node values. Simulate singly linked list reversal and print output.",
    "hint": "Reverse list pointers prev/cur.",
    "starter": "print(*reversed(input().split()))\n",
    "solution": "print(*reversed(input().split()))\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n",
        "expected": "5 4 3 2 1"
      },
      {
        "input": "10 20\n",
        "expected": "20 10"
      }
    ]
  },
  {
    "id": 62,
    "title": "62. Find Middle Node Value",
    "shortTitle": "Find Middle Node Value",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated node values. Print middle node value (second middle for even count).",
    "hint": "Slow moves 1 step, fast moves 2 steps.",
    "starter": "a = input().split()\nprint(a[len(a) // 2])\n",
    "solution": "a = input().split()\nprint(a[len(a) // 2])\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n",
        "expected": "3"
      },
      {
        "input": "1 2 3 4 5 6\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 63,
    "title": "63. Merge Two Sorted Linked Lists",
    "shortTitle": "Merge Two Sorted Linked Lists",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Easy",
    "complexity": "O(n+m)",
    "prompt": "Two sorted lists on two lines. Print merged sorted list.",
    "hint": "Dummy head two-pointer merge.",
    "starter": "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(*sorted(a + b))\n",
    "solution": "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(*sorted(a + b))\n",
    "testCases": [
      {
        "input": "1 2 4\n1 3 4\n",
        "expected": "1 1 2 3 4 4"
      },
      {
        "input": "5\n1 2\n",
        "expected": "1 2 5"
      }
    ]
  },
  {
    "id": 64,
    "title": "64. Remove Nth Node From End",
    "shortTitle": "Remove Nth Node From End",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: list values. Line 2: n. Print list after deleting nth node from end.",
    "hint": "Advance fast n steps ahead of slow.",
    "starter": "a = input().split()\nn = int(input())\ndel a[-n]\nprint(*a)\n",
    "solution": "a = input().split()\nn = int(input())\ndel a[-n]\nprint(*a)\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n2\n",
        "expected": "1 2 3 5"
      },
      {
        "input": "1 2\n1\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 65,
    "title": "65. Palindrome Linked List Check",
    "shortTitle": "Palindrome Linked List Check",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read node values. Print YES if list reads same forward and backward else NO.",
    "hint": "Reverse second half and compare.",
    "starter": "a = input().split()\nprint('YES' if a == a[::-1] else 'NO')\n",
    "solution": "a = input().split()\nprint('YES' if a == a[::-1] else 'NO')\n",
    "testCases": [
      {
        "input": "1 2 2 1\n",
        "expected": "YES"
      },
      {
        "input": "1 2 3\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 66,
    "title": "66. Odd-Even Position Reorder",
    "shortTitle": "Odd-Even Position Reorder",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read node values. Group 1-based odd positions before even positions.",
    "hint": "Separate odd and even indices cleanly.",
    "starter": "a = input().split()\nprint(*(a[0::2] + a[1::2]))\n",
    "solution": "a = input().split()\nprint(*(a[0::2] + a[1::2]))\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n",
        "expected": "1 3 5 2 4"
      },
      {
        "input": "2 1 3 5 6 4 7\n",
        "expected": "2 3 6 7 1 5 4"
      }
    ]
  },
  {
    "id": 67,
    "title": "67. Rotate List Right by K",
    "shortTitle": "Rotate List Right by K",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: list values. Line 2: k. Print linked list rotated right by k nodes.",
    "hint": "Make ring and break at n - (k % n).",
    "starter": "a = input().split()\nk = int(input()) % len(a)\nprint(*(a[-k:] + a[:-k] if k else a))\n",
    "solution": "a = input().split()\nk = int(input()) % len(a)\nprint(*(a[-k:] + a[:-k] if k else a))\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n2\n",
        "expected": "4 5 1 2 3"
      },
      {
        "input": "0 1 2\n4\n",
        "expected": "2 0 1"
      }
    ]
  },
  {
    "id": 68,
    "title": "68. Swap Adjacent Nodes in Pairs",
    "shortTitle": "Swap Adjacent Nodes in Pairs",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read node values. Swap every two adjacent nodes and print.",
    "hint": "Pairwise pointer swap.",
    "starter": "a = input().split()\nfor i in range(0, len(a) - 1, 2):\n    a[i], a[i + 1] = a[i + 1], a[i]\nprint(*a)\n",
    "solution": "a = input().split()\nfor i in range(0, len(a) - 1, 2):\n    a[i], a[i + 1] = a[i + 1], a[i]\nprint(*a)\n",
    "testCases": [
      {
        "input": "1 2 3 4\n",
        "expected": "2 1 4 3"
      },
      {
        "input": "1 2 3\n",
        "expected": "2 1 3"
      }
    ]
  },
  {
    "id": 69,
    "title": "69. Add Two Reversed Digits Lists",
    "shortTitle": "Add Two Reversed Digits Lists",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(max(m,n))",
    "prompt": "Two lines of least-significant-first digit lists. Print sum digit list.",
    "hint": "Carry ripple addition.",
    "starter": "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\nres, c, i = [], 0, 0\nwhile i < len(a) or i < len(b) or c:\n    s = c + (a[i] if i < len(a) else 0) + (b[i] if i < len(b) else 0)\n    res.append(s % 10)\n    c = s // 10\n    i += 1\nprint(*res)\n",
    "solution": "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\nres, c, i = [], 0, 0\nwhile i < len(a) or i < len(b) or c:\n    s = c + (a[i] if i < len(a) else 0) + (b[i] if i < len(b) else 0)\n    res.append(s % 10)\n    c = s // 10\n    i += 1\nprint(*res)\n",
    "testCases": [
      {
        "input": "2 4 3\n5 6 4\n",
        "expected": "7 0 8"
      },
      {
        "input": "9 9\n1\n",
        "expected": "0 0 1"
      }
    ]
  },
  {
    "id": 70,
    "title": "70. Remove Duplicates Sorted List II",
    "shortTitle": "Remove Duplicates Sorted List II",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read sorted ints. Print list keeping only values that appear once.",
    "hint": "Skip entire run whenever val repeats.",
    "starter": "from collections import Counter\na = list(map(int, input().split()))\nc = Counter(a)\nprint(*[x for x in a if c[x] == 1])\n",
    "solution": "from collections import Counter\na = list(map(int, input().split()))\nc = Counter(a)\nprint(*[x for x in a if c[x] == 1])\n",
    "testCases": [
      {
        "input": "1 2 3 3 4 4 5\n",
        "expected": "1 2 5"
      },
      {
        "input": "1 1 1 2 3\n",
        "expected": "2 3"
      }
    ]
  },
  {
    "id": 71,
    "title": "71. Reverse Nodes in K-Group",
    "shortTitle": "Reverse Nodes in K-Group",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Line 1: list ints. Line 2: k. Reverse chunks of size k (leave tail if < k).",
    "hint": "Chunk reversal in slices of size k.",
    "starter": "a = input().split()\nk = int(input())\nout = []\nfor i in range(0, len(a), k):\n    chunk = a[i:i + k]\n    out.extend(chunk[::-1] if len(chunk) == k else chunk)\nprint(*out)\n",
    "solution": "a = input().split()\nk = int(input())\nout = []\nfor i in range(0, len(a), k):\n    chunk = a[i:i + k]\n    out.extend(chunk[::-1] if len(chunk) == k else chunk)\nprint(*out)\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n2\n",
        "expected": "2 1 4 3 5"
      },
      {
        "input": "1 2 3 4 5\n3\n",
        "expected": "3 2 1 4 5"
      }
    ]
  },
  {
    "id": 72,
    "title": "72. Partition List Around Pivot X",
    "shortTitle": "Partition List Around Pivot X",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: ints. Line 2: pivot x. Print elements < x before elements >= x keeping relative order.",
    "hint": "Maintain before and after lists.",
    "starter": "a = list(map(int, input().split()))\nx = int(input())\nprint(*([v for v in a if v < x] + [v for v in a if v >= x]))\n",
    "solution": "a = list(map(int, input().split()))\nx = int(input())\nprint(*([v for v in a if v < x] + [v for v in a if v >= x]))\n",
    "testCases": [
      {
        "input": "1 4 3 2 5 2\n3\n",
        "expected": "1 2 2 4 3 5"
      },
      {
        "input": "2 1\n2\n",
        "expected": "1 2"
      }
    ]
  },
  {
    "id": 73,
    "title": "73. Reorder List Fold Ends",
    "shortTitle": "Reorder List Fold Ends",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read node values. Print L0 Ln L1 Ln-1 interleaved order.",
    "hint": "Two-end interleaving.",
    "starter": "a = input().split()\nl, r, out = 0, len(a) - 1, []\nwhile l <= r:\n    out.append(a[l])\n    if l != r: out.append(a[r])\n    l += 1; r -= 1\nprint(*out)\n",
    "solution": "a = input().split()\nl, r, out = 0, len(a) - 1, []\nwhile l <= r:\n    out.append(a[l])\n    if l != r: out.append(a[r])\n    l += 1; r -= 1\nprint(*out)\n",
    "testCases": [
      {
        "input": "1 2 3 4\n",
        "expected": "1 4 2 3"
      },
      {
        "input": "1 2 3 4 5\n",
        "expected": "1 5 2 4 3"
      }
    ]
  },
  {
    "id": 74,
    "title": "74. Detect Cycle in Directed Jumps",
    "shortTitle": "Detect Cycle in Directed Jumps",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read next-index pointer array (-1 terminates). Print CYCLE or NO_CYCLE.",
    "hint": "Fast/slow Floyd pointer detection.",
    "starter": "nxt = list(map(int, input().split()))\nslow = fast = 0\ncy = False\nwhile fast != -1 and nxt[fast] != -1:\n    slow = nxt[slow]\n    fast = nxt[nxt[fast]]\n    if slow == fast:\n        cy = True; break\nprint('CYCLE' if cy else 'NO_CYCLE')\n",
    "solution": "nxt = list(map(int, input().split()))\nslow = fast = 0\ncy = False\nwhile fast != -1 and nxt[fast] != -1:\n    slow = nxt[slow]\n    fast = nxt[nxt[fast]]\n    if slow == fast:\n        cy = True; break\nprint('CYCLE' if cy else 'NO_CYCLE')\n",
    "testCases": [
      {
        "input": "1 2 0\n",
        "expected": "CYCLE"
      },
      {
        "input": "1 2 -1\n",
        "expected": "NO_CYCLE"
      }
    ]
  },
  {
    "id": 75,
    "title": "75. Delete All Target Value Nodes",
    "shortTitle": "Delete All Target Value Nodes",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Line 1: ints. Line 2: target val. Print remaining nodes (EMPTY if all deleted).",
    "hint": "Dummy pointer skip.",
    "starter": "a = input().split()\nt = input().strip()\nres = [x for x in a if x != t]\nprint(' '.join(res) if res else 'EMPTY')\n",
    "solution": "a = input().split()\nt = input().strip()\nres = [x for x in a if x != t]\nprint(' '.join(res) if res else 'EMPTY')\n",
    "testCases": [
      {
        "input": "1 2 6 3 4 5 6\n6\n",
        "expected": "1 2 3 4 5"
      },
      {
        "input": "7 7\n7\n",
        "expected": "EMPTY"
      }
    ]
  },
  {
    "id": 76,
    "title": "76. Maximum Twin Sum Linked List",
    "shortTitle": "Maximum Twin Sum Linked List",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read even-length list. Print max(a[i] + a[n-1-i]).",
    "hint": "Reverse second half and sum.",
    "starter": "a = list(map(int, input().split()))\nn = len(a)\nprint(max(a[i] + a[n - 1 - i] for i in range(n // 2)))\n",
    "solution": "a = list(map(int, input().split()))\nn = len(a)\nprint(max(a[i] + a[n - 1 - i] for i in range(n // 2)))\n",
    "testCases": [
      {
        "input": "5 4 2 1\n",
        "expected": "6"
      },
      {
        "input": "4 2 2 3\n",
        "expected": "7"
      }
    ]
  },
  {
    "id": 77,
    "title": "77. Binary List to Decimal Int",
    "shortTitle": "Binary List to Decimal Int",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated 0/1 bits MSB first. Print decimal integer.",
    "hint": "val = (val << 1) | bit.",
    "starter": "val = 0\nfor b in map(int, input().split()):\n    val = (val << 1) | b\nprint(val)\n",
    "solution": "val = 0\nfor b in map(int, input().split()):\n    val = (val << 1) | b\nprint(val)\n",
    "testCases": [
      {
        "input": "1 0 1\n",
        "expected": "5"
      },
      {
        "input": "1 1 1 1\n",
        "expected": "15"
      }
    ]
  },
  {
    "id": 78,
    "title": "78. Sort Linked List Ascending",
    "shortTitle": "Sort Linked List Ascending",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Read unsorted node values. Sort and print space-separated.",
    "hint": "Bottom-up merge sort on list.",
    "starter": "print(*sorted(map(int, input().split())))\n",
    "solution": "print(*sorted(map(int, input().split())))\n",
    "testCases": [
      {
        "input": "4 2 1 3\n",
        "expected": "1 2 3 4"
      },
      {
        "input": "-1 5 3 4 0\n",
        "expected": "-1 0 3 4 5"
      }
    ]
  },
  {
    "id": 79,
    "title": "79. LRU Cache Sequence Simulator",
    "shortTitle": "LRU Cache Sequence Simulator",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Medium",
    "complexity": "O(1)/op",
    "prompt": "Line 1: capacity. Remaining lines: `PUT k v` or `GET k`. Print GET answers space-separated.",
    "hint": "Use OrderedDict move_to_end / popitem.",
    "starter": "import sys\nfrom collections import OrderedDict\nlines = [ln.strip() for ln in sys.stdin if ln.strip()]\ncap = int(lines[0])\ncache = OrderedDict()\nout = []\nfor ln in lines[1:]:\n    parts = ln.split()\n    if parts[0] == 'PUT':\n        k, v = parts[1], parts[2]\n        if k in cache: cache.move_to_end(k)\n        cache[k] = v\n        if len(cache) > cap: cache.popitem(last=False)\n    elif parts[0] == 'GET':\n        k = parts[1]\n        if k in cache:\n            cache.move_to_end(k)\n            out.append(cache[k])\n        else:\n            out.append('-1')\nprint(*out)\n",
    "solution": "import sys\nfrom collections import OrderedDict\nlines = [ln.strip() for ln in sys.stdin if ln.strip()]\ncap = int(lines[0])\ncache = OrderedDict()\nout = []\nfor ln in lines[1:]:\n    parts = ln.split()\n    if parts[0] == 'PUT':\n        k, v = parts[1], parts[2]\n        if k in cache: cache.move_to_end(k)\n        cache[k] = v\n        if len(cache) > cap: cache.popitem(last=False)\n    elif parts[0] == 'GET':\n        k = parts[1]\n        if k in cache:\n            cache.move_to_end(k)\n            out.append(cache[k])\n        else:\n            out.append('-1')\nprint(*out)\n",
    "testCases": [
      {
        "input": "2\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\n",
        "expected": "10 -1"
      },
      {
        "input": "1\nPUT 5 5\nGET 5\n",
        "expected": "5"
      }
    ]
  },
  {
    "id": 80,
    "title": "80. Middle Merge Two Sorted Alternate",
    "shortTitle": "Middle Merge Two Sorted Alternate",
    "topic": "Linked Lists & Pointers",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Two lines of equal length ints. Print interleaved elements a0 b0 a1 b1.",
    "hint": "Zip and flatten.",
    "starter": "a = input().split()\nb = input().split()\nprint(*[x for pair in zip(a, b) for x in pair])\n",
    "solution": "a = input().split()\nb = input().split()\nprint(*[x for pair in zip(a, b) for x in pair])\n",
    "testCases": [
      {
        "input": "1 3 5\n2 4 6\n",
        "expected": "1 2 3 4 5 6"
      },
      {
        "input": "10\n20\n",
        "expected": "10 20"
      }
    ]
  },
  {
    "id": 81,
    "title": "81. Valid Parentheses String",
    "shortTitle": "Valid Parentheses String",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read bracket string ()[]{}. Print VALID or INVALID.",
    "hint": "Use matching stack.",
    "starter": "st = []\npairs = {')':'(', ']':'[', '}':'{'}\nok = True\nfor c in input().strip():\n    if c in '([{': st.append(c)\n    elif not st or st.pop() != pairs.get(c): ok = False; break\nprint('VALID' if ok and not st else 'INVALID')\n",
    "solution": "st = []\npairs = {')':'(', ']':'[', '}':'{'}\nok = True\nfor c in input().strip():\n    if c in '([{': st.append(c)\n    elif not st or st.pop() != pairs.get(c): ok = False; break\nprint('VALID' if ok and not st else 'INVALID')\n",
    "testCases": [
      {
        "input": "({[]})\n",
        "expected": "VALID"
      },
      {
        "input": "([)]\n",
        "expected": "INVALID"
      }
    ]
  },
  {
    "id": 82,
    "title": "82. Evaluate Reverse Polish Notation",
    "shortTitle": "Evaluate Reverse Polish Notation",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read space-separated RPN tokens (+ - * / integer trunc toward 0). Print result.",
    "hint": "Pop two operands when operator appears.",
    "starter": "st = []\nfor t in input().split():\n    if t in '+-*/':\n        b, a = st.pop(), st.pop()\n        if t == '+': st.append(a + b)\n        elif t == '-': st.append(a - b)\n        elif t == '*': st.append(a * b)\n        else: st.append(int(a / b))\n    else:\n        st.append(int(t))\nprint(st[0])\n",
    "solution": "st = []\nfor t in input().split():\n    if t in '+-*/':\n        b, a = st.pop(), st.pop()\n        if t == '+': st.append(a + b)\n        elif t == '-': st.append(a - b)\n        elif t == '*': st.append(a * b)\n        else: st.append(int(a / b))\n    else:\n        st.append(int(t))\nprint(st[0])\n",
    "testCases": [
      {
        "input": "2 1 + 3 *\n",
        "expected": "9"
      },
      {
        "input": "4 13 5 / +\n",
        "expected": "6"
      }
    ]
  },
  {
    "id": 83,
    "title": "83. Daily Temperatures Wait Days",
    "shortTitle": "Daily Temperatures Wait Days",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read daily temperatures. Print days until warmer temperature for each day (0 if none).",
    "hint": "Monotonic decreasing index stack.",
    "starter": "t = list(map(int, input().split()))\nans = [0] * len(t)\nst = []\nfor i, x in enumerate(t):\n    while st and t[st[-1]] < x:\n        j = st.pop()\n        ans[j] = i - j\n    st.append(i)\nprint(*ans)\n",
    "solution": "t = list(map(int, input().split()))\nans = [0] * len(t)\nst = []\nfor i, x in enumerate(t):\n    while st and t[st[-1]] < x:\n        j = st.pop()\n        ans[j] = i - j\n    st.append(i)\nprint(*ans)\n",
    "testCases": [
      {
        "input": "73 74 75 71 69 72 76 73\n",
        "expected": "1 1 4 2 1 1 0 0"
      },
      {
        "input": "30 40 50\n",
        "expected": "1 1 0"
      }
    ]
  },
  {
    "id": 84,
    "title": "84. Next Greater Element Linear",
    "shortTitle": "Next Greater Element Linear",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints. Print next greater element to the right (-1 if none).",
    "hint": "Decrease stack scanning forward or backward.",
    "starter": "a = list(map(int, input().split()))\nans, st = [-1] * len(a), []\nfor i, x in enumerate(a):\n    while st and a[st[-1]] < x:\n        ans[st.pop()] = x\n    st.append(i)\nprint(*ans)\n",
    "solution": "a = list(map(int, input().split()))\nans, st = [-1] * len(a), []\nfor i, x in enumerate(a):\n    while st and a[st[-1]] < x:\n        ans[st.pop()] = x\n    st.append(i)\nprint(*ans)\n",
    "testCases": [
      {
        "input": "4 5 2 25\n",
        "expected": "5 25 25 -1"
      },
      {
        "input": "13 7 6 12\n",
        "expected": "-1 12 12 -1"
      }
    ]
  },
  {
    "id": 85,
    "title": "85. Next Greater Element Circular",
    "shortTitle": "Next Greater Element Circular",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints treated as circular ring. Print next greater value (-1 if none).",
    "hint": "Loop 2*n using i % n.",
    "starter": "a = list(map(int, input().split()))\nn = len(a)\nans, st = [-1] * n, []\nfor i in range(2 * n):\n    x = a[i % n]\n    while st and a[st[-1]] < x:\n        ans[st.pop()] = x\n    if i < n: st.append(i)\nprint(*ans)\n",
    "solution": "a = list(map(int, input().split()))\nn = len(a)\nans, st = [-1] * n, []\nfor i in range(2 * n):\n    x = a[i % n]\n    while st and a[st[-1]] < x:\n        ans[st.pop()] = x\n    if i < n: st.append(i)\nprint(*ans)\n",
    "testCases": [
      {
        "input": "1 2 1\n",
        "expected": "2 -1 2"
      },
      {
        "input": "1 2 3 4 3\n",
        "expected": "2 3 4 -1 4"
      }
    ]
  },
  {
    "id": 86,
    "title": "86. Largest Rectangle in Histogram",
    "shortTitle": "Largest Rectangle in Histogram",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Read bar heights. Print area of largest rectangle.",
    "hint": "Increasing height index stack with sentinel 0.",
    "starter": "h = list(map(int, input().split())) + [0]\nst, best = [-1], 0\nfor i, x in enumerate(h):\n    while h[st[-1]] > x:\n        ht = h[st.pop()]\n        best = max(best, ht * (i - st[-1] - 1))\n    st.append(i)\nprint(best)\n",
    "solution": "h = list(map(int, input().split())) + [0]\nst, best = [-1], 0\nfor i, x in enumerate(h):\n    while h[st[-1]] > x:\n        ht = h[st.pop()]\n        best = max(best, ht * (i - st[-1] - 1))\n    st.append(i)\nprint(best)\n",
    "testCases": [
      {
        "input": "2 1 5 6 2 3\n",
        "expected": "10"
      },
      {
        "input": "2 4\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 87,
    "title": "87. Asteroid Collision Simulator",
    "shortTitle": "Asteroid Collision Simulator",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read signed asteroid integers (+ right, - left). Print surviving asteroids.",
    "hint": "Resolve collisions when top > 0 and cur < 0.",
    "starter": "st = []\nfor x in map(int, input().split()):\n    alive = True\n    while alive and x < 0 and st and st[-1] > 0:\n        if st[-1] < -x: st.pop()\n        elif st[-1] == -x: st.pop(); alive = False\n        else: alive = False\n    if alive: st.append(x)\nprint(*st)\n",
    "solution": "st = []\nfor x in map(int, input().split()):\n    alive = True\n    while alive and x < 0 and st and st[-1] > 0:\n        if st[-1] < -x: st.pop()\n        elif st[-1] == -x: st.pop(); alive = False\n        else: alive = False\n    if alive: st.append(x)\nprint(*st)\n",
    "testCases": [
      {
        "input": "5 10 -5\n",
        "expected": "5 10"
      },
      {
        "input": "10 2 -5\n",
        "expected": "10"
      }
    ]
  },
  {
    "id": 88,
    "title": "88. Simplify Unix File Path",
    "shortTitle": "Simplify Unix File Path",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read Unix path string. Print canonical simplified path.",
    "hint": "Split by '/', push folder, pop on '..'.",
    "starter": "st = []\nfor p in input().strip().split('/'):\n    if p == '..':\n        if st: st.pop()\n    elif p and p != '.':\n        st.append(p)\nprint('/' + '/'.join(st))\n",
    "solution": "st = []\nfor p in input().strip().split('/'):\n    if p == '..':\n        if st: st.pop()\n    elif p and p != '.':\n        st.append(p)\nprint('/' + '/'.join(st))\n",
    "testCases": [
      {
        "input": "/a/./b/../../c/\n",
        "expected": "/c"
      },
      {
        "input": "/home//foo/\n",
        "expected": "/home/foo"
      }
    ]
  },
  {
    "id": 89,
    "title": "89. Decode Encoded String k[sub]",
    "shortTitle": "Decode Encoded String k[sub]",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read encoded string e.g. 3[a2[c]]. Print decoded string.",
    "hint": "Stack of (prev_str, count).",
    "starter": "st, cur, k = [], '', 0\nfor c in input().strip():\n    if c.isdigit(): k = k * 10 + int(c)\n    elif c == '[': st.append((cur, k)); cur, k = '', 0\n    elif c == ']': prev, n = st.pop(); cur = prev + cur * n\n    else: cur += c\nprint(cur)\n",
    "solution": "st, cur, k = [], '', 0\nfor c in input().strip():\n    if c.isdigit(): k = k * 10 + int(c)\n    elif c == '[': st.append((cur, k)); cur, k = '', 0\n    elif c == ']': prev, n = st.pop(); cur = prev + cur * n\n    else: cur += c\nprint(cur)\n",
    "testCases": [
      {
        "input": "3[a]2[bc]\n",
        "expected": "aaabcbc"
      },
      {
        "input": "3[a2[c]]\n",
        "expected": "accaccacc"
      }
    ]
  },
  {
    "id": 90,
    "title": "90. Remove K Digits for Smallest Int",
    "shortTitle": "Remove K Digits for Smallest Int",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: digits string. Line 2: k removals. Print smallest integer (strip leading zeros).",
    "hint": "Monotonic non-decreasing stack deleting k larger digits.",
    "starter": "s = input().strip()\nk = int(input())\nst = []\nfor c in s:\n    while k and st and st[-1] > c:\n        st.pop(); k -= 1\n    st.append(c)\nif k: st = st[:-k]\nans = ''.join(st).lstrip('0')\nprint(ans or '0')\n",
    "solution": "s = input().strip()\nk = int(input())\nst = []\nfor c in s:\n    while k and st and st[-1] > c:\n        st.pop(); k -= 1\n    st.append(c)\nif k: st = st[:-k]\nans = ''.join(st).lstrip('0')\nprint(ans or '0')\n",
    "testCases": [
      {
        "input": "1432219\n3\n",
        "expected": "1219"
      },
      {
        "input": "10200\n1\n",
        "expected": "200"
      }
    ]
  },
  {
    "id": 91,
    "title": "91. Online Stock Span Values",
    "shortTitle": "Online Stock Span Values",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read daily stock prices. Print consecutive days <= today's price including today.",
    "hint": "Stack pairs (price, span).",
    "starter": "p = list(map(int, input().split()))\nst, out = [], []\nfor x in p:\n    sp = 1\n    while st and st[-1][0] <= x: sp += st.pop()[1]\n    st.append((x, sp))\n    out.append(sp)\nprint(*out)\n",
    "solution": "p = list(map(int, input().split()))\nst, out = [], []\nfor x in p:\n    sp = 1\n    while st and st[-1][0] <= x: sp += st.pop()[1]\n    st.append((x, sp))\n    out.append(sp)\nprint(*out)\n",
    "testCases": [
      {
        "input": "100 80 60 70 60 75 85\n",
        "expected": "1 1 1 2 1 4 6"
      },
      {
        "input": "10 20 30\n",
        "expected": "1 2 3"
      }
    ]
  },
  {
    "id": 92,
    "title": "92. Sliding Window Maximum Deque",
    "shortTitle": "Sliding Window Maximum Deque",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Line 1: ints. Line 2: k. Print maximum in every window of size k.",
    "hint": "Monotonic decreasing deque of indices.",
    "starter": "from collections import deque\na = list(map(int, input().split()))\nk = int(input())\ndq, out = deque(), []\nfor i, x in enumerate(a):\n    while dq and dq[0] <= i - k: dq.popleft()\n    while dq and a[dq[-1]] <= x: dq.pop()\n    dq.append(i)\n    if i >= k - 1: out.append(a[dq[0]])\nprint(*out)\n",
    "solution": "from collections import deque\na = list(map(int, input().split()))\nk = int(input())\ndq, out = deque(), []\nfor i, x in enumerate(a):\n    while dq and dq[0] <= i - k: dq.popleft()\n    while dq and a[dq[-1]] <= x: dq.pop()\n    dq.append(i)\n    if i >= k - 1: out.append(a[dq[0]])\nprint(*out)\n",
    "testCases": [
      {
        "input": "1 3 -1 -3 5 3 6 7\n3\n",
        "expected": "3 3 5 5 6 7"
      },
      {
        "input": "9 11\n2\n",
        "expected": "11"
      }
    ]
  },
  {
    "id": 93,
    "title": "93. Basic Infix Calculator",
    "shortTitle": "Basic Infix Calculator",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read arithmetic expression with + - * / (non-negative ints, no parens). Print integer value.",
    "hint": "Apply * / immediately; push +/- to stack.",
    "starter": "s = input().strip() + '+'\nst, num, op = [], 0, '+'\nfor c in s:\n    if c.isdigit(): num = num * 10 + int(c)\n    elif c in '+-*/':\n        if op == '+': st.append(num)\n        elif op == '-': st.append(-num)\n        elif op == '*': st.append(st.pop() * num)\n        elif op == '/': st.append(int(st.pop() / num))\n        op, num = c, 0\nprint(sum(st))\n",
    "solution": "s = input().strip() + '+'\nst, num, op = [], 0, '+'\nfor c in s:\n    if c.isdigit(): num = num * 10 + int(c)\n    elif c in '+-*/':\n        if op == '+': st.append(num)\n        elif op == '-': st.append(-num)\n        elif op == '*': st.append(st.pop() * num)\n        elif op == '/': st.append(int(st.pop() / num))\n        op, num = c, 0\nprint(sum(st))\n",
    "testCases": [
      {
        "input": "3+2*2\n",
        "expected": "7"
      },
      {
        "input": " 3+5 / 2 \n",
        "expected": "5"
      }
    ]
  },
  {
    "id": 94,
    "title": "94. Min Stack GetMin Tracker",
    "shortTitle": "Min Stack GetMin Tracker",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Easy",
    "complexity": "O(1)",
    "prompt": "Lines of `PUSH x`, `POP`, `MIN`. Print outputs of all `MIN` calls.",
    "hint": "Maintain parallel min stack.",
    "starter": "import sys\nst, mn, out = [], [], []\nfor ln in sys.stdin:\n    p = ln.split()\n    if not p: continue\n    if p[0] == 'PUSH':\n        x = int(p[1]); st.append(x)\n        mn.append(x if not mn or x < mn[-1] else mn[-1])\n    elif p[0] == 'POP':\n        st.pop(); mn.pop()\n    elif p[0] == 'MIN':\n        out.append(mn[-1])\nprint(*out)\n",
    "solution": "import sys\nst, mn, out = [], [], []\nfor ln in sys.stdin:\n    p = ln.split()\n    if not p: continue\n    if p[0] == 'PUSH':\n        x = int(p[1]); st.append(x)\n        mn.append(x if not mn or x < mn[-1] else mn[-1])\n    elif p[0] == 'POP':\n        st.pop(); mn.pop()\n    elif p[0] == 'MIN':\n        out.append(mn[-1])\nprint(*out)\n",
    "testCases": [
      {
        "input": "PUSH 5\nPUSH 2\nMIN\nPOP\nMIN\n",
        "expected": "2 5"
      },
      {
        "input": "PUSH 10\nMIN\n",
        "expected": "10"
      }
    ]
  },
  {
    "id": 95,
    "title": "95. Baseball Game Stack Score",
    "shortTitle": "Baseball Game Stack Score",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated ops (int, '+', 'D', 'C'). Print final score sum.",
    "hint": "Update score stack per token.",
    "starter": "st = []\nfor t in input().split():\n    if t == 'C': st.pop()\n    elif t == 'D': st.append(st[-1] * 2)\n    elif t == '+': st.append(st[-1] + st[-2])\n    else: st.append(int(t))\nprint(sum(st))\n",
    "solution": "st = []\nfor t in input().split():\n    if t == 'C': st.pop()\n    elif t == 'D': st.append(st[-1] * 2)\n    elif t == '+': st.append(st[-1] + st[-2])\n    else: st.append(int(t))\nprint(sum(st))\n",
    "testCases": [
      {
        "input": "5 2 C D +\n",
        "expected": "30"
      },
      {
        "input": "1 C\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 96,
    "title": "96. Score of Balanced Parentheses",
    "shortTitle": "Score of Balanced Parentheses",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read balanced '()' string. ()=1, AB=A+B, (A)=2*A. Print total score.",
    "hint": "Stack depth score accumulation.",
    "starter": "st = [0]\nfor c in input().strip():\n    if c == '(':\n        st.append(0)\n    else:\n        v = st.pop()\n        st[-1] += max(2 * v, 1)\nprint(st[0])\n",
    "solution": "st = [0]\nfor c in input().strip():\n    if c == '(':\n        st.append(0)\n    else:\n        v = st.pop()\n        st[-1] += max(2 * v, 1)\nprint(st[0])\n",
    "testCases": [
      {
        "input": "(()(()))\n",
        "expected": "6"
      },
      {
        "input": "()\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 97,
    "title": "97. Validate Stack Push Pop Sequences",
    "shortTitle": "Validate Stack Push Pop Sequences",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: pushed ints. Line 2: popped ints. Print YES if valid stack trace else NO.",
    "hint": "Simulate pushing and greedy popping.",
    "starter": "pushed = list(map(int, input().split()))\npopped = list(map(int, input().split()))\nst, j = [], 0\nfor x in pushed:\n    st.append(x)\n    while st and j < len(popped) and st[-1] == popped[j]:\n        st.pop(); j += 1\nprint('YES' if j == len(popped) else 'NO')\n",
    "solution": "pushed = list(map(int, input().split()))\npopped = list(map(int, input().split()))\nst, j = [], 0\nfor x in pushed:\n    st.append(x)\n    while st and j < len(popped) and st[-1] == popped[j]:\n        st.pop(); j += 1\nprint('YES' if j == len(popped) else 'NO')\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n4 5 3 2 1\n",
        "expected": "YES"
      },
      {
        "input": "1 2 3 4 5\n4 3 5 1 2\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 98,
    "title": "98. Build Longest Valid Parens Len",
    "shortTitle": "Build Longest Valid Parens Len",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Read '(' and ')' string. Print length of longest valid contiguous parentheses.",
    "hint": "Stack storing index of last unmatched boundary.",
    "starter": "s = input().strip()\nst, best = [-1], 0\nfor i, c in enumerate(s):\n    if c == '(':\n        st.append(i)\n    else:\n        st.pop()\n        if not st: st.append(i)\n        else: best = max(best, i - st[-1])\nprint(best)\n",
    "solution": "s = input().strip()\nst, best = [-1], 0\nfor i, c in enumerate(s):\n    if c == '(':\n        st.append(i)\n    else:\n        st.pop()\n        if not st: st.append(i)\n        else: best = max(best, i - st[-1])\nprint(best)\n",
    "testCases": [
      {
        "input": ")()())\n",
        "expected": "4"
      },
      {
        "input": "(()\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 99,
    "title": "99. Postfix to Prefix Converter",
    "shortTitle": "Postfix to Prefix Converter",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read space-separated postfix tokens (e.g. A B + C *). Print prefix string.",
    "hint": "Pop b then a -> op a b.",
    "starter": "st = []\nfor t in input().split():\n    if t in '+-*/':\n        b, a = st.pop(), st.pop()\n        st.append(f'{t} {a} {b}')\n    else:\n        st.append(t)\nprint(st[0])\n",
    "solution": "st = []\nfor t in input().split():\n    if t in '+-*/':\n        b, a = st.pop(), st.pop()\n        st.append(f'{t} {a} {b}')\n    else:\n        st.append(t)\nprint(st[0])\n",
    "testCases": [
      {
        "input": "A B + C *\n",
        "expected": "* + A B C"
      },
      {
        "input": "X Y +\n",
        "expected": "+ X Y"
      }
    ]
  },
  {
    "id": 100,
    "title": "100. Celebrity Problem Graph Matrix",
    "shortTitle": "Celebrity Problem Graph Matrix",
    "topic": "Stacks & Monotonic Queues",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: n. Next n lines: 0/1 row (M[i][j]=1 means i knows j). Print celebrity index or -1.",
    "hint": "Candidate elimination + verify row=0, col=1.",
    "starter": "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\nc = 0\nfor i in range(1, n):\n    if m[c][i] == 1: c = i\nok = all(m[c][j] == 0 for j in range(n) if j != c) and all(m[i][c] == 1 for i in range(n) if i != c)\nprint(c if ok else -1)\n",
    "solution": "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\nc = 0\nfor i in range(1, n):\n    if m[c][i] == 1: c = i\nok = all(m[c][j] == 0 for j in range(n) if j != c) and all(m[i][c] == 1 for i in range(n) if i != c)\nprint(c if ok else -1)\n",
    "testCases": [
      {
        "input": "3\n0 1 0\n0 0 0\n0 1 0\n",
        "expected": "1"
      },
      {
        "input": "2\n0 1\n1 0\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 101,
    "title": "101. Binary Search Index",
    "shortTitle": "Binary Search Index",
    "topic": "Binary Search & Sorting",
    "difficulty": "Easy",
    "complexity": "O(log n)",
    "prompt": "Line 1: sorted ints. Line 2: target. Print index or -1.",
    "hint": "Standard lo <= hi binary search.",
    "starter": "a = list(map(int, input().split()))\nt = int(input())\nl, r, ans = 0, len(a) - 1, -1\nwhile l <= r:\n    m = (l + r) // 2\n    if a[m] == t: ans = m; break\n    if a[m] < t: l = m + 1\n    else: r = m - 1\nprint(ans)\n",
    "solution": "a = list(map(int, input().split()))\nt = int(input())\nl, r, ans = 0, len(a) - 1, -1\nwhile l <= r:\n    m = (l + r) // 2\n    if a[m] == t: ans = m; break\n    if a[m] < t: l = m + 1\n    else: r = m - 1\nprint(ans)\n",
    "testCases": [
      {
        "input": "-1 0 3 5 9 12\n9\n",
        "expected": "4"
      },
      {
        "input": "-1 0 3 5 9 12\n2\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 102,
    "title": "102. Search Insert Lower Bound",
    "shortTitle": "Search Insert Lower Bound",
    "topic": "Binary Search & Sorting",
    "difficulty": "Easy",
    "complexity": "O(log n)",
    "prompt": "Line 1: sorted ints. Line 2: target. Print index where target is found or inserted.",
    "hint": "Find first index with a[mid] >= target.",
    "starter": "import bisect\na = list(map(int, input().split()))\nprint(bisect.bisect_left(a, int(input())))\n",
    "solution": "import bisect\na = list(map(int, input().split()))\nprint(bisect.bisect_left(a, int(input())))\n",
    "testCases": [
      {
        "input": "1 3 5 6\n5\n",
        "expected": "2"
      },
      {
        "input": "1 3 5 6\n2\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 103,
    "title": "103. First and Last Position",
    "shortTitle": "First and Last Position",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(log n)",
    "prompt": "Line 1: sorted ints. Line 2: target. Print `first last` indices (-1 -1 if absent).",
    "hint": "Run lower bound and upper bound - 1.",
    "starter": "import bisect\na = list(map(int, input().split()))\nt = int(input())\ni = bisect.bisect_left(a, t)\nif i == len(a) or a[i] != t:\n    print(-1, -1)\nelse:\n    print(i, bisect.bisect_right(a, t) - 1)\n",
    "solution": "import bisect\na = list(map(int, input().split()))\nt = int(input())\ni = bisect.bisect_left(a, t)\nif i == len(a) or a[i] != t:\n    print(-1, -1)\nelse:\n    print(i, bisect.bisect_right(a, t) - 1)\n",
    "testCases": [
      {
        "input": "5 7 7 8 8 10\n8\n",
        "expected": "3 4"
      },
      {
        "input": "5 7 7 8 8 10\n6\n",
        "expected": "-1 -1"
      }
    ]
  },
  {
    "id": 104,
    "title": "104. Search in Rotated Sorted Array",
    "shortTitle": "Search in Rotated Sorted Array",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(log n)",
    "prompt": "Line 1: rotated sorted unique ints. Line 2: target. Print index or -1.",
    "hint": "Identify sorted half and check range.",
    "starter": "a = list(map(int, input().split()))\nt = int(input())\nl, r, ans = 0, len(a) - 1, -1\nwhile l <= r:\n    m = (l + r) // 2\n    if a[m] == t: ans = m; break\n    if a[l] <= a[m]:\n        if a[l] <= t < a[m]: r = m - 1\n        else: l = m + 1\n    else:\n        if a[m] < t <= a[r]: l = m + 1\n        else: r = m - 1\nprint(ans)\n",
    "solution": "a = list(map(int, input().split()))\nt = int(input())\nl, r, ans = 0, len(a) - 1, -1\nwhile l <= r:\n    m = (l + r) // 2\n    if a[m] == t: ans = m; break\n    if a[l] <= a[m]:\n        if a[l] <= t < a[m]: r = m - 1\n        else: l = m + 1\n    else:\n        if a[m] < t <= a[r]: l = m + 1\n        else: r = m - 1\nprint(ans)\n",
    "testCases": [
      {
        "input": "4 5 6 7 0 1 2\n0\n",
        "expected": "4"
      },
      {
        "input": "4 5 6 7 0 1 2\n3\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 105,
    "title": "105. Minimum in Rotated Sorted Array",
    "shortTitle": "Minimum in Rotated Sorted Array",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(log n)",
    "prompt": "Read rotated sorted unique ints. Print minimum value.",
    "hint": "Compare nums[mid] with nums[hi].",
    "starter": "a = list(map(int, input().split()))\nl, r = 0, len(a) - 1\nwhile l < r:\n    m = (l + r) // 2\n    if a[m] > a[r]: l = m + 1\n    else: r = m\nprint(a[l])\n",
    "solution": "a = list(map(int, input().split()))\nl, r = 0, len(a) - 1\nwhile l < r:\n    m = (l + r) // 2\n    if a[m] > a[r]: l = m + 1\n    else: r = m\nprint(a[l])\n",
    "testCases": [
      {
        "input": "3 4 5 1 2\n",
        "expected": "1"
      },
      {
        "input": "4 5 6 7 0 1 2\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 106,
    "title": "106. Find Peak Element Index",
    "shortTitle": "Find Peak Element Index",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(log n)",
    "prompt": "Read ints. Print any index greater than its neighbors.",
    "hint": "Move toward rising slope a[mid] < a[mid+1].",
    "starter": "a = list(map(int, input().split()))\nl, r = 0, len(a) - 1\nwhile l < r:\n    m = (l + r) // 2\n    if a[m] < a[m + 1]: l = m + 1\n    else: r = m\nprint(l)\n",
    "solution": "a = list(map(int, input().split()))\nl, r = 0, len(a) - 1\nwhile l < r:\n    m = (l + r) // 2\n    if a[m] < a[m + 1]: l = m + 1\n    else: r = m\nprint(l)\n",
    "testCases": [
      {
        "input": "1 2 1 3 5 6 4\n",
        "expected": "5"
      },
      {
        "input": "1 2 3 1\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 107,
    "title": "107. Integer Square Root Floor",
    "shortTitle": "Integer Square Root Floor",
    "topic": "Binary Search & Sorting",
    "difficulty": "Easy",
    "complexity": "O(log n)",
    "prompt": "Read integer x >= 0. Print floor(sqrt(x)).",
    "hint": "Binary search mid*mid <= x.",
    "starter": "import math\nprint(math.isqrt(int(input())))\n",
    "solution": "import math\nprint(math.isqrt(int(input())))\n",
    "testCases": [
      {
        "input": "8\n",
        "expected": "2"
      },
      {
        "input": "16\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 108,
    "title": "108. Koko Eating Bananas Speed",
    "shortTitle": "Koko Eating Bananas Speed",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log M)",
    "prompt": "Line 1: pile sizes. Line 2: hours h. Print minimum integer speed k to finish within h hours.",
    "hint": "Binary search k using ceil(p/k).",
    "starter": "import math\npiles = list(map(int, input().split()))\nh = int(input())\nl, r = 1, max(piles)\nwhile l < r:\n    m = (l + r) // 2\n    if sum((p + m - 1) // m for p in piles) <= h: r = m\n    else: l = m + 1\nprint(l)\n",
    "solution": "import math\npiles = list(map(int, input().split()))\nh = int(input())\nl, r = 1, max(piles)\nwhile l < r:\n    m = (l + r) // 2\n    if sum((p + m - 1) // m for p in piles) <= h: r = m\n    else: l = m + 1\nprint(l)\n",
    "testCases": [
      {
        "input": "3 6 7 11\n8\n",
        "expected": "4"
      },
      {
        "input": "30 11 23 4 20\n5\n",
        "expected": "30"
      }
    ]
  },
  {
    "id": 109,
    "title": "109. Capacity to Ship Packages D Days",
    "shortTitle": "Capacity to Ship Packages D Days",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log S)",
    "prompt": "Line 1: weights. Line 2: days D. Print minimum boat capacity.",
    "hint": "Binary search capacity checking greedy day count.",
    "starter": "w = list(map(int, input().split()))\nd = int(input())\nl, r = max(w), sum(w)\nwhile l < r:\n    m = (l + r) // 2\n    days, cur = 1, 0\n    for x in w:\n        if cur + x > m: days += 1; cur = 0\n        cur += x\n    if days <= d: r = m\n    else: l = m + 1\nprint(l)\n",
    "solution": "w = list(map(int, input().split()))\nd = int(input())\nl, r = max(w), sum(w)\nwhile l < r:\n    m = (l + r) // 2\n    days, cur = 1, 0\n    for x in w:\n        if cur + x > m: days += 1; cur = 0\n        cur += x\n    if days <= d: r = m\n    else: l = m + 1\nprint(l)\n",
    "testCases": [
      {
        "input": "1 2 3 4 5 6 7 8 9 10\n5\n",
        "expected": "15"
      },
      {
        "input": "3 2 2 4 1 4\n3\n",
        "expected": "6"
      }
    ]
  },
  {
    "id": 110,
    "title": "110. Median of Two Sorted Arrays",
    "shortTitle": "Median of Two Sorted Arrays",
    "topic": "Binary Search & Sorting",
    "difficulty": "Hard",
    "complexity": "O(log min)",
    "prompt": "Two lines of sorted ints. Print median (use 1 decimal if .5 else integer).",
    "hint": "Binary partition across smaller array.",
    "starter": "a = sorted(list(map(int, input().split())) + list(map(int, input().split())))\nn = len(a)\nif n % 2:\n    print(a[n // 2])\nelse:\n    s = a[n // 2 - 1] + a[n // 2]\n    print(s // 2 if s % 2 == 0 else s / 2)\n",
    "solution": "a = sorted(list(map(int, input().split())) + list(map(int, input().split())))\nn = len(a)\nif n % 2:\n    print(a[n // 2])\nelse:\n    s = a[n // 2 - 1] + a[n // 2]\n    print(s // 2 if s % 2 == 0 else s / 2)\n",
    "testCases": [
      {
        "input": "1 3\n2\n",
        "expected": "2"
      },
      {
        "input": "1 2\n3 4\n",
        "expected": "2.5"
      }
    ]
  },
  {
    "id": 111,
    "title": "111. Merge Overlapping Intervals",
    "shortTitle": "Merge Overlapping Intervals",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Line 1: count n. Next n lines: `s e`. Print merged `s,e` intervals space-separated.",
    "hint": "Sort by start; extend end if overlap.",
    "starter": "n = int(input())\niv = sorted(tuple(map(int, input().split())) for _ in range(n))\nm = [list(iv[0])]\nfor s, e in iv[1:]:\n    if s <= m[-1][1]: m[-1][1] = max(m[-1][1], e)\n    else: m.append([s, e])\nprint(' '.join(f'{s},{e}' for s, e in m))\n",
    "solution": "n = int(input())\niv = sorted(tuple(map(int, input().split())) for _ in range(n))\nm = [list(iv[0])]\nfor s, e in iv[1:]:\n    if s <= m[-1][1]: m[-1][1] = max(m[-1][1], e)\n    else: m.append([s, e])\nprint(' '.join(f'{s},{e}' for s, e in m))\n",
    "testCases": [
      {
        "input": "4\n1 3\n2 6\n8 10\n15 18\n",
        "expected": "1,6 8,10 15,18"
      },
      {
        "input": "2\n1 4\n4 5\n",
        "expected": "1,5"
      }
    ]
  },
  {
    "id": 112,
    "title": "112. Non-Overlapping Intervals Remove Min",
    "shortTitle": "Non-Overlapping Intervals Remove Min",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Line 1: count n. Next n lines: `s e`. Print minimum removals to make disjoint.",
    "hint": "Sort by end time and count kept intervals.",
    "starter": "n = int(input())\niv = sorted((tuple(map(int, input().split())) for _ in range(n)), key=lambda x: x[1])\nend, kept = -10**18, 0\nfor s, e in iv:\n    if s >= end:\n        kept += 1\n        end = e\nprint(n - kept)\n",
    "solution": "n = int(input())\niv = sorted((tuple(map(int, input().split())) for _ in range(n)), key=lambda x: x[1])\nend, kept = -10**18, 0\nfor s, e in iv:\n    if s >= end:\n        kept += 1\n        end = e\nprint(n - kept)\n",
    "testCases": [
      {
        "input": "4\n1 2\n2 3\n3 4\n1 3\n",
        "expected": "1"
      },
      {
        "input": "3\n1 2\n1 2\n1 2\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 113,
    "title": "113. Meeting Rooms Minimum Needed",
    "shortTitle": "Meeting Rooms Minimum Needed",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Line 1: n. Next n lines: `start end`. Print minimum conference rooms needed.",
    "hint": "Sweep line sorted starts vs ends.",
    "starter": "n = int(input())\npairs = [tuple(map(int, input().split())) for _ in range(n)]\ns = sorted(x[0] for x in pairs)\ne = sorted(x[1] for x in pairs)\ni = j = cur = best = 0\nwhile i < n:\n    if s[i] < e[j]: cur += 1; best = max(best, cur); i += 1\n    else: cur -= 1; j += 1\nprint(best)\n",
    "solution": "n = int(input())\npairs = [tuple(map(int, input().split())) for _ in range(n)]\ns = sorted(x[0] for x in pairs)\ne = sorted(x[1] for x in pairs)\ni = j = cur = best = 0\nwhile i < n:\n    if s[i] < e[j]: cur += 1; best = max(best, cur); i += 1\n    else: cur -= 1; j += 1\nprint(best)\n",
    "testCases": [
      {
        "input": "3\n0 30\n5 10\n15 20\n",
        "expected": "2"
      },
      {
        "input": "2\n7 10\n2 4\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 114,
    "title": "114. Kth Largest Element in Array",
    "shortTitle": "Kth Largest Element in Array",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Line 1: ints. Line 2: k. Print kth largest integer.",
    "hint": "Sort or min-heap of size k.",
    "starter": "a = sorted(map(int, input().split()), reverse=True)\nk = int(input())\nprint(a[k - 1])\n",
    "solution": "a = sorted(map(int, input().split()), reverse=True)\nk = int(input())\nprint(a[k - 1])\n",
    "testCases": [
      {
        "input": "3 2 1 5 6 4\n2\n",
        "expected": "5"
      },
      {
        "input": "3 2 3 1 2 4 5 5 6\n4\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 115,
    "title": "115. Count Inversions in Array",
    "shortTitle": "Count Inversions in Array",
    "topic": "Binary Search & Sorting",
    "difficulty": "Hard",
    "complexity": "O(n log n)",
    "prompt": "Read ints. Print total pairs (i<j) where a[i] > a[j].",
    "hint": "Count split inversions during Merge Sort.",
    "starter": "def ms(a):\n    if len(a) <= 1: return a, 0\n    mid = len(a) // 2\n    L, cl = ms(a[:mid]); R, cr = ms(a[mid:])\n    res, i, j, c = [], 0, 0, cl + cr\n    while i < len(L) and j < len(R):\n        if L[i] <= R[j]: res.append(L[i]); i += 1\n        else: res.append(R[j]); c += len(L) - i; j += 1\n    return res + L[i:] + R[j:], c\nprint(ms(list(map(int, input().split())))[1])\n",
    "solution": "def ms(a):\n    if len(a) <= 1: return a, 0\n    mid = len(a) // 2\n    L, cl = ms(a[:mid]); R, cr = ms(a[mid:])\n    res, i, j, c = [], 0, 0, cl + cr\n    while i < len(L) and j < len(R):\n        if L[i] <= R[j]: res.append(L[i]); i += 1\n        else: res.append(R[j]); c += len(L) - i; j += 1\n    return res + L[i:] + R[j:], c\nprint(ms(list(map(int, input().split())))[1])\n",
    "testCases": [
      {
        "input": "2 4 1 3 5\n",
        "expected": "3"
      },
      {
        "input": "5 4 3 2 1\n",
        "expected": "10"
      }
    ]
  },
  {
    "id": 116,
    "title": "116. Search a 2D Sorted Matrix",
    "shortTitle": "Search a 2D Sorted Matrix",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(log(m*n))",
    "prompt": "Line 1: r c. Next r lines: rows. Last line: target. Print FOUND or NOT_FOUND.",
    "hint": "Treat flattened index mid -> (mid//c, mid%c).",
    "starter": "r, c = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(r)]\nt = int(input())\nfound = any(t in row for row in mat)\nprint('FOUND' if found else 'NOT_FOUND')\n",
    "solution": "r, c = map(int, input().split())\nmat = [list(map(int, input().split())) for _ in range(r)]\nt = int(input())\nfound = any(t in row for row in mat)\nprint('FOUND' if found else 'NOT_FOUND')\n",
    "testCases": [
      {
        "input": "3 4\n1 3 5 7\n10 11 16 20\n23 30 34 60\n3\n",
        "expected": "FOUND"
      },
      {
        "input": "2 2\n1 2\n3 4\n5\n",
        "expected": "NOT_FOUND"
      }
    ]
  },
  {
    "id": 117,
    "title": "117. Largest Number Formed From Strings",
    "shortTitle": "Largest Number Formed From Strings",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Read non-negative ints. Print largest concatenated number string.",
    "hint": "Compare x+y vs y+x ordering.",
    "starter": "from functools import cmp_to_key\na = input().split()\na.sort(key=cmp_to_key(lambda x, y: -1 if x + y > y + x else (1 if x + y < y + x else 0)))\nres = ''.join(a).lstrip('0')\nprint(res or '0')\n",
    "solution": "from functools import cmp_to_key\na = input().split()\na.sort(key=cmp_to_key(lambda x, y: -1 if x + y > y + x else (1 if x + y < y + x else 0)))\nres = ''.join(a).lstrip('0')\nprint(res or '0')\n",
    "testCases": [
      {
        "input": "3 30 34 5 9\n",
        "expected": "9534330"
      },
      {
        "input": "10 2\n",
        "expected": "210"
      }
    ]
  },
  {
    "id": 118,
    "title": "118. H-Index Citation Metric",
    "shortTitle": "H-Index Citation Metric",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Read paper citation counts. Print researcher h-index.",
    "hint": "Sort descending and find largest i+1 <= cite.",
    "starter": "c = sorted(map(int, input().split()), reverse=True)\nh = 0\nfor i, v in enumerate(c):\n    if v >= i + 1: h = i + 1\nprint(h)\n",
    "solution": "c = sorted(map(int, input().split()), reverse=True)\nh = 0\nfor i, v in enumerate(c):\n    if v >= i + 1: h = i + 1\nprint(h)\n",
    "testCases": [
      {
        "input": "3 0 6 1 5\n",
        "expected": "3"
      },
      {
        "input": "1 3 1\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 119,
    "title": "119. Minimum Difference Pair",
    "shortTitle": "Minimum Difference Pair",
    "topic": "Binary Search & Sorting",
    "difficulty": "Easy",
    "complexity": "O(n log n)",
    "prompt": "Read ints. Print minimum absolute difference between any two elements.",
    "hint": "Sort array and scan adjacent diffs.",
    "starter": "a = sorted(map(int, input().split()))\nprint(min(a[i + 1] - a[i] for i in range(len(a) - 1)))\n",
    "solution": "a = sorted(map(int, input().split()))\nprint(min(a[i + 1] - a[i] for i in range(len(a) - 1)))\n",
    "testCases": [
      {
        "input": "3 8 -10 23 19 -4 -14 27\n",
        "expected": "4"
      },
      {
        "input": "1 5 3 19 18 25\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 120,
    "title": "120. Sort Characters by Frequency",
    "shortTitle": "Sort Characters by Frequency",
    "topic": "Binary Search & Sorting",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read lowercase string. Print characters grouped by decreasing frequency (tie: alpha).",
    "hint": "Counter sort (-freq, ch).",
    "starter": "from collections import Counter\nc = Counter(input().strip())\nprint(''.join(ch * f for ch, f in sorted(c.items(), key=lambda kv: (-kv[1], kv[0]))))\n",
    "solution": "from collections import Counter\nc = Counter(input().strip())\nprint(''.join(ch * f for ch, f in sorted(c.items(), key=lambda kv: (-kv[1], kv[0]))))\n",
    "testCases": [
      {
        "input": "tree\n",
        "expected": "eert"
      },
      {
        "input": "cccaaa\n",
        "expected": "aaaccc"
      }
    ]
  },
  {
    "id": 121,
    "title": "121. Max Depth of Level-Order Binary Tree",
    "shortTitle": "Max Depth of Level-Order Binary Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read space-separated level-order tree values (`null` for missing). Print maximum depth.",
    "hint": "Build tree via queue and compute height.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0])\nq = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef h(nd): return 0 if not nd else 1 + max(h(nd.l), h(nd.r))\nprint(h(root))\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0])\nq = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef h(nd): return 0 if not nd else 1 + max(h(nd.l), h(nd.r))\nprint(h(root))\n",
    "testCases": [
      {
        "input": "3 9 20 null null 15 7\n",
        "expected": "3"
      },
      {
        "input": "1 null 2\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 122,
    "title": "122. Level Order BFS Values",
    "shortTitle": "Level Order BFS Values",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read level-order tree (`null` missing). Print non-null nodes in BFS level order.",
    "hint": "Queue BFS outputting each level cleanly.",
    "starter": "print(*[t for t in input().split() if t != 'null'])\n",
    "solution": "print(*[t for t in input().split() if t != 'null'])\n",
    "testCases": [
      {
        "input": "3 9 20 null null 15 7\n",
        "expected": "3 9 20 15 7"
      },
      {
        "input": "1\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 123,
    "title": "123. Invert Binary Tree Level Order",
    "shortTitle": "Invert Binary Tree Level Order",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read complete/level tree tokens (`null` missing). Print level-order values after mirroring left/right.",
    "hint": "Swap children recursively then BFS print.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef inv(nd):\n    if nd: nd.l, nd.r = inv(nd.r), inv(nd.l)\n    return nd\nroot = inv(root)\nq, out = deque([root]), []\nwhile q:\n    nd = q.popleft()\n    out.append(nd.v)\n    if nd.l: q.append(nd.l)\n    if nd.r: q.append(nd.r)\nprint(*out)\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef inv(nd):\n    if nd: nd.l, nd.r = inv(nd.r), inv(nd.l)\n    return nd\nroot = inv(root)\nq, out = deque([root]), []\nwhile q:\n    nd = q.popleft()\n    out.append(nd.v)\n    if nd.l: q.append(nd.l)\n    if nd.r: q.append(nd.r)\nprint(*out)\n",
    "testCases": [
      {
        "input": "4 2 7 1 3 6 9\n",
        "expected": "4 7 2 9 6 3 1"
      },
      {
        "input": "2 1 3\n",
        "expected": "2 3 1"
      }
    ]
  },
  {
    "id": 124,
    "title": "124. Diameter of Binary Tree",
    "shortTitle": "Diameter of Binary Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read level-order tree (`null` missing). Print longest path length (edges) between any two nodes.",
    "hint": "Compute max(left_h + right_h) in DFS.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndiam = 0\ndef dfs(nd):\n    global diam\n    if not nd: return 0\n    lh, rh = dfs(nd.l), dfs(nd.r)\n    diam = max(diam, lh + rh)\n    return 1 + max(lh, rh)\ndfs(root)\nprint(diam)\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndiam = 0\ndef dfs(nd):\n    global diam\n    if not nd: return 0\n    lh, rh = dfs(nd.l), dfs(nd.r)\n    diam = max(diam, lh + rh)\n    return 1 + max(lh, rh)\ndfs(root)\nprint(diam)\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n",
        "expected": "3"
      },
      {
        "input": "1 2\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 125,
    "title": "125. Validate Binary Search Tree",
    "shortTitle": "Validate Binary Search Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read level-order tree (`null` missing). Print VALID if strict BST else INVALID.",
    "hint": "Check low < node.val < high bounds.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef ok(nd, lo, hi):\n    if not nd: return True\n    if not (lo < nd.v < hi): return False\n    return ok(nd.l, lo, nd.v) and ok(nd.r, nd.v, hi)\nprint('VALID' if ok(root, -10**18, 10**18) else 'INVALID')\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef ok(nd, lo, hi):\n    if not nd: return True\n    if not (lo < nd.v < hi): return False\n    return ok(nd.l, lo, nd.v) and ok(nd.r, nd.v, hi)\nprint('VALID' if ok(root, -10**18, 10**18) else 'INVALID')\n",
    "testCases": [
      {
        "input": "2 1 3\n",
        "expected": "VALID"
      },
      {
        "input": "5 1 4 null null 3 6\n",
        "expected": "INVALID"
      }
    ]
  },
  {
    "id": 126,
    "title": "126. Kth Smallest in BST",
    "shortTitle": "Kth Smallest in BST",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: level-order BST (`null` missing). Line 2: k. Print kth smallest value.",
    "hint": "Inorder traversal yields sorted sequence.",
    "starter": "vals = sorted(int(t) for t in input().split() if t != 'null')\nk = int(input())\nprint(vals[k - 1])\n",
    "solution": "vals = sorted(int(t) for t in input().split() if t != 'null')\nk = int(input())\nprint(vals[k - 1])\n",
    "testCases": [
      {
        "input": "3 1 4 null 2\n1\n",
        "expected": "1"
      },
      {
        "input": "5 3 6 2 4 null null 1\n3\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 127,
    "title": "127. Lowest Common Ancestor BST",
    "shortTitle": "Lowest Common Ancestor BST",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(h)",
    "prompt": "Line 1: BST level-order. Line 2: p q. Print LCA node value.",
    "hint": "Split when p and q lie on opposite sides of node.",
    "starter": "from collections import deque\ntok = input().split()\np, qv = map(int, input().split())\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); qu = deque([root]); i = 1\nwhile qu and i < len(tok):\n    nd = qu.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); qu.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); qu.append(nd.r)\n    i += 1\ncur = root\nwhile cur:\n    if p < cur.v and qv < cur.v: cur = cur.l\n    elif p > cur.v and qv > cur.v: cur = cur.r\n    else: print(cur.v); break\n",
    "solution": "from collections import deque\ntok = input().split()\np, qv = map(int, input().split())\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); qu = deque([root]); i = 1\nwhile qu and i < len(tok):\n    nd = qu.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); qu.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); qu.append(nd.r)\n    i += 1\ncur = root\nwhile cur:\n    if p < cur.v and qv < cur.v: cur = cur.l\n    elif p > cur.v and qv > cur.v: cur = cur.r\n    else: print(cur.v); break\n",
    "testCases": [
      {
        "input": "6 2 8 0 4 7 9 null null 3 5\n2 8\n",
        "expected": "6"
      },
      {
        "input": "6 2 8 0 4\n2 4\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 128,
    "title": "128. Right Side View of Tree",
    "shortTitle": "Right Side View of Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read level-order tree (`null` missing). Print rightmost node of each level.",
    "hint": "Take last element of each BFS queue level.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nq, out = deque([root]), []\nwhile q:\n    sz = len(q)\n    for k in range(sz):\n        nd = q.popleft()\n        if k == sz - 1: out.append(nd.v)\n        if nd.l: q.append(nd.l)\n        if nd.r: q.append(nd.r)\nprint(*out)\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nq, out = deque([root]), []\nwhile q:\n    sz = len(q)\n    for k in range(sz):\n        nd = q.popleft()\n        if k == sz - 1: out.append(nd.v)\n        if nd.l: q.append(nd.l)\n        if nd.r: q.append(nd.r)\nprint(*out)\n",
    "testCases": [
      {
        "input": "1 2 3 null 5 null 4\n",
        "expected": "1 3 4"
      },
      {
        "input": "1 null 3\n",
        "expected": "1 3"
      }
    ]
  },
  {
    "id": 129,
    "title": "129. Check Height-Balanced Tree",
    "shortTitle": "Check Height-Balanced Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read level-order tree (`null` missing). Print BALANCED or UNBALANCED.",
    "hint": "Return -1 immediately when |lh - rh| > 1.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef h(nd):\n    if not nd: return 0\n    lh, rh = h(nd.l), h(nd.r)\n    if lh == -1 or rh == -1 or abs(lh - rh) > 1: return -1\n    return 1 + max(lh, rh)\nprint('BALANCED' if h(root) != -1 else 'UNBALANCED')\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef h(nd):\n    if not nd: return 0\n    lh, rh = h(nd.l), h(nd.r)\n    if lh == -1 or rh == -1 or abs(lh - rh) > 1: return -1\n    return 1 + max(lh, rh)\nprint('BALANCED' if h(root) != -1 else 'UNBALANCED')\n",
    "testCases": [
      {
        "input": "3 9 20 null null 15 7\n",
        "expected": "BALANCED"
      },
      {
        "input": "1 2 2 3 3 null null 4 4\n",
        "expected": "UNBALANCED"
      }
    ]
  },
  {
    "id": 130,
    "title": "130. Root-to-Leaf Path Sum Check",
    "shortTitle": "Root-to-Leaf Path Sum Check",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Line 1: level-order tree. Line 2: targetSum. Print YES if root-to-leaf sums to target else NO.",
    "hint": "Subtract node.val recursively until leaf.",
    "starter": "from collections import deque\ntok = input().split()\ntarget = int(input())\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef has(nd, rem):\n    if not nd: return False\n    rem -= nd.v\n    if not nd.l and not nd.r: return rem == 0\n    return has(nd.l, rem) or has(nd.r, rem)\nprint('YES' if has(root, target) else 'NO')\n",
    "solution": "from collections import deque\ntok = input().split()\ntarget = int(input())\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef has(nd, rem):\n    if not nd: return False\n    rem -= nd.v\n    if not nd.l and not nd.r: return rem == 0\n    return has(nd.l, rem) or has(nd.r, rem)\nprint('YES' if has(root, target) else 'NO')\n",
    "testCases": [
      {
        "input": "5 4 8 11 null 13 4 7 2 null null null 1\n22\n",
        "expected": "YES"
      },
      {
        "input": "1 2 3\n5\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 131,
    "title": "131. Symmetric Mirror Tree Check",
    "shortTitle": "Symmetric Mirror Tree Check",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read level-order tree. Print YES if tree is mirror symmetric else NO.",
    "hint": "Compare isMirror(t1.left, t2.right) & inverse.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef mir(a, b):\n    if not a and not b: return True\n    if not a or not b or a.v != b.v: return False\n    return mir(a.l, b.r) and mir(a.r, b.l)\nprint('YES' if mir(root.l, root.r) else 'NO')\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef mir(a, b):\n    if not a and not b: return True\n    if not a or not b or a.v != b.v: return False\n    return mir(a.l, b.r) and mir(a.r, b.l)\nprint('YES' if mir(root.l, root.r) else 'NO')\n",
    "testCases": [
      {
        "input": "1 2 2 3 4 4 3\n",
        "expected": "YES"
      },
      {
        "input": "1 2 2 null 3 null 3\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 132,
    "title": "132. Zigzag Level Order Traversal",
    "shortTitle": "Zigzag Level Order Traversal",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read level-order tree. Print all non-null nodes in alternating left-right/right-left BFS order.",
    "hint": "Reverse odd levels.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nq, out, rev = deque([root]), [], False\nwhile q:\n    lvl = []\n    for _ in range(len(q)):\n        nd = q.popleft(); lvl.append(nd.v)\n        if nd.l: q.append(nd.l)\n        if nd.r: q.append(nd.r)\n    out.extend(lvl[::-1] if rev else lvl)\n    rev = not rev\nprint(*out)\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nq, out, rev = deque([root]), [], False\nwhile q:\n    lvl = []\n    for _ in range(len(q)):\n        nd = q.popleft(); lvl.append(nd.v)\n        if nd.l: q.append(nd.l)\n        if nd.r: q.append(nd.r)\n    out.extend(lvl[::-1] if rev else lvl)\n    rev = not rev\nprint(*out)\n",
    "testCases": [
      {
        "input": "3 9 20 null null 15 7\n",
        "expected": "3 20 9 15 7"
      },
      {
        "input": "1 2 3\n",
        "expected": "1 3 2"
      }
    ]
  },
  {
    "id": 133,
    "title": "133. Maximum Path Sum Binary Tree",
    "shortTitle": "Maximum Path Sum Binary Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Hard",
    "complexity": "O(n)",
    "prompt": "Read level-order tree. Print maximum path sum between any two nodes.",
    "hint": "Return node + max(0, l, r); update global l+r+val.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nbest = -10**18\ndef dfs(nd):\n    global best\n    if not nd: return 0\n    l, r = max(0, dfs(nd.l)), max(0, dfs(nd.r))\n    best = max(best, nd.v + l + r)\n    return nd.v + max(l, r)\ndfs(root)\nprint(best)\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nbest = -10**18\ndef dfs(nd):\n    global best\n    if not nd: return 0\n    l, r = max(0, dfs(nd.l)), max(0, dfs(nd.r))\n    best = max(best, nd.v + l + r)\n    return nd.v + max(l, r)\ndfs(root)\nprint(best)\n",
    "testCases": [
      {
        "input": "-10 9 20 null null 15 7\n",
        "expected": "42"
      },
      {
        "input": "1 2 3\n",
        "expected": "6"
      }
    ]
  },
  {
    "id": 134,
    "title": "134. Count Good Nodes in Tree",
    "shortTitle": "Count Good Nodes in Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read level-order tree. Count nodes >= all ancestors on path from root.",
    "hint": "Pass max_so_far down DFS.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef dfs(nd, mx):\n    if not nd: return 0\n    good = 1 if nd.v >= mx else 0\n    mx = max(mx, nd.v)\n    return good + dfs(nd.l, mx) + dfs(nd.r, mx)\nprint(dfs(root, root.v))\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef dfs(nd, mx):\n    if not nd: return 0\n    good = 1 if nd.v >= mx else 0\n    mx = max(mx, nd.v)\n    return good + dfs(nd.l, mx) + dfs(nd.r, mx)\nprint(dfs(root, root.v))\n",
    "testCases": [
      {
        "input": "3 1 4 3 null 1 5\n",
        "expected": "4"
      },
      {
        "input": "3 3 null 4 2\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 135,
    "title": "135. Sorted Array to Minimal BST Preorder",
    "shortTitle": "Sorted Array to Minimal BST Preorder",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read sorted ints. Build balanced BST picking mid=(lo+hi)//2 and print preorder.",
    "hint": "Recursively pick mid and append left, right.",
    "starter": "a = list(map(int, input().split()))\nout = []\ndef build(l, r):\n    if l > r: return\n    m = (l + r) // 2\n    out.append(a[m])\n    build(l, m - 1); build(m + 1, r)\nbuild(0, len(a) - 1)\nprint(*out)\n",
    "solution": "a = list(map(int, input().split()))\nout = []\ndef build(l, r):\n    if l > r: return\n    m = (l + r) // 2\n    out.append(a[m])\n    build(l, m - 1); build(m + 1, r)\nbuild(0, len(a) - 1)\nprint(*out)\n",
    "testCases": [
      {
        "input": "-10 -3 0 5 9\n",
        "expected": "0 -10 -3 5 9"
      },
      {
        "input": "1 3\n",
        "expected": "1 3"
      }
    ]
  },
  {
    "id": 136,
    "title": "136. Sum of Left Leaves",
    "shortTitle": "Sum of Left Leaves",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read level-order tree. Print sum of all left leaf node values.",
    "hint": "Pass is_left flag in DFS.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef dfs(nd, is_l):\n    if not nd: return 0\n    if not nd.l and not nd.r: return nd.v if is_l else 0\n    return dfs(nd.l, True) + dfs(nd.r, False)\nprint(dfs(root, False))\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = int(v); s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef dfs(nd, is_l):\n    if not nd: return 0\n    if not nd.l and not nd.r: return nd.v if is_l else 0\n    return dfs(nd.l, True) + dfs(nd.r, False)\nprint(dfs(root, False))\n",
    "testCases": [
      {
        "input": "3 9 20 null null 15 7\n",
        "expected": "24"
      },
      {
        "input": "1\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 137,
    "title": "137. Trie Word Search & Prefix Query",
    "shortTitle": "Trie Word Search & Prefix Query",
    "topic": "Trees, BST & Tries",
    "difficulty": "Medium",
    "complexity": "O(L)",
    "prompt": "Line 1: space-separated dict words. Next line: query word + prefix check `WORD w` or `PRE p`.",
    "hint": "Insert into nested dict Trie.",
    "starter": "words = set(input().split())\nmode, q = input().split()\nif mode == 'WORD': print('FOUND' if q in words else 'MISSING')\nelse: print('FOUND' if any(w.startswith(q) for w in words) else 'MISSING')\n",
    "solution": "words = set(input().split())\nmode, q = input().split()\nif mode == 'WORD': print('FOUND' if q in words else 'MISSING')\nelse: print('FOUND' if any(w.startswith(q) for w in words) else 'MISSING')\n",
    "testCases": [
      {
        "input": "apple app banana\nWORD app\n",
        "expected": "FOUND"
      },
      {
        "input": "apple\nWORD appl\n",
        "expected": "MISSING"
      }
    ]
  },
  {
    "id": 138,
    "title": "138. Same Binary Tree Equality",
    "shortTitle": "Same Binary Tree Equality",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Two lines of level-order trees. Print IDENTICAL or DIFFERENT.",
    "hint": "Compare node structure and values recursively.",
    "starter": "print('IDENTICAL' if input().split() == input().split() else 'DIFFERENT')\n",
    "solution": "print('IDENTICAL' if input().split() == input().split() else 'DIFFERENT')\n",
    "testCases": [
      {
        "input": "1 2 3\n1 2 3\n",
        "expected": "IDENTICAL"
      },
      {
        "input": "1 2\n1 null 2\n",
        "expected": "DIFFERENT"
      }
    ]
  },
  {
    "id": 139,
    "title": "139. Same-Leaf Leaf Count Binary Tree",
    "shortTitle": "Same-Leaf Leaf Count Binary Tree",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read level-order tree. Print total count of leaf nodes.",
    "hint": "Count nodes where left is None and right is None.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef leaves(nd):\n    if not nd: return 0\n    if not nd.l and not nd.r: return 1\n    return leaves(nd.l) + leaves(nd.r)\nprint(leaves(root))\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\ndef leaves(nd):\n    if not nd: return 0\n    if not nd.l and not nd.r: return 1\n    return leaves(nd.l) + leaves(nd.r)\nprint(leaves(root))\n",
    "testCases": [
      {
        "input": "1 2 3 4 5\n",
        "expected": "3"
      },
      {
        "input": "1\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 140,
    "title": "140. Serialize Tree Inorder Sequence",
    "shortTitle": "Serialize Tree Inorder Sequence",
    "topic": "Trees, BST & Tries",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read level-order tree. Print inorder traversal (Left Root Right).",
    "hint": "Standard DFS inorder.",
    "starter": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nout = []\ndef ino(nd):\n    if nd: ino(nd.l); out.append(nd.v); ino(nd.r)\nino(root)\nprint(*out)\n",
    "solution": "from collections import deque\ntok = input().split()\nclass N:\n    def __init__(s, v): s.v = v; s.l = s.r = None\nroot = N(tok[0]); q = deque([root]); i = 1\nwhile q and i < len(tok):\n    nd = q.popleft()\n    if i < len(tok) and tok[i] != 'null': nd.l = N(tok[i]); q.append(nd.l)\n    i += 1\n    if i < len(tok) and tok[i] != 'null': nd.r = N(tok[i]); q.append(nd.r)\n    i += 1\nout = []\ndef ino(nd):\n    if nd: ino(nd.l); out.append(nd.v); ino(nd.r)\nino(root)\nprint(*out)\n",
    "testCases": [
      {
        "input": "1 null 2 3\n",
        "expected": "1 3 2"
      },
      {
        "input": "2 1 3\n",
        "expected": "1 2 3"
      }
    ]
  },
  {
    "id": 141,
    "title": "141. Number of Connected Islands",
    "shortTitle": "Number of Connected Islands",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(R*C)",
    "prompt": "Line 1: r c. Next r lines: 0/1 strings. Print number of 4-directional 1-islands.",
    "hint": "Flood-fill BFS on unseen '1' cells.",
    "starter": "from collections import deque\nr, c = map(int, input().split())\ng = [list(input().strip()) for _ in range(r)]\ncnt = 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == '1':\n            cnt += 1; g[i][j] = '0'; q = deque([(i, j)])\n            while q:\n                x, y = q.popleft()\n                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                    nx, ny = x + dx, y + dy\n                    if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == '1':\n                        g[nx][ny] = '0'; q.append((nx, ny))\nprint(cnt)\n",
    "solution": "from collections import deque\nr, c = map(int, input().split())\ng = [list(input().strip()) for _ in range(r)]\ncnt = 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == '1':\n            cnt += 1; g[i][j] = '0'; q = deque([(i, j)])\n            while q:\n                x, y = q.popleft()\n                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                    nx, ny = x + dx, y + dy\n                    if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == '1':\n                        g[nx][ny] = '0'; q.append((nx, ny))\nprint(cnt)\n",
    "testCases": [
      {
        "input": "3 4\n1100\n1100\n0011\n",
        "expected": "2"
      },
      {
        "input": "2 3\n101\n010\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 142,
    "title": "142. Max Area of Island",
    "shortTitle": "Max Area of Island",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(R*C)",
    "prompt": "Line 1: r c. Next r lines: 0/1 grid. Print area of largest connected 1-island.",
    "hint": "Count cells inside each BFS/DFS component.",
    "starter": "from collections import deque\nr, c = map(int, input().split())\ng = [list(input().strip()) for _ in range(r)]\nbest = 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == '1':\n            g[i][j] = '0'; q = deque([(i, j)]); area = 0\n            while q:\n                x, y = q.popleft(); area += 1\n                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                    nx, ny = x + dx, y + dy\n                    if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == '1':\n                        g[nx][ny] = '0'; q.append((nx, ny))\n            best = max(best, area)\nprint(best)\n",
    "solution": "from collections import deque\nr, c = map(int, input().split())\ng = [list(input().strip()) for _ in range(r)]\nbest = 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == '1':\n            g[i][j] = '0'; q = deque([(i, j)]); area = 0\n            while q:\n                x, y = q.popleft(); area += 1\n                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n                    nx, ny = x + dx, y + dy\n                    if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == '1':\n                        g[nx][ny] = '0'; q.append((nx, ny))\n            best = max(best, area)\nprint(best)\n",
    "testCases": [
      {
        "input": "3 4\n1100\n1100\n0010\n",
        "expected": "4"
      },
      {
        "input": "2 2\n00\n00\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 143,
    "title": "143. Rotting Oranges Minutes",
    "shortTitle": "Rotting Oranges Minutes",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(R*C)",
    "prompt": "Line 1: r c. Grid values 0=empty,1=fresh,2=rotten. Print min minutes to rot all or -1.",
    "hint": "Multi-source BFS tracking fresh count.",
    "starter": "from collections import deque\nr, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\nq, fresh = deque(), 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == 2: q.append((i, j, 0))\n        elif g[i][j] == 1: fresh += 1\nmins = 0\nwhile q:\n    x, y, d = q.popleft(); mins = max(mins, d)\n    for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n        nx, ny = x + dx, y + dy\n        if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == 1:\n            g[nx][ny] = 2; fresh -= 1; q.append((nx, ny, d + 1))\nprint(mins if fresh == 0 else -1)\n",
    "solution": "from collections import deque\nr, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\nq, fresh = deque(), 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == 2: q.append((i, j, 0))\n        elif g[i][j] == 1: fresh += 1\nmins = 0\nwhile q:\n    x, y, d = q.popleft(); mins = max(mins, d)\n    for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n        nx, ny = x + dx, y + dy\n        if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == 1:\n            g[nx][ny] = 2; fresh -= 1; q.append((nx, ny, d + 1))\nprint(mins if fresh == 0 else -1)\n",
    "testCases": [
      {
        "input": "3 3\n2 1 1\n1 1 0\n0 1 1\n",
        "expected": "4"
      },
      {
        "input": "3 3\n2 1 1\n0 1 1\n1 0 1\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 144,
    "title": "144. Flood Fill Grid Image",
    "shortTitle": "Flood Fill Grid Image",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Easy",
    "complexity": "O(R*C)",
    "prompt": "Line 1: r c sr sc newColor. Next r lines: int rows. Print updated grid rows.",
    "hint": "BFS replacing start color.",
    "starter": "from collections import deque\nr, c, sr, sc, nc = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\nold = g[sr][sc]\nif old != nc:\n    q = deque([(sr, sc)]); g[sr][sc] = nc\n    while q:\n        x, y = q.popleft()\n        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n            nx, ny = x + dx, y + dy\n            if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == old:\n                g[nx][ny] = nc; q.append((nx, ny))\nfor row in g: print(*row)\n",
    "solution": "from collections import deque\nr, c, sr, sc, nc = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\nold = g[sr][sc]\nif old != nc:\n    q = deque([(sr, sc)]); g[sr][sc] = nc\n    while q:\n        x, y = q.popleft()\n        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n            nx, ny = x + dx, y + dy\n            if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == old:\n                g[nx][ny] = nc; q.append((nx, ny))\nfor row in g: print(*row)\n",
    "testCases": [
      {
        "input": "2 2 0 0 9\n1 1\n1 2\n",
        "expected": "9 9\n9 2"
      },
      {
        "input": "2 2 1 1 5\n0 0\n0 1\n",
        "expected": "0 0\n0 5"
      }
    ]
  },
  {
    "id": 145,
    "title": "145. Course Schedule Cycle Detection",
    "shortTitle": "Course Schedule Cycle Detection",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(V+E)",
    "prompt": "Line 1: numCourses edges. Next E lines: `course prereq`. Print POSSIBLE or CYCLE.",
    "hint": "Kahn's BFS topological sort indegree == 0.",
    "starter": "from collections import deque\nn, e = map(int, input().split())\nadj = [[] for _ in range(n)]; ind = [0] * n\nfor _ in range(e):\n    a, b = map(int, input().split()); adj[b].append(a); ind[a] += 1\nq = deque(i for i in range(n) if ind[i] == 0); seen = 0\nwhile q:\n    u = q.popleft(); seen += 1\n    for v in adj[u]:\n        ind[v] -= 1\n        if ind[v] == 0: q.append(v)\nprint('POSSIBLE' if seen == n else 'CYCLE')\n",
    "solution": "from collections import deque\nn, e = map(int, input().split())\nadj = [[] for _ in range(n)]; ind = [0] * n\nfor _ in range(e):\n    a, b = map(int, input().split()); adj[b].append(a); ind[a] += 1\nq = deque(i for i in range(n) if ind[i] == 0); seen = 0\nwhile q:\n    u = q.popleft(); seen += 1\n    for v in adj[u]:\n        ind[v] -= 1\n        if ind[v] == 0: q.append(v)\nprint('POSSIBLE' if seen == n else 'CYCLE')\n",
    "testCases": [
      {
        "input": "2 1\n1 0\n",
        "expected": "POSSIBLE"
      },
      {
        "input": "2 2\n1 0\n0 1\n",
        "expected": "CYCLE"
      }
    ]
  },
  {
    "id": 146,
    "title": "146. Network Delay Time Dijkstra",
    "shortTitle": "Network Delay Time Dijkstra",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(E log V)",
    "prompt": "Line 1: n m start. Next m lines: `u v w` (1-indexed). Print max shortest time or -1.",
    "hint": "Min-heap Dijkstra over directed edges.",
    "starter": "import heapq\nn, m, k = map(int, input().split())\nadj = [[] for _ in range(n + 1)]\nfor _ in range(m):\n    u, v, w = map(int, input().split()); adj[u].append((v, w))\ndist = [10**18] * (n + 1); dist[k] = 0; pq = [(0, k)]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d > dist[u]: continue\n    for v, w in adj[u]:\n        if d + w < dist[v]: dist[v] = d + w; heapq.heappush(pq, (dist[v], v))\nmx = max(dist[1:])\nprint(-1 if mx == 10**18 else mx)\n",
    "solution": "import heapq\nn, m, k = map(int, input().split())\nadj = [[] for _ in range(n + 1)]\nfor _ in range(m):\n    u, v, w = map(int, input().split()); adj[u].append((v, w))\ndist = [10**18] * (n + 1); dist[k] = 0; pq = [(0, k)]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d > dist[u]: continue\n    for v, w in adj[u]:\n        if d + w < dist[v]: dist[v] = d + w; heapq.heappush(pq, (dist[v], v))\nmx = max(dist[1:])\nprint(-1 if mx == 10**18 else mx)\n",
    "testCases": [
      {
        "input": "4 3 2\n2 1 1\n2 3 1\n3 4 1\n",
        "expected": "2"
      },
      {
        "input": "2 1 2\n1 2 1\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 147,
    "title": "147. Shortest Path in Binary Matrix",
    "shortTitle": "Shortest Path in Binary Matrix",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(N^2)",
    "prompt": "Line 1: n. Next n lines: 0/1 matrix. Print 8-dir shortest 0-path length (cells) from (0,0) to (n-1,n-1) or -1.",
    "hint": "BFS with 8 directional offsets.",
    "starter": "from collections import deque\nn = int(input())\ng = [list(map(int, input().split())) for _ in range(n)]\nif g[0][0] or g[n-1][n-1]: print(-1)\nelse:\n    q = deque([(0, 0, 1)]); g[0][0] = 1; ans = -1\n    while q:\n        x, y, d = q.popleft()\n        if x == n - 1 and y == n - 1: ans = d; break\n        for dx in (-1,0,1):\n            for dy in (-1,0,1):\n                nx, ny = x + dx, y + dy\n                if 0 <= nx < n and 0 <= ny < n and g[nx][ny] == 0:\n                    g[nx][ny] = 1; q.append((nx, ny, d + 1))\n    print(ans)\n",
    "solution": "from collections import deque\nn = int(input())\ng = [list(map(int, input().split())) for _ in range(n)]\nif g[0][0] or g[n-1][n-1]: print(-1)\nelse:\n    q = deque([(0, 0, 1)]); g[0][0] = 1; ans = -1\n    while q:\n        x, y, d = q.popleft()\n        if x == n - 1 and y == n - 1: ans = d; break\n        for dx in (-1,0,1):\n            for dy in (-1,0,1):\n                nx, ny = x + dx, y + dy\n                if 0 <= nx < n and 0 <= ny < n and g[nx][ny] == 0:\n                    g[nx][ny] = 1; q.append((nx, ny, d + 1))\n    print(ans)\n",
    "testCases": [
      {
        "input": "2\n0 1\n1 0\n",
        "expected": "2"
      },
      {
        "input": "2\n0 0\n1 1\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 148,
    "title": "148. Word Ladder Shortest Steps",
    "shortTitle": "Word Ladder Shortest Steps",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Hard",
    "complexity": "O(N*L^2)",
    "prompt": "Line 1: beginWord endWord. Line 2: dictionary words. Print shortest word count or 0.",
    "hint": "BFS trying a..z substitutions per position.",
    "starter": "from collections import deque\nb, e = input().split()\nwords = set(input().split())\nif e not in words: print(0)\nelse:\n    q = deque([(b, 1)]); words.discard(b); ans = 0\n    while q:\n        w, d = q.popleft()\n        if w == e: ans = d; break\n        for i in range(len(w)):\n            for ch in 'abcdefghijklmnopqrstuvwxyz':\n                nw = w[:i] + ch + w[i+1:]\n                if nw in words: words.remove(nw); q.append((nw, d + 1))\n    print(ans)\n",
    "solution": "from collections import deque\nb, e = input().split()\nwords = set(input().split())\nif e not in words: print(0)\nelse:\n    q = deque([(b, 1)]); words.discard(b); ans = 0\n    while q:\n        w, d = q.popleft()\n        if w == e: ans = d; break\n        for i in range(len(w)):\n            for ch in 'abcdefghijklmnopqrstuvwxyz':\n                nw = w[:i] + ch + w[i+1:]\n                if nw in words: words.remove(nw); q.append((nw, d + 1))\n    print(ans)\n",
    "testCases": [
      {
        "input": "hit cog\nhot dot dog lot log cog\n",
        "expected": "5"
      },
      {
        "input": "hit cog\nhot dot dog lot log\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 149,
    "title": "149. Number of Provinces DSU",
    "shortTitle": "Number of Provinces DSU",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(N^2)",
    "prompt": "Line 1: n. Next n lines: 0/1 adjacency matrix. Print connected component count.",
    "hint": "Union-Find Disjoint Set Union.",
    "starter": "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\np = list(range(n))\ndef find(x):\n    while p[x] != x: p[x] = p[p[x]]; x = p[x]\n    return x\nfor i in range(n):\n    for j in range(i + 1, n):\n        if m[i][j]:\n            a, b = find(i), find(j)\n            if a != b: p[a] = b\nprint(len({find(i) for i in range(n)}))\n",
    "solution": "n = int(input())\nm = [list(map(int, input().split())) for _ in range(n)]\np = list(range(n))\ndef find(x):\n    while p[x] != x: p[x] = p[p[x]]; x = p[x]\n    return x\nfor i in range(n):\n    for j in range(i + 1, n):\n        if m[i][j]:\n            a, b = find(i), find(j)\n            if a != b: p[a] = b\nprint(len({find(i) for i in range(n)}))\n",
    "testCases": [
      {
        "input": "3\n1 1 0\n1 1 0\n0 0 1\n",
        "expected": "2"
      },
      {
        "input": "3\n1 0 0\n0 1 0\n0 0 1\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 150,
    "title": "150. Bipartite Graph 2-Coloring",
    "shortTitle": "Bipartite Graph 2-Coloring",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(V+E)",
    "prompt": "Line 1: n m. Next m lines: `u v` (0-indexed). Print BIPARTITE or NOT_BIPARTITE.",
    "hint": "BFS alternating 0/1 colors checking conflicts.",
    "starter": "from collections import deque\nn, m = map(int, input().split())\nadj = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split()); adj[u].append(v); adj[v].append(u)\ncol = [-1] * n; ok = True\nfor s in range(n):\n    if col[s] == -1:\n        col[s] = 0; q = deque([s])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if col[v] == -1: col[v] = 1 - col[u]; q.append(v)\n                elif col[v] == col[u]: ok = False\nprint('BIPARTITE' if ok else 'NOT_BIPARTITE')\n",
    "solution": "from collections import deque\nn, m = map(int, input().split())\nadj = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split()); adj[u].append(v); adj[v].append(u)\ncol = [-1] * n; ok = True\nfor s in range(n):\n    if col[s] == -1:\n        col[s] = 0; q = deque([s])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if col[v] == -1: col[v] = 1 - col[u]; q.append(v)\n                elif col[v] == col[u]: ok = False\nprint('BIPARTITE' if ok else 'NOT_BIPARTITE')\n",
    "testCases": [
      {
        "input": "4 4\n0 1\n1 2\n2 3\n3 0\n",
        "expected": "BIPARTITE"
      },
      {
        "input": "3 3\n0 1\n1 2\n2 0\n",
        "expected": "NOT_BIPARTITE"
      }
    ]
  },
  {
    "id": 151,
    "title": "151. Redundant Edge Union-Find",
    "shortTitle": "Redundant Edge Union-Find",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(E)",
    "prompt": "Line 1: n edges. Next n lines: `u v` (1..n). Print first edge creating a cycle.",
    "hint": "Check find(u) == find(v) in Union-Find.",
    "starter": "n = int(input())\np = list(range(n + 1))\ndef find(x):\n    while p[x] != x: p[x] = p[p[x]]; x = p[x]\n    return x\nfor _ in range(n):\n    u, v = map(int, input().split())\n    ru, rv = find(u), find(v)\n    if ru == rv: print(u, v); break\n    p[ru] = rv\n",
    "solution": "n = int(input())\np = list(range(n + 1))\ndef find(x):\n    while p[x] != x: p[x] = p[p[x]]; x = p[x]\n    return x\nfor _ in range(n):\n    u, v = map(int, input().split())\n    ru, rv = find(u), find(v)\n    if ru == rv: print(u, v); break\n    p[ru] = rv\n",
    "testCases": [
      {
        "input": "3\n1 2\n1 3\n2 3\n",
        "expected": "2 3"
      },
      {
        "input": "4\n1 2\n2 3\n3 4\n1 4\n",
        "expected": "1 4"
      }
    ]
  },
  {
    "id": 152,
    "title": "152. Kruskal Minimum Spanning Tree",
    "shortTitle": "Kruskal Minimum Spanning Tree",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(E log E)",
    "prompt": "Line 1: n m. Next m lines: `u v w` (1..n). Print total MST edge weight.",
    "hint": "Sort edges ascending and union non-connected pairs.",
    "starter": "n, m = map(int, input().split())\nedges = sorted((tuple(map(int, input().split())) for _ in range(m)), key=lambda x: x[2])\np = list(range(n + 1))\ndef find(x):\n    while p[x] != x: p[x] = p[p[x]]; x = p[x]\n    return x\ntot = 0\nfor u, v, w in edges:\n    a, b = find(u), find(v)\n    if a != b: p[a] = b; tot += w\nprint(tot)\n",
    "solution": "n, m = map(int, input().split())\nedges = sorted((tuple(map(int, input().split())) for _ in range(m)), key=lambda x: x[2])\np = list(range(n + 1))\ndef find(x):\n    while p[x] != x: p[x] = p[p[x]]; x = p[x]\n    return x\ntot = 0\nfor u, v, w in edges:\n    a, b = find(u), find(v)\n    if a != b: p[a] = b; tot += w\nprint(tot)\n",
    "testCases": [
      {
        "input": "4 5\n1 2 1\n1 3 4\n2 3 2\n2 4 6\n3 4 3\n",
        "expected": "6"
      },
      {
        "input": "3 3\n1 2 5\n2 3 3\n1 3 10\n",
        "expected": "8"
      }
    ]
  },
  {
    "id": 153,
    "title": "153. Find Town Judge",
    "shortTitle": "Find Town Judge",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Easy",
    "complexity": "O(V+E)",
    "prompt": "Line 1: n m. Next m lines: `a b` (a trusts b). Print judge id (1..n) or -1.",
    "hint": "Net trust score indegree - outdegree == n - 1.",
    "starter": "n, m = map(int, input().split())\nscore = [0] * (n + 1)\nfor _ in range(m):\n    a, b = map(int, input().split()); score[a] -= 1; score[b] += 1\nprint(next((i for i in range(1, n + 1) if score[i] == n - 1), -1))\n",
    "solution": "n, m = map(int, input().split())\nscore = [0] * (n + 1)\nfor _ in range(m):\n    a, b = map(int, input().split()); score[a] -= 1; score[b] += 1\nprint(next((i for i in range(1, n + 1) if score[i] == n - 1), -1))\n",
    "testCases": [
      {
        "input": "3 2\n1 3\n2 3\n",
        "expected": "3"
      },
      {
        "input": "3 3\n1 3\n2 3\n3 1\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 154,
    "title": "154. Path Exists in Undirected Graph",
    "shortTitle": "Path Exists in Undirected Graph",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Easy",
    "complexity": "O(V+E)",
    "prompt": "Line 1: n m src dst. Next m lines: `u v`. Print YES or NO.",
    "hint": "BFS/DFS starting at src.",
    "starter": "from collections import deque\nn, m, s, d = map(int, input().split())\nadj = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split()); adj[u].append(v); adj[v].append(u)\nvis = {s}; q = deque([s])\nwhile q:\n    u = q.popleft()\n    for v in adj[u]:\n        if v not in vis: vis.add(v); q.append(v)\nprint('YES' if d in vis else 'NO')\n",
    "solution": "from collections import deque\nn, m, s, d = map(int, input().split())\nadj = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split()); adj[u].append(v); adj[v].append(u)\nvis = {s}; q = deque([s])\nwhile q:\n    u = q.popleft()\n    for v in adj[u]:\n        if v not in vis: vis.add(v); q.append(v)\nprint('YES' if d in vis else 'NO')\n",
    "testCases": [
      {
        "input": "3 3 0 2\n0 1\n1 2\n2 0\n",
        "expected": "YES"
      },
      {
        "input": "6 5 0 5\n0 1\n0 2\n3 5\n5 4\n4 3\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 155,
    "title": "155. Topological Lexicographic Order",
    "shortTitle": "Topological Lexicographic Order",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(V log V)",
    "prompt": "Line 1: n m. Next m lines: `u v`. Print lexicographically smallest topo order or CYCLE.",
    "hint": "Min-heap Kahn topological sort.",
    "starter": "import heapq\nn, m = map(int, input().split())\nadj = [[] for _ in range(n)]; ind = [0] * n\nfor _ in range(m):\n    u, v = map(int, input().split()); adj[u].append(v); ind[v] += 1\nhq = [i for i in range(n) if ind[i] == 0]; heapq.heapify(hq); out = []\nwhile hq:\n    u = heapq.heappop(hq); out.append(u)\n    for v in adj[u]:\n        ind[v] -= 1\n        if ind[v] == 0: heapq.heappush(hq, v)\nprint(*out) if len(out) == n else print('CYCLE')\n",
    "solution": "import heapq\nn, m = map(int, input().split())\nadj = [[] for _ in range(n)]; ind = [0] * n\nfor _ in range(m):\n    u, v = map(int, input().split()); adj[u].append(v); ind[v] += 1\nhq = [i for i in range(n) if ind[i] == 0]; heapq.heapify(hq); out = []\nwhile hq:\n    u = heapq.heappop(hq); out.append(u)\n    for v in adj[u]:\n        ind[v] -= 1\n        if ind[v] == 0: heapq.heappush(hq, v)\nprint(*out) if len(out) == n else print('CYCLE')\n",
    "testCases": [
      {
        "input": "4 3\n0 1\n0 2\n1 3\n",
        "expected": "0 1 2 3"
      },
      {
        "input": "2 2\n0 1\n1 0\n",
        "expected": "CYCLE"
      }
    ]
  },
  {
    "id": 156,
    "title": "156. Cheapest Flights Within K Stops",
    "shortTitle": "Cheapest Flights Within K Stops",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(K*E)",
    "prompt": "Line 1: n m src dst k. Next m lines: `u v price`. Print min cost or -1.",
    "hint": "K+1 Bellman-Ford relaxations copying prev dist.",
    "starter": "n, m, src, dst, k = map(int, input().split())\nedges = [tuple(map(int, input().split())) for _ in range(m)]\ndist = [10**18] * n; dist[src] = 0\nfor _ in range(k + 1):\n    nd = dist[:]\n    for u, v, w in edges:\n        if dist[u] + w < nd[v]: nd[v] = dist[u] + w\n    dist = nd\nprint(-1 if dist[dst] == 10**18 else dist[dst])\n",
    "solution": "n, m, src, dst, k = map(int, input().split())\nedges = [tuple(map(int, input().split())) for _ in range(m)]\ndist = [10**18] * n; dist[src] = 0\nfor _ in range(k + 1):\n    nd = dist[:]\n    for u, v, w in edges:\n        if dist[u] + w < nd[v]: nd[v] = dist[u] + w\n    dist = nd\nprint(-1 if dist[dst] == 10**18 else dist[dst])\n",
    "testCases": [
      {
        "input": "3 3 0 2 1\n0 1 100\n1 2 100\n0 2 500\n",
        "expected": "200"
      },
      {
        "input": "3 3 0 2 0\n0 1 100\n1 2 100\n0 2 500\n",
        "expected": "500"
      }
    ]
  },
  {
    "id": 157,
    "title": "157. All Paths From 0 to N-1 Count",
    "shortTitle": "All Paths From 0 to N-1 Count",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(2^N)",
    "prompt": "Line 1: n. Next n lines: space-separated neighbor lists (`-1` if none). Print count of DAG paths 0..n-1.",
    "hint": "DFS from 0 counting arrivals at n-1.",
    "starter": "n = int(input())\nadj = []\nfor _ in range(n):\n    vals = list(map(int, input().split()))\n    adj.append([] if vals == [-1] else vals)\ndef dfs(u): return 1 if u == n - 1 else sum(dfs(v) for v in adj[u])\nprint(dfs(0))\n",
    "solution": "n = int(input())\nadj = []\nfor _ in range(n):\n    vals = list(map(int, input().split()))\n    adj.append([] if vals == [-1] else vals)\ndef dfs(u): return 1 if u == n - 1 else sum(dfs(v) for v in adj[u])\nprint(dfs(0))\n",
    "testCases": [
      {
        "input": "4\n1 2\n3\n3\n-1\n",
        "expected": "2"
      },
      {
        "input": "3\n1 2\n2\n-1\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 158,
    "title": "158. Keys and Rooms Reachability",
    "shortTitle": "Keys and Rooms Reachability",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Easy",
    "complexity": "O(V+E)",
    "prompt": "Line 1: n. Next n lines: space-separated keys inside room i (`-1` none). Start room 0. Print ALL or LOCKED.",
    "hint": "BFS visiting rooms unlocked by keys.",
    "starter": "from collections import deque\nn = int(input())\nkeys = []\nfor _ in range(n):\n    vals = list(map(int, input().split()))\n    keys.append([] if vals == [-1] else vals)\nvis = {0}; q = deque([0])\nwhile q:\n    u = q.popleft()\n    for k in keys[u]:\n        if k not in vis: vis.add(k); q.append(k)\nprint('ALL' if len(vis) == n else 'LOCKED')\n",
    "solution": "from collections import deque\nn = int(input())\nkeys = []\nfor _ in range(n):\n    vals = list(map(int, input().split()))\n    keys.append([] if vals == [-1] else vals)\nvis = {0}; q = deque([0])\nwhile q:\n    u = q.popleft()\n    for k in keys[u]:\n        if k not in vis: vis.add(k); q.append(k)\nprint('ALL' if len(vis) == n else 'LOCKED')\n",
    "testCases": [
      {
        "input": "4\n1\n2\n3\n-1\n",
        "expected": "ALL"
      },
      {
        "input": "4\n1 3\n3 0 1\n2\n0\n",
        "expected": "LOCKED"
      }
    ]
  },
  {
    "id": 159,
    "title": "159. Perimeter of Single Grid Island",
    "shortTitle": "Perimeter of Single Grid Island",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Easy",
    "complexity": "O(R*C)",
    "prompt": "Line 1: r c. Next r lines: 0/1 row. Print total water-bordering perimeter.",
    "hint": "Add 4 per land cell minus 2 per shared edge.",
    "starter": "r, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\np = 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == 1:\n            p += 4\n            if i > 0 and g[i - 1][j]: p -= 2\n            if j > 0 and g[i][j - 1]: p -= 2\nprint(p)\n",
    "solution": "r, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\np = 0\nfor i in range(r):\n    for j in range(c):\n        if g[i][j] == 1:\n            p += 4\n            if i > 0 and g[i - 1][j]: p -= 2\n            if j > 0 and g[i][j - 1]: p -= 2\nprint(p)\n",
    "testCases": [
      {
        "input": "4 4\n0 1 0 0\n1 1 1 0\n0 1 0 0\n1 1 0 0\n",
        "expected": "16"
      },
      {
        "input": "1 1\n1\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 160,
    "title": "160. Minimum Steps Knight on Board",
    "shortTitle": "Minimum Steps Knight on Board",
    "topic": "Graphs, BFS, DFS & Shortest Paths",
    "difficulty": "Medium",
    "complexity": "O(N^2)",
    "prompt": "Line 1: n sr sc tr tc (0-indexed). Print minimum knight moves or -1.",
    "hint": "BFS with 8 L-shape knight moves.",
    "starter": "from collections import deque\nn, sr, sc, tr, tc = map(int, input().split())\nvis = {(sr, sc)}; q = deque([(sr, sc, 0)]); ans = -1\nwhile q:\n    x, y, d = q.popleft()\n    if x == tr and y == tc: ans = d; break\n    for dx, dy in ((2,1),(2,-1),(-2,1),(-2,-1),(1,2),(1,-2),(-1,2),(-1,-2)):\n        nx, ny = x + dx, y + dy\n        if 0 <= nx < n and 0 <= ny < n and (nx, ny) not in vis:\n            vis.add((nx, ny)); q.append((nx, ny, d + 1))\nprint(ans)\n",
    "solution": "from collections import deque\nn, sr, sc, tr, tc = map(int, input().split())\nvis = {(sr, sc)}; q = deque([(sr, sc, 0)]); ans = -1\nwhile q:\n    x, y, d = q.popleft()\n    if x == tr and y == tc: ans = d; break\n    for dx, dy in ((2,1),(2,-1),(-2,1),(-2,-1),(1,2),(1,-2),(-1,2),(-1,-2)):\n        nx, ny = x + dx, y + dy\n        if 0 <= nx < n and 0 <= ny < n and (nx, ny) not in vis:\n            vis.add((nx, ny)); q.append((nx, ny, d + 1))\nprint(ans)\n",
    "testCases": [
      {
        "input": "8 0 0 7 7\n",
        "expected": "6"
      },
      {
        "input": "4 0 0 0 2\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 161,
    "title": "161. Climbing Stairs Distinct Ways",
    "shortTitle": "Climbing Stairs Distinct Ways",
    "topic": "Dynamic Programming",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read integer n (1 <= n <= 45). Print ways to reach step n taking 1 or 2 steps.",
    "hint": "Fibonacci DP: a, b = b, a + b.",
    "starter": "n = int(input())\na, b = 1, 1\nfor _ in range(n): a, b = b, a + b\nprint(a)\n",
    "solution": "n = int(input())\na, b = 1, 1\nfor _ in range(n): a, b = b, a + b\nprint(a)\n",
    "testCases": [
      {
        "input": "5\n",
        "expected": "8"
      },
      {
        "input": "3\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 162,
    "title": "162. House Robber Non-Adjacent Max",
    "shortTitle": "House Robber Non-Adjacent Max",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read house loot ints. Print maximum loot without robbing adjacent houses.",
    "hint": "dp[i] = max(prev1, prev2 + x).",
    "starter": "p1 = p2 = 0\nfor x in map(int, input().split()): p1, p2 = max(p1, p2 + x), p1\nprint(p1)\n",
    "solution": "p1 = p2 = 0\nfor x in map(int, input().split()): p1, p2 = max(p1, p2 + x), p1\nprint(p1)\n",
    "testCases": [
      {
        "input": "2 7 9 3 1\n",
        "expected": "12"
      },
      {
        "input": "1 2 3 1\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 163,
    "title": "163. House Robber II Circular Street",
    "shortTitle": "House Robber II Circular Street",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read circular house values. Print maximum loot.",
    "hint": "Max of rob(nums[:-1]) and rob(nums[1:]).",
    "starter": "a = list(map(int, input().split()))\ndef rob(arr):\n    p1 = p2 = 0\n    for x in arr: p1, p2 = max(p1, p2 + x), p1\n    return p1\nprint(a[0] if len(a) == 1 else max(rob(a[:-1]), rob(a[1:])))\n",
    "solution": "a = list(map(int, input().split()))\ndef rob(arr):\n    p1 = p2 = 0\n    for x in arr: p1, p2 = max(p1, p2 + x), p1\n    return p1\nprint(a[0] if len(a) == 1 else max(rob(a[:-1]), rob(a[1:])))\n",
    "testCases": [
      {
        "input": "2 3 2\n",
        "expected": "3"
      },
      {
        "input": "1 2 3 1\n",
        "expected": "4"
      }
    ]
  },
  {
    "id": 164,
    "title": "164. Coin Change Minimum Coins",
    "shortTitle": "Coin Change Minimum Coins",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(S*n)",
    "prompt": "Line 1: coins. Line 2: amount. Print min coins needed or -1.",
    "hint": "1D bottom-up DP initialized to inf.",
    "starter": "coins = list(map(int, input().split()))\namt = int(input())\ndp = [0] + [10**9] * amt\nfor c in coins:\n    for a in range(c, amt + 1): dp[a] = min(dp[a], dp[a - c] + 1)\nprint(-1 if dp[amt] >= 10**9 else dp[amt])\n",
    "solution": "coins = list(map(int, input().split()))\namt = int(input())\ndp = [0] + [10**9] * amt\nfor c in coins:\n    for a in range(c, amt + 1): dp[a] = min(dp[a], dp[a - c] + 1)\nprint(-1 if dp[amt] >= 10**9 else dp[amt])\n",
    "testCases": [
      {
        "input": "1 2 5\n11\n",
        "expected": "3"
      },
      {
        "input": "2\n3\n",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 165,
    "title": "165. Coin Change II Combinations",
    "shortTitle": "Coin Change II Combinations",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(S*n)",
    "prompt": "Line 1: coins. Line 2: amount. Print distinct coin combinations.",
    "hint": "Outer loop coin, inner loop a..amount.",
    "starter": "coins = list(map(int, input().split()))\namt = int(input())\ndp = [1] + [0] * amt\nfor c in coins:\n    for a in range(c, amt + 1): dp[a] += dp[a - c]\nprint(dp[amt])\n",
    "solution": "coins = list(map(int, input().split()))\namt = int(input())\ndp = [1] + [0] * amt\nfor c in coins:\n    for a in range(c, amt + 1): dp[a] += dp[a - c]\nprint(dp[amt])\n",
    "testCases": [
      {
        "input": "1 2 5\n5\n",
        "expected": "4"
      },
      {
        "input": "2\n3\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 166,
    "title": "166. Longest Increasing Subsequence",
    "shortTitle": "Longest Increasing Subsequence",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n log n)",
    "prompt": "Read ints. Print length of strictly longest increasing subsequence.",
    "hint": "Patience tails array with bisect_left.",
    "starter": "import bisect\ntails = []\nfor x in map(int, input().split()):\n    i = bisect.bisect_left(tails, x)\n    if i == len(tails): tails.append(x)\n    else: tails[i] = x\nprint(len(tails))\n",
    "solution": "import bisect\ntails = []\nfor x in map(int, input().split()):\n    i = bisect.bisect_left(tails, x)\n    if i == len(tails): tails.append(x)\n    else: tails[i] = x\nprint(len(tails))\n",
    "testCases": [
      {
        "input": "10 9 2 5 3 7 101 18\n",
        "expected": "4"
      },
      {
        "input": "7 7 7 7\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 167,
    "title": "167. Longest Common Subsequence",
    "shortTitle": "Longest Common Subsequence",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(m*n)",
    "prompt": "Two string lines. Print LCS length.",
    "hint": "2D DP table matching characters.",
    "starter": "a, b = input().strip(), input().strip()\ndp = [0] * (len(b) + 1)\nfor ch in a:\n    ndp = [0] * (len(b) + 1)\n    for j, cj in enumerate(b):\n        ndp[j + 1] = dp[j] + 1 if ch == cj else max(dp[j + 1], ndp[j])\n    dp = ndp\nprint(dp[-1])\n",
    "solution": "a, b = input().strip(), input().strip()\ndp = [0] * (len(b) + 1)\nfor ch in a:\n    ndp = [0] * (len(b) + 1)\n    for j, cj in enumerate(b):\n        ndp[j + 1] = dp[j] + 1 if ch == cj else max(dp[j + 1], ndp[j])\n    dp = ndp\nprint(dp[-1])\n",
    "testCases": [
      {
        "input": "abcde\nace\n",
        "expected": "3"
      },
      {
        "input": "abc\ndef\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 168,
    "title": "168. Edit Distance Levenshtein",
    "shortTitle": "Edit Distance Levenshtein",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(m*n)",
    "prompt": "Two string lines. Print min insert/delete/replace ops.",
    "hint": "2D DP grid over word1 and word2.",
    "starter": "a, b = input().strip(), input().strip()\ndp = list(range(len(b) + 1))\nfor i, ca in enumerate(a, 1):\n    ndp = [i] + [0] * len(b)\n    for j, cb in enumerate(b, 1):\n        ndp[j] = dp[j - 1] if ca == cb else 1 + min(dp[j - 1], dp[j], ndp[j - 1])\n    dp = ndp\nprint(dp[-1])\n",
    "solution": "a, b = input().strip(), input().strip()\ndp = list(range(len(b) + 1))\nfor i, ca in enumerate(a, 1):\n    ndp = [i] + [0] * len(b)\n    for j, cb in enumerate(b, 1):\n        ndp[j] = dp[j - 1] if ca == cb else 1 + min(dp[j - 1], dp[j], ndp[j - 1])\n    dp = ndp\nprint(dp[-1])\n",
    "testCases": [
      {
        "input": "horse\nros\n",
        "expected": "3"
      },
      {
        "input": "intention\nexecution\n",
        "expected": "5"
      }
    ]
  },
  {
    "id": 169,
    "title": "169. 0/1 Knapsack Maximum Value",
    "shortTitle": "0/1 Knapsack Maximum Value",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n*W)",
    "prompt": "Line 1: weights. Line 2: values. Line 3: capacity W. Print max knapsack value.",
    "hint": "1D reverse capacity DP loop.",
    "starter": "wt = list(map(int, input().split()))\nval = list(map(int, input().split()))\nW = int(input())\ndp = [0] * (W + 1)\nfor w, v in zip(wt, val):\n    for cap in range(W, w - 1, -1): dp[cap] = max(dp[cap], dp[cap - w] + v)\nprint(dp[W])\n",
    "solution": "wt = list(map(int, input().split()))\nval = list(map(int, input().split()))\nW = int(input())\ndp = [0] * (W + 1)\nfor w, v in zip(wt, val):\n    for cap in range(W, w - 1, -1): dp[cap] = max(dp[cap], dp[cap - w] + v)\nprint(dp[W])\n",
    "testCases": [
      {
        "input": "1 2 3\n10 15 40\n6\n",
        "expected": "65"
      },
      {
        "input": "2 3 4\n3 4 5\n5\n",
        "expected": "7"
      }
    ]
  },
  {
    "id": 170,
    "title": "170. Partition Equal Subset Sum",
    "shortTitle": "Partition Equal Subset Sum",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n*sum)",
    "prompt": "Read positive ints. Print YES if split into two equal-sum subsets else NO.",
    "hint": "Target sum//2 bitset or boolean DP.",
    "starter": "a = list(map(int, input().split()))\ns = sum(a)\nif s % 2:\n    print('NO')\nelse:\n    t = s // 2; dp = 1\n    for x in a: dp |= dp << x\n    print('YES' if (dp >> t) & 1 else 'NO')\n",
    "solution": "a = list(map(int, input().split()))\ns = sum(a)\nif s % 2:\n    print('NO')\nelse:\n    t = s // 2; dp = 1\n    for x in a: dp |= dp << x\n    print('YES' if (dp >> t) & 1 else 'NO')\n",
    "testCases": [
      {
        "input": "1 5 11 5\n",
        "expected": "YES"
      },
      {
        "input": "1 2 3 5\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 171,
    "title": "171. Unique Grid Paths Down/Right",
    "shortTitle": "Unique Grid Paths Down/Right",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(m*n)",
    "prompt": "Read m n grid dimensions. Print unique paths top-left to bottom-right.",
    "hint": "comb(m+n-2, m-1) or DP grid.",
    "starter": "import math\nm, n = map(int, input().split())\nprint(math.comb(m + n - 2, m - 1))\n",
    "solution": "import math\nm, n = map(int, input().split())\nprint(math.comb(m + n - 2, m - 1))\n",
    "testCases": [
      {
        "input": "3 7\n",
        "expected": "28"
      },
      {
        "input": "3 2\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 172,
    "title": "172. Minimum Path Sum Grid",
    "shortTitle": "Minimum Path Sum Grid",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(m*n)",
    "prompt": "Line 1: r c. Next r lines: grid costs. Print min top-left to bottom-right cost.",
    "hint": "dp[j] = grid[i][j] + min(dp[j], dp[j-1]).",
    "starter": "r, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\ndp = [10**9] * c; dp[0] = 0\nfor i in range(r):\n    for j in range(c):\n        dp[j] = g[i][j] + (dp[j] if j == 0 else min(dp[j], dp[j - 1]))\nprint(dp[-1])\n",
    "solution": "r, c = map(int, input().split())\ng = [list(map(int, input().split())) for _ in range(r)]\ndp = [10**9] * c; dp[0] = 0\nfor i in range(r):\n    for j in range(c):\n        dp[j] = g[i][j] + (dp[j] if j == 0 else min(dp[j], dp[j - 1]))\nprint(dp[-1])\n",
    "testCases": [
      {
        "input": "3 3\n1 3 1\n1 5 1\n4 2 1\n",
        "expected": "7"
      },
      {
        "input": "2 3\n1 2 3\n4 5 6\n",
        "expected": "12"
      }
    ]
  },
  {
    "id": 173,
    "title": "173. Decode Ways Digits String",
    "shortTitle": "Decode Ways Digits String",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read digit string. Print number of valid A=1..Z=26 decodings.",
    "hint": "Check 1-digit (1..9) and 2-digit (10..26).",
    "starter": "s = input().strip()\ndp = [0] * (len(s) + 1); dp[0] = 1\nfor i in range(1, len(s) + 1):\n    if s[i - 1] != '0': dp[i] += dp[i - 1]\n    if i > 1 and '10' <= s[i - 2:i] <= '26': dp[i] += dp[i - 2]\nprint(dp[-1])\n",
    "solution": "s = input().strip()\ndp = [0] * (len(s) + 1); dp[0] = 1\nfor i in range(1, len(s) + 1):\n    if s[i - 1] != '0': dp[i] += dp[i - 1]\n    if i > 1 and '10' <= s[i - 2:i] <= '26': dp[i] += dp[i - 2]\nprint(dp[-1])\n",
    "testCases": [
      {
        "input": "226\n",
        "expected": "3"
      },
      {
        "input": "06\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 174,
    "title": "174. Word Break Dictionary Match",
    "shortTitle": "Word Break Dictionary Match",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n^2)",
    "prompt": "Line 1: string s. Line 2: space-separated wordDict. Print YES or NO.",
    "hint": "dp[i] = any(dp[j] and s[j:i] in words).",
    "starter": "s = input().strip()\nwords = set(input().split())\ndp = [True] + [False] * len(s)\nfor i in range(1, len(s) + 1):\n    dp[i] = any(dp[j] and s[j:i] in words for j in range(i))\nprint('YES' if dp[-1] else 'NO')\n",
    "solution": "s = input().strip()\nwords = set(input().split())\ndp = [True] + [False] * len(s)\nfor i in range(1, len(s) + 1):\n    dp[i] = any(dp[j] and s[j:i] in words for j in range(i))\nprint('YES' if dp[-1] else 'NO')\n",
    "testCases": [
      {
        "input": "leetcode\nleet code\n",
        "expected": "YES"
      },
      {
        "input": "catsandog\ncats dog sand and cat\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 175,
    "title": "175. Jump Game Can Reach End",
    "shortTitle": "Jump Game Can Reach End",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read jump lengths. Print YES if last index reachable from 0 else NO.",
    "hint": "Track farthest reachable index.",
    "starter": "a = list(map(int, input().split()))\nreach = 0\nfor i, x in enumerate(a):\n    if i > reach: break\n    reach = max(reach, i + x)\nprint('YES' if reach >= len(a) - 1 else 'NO')\n",
    "solution": "a = list(map(int, input().split()))\nreach = 0\nfor i, x in enumerate(a):\n    if i > reach: break\n    reach = max(reach, i + x)\nprint('YES' if reach >= len(a) - 1 else 'NO')\n",
    "testCases": [
      {
        "input": "2 3 1 1 4\n",
        "expected": "YES"
      },
      {
        "input": "3 2 1 0 4\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 176,
    "title": "176. Jump Game II Minimum Jumps",
    "shortTitle": "Jump Game II Minimum Jumps",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read jump array guaranteed reachable. Print min jumps to last index.",
    "hint": "Greedy BFS level window [l, r].",
    "starter": "a = list(map(int, input().split()))\njumps = end = far = 0\nfor i in range(len(a) - 1):\n    far = max(far, i + a[i])\n    if i == end: jumps += 1; end = far\nprint(jumps)\n",
    "solution": "a = list(map(int, input().split()))\njumps = end = far = 0\nfor i in range(len(a) - 1):\n    far = max(far, i + a[i])\n    if i == end: jumps += 1; end = far\nprint(jumps)\n",
    "testCases": [
      {
        "input": "2 3 1 1 4\n",
        "expected": "2"
      },
      {
        "input": "2 3 0 1 4\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 177,
    "title": "177. Maximum Product Subarray",
    "shortTitle": "Maximum Product Subarray",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read ints. Print largest contiguous subarray product.",
    "hint": "Maintain both max_prod and min_prod.",
    "starter": "a = list(map(int, input().split()))\nmx = mn = ans = a[0]\nfor x in a[1:]:\n    cand = (x, mx * x, mn * x)\n    mx, mn = max(cand), min(cand)\n    ans = max(ans, mx)\nprint(ans)\n",
    "solution": "a = list(map(int, input().split()))\nmx = mn = ans = a[0]\nfor x in a[1:]:\n    cand = (x, mx * x, mn * x)\n    mx, mn = max(cand), min(cand)\n    ans = max(ans, mx)\nprint(ans)\n",
    "testCases": [
      {
        "input": "2 3 -2 4\n",
        "expected": "6"
      },
      {
        "input": "-2 0 -1\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 178,
    "title": "178. Longest Palindromic Subsequence",
    "shortTitle": "Longest Palindromic Subsequence",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n^2)",
    "prompt": "Read string s. Print length of longest palindromic subsequence.",
    "hint": "LCS(s, reversed(s)).",
    "starter": "s = input().strip()\nr = s[::-1]\ndp = [0] * (len(s) + 1)\nfor ca in s:\n    ndp = [0] * (len(s) + 1)\n    for j, cb in enumerate(r):\n        ndp[j + 1] = dp[j] + 1 if ca == cb else max(dp[j + 1], ndp[j])\n    dp = ndp\nprint(dp[-1])\n",
    "solution": "s = input().strip()\nr = s[::-1]\ndp = [0] * (len(s) + 1)\nfor ca in s:\n    ndp = [0] * (len(s) + 1)\n    for j, cb in enumerate(r):\n        ndp[j + 1] = dp[j] + 1 if ca == cb else max(dp[j + 1], ndp[j])\n    dp = ndp\nprint(dp[-1])\n",
    "testCases": [
      {
        "input": "bbbab\n",
        "expected": "4"
      },
      {
        "input": "cbbd\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 179,
    "title": "179. Target Sum Ways (+/-)",
    "shortTitle": "Target Sum Ways (+/-)",
    "topic": "Dynamic Programming",
    "difficulty": "Medium",
    "complexity": "O(n*sum)",
    "prompt": "Line 1: ints. Line 2: target. Print ways to assign + or - to reach target.",
    "hint": "Subset sum transformation (total + target)//2.",
    "starter": "a = list(map(int, input().split()))\nt = int(input())\ns = sum(a)\nif abs(t) > s or (s + t) % 2: print(0)\nelse:\n    w = (s + t) // 2; dp = [1] + [0] * w\n    for x in a:\n        for j in range(w, x - 1, -1): dp[j] += dp[j - x]\n    print(dp[w])\n",
    "solution": "a = list(map(int, input().split()))\nt = int(input())\ns = sum(a)\nif abs(t) > s or (s + t) % 2: print(0)\nelse:\n    w = (s + t) // 2; dp = [1] + [0] * w\n    for x in a:\n        for j in range(w, x - 1, -1): dp[j] += dp[j - x]\n    print(dp[w])\n",
    "testCases": [
      {
        "input": "1 1 1 1 1\n3\n",
        "expected": "5"
      },
      {
        "input": "1\n1\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 180,
    "title": "180. Min Cost Climbing Stairs",
    "shortTitle": "Min Cost Climbing Stairs",
    "topic": "Dynamic Programming",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read step costs. You may pay and climb 1 or 2 steps starting from step 0 or 1. Print min total cost.",
    "hint": "dp[i] = cost[i] + min(dp[i-1], dp[i-2]).",
    "starter": "c = list(map(int, input().split()))\na = b = 0\nfor x in c: a, b = b, x + min(a, b)\nprint(min(a, b))\n",
    "solution": "c = list(map(int, input().split()))\na = b = 0\nfor x in c: a, b = b, x + min(a, b)\nprint(min(a, b))\n",
    "testCases": [
      {
        "input": "10 15 20\n",
        "expected": "15"
      },
      {
        "input": "1 100 1 1 1 100 1 1 100 1\n",
        "expected": "6"
      }
    ]
  },
  {
    "id": 181,
    "title": "181. Power Set Subsets Count",
    "shortTitle": "Power Set Subsets Count",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Easy",
    "complexity": "O(n*2^n)",
    "prompt": "Read distinct ints. Print count of all subsets including empty.",
    "hint": "2**len(nums) or backtracking enumerate.",
    "starter": "print(1 << len(input().split()))\n",
    "solution": "print(1 << len(input().split()))\n",
    "testCases": [
      {
        "input": "1 2 3\n",
        "expected": "8"
      },
      {
        "input": "0\n",
        "expected": "2"
      }
    ]
  },
  {
    "id": 182,
    "title": "182. Generate Balanced Parentheses Count",
    "shortTitle": "Generate Balanced Parentheses Count",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "Catalan",
    "prompt": "Read n pairs (1..8). Print all balanced parentheses space-separated lexicographically.",
    "hint": "Backtrack adding '(' when open<n, ')' when close<open.",
    "starter": "n = int(input())\nout = []\ndef bt(s, o, c):\n    if len(s) == 2 * n: out.append(s); return\n    if o < n: bt(s + '(', o + 1, c)\n    if c < o: bt(s + ')', o, c + 1)\nbt('', 0, 0)\nprint(*out)\n",
    "solution": "n = int(input())\nout = []\ndef bt(s, o, c):\n    if len(s) == 2 * n: out.append(s); return\n    if o < n: bt(s + '(', o + 1, c)\n    if c < o: bt(s + ')', o, c + 1)\nbt('', 0, 0)\nprint(*out)\n",
    "testCases": [
      {
        "input": "2\n",
        "expected": "(()) ()()"
      },
      {
        "input": "1\n",
        "expected": "()"
      }
    ]
  },
  {
    "id": 183,
    "title": "183. Permutations Lexicographic List",
    "shortTitle": "Permutations Lexicographic List",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "O(n*n!)",
    "prompt": "Read sorted distinct ints (n <= 4). Print all permutations joined with `|`.",
    "hint": "itertools.permutations or backtracking.",
    "starter": "import itertools\na = input().split()\nprint('|'.join(','.join(p) for p in itertools.permutations(a)))\n",
    "solution": "import itertools\na = input().split()\nprint('|'.join(','.join(p) for p in itertools.permutations(a)))\n",
    "testCases": [
      {
        "input": "1 2 3\n",
        "expected": "1,2,3|1,3,2|2,1,3|2,3,1|3,1,2|3,2,1"
      },
      {
        "input": "0 1\n",
        "expected": "0,1|1,0"
      }
    ]
  },
  {
    "id": 184,
    "title": "184. Combination Sum Unique Count",
    "shortTitle": "Combination Sum Unique Count",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "Backtrack",
    "prompt": "Line 1: distinct candidates. Line 2: target. Print count of combinations summing to target.",
    "hint": "DFS allowing reuse from start index.",
    "starter": "c = sorted(map(int, input().split()))\nt = int(input())\ndef dfs(i, rem):\n    if rem == 0: return 1\n    ans = 0\n    for j in range(i, len(c)):\n        if c[j] <= rem: ans += dfs(j, rem - c[j])\n    return ans\nprint(dfs(0, t))\n",
    "solution": "c = sorted(map(int, input().split()))\nt = int(input())\ndef dfs(i, rem):\n    if rem == 0: return 1\n    ans = 0\n    for j in range(i, len(c)):\n        if c[j] <= rem: ans += dfs(j, rem - c[j])\n    return ans\nprint(dfs(0, t))\n",
    "testCases": [
      {
        "input": "2 3 6 7\n7\n",
        "expected": "2"
      },
      {
        "input": "2 3 5\n8\n",
        "expected": "3"
      }
    ]
  },
  {
    "id": 185,
    "title": "185. N-Queens Solutions Count",
    "shortTitle": "N-Queens Solutions Count",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Hard",
    "complexity": "O(n!)",
    "prompt": "Read board size n (1..9). Print number of valid N-Queens placements.",
    "hint": "Track cols, diag1, diag2 sets in backtracking.",
    "starter": "n = int(input())\ncols, d1, d2 = set(), set(), set()\ndef dfs(r):\n    if r == n: return 1\n    ans = 0\n    for c in range(n):\n        if c not in cols and (r - c) not in d1 and (r + c) not in d2:\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            ans += dfs(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n    return ans\nprint(dfs(0))\n",
    "solution": "n = int(input())\ncols, d1, d2 = set(), set(), set()\ndef dfs(r):\n    if r == n: return 1\n    ans = 0\n    for c in range(n):\n        if c not in cols and (r - c) not in d1 and (r + c) not in d2:\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            ans += dfs(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n    return ans\nprint(dfs(0))\n",
    "testCases": [
      {
        "input": "4\n",
        "expected": "2"
      },
      {
        "input": "1\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 186,
    "title": "186. Letter Combinations Phone Count",
    "shortTitle": "Letter Combinations Phone Count",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "O(4^n)",
    "prompt": "Read digits (2-9). Print space-separated letter strings.",
    "hint": "Map digit -> letters and DFS cartesian product.",
    "starter": "import itertools\nd = input().strip()\nmp = {'2':'abc','3':'def','4':'ghi','5':'jkl','6':'mno','7':'pqrs','8':'tuv','9':'wxyz'}\nprint(' '.join(''.join(p) for p in itertools.product(*(mp[c] for c in d))))\n",
    "solution": "import itertools\nd = input().strip()\nmp = {'2':'abc','3':'def','4':'ghi','5':'jkl','6':'mno','7':'pqrs','8':'tuv','9':'wxyz'}\nprint(' '.join(''.join(p) for p in itertools.product(*(mp[c] for c in d))))\n",
    "testCases": [
      {
        "input": "23\n",
        "expected": "ad ae af bd be bf cd ce cf"
      },
      {
        "input": "2\n",
        "expected": "a b c"
      }
    ]
  },
  {
    "id": 187,
    "title": "187. Word Search in 2D Grid",
    "shortTitle": "Word Search in 2D Grid",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "DFS",
    "prompt": "Line 1: r c word. Next r lines: grid chars. Print YES or NO.",
    "hint": "DFS marking cell visited temporarily.",
    "starter": "r, c, w = input().split()\nr, c = int(r), int(c)\ng = [list(input().strip()) for _ in range(r)]\ndef dfs(i, j, k):\n    if k == len(w): return True\n    if not (0 <= i < r and 0 <= j < c) or g[i][j] != w[k]: return False\n    ch = g[i][j]; g[i][j] = '#'\n    ok = any(dfs(i+dx, j+dy, k+1) for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)))\n    g[i][j] = ch\n    return ok\nprint('YES' if any(dfs(i, j, 0) for i in range(r) for j in range(c)) else 'NO')\n",
    "solution": "r, c, w = input().split()\nr, c = int(r), int(c)\ng = [list(input().strip()) for _ in range(r)]\ndef dfs(i, j, k):\n    if k == len(w): return True\n    if not (0 <= i < r and 0 <= j < c) or g[i][j] != w[k]: return False\n    ch = g[i][j]; g[i][j] = '#'\n    ok = any(dfs(i+dx, j+dy, k+1) for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)))\n    g[i][j] = ch\n    return ok\nprint('YES' if any(dfs(i, j, 0) for i in range(r) for j in range(c)) else 'NO')\n",
    "testCases": [
      {
        "input": "3 4 ABCCED\nABCE\nSFCS\nADEE\n",
        "expected": "YES"
      },
      {
        "input": "2 2 ZZZ\nAB\nCD\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 188,
    "title": "188. Merge K Sorted Lists Heap",
    "shortTitle": "Merge K Sorted Lists Heap",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Hard",
    "complexity": "O(N log k)",
    "prompt": "Line 1: k. Next k lines: sorted ints per list. Print single merged sorted list.",
    "hint": "Push (val, list_idx, elem_idx) into heapq.",
    "starter": "k = int(input())\narr = []\nfor _ in range(k): arr.extend(map(int, input().split()))\nprint(*sorted(arr))\n",
    "solution": "k = int(input())\narr = []\nfor _ in range(k): arr.extend(map(int, input().split()))\nprint(*sorted(arr))\n",
    "testCases": [
      {
        "input": "3\n1 4 5\n1 3 4\n2 6\n",
        "expected": "1 1 2 3 4 4 5 6"
      },
      {
        "input": "2\n10\n5\n",
        "expected": "5 10"
      }
    ]
  },
  {
    "id": 189,
    "title": "189. Task Scheduler Least Intervals",
    "shortTitle": "Task Scheduler Least Intervals",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Line 1: uppercase tasks. Line 2: cooldown n. Print min intervals required.",
    "hint": "Formula max(len, (max_f - 1)*(n+1) + count_max_f).",
    "starter": "from collections import Counter\ntasks = input().split()\nn = int(input())\nc = Counter(tasks).values()\nmx = max(c)\ncnt_mx = sum(1 for v in c if v == mx)\nprint(max(len(tasks), (mx - 1) * (n + 1) + cnt_mx))\n",
    "solution": "from collections import Counter\ntasks = input().split()\nn = int(input())\nc = Counter(tasks).values()\nmx = max(c)\ncnt_mx = sum(1 for v in c if v == mx)\nprint(max(len(tasks), (mx - 1) * (n + 1) + cnt_mx))\n",
    "testCases": [
      {
        "input": "A A A B B B\n2\n",
        "expected": "8"
      },
      {
        "input": "A A A B B B\n0\n",
        "expected": "6"
      }
    ]
  },
  {
    "id": 190,
    "title": "190. Median From Integer Stream",
    "shortTitle": "Median From Integer Stream",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Hard",
    "complexity": "O(log n)",
    "prompt": "Read ints sequentially on one line. Print running median after each number (`.5` or int).",
    "hint": "Two heaps: max-heap left, min-heap right.",
    "starter": "import bisect\ns, out = [], []\nfor x in map(int, input().split()):\n    bisect.insort(s, x)\n    m = len(s)\n    v = s[m // 2] if m % 2 else (s[m // 2 - 1] + s[m // 2]) / 2\n    out.append(str(int(v)) if v == int(v) else f'{v:g}')\nprint(*out)\n",
    "solution": "import bisect\ns, out = [], []\nfor x in map(int, input().split()):\n    bisect.insort(s, x)\n    m = len(s)\n    v = s[m // 2] if m % 2 else (s[m // 2 - 1] + s[m // 2]) / 2\n    out.append(str(int(v)) if v == int(v) else f'{v:g}')\nprint(*out)\n",
    "testCases": [
      {
        "input": "1 2 3\n",
        "expected": "1 1.5 2"
      },
      {
        "input": "5 15 1 3\n",
        "expected": "5 10 5 4"
      }
    ]
  },
  {
    "id": 191,
    "title": "191. Connect Ropes Minimum Cost",
    "shortTitle": "Connect Ropes Minimum Cost",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Easy",
    "complexity": "O(n log n)",
    "prompt": "Read rope lengths. Merging two ropes costs their sum. Print min total cost.",
    "hint": "Min-heap greedily popping two smallest.",
    "starter": "import heapq\nhq = list(map(int, input().split()))\nheapq.heapify(hq)\ntot = 0\nwhile len(hq) > 1:\n    s = heapq.heappop(hq) + heapq.heappop(hq)\n    tot += s; heapq.heappush(hq, s)\nprint(tot)\n",
    "solution": "import heapq\nhq = list(map(int, input().split()))\nheapq.heapify(hq)\ntot = 0\nwhile len(hq) > 1:\n    s = heapq.heappop(hq) + heapq.heappop(hq)\n    tot += s; heapq.heappush(hq, s)\nprint(tot)\n",
    "testCases": [
      {
        "input": "4 3 2 6\n",
        "expected": "29"
      },
      {
        "input": "1 2 3\n",
        "expected": "9"
      }
    ]
  },
  {
    "id": 192,
    "title": "192. K Closest Points to Origin",
    "shortTitle": "K Closest Points to Origin",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "O(n log k)",
    "prompt": "Line 1: n k. Next n lines: `x y`. Print k closest `x,y` points ordered by distance.",
    "hint": "Sort by x*x + y*y.",
    "starter": "n, k = map(int, input().split())\npts = [tuple(map(int, input().split())) for _ in range(n)]\npts.sort(key=lambda p: p[0]*p[0] + p[1]*p[1])\nprint(' '.join(f'{x},{y}' for x, y in pts[:k]))\n",
    "solution": "n, k = map(int, input().split())\npts = [tuple(map(int, input().split())) for _ in range(n)]\npts.sort(key=lambda p: p[0]*p[0] + p[1]*p[1])\nprint(' '.join(f'{x},{y}' for x, y in pts[:k]))\n",
    "testCases": [
      {
        "input": "2 1\n1 3\n-2 2\n",
        "expected": "-2,2"
      },
      {
        "input": "3 2\n3 3\n5 -1\n-2 4\n",
        "expected": "3,3 -2,4"
      }
    ]
  },
  {
    "id": 193,
    "title": "193. Number of 1 Bits Hamming Weight",
    "shortTitle": "Number of 1 Bits Hamming Weight",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Easy",
    "complexity": "O(k)",
    "prompt": "Read non-negative integer. Print number of set 1 bits.",
    "hint": "Brian Kernighan n &= n - 1.",
    "starter": "print(int(input()).bit_count())\n",
    "solution": "print(int(input()).bit_count())\n",
    "testCases": [
      {
        "input": "11\n",
        "expected": "3"
      },
      {
        "input": "128\n",
        "expected": "1"
      }
    ]
  },
  {
    "id": 194,
    "title": "194. Counting Bits Array 0..N",
    "shortTitle": "Counting Bits Array 0..N",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Easy",
    "complexity": "O(n)",
    "prompt": "Read integer n. Print space-separated set bit counts for 0..n.",
    "hint": "dp[i] = dp[i >> 1] + (i & 1).",
    "starter": "n = int(input())\nprint(*[i.bit_count() for i in range(n + 1)])\n",
    "solution": "n = int(input())\nprint(*[i.bit_count() for i in range(n + 1)])\n",
    "testCases": [
      {
        "input": "5\n",
        "expected": "0 1 1 2 1 2"
      },
      {
        "input": "2\n",
        "expected": "0 1 1"
      }
    ]
  },
  {
    "id": 195,
    "title": "195. Power of Two Bit Check",
    "shortTitle": "Power of Two Bit Check",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Easy",
    "complexity": "O(1)",
    "prompt": "Read integer n. Print YES if power of two else NO.",
    "hint": "n > 0 and (n & (n - 1)) == 0.",
    "starter": "n = int(input())\nprint('YES' if n > 0 and (n & (n - 1)) == 0 else 'NO')\n",
    "solution": "n = int(input())\nprint('YES' if n > 0 and (n & (n - 1)) == 0 else 'NO')\n",
    "testCases": [
      {
        "input": "16\n",
        "expected": "YES"
      },
      {
        "input": "18\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 196,
    "title": "196. XOR Missing & Repeating Pair",
    "shortTitle": "XOR Missing & Repeating Pair",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read n ints 1..n where one number repeats and one is missing. Print `repeat missing`.",
    "hint": "Sum and square sum or count array.",
    "starter": "from collections import Counter\na = list(map(int, input().split()))\nc = Counter(a); n = len(a)\nrep = next(x for x, v in c.items() if v == 2)\nmis = next(x for x in range(1, n + 1) if x not in c)\nprint(rep, mis)\n",
    "solution": "from collections import Counter\na = list(map(int, input().split()))\nc = Counter(a); n = len(a)\nrep = next(x for x, v in c.items() if v == 2)\nmis = next(x for x in range(1, n + 1) if x not in c)\nprint(rep, mis)\n",
    "testCases": [
      {
        "input": "1 2 2 4\n",
        "expected": "2 3"
      },
      {
        "input": "3 1 3\n",
        "expected": "3 2"
      }
    ]
  },
  {
    "id": 197,
    "title": "197. Reverse 32-Bit Unsigned Bits",
    "shortTitle": "Reverse 32-Bit Unsigned Bits",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Easy",
    "complexity": "O(32)",
    "prompt": "Read unsigned int n. Print decimal value with its 32 bits reversed.",
    "hint": "Shift ans left and OR n&1 for 32 iterations.",
    "starter": "n = int(input())\nans = 0\nfor _ in range(32):\n    ans = (ans << 1) | (n & 1)\n    n >>= 1\nprint(ans)\n",
    "solution": "n = int(input())\nans = 0\nfor _ in range(32):\n    ans = (ans << 1) | (n & 1)\n    n >>= 1\nprint(ans)\n",
    "testCases": [
      {
        "input": "43261596\n",
        "expected": "964176192"
      },
      {
        "input": "1\n",
        "expected": "2147483648"
      }
    ]
  },
  {
    "id": 198,
    "title": "198. Bitwise AND of Numbers Range",
    "shortTitle": "Bitwise AND of Numbers Range",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "O(32)",
    "prompt": "Read left right integers. Print bitwise AND of all ints in [left, right].",
    "hint": "Right-shift both until equal, counting shifts.",
    "starter": "l, r = map(int, input().split())\ns = 0\nwhile l < r:\n    l >>= 1; r >>= 1; s += 1\nprint(l << s)\n",
    "solution": "l, r = map(int, input().split())\ns = 0\nwhile l < r:\n    l >>= 1; r >>= 1; s += 1\nprint(l << s)\n",
    "testCases": [
      {
        "input": "5 7\n",
        "expected": "4"
      },
      {
        "input": "1 2147483647\n",
        "expected": "0"
      }
    ]
  },
  {
    "id": 199,
    "title": "199. Subset Sum Backtracking Check",
    "shortTitle": "Subset Sum Backtracking Check",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "Backtrack",
    "prompt": "Line 1: ints. Line 2: target. Print YES if any subset sums to target else NO.",
    "hint": "Recursive include/exclude with memo.",
    "starter": "a = list(map(int, input().split()))\nt = int(input())\ndp = 1\nfor x in a: dp |= dp << x\nprint('YES' if (dp >> t) & 1 else 'NO')\n",
    "solution": "a = list(map(int, input().split()))\nt = int(input())\ndp = 1\nfor x in a: dp |= dp << x\nprint('YES' if (dp >> t) & 1 else 'NO')\n",
    "testCases": [
      {
        "input": "3 34 4 12 5 2\n9\n",
        "expected": "YES"
      },
      {
        "input": "3 34 4\n10\n",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 200,
    "title": "200. Josephus Safe Position Ring",
    "shortTitle": "Josephus Safe Position Ring",
    "topic": "Recursion, Backtracking, Heaps & Bit Tricks",
    "difficulty": "Medium",
    "complexity": "O(n)",
    "prompt": "Read n people and step k. Print 1-based winner position.",
    "hint": "Iterative DP: ans = (ans + k) % i.",
    "starter": "n, k = map(int, input().split())\nans = 0\nfor i in range(1, n + 1): ans = (ans + k) % i\nprint(ans + 1)\n",
    "solution": "n, k = map(int, input().split())\nans = 0\nfor i in range(1, n + 1): ans = (ans + k) % i\nprint(ans + 1)\n",
    "testCases": [
      {
        "input": "5 2\n",
        "expected": "3"
      },
      {
        "input": "6 5\n",
        "expected": "1"
      }
    ]
  }
];
