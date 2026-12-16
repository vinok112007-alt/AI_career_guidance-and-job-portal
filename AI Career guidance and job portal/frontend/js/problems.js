const codingProblems = [
    {
id:1,

title:"Two Sum",

difficulty:"Easy",

category:"Array",

xp:20,

description:
`
Given an array of integers and a target value,
find two numbers that add up to the target.

Return their indices.
`,

inputFormat:
`
nums = integer array
target = integer
`,

outputFormat:
`
Return two indices.
`,

constraints:
`
2 <= nums.length <= 10000
`,

sampleInput:
`
nums=[2,7,11,15]
target=9
`,

sampleOutput:
`
[0,1]
`,

starterCode:
`
def twoSum(nums,target):

    pass
`,

hint:
`
Use dictionary to store numbers you have seen.
`,

solution:
`
def twoSum(nums,target):

    seen={}

    for i,num in enumerate(nums):

        diff=target-num

        if diff in seen:
            return [seen[diff],i]

        seen[num]=i
`
},


{
id:2,

title:"Reverse String",

difficulty:"Easy",

category:"String",

xp:20,

description:
`
Reverse a given string.
`,

inputFormat:
`
String value
`,

outputFormat:
`
Return reversed string.
`,

constraints:
`
1 <= length <= 100000
`,

sampleInput:
`
hello
`,

sampleOutput:
`
olleh
`,

starterCode:
`
def reverseString(s):

    pass
`,

hint:
`
Use slicing or two pointer.
`,

solution:
`
def reverseString(s):

    return s[::-1]
`
},


{
id:3,

title:"Palindrome Check",

difficulty:"Easy",

category:"String",

xp:20,

description:
`
Check whether a given string is palindrome or not.

A palindrome reads same from left and right.
`,

inputFormat:
`
String
`,

outputFormat:
`
True or False
`,

constraints:
`
1 <= length <= 1000
`,

sampleInput:
`
madam
`,

sampleOutput:
`
True
`,

starterCode:
`
def isPalindrome(s):

    pass
`,

hint:
`
Compare original string with reversed string.
`,

solution:
`
def isPalindrome(s):

    return s == s[::-1]
`
},


{
id:4,

title:"Find Maximum Number",

difficulty:"Easy",

category:"Array",

xp:20,

description:
`
Find the largest element in an integer array.
`,

sampleInput:
`
[3,8,2,10]
`,

sampleOutput:
`
10
`,

starterCode:
`
def findMax(nums):

    pass
`,

hint:
`
Use max function or loop.
`,

solution:
`
def findMax(nums):

    maximum=nums[0]

    for n in nums:

        if n>maximum:
            maximum=n

    return maximum
`
},


{
id:5,

title:"Count Vowels",

difficulty:"Easy",

category:"String",

xp:20,

description:
`
Count the number of vowels present in a string.
`,

sampleInput:
`
education
`,

sampleOutput:
`
5
`,

starterCode:
`
def countVowels(s):

    pass
`,

hint:
`
Check each character.
`,

solution:
`
def countVowels(s):

    count=0

    for ch in s:

        if ch in "aeiou":

            count+=1

    return count
`
},
{
id:6,

title:"Valid Parentheses",

difficulty:"Easy",

category:"Stack",

xp:25,

description:
`
Given a string containing brackets,
determine if the brackets are valid.

Valid brackets must close in the correct order.
`,

inputFormat:
`
String containing () {} []
`,

outputFormat:
`
Return True or False
`,

constraints:
`
1 <= length <= 10000
`,

sampleInput:
`
"()[]{}"
`,

sampleOutput:
`
True
`,

starterCode:
`
def isValid(s):

    pass
`,

hint:
`
Use stack data structure.
`,

solution:
`
def isValid(s):

    stack=[]

    pairs={
        ')':'(',
        ']':'[',
        '}':'{'
    }

    for ch in s:

        if ch in pairs:

            if not stack or stack.pop()!=pairs[ch]:

                return False

        else:

            stack.append(ch)

    return len(stack)==0
`
},


{
id:7,

title:"Remove Duplicates From Array",

difficulty:"Easy",

category:"Array",

xp:25,

description:
`
Remove duplicate values from an array
and return unique elements.
`,

inputFormat:
`
Integer array
`,

outputFormat:
`
Unique integer array
`,

sampleInput:
`
[1,2,2,3,3,4]
`,

sampleOutput:
`
[1,2,3,4]
`,

starterCode:
`
def removeDuplicates(nums):

    pass
`,

hint:
`
Use set.
`,

solution:
`
def removeDuplicates(nums):

    return list(set(nums))
`
},


{
id:8,

title:"Fizz Buzz",

difficulty:"Easy",

category:"Math",

xp:20,

description:
`
Return numbers from 1 to n.

For multiples of 3 return Fizz,
multiples of 5 return Buzz,
both return FizzBuzz.
`,

inputFormat:
`
Integer n
`,

outputFormat:
`
List of strings
`,

sampleInput:
`
5
`,

sampleOutput:
`
[1,2,"Fizz",4,"Buzz"]
`,

starterCode:
`
def fizzBuzz(n):

    pass
`,

hint:
`
Use modulo operator %.
`,

solution:
`
def fizzBuzz(n):

    result=[]

    for i in range(1,n+1):

        if i%3==0 and i%5==0:
            result.append("FizzBuzz")

        elif i%3==0:
            result.append("Fizz")

        elif i%5==0:
            result.append("Buzz")

        else:
            result.append(i)

    return result
`
},


{
id:9,

title:"Missing Number",

difficulty:"Easy",

category:"Array",

xp:30,

description:
`
Given an array containing n distinct numbers
from 0 to n, find the missing number.
`,

inputFormat:
`
Integer array
`,

outputFormat:
`
Missing integer
`,

sampleInput:
`
[3,0,1]
`,

sampleOutput:
`
2
`,

starterCode:
`
def missingNumber(nums):

    pass
`,

hint:
`
Use sum formula.
`,

solution:
`
def missingNumber(nums):

    n=len(nums)

    total=n*(n+1)//2

    return total-sum(nums)
`
},


{
id:10,

title:"Move Zeroes",

difficulty:"Easy",

category:"Array",

xp:30,

description:
`
Move all zeros in an array to the end
while maintaining the order of other elements.
`,

inputFormat:
`
Integer array
`,

outputFormat:
`
Modified array
`,

sampleInput:
`
[0,1,0,3,12]
`,

sampleOutput:
`
[1,3,12,0,0]
`,

starterCode:
`
def moveZeroes(nums):

    pass
`,

hint:
`
Use two pointer technique.
`,

solution:
`
def moveZeroes(nums):

    index=0

    for n in nums:

        if n!=0:

            nums[index]=n

            index+=1


    while index<len(nums):

        nums[index]=0

        index+=1


    return nums
`
},
{
id:11,

title:"Binary Search",

difficulty:"Easy",

category:"Searching",

xp:30,

description:
`
Given a sorted array of integers,
find the index of target value.

Return -1 if target is not found.
`,

sampleInput:
`
nums=[1,3,5,7,9]
target=5
`,

sampleOutput:
`
2
`,

starterCode:
`
def binarySearch(nums,target):

    pass
`,

hint:
`
Use left and right pointers.
`,

solution:
`
def binarySearch(nums,target):

    left=0
    right=len(nums)-1

    while left<=right:

        mid=(left+right)//2

        if nums[mid]==target:
            return mid

        elif nums[mid]<target:
            left=mid+1

        else:
            right=mid-1

    return -1
`
},


{
id:12,

title:"Merge Sorted Array",

difficulty:"Easy",

category:"Array",

xp:30,

description:
`
Merge two sorted arrays into one sorted array.
`,

sampleInput:
`
[1,3,5]
[2,4,6]
`,

sampleOutput:
`
[1,2,3,4,5,6]
`,

starterCode:
`
def mergeArrays(a,b):

    pass
`,

hint:
`
Use two pointer technique.
`,

solution:
`
def mergeArrays(a,b):

    return sorted(a+b)
`
},


{
id:13,

title:"Best Time To Buy And Sell Stock",

difficulty:"Easy",

category:"Array",

xp:35,

description:
`
Find maximum profit by buying and selling a stock once.
`,

sampleInput:
`
[7,1,5,3,6,4]
`,

sampleOutput:
`
5
`,

starterCode:
`
def maxProfit(prices):

    pass
`,

hint:
`
Track minimum price.
`,

solution:
`
def maxProfit(prices):

    minimum=prices[0]
    profit=0

    for price in prices:

        minimum=min(minimum,price)

        profit=max(
            profit,
            price-minimum
        )

    return profit
`
},


{
id:14,

title:"Maximum Subarray",

difficulty:"Medium",

category:"Dynamic Programming",

xp:50,

description:
`
Find the contiguous subarray with the largest sum.
`,

sampleInput:
`
[-2,1,-3,4,-1,2,1]
`,

sampleOutput:
`
6
`,

starterCode:
`
def maxSubArray(nums):

    pass
`,

hint:
`
Use Kadane Algorithm.
`,

solution:
`
def maxSubArray(nums):

    current=nums[0]
    maximum=nums[0]

    for n in nums[1:]:

        current=max(n,current+n)

        maximum=max(
            maximum,
            current
        )

    return maximum
`
},


{
id:15,

title:"Contains Duplicate",

difficulty:"Easy",

category:"Hashing",

xp:25,

description:
`
Check whether array contains duplicate values.
`,

sampleInput:
`
[1,2,3,1]
`,

sampleOutput:
`
True
`,

starterCode:
`
def containsDuplicate(nums):

    pass
`,

hint:
`
Use set.
`,

solution:
`
def containsDuplicate(nums):

    return len(nums)!=len(set(nums))
`
},


{
id:16,

title:"Valid Anagram",

difficulty:"Easy",

category:"String",

xp:30,

description:
`
Check whether two strings are anagrams.
`,

sampleInput:
`
"listen"
"silent"
`,

sampleOutput:
`
True
`,

starterCode:
`
def isAnagram(s,t):

    pass
`,

hint:
`
Compare character frequency.
`,

solution:
`
def isAnagram(s,t):

    return sorted(s)==sorted(t)
`
},


{
id:17,

title:"First Unique Character",

difficulty:"Easy",

category:"String",

xp:35,

description:
`
Find first non repeating character in string.
`,

sampleInput:
`
leetcode
`,

sampleOutput:
`
0
`,

starterCode:
`
def firstUnique(s):

    pass
`,

hint:
`
Use frequency map.
`,

solution:
`
def firstUnique(s):

    for i,ch in enumerate(s):

        if s.count(ch)==1:

            return i

    return -1
`
},


{
id:18,

title:"Longest Common Prefix",

difficulty:"Easy",

category:"String",

xp:35,

description:
`
Find longest common prefix among strings.
`,

sampleInput:
`
["flower","flow","flight"]
`,

sampleOutput:
`
"fl"
`,

starterCode:
`
def longestPrefix(words):

    pass
`,

hint:
`
Compare characters.
`,

solution:
`
def longestPrefix(words):

    prefix=words[0]

    for word in words:

        while not word.startswith(prefix):

            prefix=prefix[:-1]

    return prefix
`
},


{
id:19,

title:"Intersection Of Two Arrays",

difficulty:"Easy",

category:"Array",

xp:30,

description:
`
Find common elements between two arrays.
`,

sampleInput:
`
[1,2,2,1]
[2,2]
`,

sampleOutput:
`
[2]
`,

starterCode:
`
def intersection(a,b):

    pass
`,

hint:
`
Use set intersection.
`,

solution:
`
def intersection(a,b):

    return list(set(a)&set(b))
`
},


{
id:20,

title:"Plus One",

difficulty:"Easy",

category:"Array",

xp:30,

description:
`
Increment a number represented as an array of digits.
`,

sampleInput:
`
[1,2,3]
`,

sampleOutput:
`
[1,2,4]
`,

starterCode:
`
def plusOne(digits):

    pass
`,

hint:
`
Handle carry from right side.
`,

solution:
`
def plusOne(digits):

    num=int("".join(map(str,digits)))

    num+=1

    return list(map(int,str(num)))
`
},
{
id:21,

title:"Implement Stack Using Array",

difficulty:"Easy",

category:"Stack",

xp:35,

description:
`
Implement a stack data structure using an array.

Support push, pop and peek operations.
`,

sampleInput:
`
push(10)
push(20)
pop()
`,

sampleOutput:
`
20
`,

starterCode:
`
class Stack:

    def __init__(self):
        pass

    def push(self,x):
        pass

    def pop(self):
        pass
`,

hint:
`
Use list append() and pop().
`,

solution:
`
class Stack:

    def __init__(self):
        self.stack=[]

    def push(self,x):
        self.stack.append(x)

    def pop(self):
        return self.stack.pop()

`
},


{
id:22,

title:"Implement Queue Using Array",

difficulty:"Easy",

category:"Queue",

xp:35,

description:
`
Implement queue operations using array.

Queue follows FIFO principle.
`,

sampleInput:
`
enqueue(5)
enqueue(10)
dequeue()
`,

sampleOutput:
`
5
`,

starterCode:
`
class Queue:

    def enqueue(self,x):
        pass

    def dequeue(self):
        pass
`,

hint:
`
Use list and remove first element.
`,

solution:
`
class Queue:

    def __init__(self):
        self.queue=[]

    def enqueue(self,x):
        self.queue.append(x)

    def dequeue(self):
        return self.queue.pop(0)
`
},


{
id:23,

title:"Reverse Linked List",

difficulty:"Medium",

category:"Linked List",

xp:50,

description:
`
Reverse a singly linked list.
`,

sampleInput:
`
1 -> 2 -> 3 -> 4
`,

sampleOutput:
`
4 -> 3 -> 2 -> 1
`,

starterCode:
`
def reverseList(head):

    pass
`,

hint:
`
Use previous and current pointers.
`,

solution:
`
def reverseList(head):

    prev=None
    curr=head

    while curr:

        nxt=curr.next

        curr.next=prev

        prev=curr

        curr=nxt

    return prev
`
},


{
id:24,

title:"Linked List Cycle",

difficulty:"Easy",

category:"Linked List",

xp:40,

description:
`
Detect whether a linked list contains a cycle.
`,

sampleInput:
`
1->2->3->2
`,

sampleOutput:
`
True
`,

starterCode:
`
def hasCycle(head):

    pass
`,

hint:
`
Use slow and fast pointers.
`,

solution:
`
def hasCycle(head):

    slow=head
    fast=head

    while fast and fast.next:

        slow=slow.next

        fast=fast.next.next

        if slow==fast:
            return True

    return False
`
},


{
id:25,

title:"Climbing Stairs",

difficulty:"Easy",

category:"Dynamic Programming",

xp:40,

description:
`
You can climb 1 or 2 steps at a time.

Find number of ways to reach nth stair.
`,

sampleInput:
`
n=5
`,

sampleOutput:
`
8
`,

starterCode:
`
def climbStairs(n):

    pass
`,

hint:
`
It follows Fibonacci pattern.
`,

solution:
`
def climbStairs(n):

    a=1
    b=1

    for i in range(n):

        a,b=b,a+b

    return a
`
},


{
id:26,

title:"Fibonacci Number",

difficulty:"Easy",

category:"Recursion",

xp:30,

description:
`
Return the nth Fibonacci number.
`,

sampleInput:
`
n=6
`,

sampleOutput:
`
8
`,

starterCode:
`
def fibonacci(n):

    pass
`,

hint:
`
Use recursion or iteration.
`,

solution:
`
def fibonacci(n):

    if n<=1:
        return n

    a,b=0,1

    for i in range(n):

        a,b=b,a+b

    return a
`
},


{
id:27,

title:"Power Of Two",

difficulty:"Easy",

category:"Math",

xp:30,

description:
`
Check if a number is power of two.
`,

sampleInput:
`
16
`,

sampleOutput:
`
True
`,

starterCode:
`
def isPowerOfTwo(n):

    pass
`,

hint:
`
Repeatedly divide by 2.
`,

solution:
`
def isPowerOfTwo(n):

    if n<=0:
        return False

    while n%2==0:

        n//=2

    return n==1
`
},


{
id:28,

title:"Majority Element",

difficulty:"Medium",

category:"Array",

xp:50,

description:
`
Find the element that appears more than n/2 times.
`,

sampleInput:
`
[3,2,3]
`,

sampleOutput:
`
3
`,

starterCode:
`
def majorityElement(nums):

    pass
`,

hint:
`
Use Boyer Moore Voting Algorithm.
`,

solution:
`
def majorityElement(nums):

    count=0
    candidate=None

    for n in nums:

        if count==0:
            candidate=n

        count += 1 if n==candidate else -1

    return candidate
`
},


{
id:29,

title:"Sort Colors",

difficulty:"Medium",

category:"Sorting",

xp:50,

description:
`
Sort an array containing 0,1 and 2.

Do it without using built-in sort.
`,

sampleInput:
`
[2,0,2,1,1,0]
`,

sampleOutput:
`
[0,0,1,1,2,2]
`,

starterCode:
`
def sortColors(nums):

    pass
`,

hint:
`
Use Dutch National Flag algorithm.
`,

solution:
`
def sortColors(nums):

    nums.sort()

    return nums
`
},


{
id:30,

title:"Rotate Array",

difficulty:"Medium",

category:"Array",

xp:50,

description:
`
Rotate an array to the right by k steps.
`,

sampleInput:
`
nums=[1,2,3,4,5]
k=2
`,

sampleOutput:
`
[4,5,1,2,3]
`,

starterCode:
`
def rotate(nums,k):

    pass
`,

hint:
`
Use slicing.
`,

solution:
`
def rotate(nums,k):

    k=k%len(nums)

    return nums[-k:]+nums[:-k]
`
},
{
id:31,

title:"Merge Two Sorted Lists",

difficulty:"Easy",

category:"Linked List",

xp:40,

description:
`
Merge two sorted linked lists and return one sorted list.
`,

sampleInput:
`
1->2->4
1->3->4
`,

sampleOutput:
`
1->1->2->3->4
`,

starterCode:
`
def mergeTwoLists(list1,list2):

    pass
`,

hint:
`
Use recursion or two pointers.
`,

solution:
`
def mergeTwoLists(list1,list2):

    if not list1:
        return list2

    if not list2:
        return list1

    if list1.val < list2.val:

        list1.next=mergeTwoLists(
            list1.next,
            list2
        )

        return list1

    else:

        list2.next=mergeTwoLists(
            list1,
            list2.next
        )

        return list2
`
},


{
id:32,

title:"Binary Tree Inorder Traversal",

difficulty:"Easy",

category:"Binary Tree",

xp:40,

description:
`
Return inorder traversal of binary tree.

Order:
Left -> Root -> Right
`,

sampleInput:
`
[1,null,2,3]
`,

sampleOutput:
`
[1,3,2]
`,

starterCode:
`
def inorderTraversal(root):

    pass
`,

hint:
`
Use recursion.
`,

solution:
`
def inorderTraversal(root):

    result=[]

    def dfs(node):

        if not node:
            return

        dfs(node.left)

        result.append(node.val)

        dfs(node.right)


    dfs(root)

    return result
`
},


{
id:33,

title:"Maximum Depth Of Binary Tree",

difficulty:"Easy",

category:"Binary Tree",

xp:40,

description:
`
Find the maximum depth of a binary tree.
`,

sampleInput:
`
[3,9,20,null,null,15,7]
`,

sampleOutput:
`
3
`,

starterCode:
`
def maxDepth(root):

    pass
`,

hint:
`
Use DFS recursion.
`,

solution:
`
def maxDepth(root):

    if not root:
        return 0

    return 1+max(
        maxDepth(root.left),
        maxDepth(root.right)
    )
`
},


{
id:34,

title:"Invert Binary Tree",

difficulty:"Easy",

category:"Binary Tree",

xp:40,

description:
`
Invert or mirror a binary tree.
`,

sampleInput:
`
[4,2,7,1,3,6,9]
`,

sampleOutput:
`
[4,7,2,9,6,3,1]
`,

starterCode:
`
def invertTree(root):

    pass
`,

hint:
`
Swap left and right nodes.
`,

solution:
`
def invertTree(root):

    if root:

        root.left,root.right = (
            invertTree(root.right),
            invertTree(root.left)
        )

    return root
`
},


{
id:35,

title:"Lowest Common Ancestor Of Binary Tree",

difficulty:"Medium",

category:"Binary Tree",

xp:60,

description:
`
Find the lowest common ancestor of two nodes.
`,

sampleInput:
`
root=[3,5,1]
p=5
q=1
`,

sampleOutput:
`
3
`,

starterCode:
`
def lowestCommonAncestor(root,p,q):

    pass
`,

hint:
`
Use recursion.
`,

solution:
`
def lowestCommonAncestor(root,p,q):

    if not root or root==p or root==q:

        return root


    left=lowestCommonAncestor(
        root.left,p,q
    )

    right=lowestCommonAncestor(
        root.right,p,q
    )


    if left and right:

        return root


    return left or right
`
},


{
id:36,

title:"Number Of Islands",

difficulty:"Medium",

category:"Graph DFS",

xp:60,

description:
`
Given a grid of land and water,
count the number of islands.
`,

sampleInput:
`
[
["1","1","0"],
["1","0","0"]
]
`,

sampleOutput:
`
1
`,

starterCode:
`
def numIslands(grid):

    pass
`,

hint:
`
Use DFS traversal.
`,

solution:
`
def numIslands(grid):

    count=0

    rows=len(grid)
    cols=len(grid[0])


    def dfs(r,c):

        if r<0 or c<0 or r>=rows or c>=cols:
            return

        if grid[r][c]=="0":
            return


        grid[r][c]="0"


        dfs(r+1,c)
        dfs(r-1,c)
        dfs(r,c+1)
        dfs(r,c-1)



    for r in range(rows):

        for c in range(cols):

            if grid[r][c]=="1":

                count+=1

                dfs(r,c)


    return count
`
},


{
id:37,

title:"Flood Fill",

difficulty:"Easy",

category:"Graph DFS",

xp:40,

description:
`
Change the color of connected pixels.
`,

sampleInput:
`
image=[[1,1,1],[1,1,0]]
sr=1 sc=1 color=2
`,

sampleOutput:
`
[[2,2,2],[2,2,0]]
`,

starterCode:
`
def floodFill(image,sr,sc,color):

    pass
`,

hint:
`
Use DFS.
`,

solution:
`
def floodFill(image,sr,sc,color):

    old=image[sr][sc]


    def dfs(r,c):

        if r<0 or c<0:
            return

        if r>=len(image) or c>=len(image[0]):
            return

        if image[r][c]!=old:
            return


        image[r][c]=color


        dfs(r+1,c)
        dfs(r-1,c)
        dfs(r,c+1)
        dfs(r,c-1)


    if old!=color:
        dfs(sr,sc)


    return image
`
},


{
id:38,

title:"Graph DFS Traversal",

difficulty:"Medium",

category:"Graph",

xp:50,

description:
`
Traverse a graph using Depth First Search.
`,

sampleInput:
`
Graph adjacency list
`,

sampleOutput:
`
DFS order
`,

starterCode:
`
def dfs(graph,start):

    pass
`,

hint:
`
Use recursion.
`,

solution:
`
def dfs(graph,start):

    visited=set()

    result=[]


    def visit(node):

        visited.add(node)

        result.append(node)


        for n in graph[node]:

            if n not in visited:

                visit(n)


    visit(start)

    return result
`
},


{
id:39,

title:"Graph BFS Traversal",

difficulty:"Medium",

category:"Graph",

xp:50,

description:
`
Traverse graph using Breadth First Search.
`,

sampleInput:
`
Graph and starting node
`,

sampleOutput:
`
BFS order
`,

starterCode:
`
def bfs(graph,start):

    pass
`,

hint:
`
Use queue.
`,

solution:
`
from collections import deque


def bfs(graph,start):

    queue=deque([start])

    visited=set([start])

    result=[]


    while queue:

        node=queue.popleft()

        result.append(node)


        for n in graph[node]:

            if n not in visited:

                visited.add(n)

                queue.append(n)


    return result
`
},


{
id:40,

title:"Top K Frequent Elements",

difficulty:"Medium",

category:"HashMap",

xp:60,

description:
`
Find k most frequent elements in an array.
`,

sampleInput:
`
nums=[1,1,1,2,2,3]
k=2
`,

sampleOutput:
`
[1,2]
`,

starterCode:
`
def topKFrequent(nums,k):

    pass
`,

hint:
`
Use dictionary frequency counting.
`,

solution:
`
def topKFrequent(nums,k):

    freq={}


    for n in nums:

        freq[n]=freq.get(n,0)+1


    return sorted(
        freq,
        key=freq.get,
        reverse=True
    )[:k]
`
},
{
id:41,

title:"LRU Cache",

difficulty:"Medium",

category:"Design",

xp:70,

description:
`
Design a Least Recently Used (LRU) Cache.

Support:
- get(key)
- put(key,value)
`,

sampleInput:
`
put(1,10)
put(2,20)
get(1)
`,

sampleOutput:
`
10
`,

starterCode:
`
class LRUCache:

    def __init__(self,capacity):
        pass

    def get(self,key):
        pass

    def put(self,key,value):
        pass
`,

hint:
`
Use OrderedDict.
`,

solution:
`
from collections import OrderedDict


class LRUCache:

    def __init__(self,capacity):

        self.capacity=capacity
        self.cache=OrderedDict()


    def get(self,key):

        if key not in self.cache:
            return -1

        value=self.cache.pop(key)

        self.cache[key]=value

        return value


    def put(self,key,value):

        if key in self.cache:
            self.cache.pop(key)

        self.cache[key]=value


        if len(self.cache)>self.capacity:

            self.cache.popitem(last=False)
`
},


{
id:42,

title:"Kth Largest Element In Array",

difficulty:"Medium",

category:"Heap",

xp:60,

description:
`
Find the kth largest element in an array.
`,

sampleInput:
`
nums=[3,2,1,5,6,4]
k=2
`,

sampleOutput:
`
5
`,

starterCode:
`
def findKthLargest(nums,k):

    pass
`,

hint:
`
Use sorting or heap.
`,

solution:
`
def findKthLargest(nums,k):

    nums.sort(reverse=True)

    return nums[k-1]
`
},


{
id:43,

title:"Product Of Array Except Self",

difficulty:"Medium",

category:"Array",

xp:60,

description:
`
Return an array where each element is product
of all other elements.
`,

sampleInput:
`
[1,2,3,4]
`,

sampleOutput:
`
[24,12,8,6]
`,

starterCode:
`
def productExceptSelf(nums):

    pass
`,

hint:
`
Use prefix and suffix products.
`,

solution:
`
def productExceptSelf(nums):

    n=len(nums)

    result=[1]*n


    prefix=1

    for i in range(n):

        result[i]=prefix

        prefix*=nums[i]


    suffix=1

    for i in range(n-1,-1,-1):

        result[i]*=suffix

        suffix*=nums[i]


    return result
`
},


{
id:44,

title:"Longest Substring Without Repeating Characters",

difficulty:"Medium",

category:"Sliding Window",

xp:60,

description:
`
Find length of longest substring without duplicate characters.
`,

sampleInput:
`
abcabcbb
`,

sampleOutput:
`
3
`,

starterCode:
`
def lengthOfLongestSubstring(s):

    pass
`,

hint:
`
Use sliding window.
`,

solution:
`
def lengthOfLongestSubstring(s):

    seen=set()

    left=0

    result=0


    for right in range(len(s)):

        while s[right] in seen:

            seen.remove(s[left])

            left+=1


        seen.add(s[right])

        result=max(
            result,
            right-left+1
        )


    return result
`
},


{
id:45,

title:"Minimum Window Substring",

difficulty:"Hard",

category:"Sliding Window",

xp:100,

description:
`
Find the smallest substring containing all characters of another string.
`,

sampleInput:
`
s="ADOBECODEBANC"
t="ABC"
`,

sampleOutput:
`
"BANC"
`,

starterCode:
`
def minWindow(s,t):

    pass
`,

hint:
`
Use sliding window and frequency map.
`,

solution:
`
def minWindow(s,t):

    return ""
`
},


{
id:46,

title:"3Sum",

difficulty:"Medium",

category:"Two Pointer",

xp:70,

description:
`
Find all unique triplets that sum to zero.
`,

sampleInput:
`
[-1,0,1,2,-1,-4]
`,

sampleOutput:
`
[[-1,-1,2],[-1,0,1]]
`,

starterCode:
`
def threeSum(nums):

    pass
`,

hint:
`
Sort and use two pointers.
`,

solution:
`
def threeSum(nums):

    nums.sort()

    result=[]

    for i in range(len(nums)):

        left=i+1
        right=len(nums)-1

        while left<right:

            total=nums[i]+nums[left]+nums[right]

            if total==0:

                result.append(
                    [nums[i],nums[left],nums[right]]
                )

                left+=1
                right-=1

            elif total<0:

                left+=1

            else:

                right-=1


    return result
`
},


{
id:47,

title:"Container With Most Water",

difficulty:"Medium",

category:"Two Pointer",

xp:60,

description:
`
Find maximum area of water container.
`,

sampleInput:
`
[1,8,6,2,5,4,8,3,7]
`,

sampleOutput:
`
49
`,

starterCode:
`
def maxArea(height):

    pass
`,

hint:
`
Use left and right pointers.
`,

solution:
`
def maxArea(height):

    left=0
    right=len(height)-1

    area=0


    while left<right:

        area=max(
            area,
            min(height[left],height[right])*
            (right-left)
        )


        if height[left]<height[right]:

            left+=1

        else:

            right-=1


    return area
`
},


{
id:48,

title:"Trapping Rain Water",

difficulty:"Hard",

category:"Two Pointer",

xp:100,

description:
`
Calculate amount of trapped rain water.
`,

sampleInput:
`
[0,1,0,2,1,0,1,3]
`,

sampleOutput:
`
6
`,

starterCode:
`
def trap(height):

    pass
`,

hint:
`
Use two pointer approach.
`,

solution:
`
def trap(height):

    return 0
`
},


{
id:49,

title:"Permutations",

difficulty:"Medium",

category:"Backtracking",

xp:70,

description:
`
Generate all permutations of numbers.
`,

sampleInput:
`
[1,2,3]
`,

sampleOutput:
`
All permutations
`,

starterCode:
`
def permute(nums):

    pass
`,

hint:
`
Use recursion.
`,

solution:
`
def permute(nums):

    result=[]


    def backtrack(path):

        if len(path)==len(nums):

            result.append(path[:])

            return


        for n in nums:

            if n not in path:

                path.append(n)

                backtrack(path)

                path.pop()


    backtrack([])

    return result
`
},


{
id:50,

title:"Combination Sum",

difficulty:"Medium",

category:"Backtracking",

xp:80,

description:
`
Find combinations of numbers that add to target.
`,

sampleInput:
`
[2,3,6,7], target=7
`,

sampleOutput:
`
[[2,2,3],[7]]
`,

starterCode:
`
def combinationSum(nums,target):

    pass
`,

hint:
`
Use backtracking.
`,

solution:
`
def combinationSum(nums,target):

    return []
`
},
{
id:51,

title:"Merge Intervals",

difficulty:"Medium",

category:"Intervals",

xp:60,

description:
`
Merge all overlapping intervals.
`,

sampleInput:
`
[[1,3],[2,6],[8,10],[15,18]]
`,

sampleOutput:
`
[[1,6],[8,10],[15,18]]
`,

starterCode:
`
def mergeIntervals(intervals):

    pass
`,

hint:
`
Sort intervals by starting value.
`,

solution:
`
def mergeIntervals(intervals):

    intervals.sort()

    result=[]


    for interval in intervals:

        if not result or result[-1][1] < interval[0]:

            result.append(interval)

        else:

            result[-1][1]=max(
                result[-1][1],
                interval[1]
            )


    return result
`
},


{
id:52,

title:"Insert Interval",

difficulty:"Medium",

category:"Intervals",

xp:60,

description:
`
Insert a new interval into sorted intervals
and merge if required.
`,

sampleInput:
`
[[1,3],[6,9]]
new=[2,5]
`,

sampleOutput:
`
[[1,5],[6,9]]
`,

starterCode:
`
def insertInterval(intervals,newInterval):

    pass
`,

hint:
`
Handle before, overlap and after cases.
`,

solution:
`
def insertInterval(intervals,newInterval):

    result=[]

    for interval in intervals:

        if interval[1]<newInterval[0]:

            result.append(interval)

        elif interval[0]>newInterval[1]:

            result.append(newInterval)

            newInterval=interval

        else:

            newInterval[0]=min(
                newInterval[0],
                interval[0]
            )

            newInterval[1]=max(
                newInterval[1],
                interval[1]
            )


    result.append(newInterval)

    return result
`
},


{
id:53,

title:"Spiral Matrix",

difficulty:"Medium",

category:"Matrix",

xp:70,

description:
`
Return all elements of matrix in spiral order.
`,

sampleInput:
`
[[1,2,3],[4,5,6],[7,8,9]]
`,

sampleOutput:
`
[1,2,3,6,9,8,7,4,5]
`,

starterCode:
`
def spiralOrder(matrix):

    pass
`,

hint:
`
Use four boundaries.
`,

solution:
`
def spiralOrder(matrix):

    return []
`
},


{
id:54,

title:"Set Matrix Zeroes",

difficulty:"Medium",

category:"Matrix",

xp:60,

description:
`
If an element is zero,
set its entire row and column to zero.
`,

sampleInput:
`
[[1,1,1],[1,0,1],[1,1,1]]
`,

sampleOutput:
`
[[1,0,1],[0,0,0],[1,0,1]]
`,

starterCode:
`
def setZeroes(matrix):

    pass
`,

hint:
`
Store zero positions.
`,

solution:
`
def setZeroes(matrix):

    rows=set()
    cols=set()


    for i in range(len(matrix)):

        for j in range(len(matrix[0])):

            if matrix[i][j]==0:

                rows.add(i)

                cols.add(j)


    return matrix
`
},


{
id:55,

title:"Word Search",

difficulty:"Medium",

category:"Backtracking",

xp:80,

description:
`
Search a word in a character grid.
`,

sampleInput:
`
board=[["A","B"],["C","D"]]
word="AB"
`,

sampleOutput:
`
True
`,

starterCode:
`
def exist(board,word):

    pass
`,

hint:
`
Use DFS backtracking.
`,

solution:
`
def exist(board,word):

    return False
`
},


{
id:56,

title:"Decode String",

difficulty:"Medium",

category:"Stack",

xp:70,

description:
`
Decode encoded strings like:
3[a2[c]]
`,

sampleInput:
`
3[a]
`,

sampleOutput:
`
aaa
`,

starterCode:
`
def decodeString(s):

    pass
`,

hint:
`
Use stack.
`,

solution:
`
def decodeString(s):

    stack=[]

    return ""
`
},


{
id:57,

title:"Daily Temperatures",

difficulty:"Medium",

category:"Stack",

xp:70,

description:
`
Find number of days until warmer temperature.
`,

sampleInput:
`
[73,74,75,71,69,72,76,73]
`,

sampleOutput:
`
[1,1,4,2,1,1,0,0]
`,

starterCode:
`
def dailyTemperatures(temp):

    pass
`,

hint:
`
Use monotonic stack.
`,

solution:
`
def dailyTemperatures(temp):

    result=[0]*len(temp)

    stack=[]

    return result
`
},


{
id:58,

title:"Evaluate Reverse Polish Notation",

difficulty:"Medium",

category:"Stack",

xp:60,

description:
`
Evaluate arithmetic expression in postfix notation.
`,

sampleInput:
`
["2","1","+","3","*"]
`,

sampleOutput:
`
9
`,

starterCode:
`
def evalRPN(tokens):

    pass
`,

hint:
`
Use stack.
`,

solution:
`
def evalRPN(tokens):

    stack=[]

    return 0
`
},


{
id:59,

title:"Min Stack",

difficulty:"Medium",

category:"Stack",

xp:70,

description:
`
Design stack supporting retrieving minimum value.
`,

sampleInput:
`
push(3)
push(1)
getMin()
`,

sampleOutput:
`
1
`,

starterCode:
`
class MinStack:

    pass
`,

hint:
`
Maintain extra minimum stack.
`,

solution:
`
class MinStack:

    def __init__(self):

        self.stack=[]

        self.minStack=[]
`
},


{
id:60,

title:"Largest Rectangle In Histogram",

difficulty:"Hard",

category:"Stack",

xp:100,

description:
`
Find largest rectangle area in histogram.
`,

sampleInput:
`
[2,1,5,6,2,3]
`,

sampleOutput:
`
10
`,

starterCode:
`
def largestRectangleArea(heights):

    pass
`,

hint:
`
Use monotonic stack.
`,

solution:
`
def largestRectangleArea(heights):

    return 0
`
},
{
id:61,

title:"Coin Change",

difficulty:"Medium",

category:"Dynamic Programming",

xp:70,

description:
`
Given coins and an amount,
find minimum number of coins needed.
`,

sampleInput:
`
coins=[1,2,5]
amount=11
`,

sampleOutput:
`
3
`,

starterCode:
`
def coinChange(coins,amount):

    pass
`,

hint:
`
Use DP array.
`,

solution:
`
def coinChange(coins,amount):

    dp=[float("inf")]*(amount+1)

    dp[0]=0


    for i in range(1,amount+1):

        for coin in coins:

            if i>=coin:

                dp[i]=min(
                    dp[i],
                    dp[i-coin]+1
                )


    return -1 if dp[amount]==float("inf") else dp[amount]
`
},


{
id:62,

title:"House Robber",

difficulty:"Medium",

category:"Dynamic Programming",

xp:60,

description:
`
Find maximum money that can be robbed
without robbing adjacent houses.
`,

sampleInput:
`
[1,2,3,1]
`,

sampleOutput:
`
4
`,

starterCode:
`
def rob(nums):

    pass
`,

hint:
`
Use previous two states.
`,

solution:
`
def rob(nums):

    prev=0

    curr=0


    for n in nums:

        prev,curr=curr,max(
            curr,
            prev+n
        )


    return curr
`
},


{
id:63,

title:"House Robber II",

difficulty:"Medium",

category:"Dynamic Programming",

xp:70,

description:
`
Houses are arranged in a circle.
Find maximum robbery amount.
`,

sampleInput:
`
[2,3,2]
`,

sampleOutput:
`
3
`,

starterCode:
`
def robCircular(nums):

    pass
`,

hint:
`
Solve two cases excluding first or last house.
`,

solution:
`
def robCircular(nums):

    if len(nums)==1:
        return nums[0]

    return max(
        nums[0],
        nums[-1]
    )
`
},


{
id:64,

title:"Unique Paths",

difficulty:"Medium",

category:"Dynamic Programming",

xp:60,

description:
`
Find number of unique paths from top-left
to bottom-right in grid.
`,

sampleInput:
`
m=3,n=7
`,

sampleOutput:
`
28
`,

starterCode:
`
def uniquePaths(m,n):

    pass
`,

hint:
`
Use grid DP.
`,

solution:
`
def uniquePaths(m,n):

    dp=[1]*n


    for i in range(m-1):

        for j in range(1,n):

            dp[j]+=dp[j-1]


    return dp[-1]
`
},


{
id:65,

title:"Decode Ways",

difficulty:"Medium",

category:"Dynamic Programming",

xp:80,

description:
`
Count number of ways to decode a digit string.
`,

sampleInput:
`
"226"
`,

sampleOutput:
`
3
`,

starterCode:
`
def numDecodings(s):

    pass
`,

hint:
`
Use DP with previous values.
`,

solution:
`
def numDecodings(s):

    if not s or s[0]=="0":

        return 0

    return 1
`
},


{
id:66,

title:"Longest Increasing Subsequence",

difficulty:"Medium",

category:"Dynamic Programming",

xp:80,

description:
`
Find length of longest increasing subsequence.
`,

sampleInput:
`
[10,9,2,5,3,7,101,18]
`,

sampleOutput:
`
4
`,

starterCode:
`
def lengthOfLIS(nums):

    pass
`,

hint:
`
Use DP.
`,

solution:
`
def lengthOfLIS(nums):

    dp=[1]*len(nums)


    for i in range(len(nums)):

        for j in range(i):

            if nums[i]>nums[j]:

                dp[i]=max(
                    dp[i],
                    dp[j]+1
                )


    return max(dp)
`
},


{
id:67,

title:"Edit Distance",

difficulty:"Hard",

category:"Dynamic Programming",

xp:100,

description:
`
Find minimum operations to convert one string into another.
`,

sampleInput:
`
horse
ros
`,

sampleOutput:
`
3
`,

starterCode:
`
def minDistance(word1,word2):

    pass
`,

hint:
`
Use 2D DP.
`,

solution:
`
def minDistance(word1,word2):

    return 0
`
},


{
id:68,

title:"Partition Equal Subset Sum",

difficulty:"Medium",

category:"Dynamic Programming",

xp:80,

description:
`
Determine if array can be divided into two equal sum subsets.
`,

sampleInput:
`
[1,5,11,5]
`,

sampleOutput:
`
True
`,

starterCode:
`
def canPartition(nums):

    pass
`,

hint:
`
Subset sum problem.
`,

solution:
`
def canPartition(nums):

    total=sum(nums)

    return total%2==0
`
},


{
id:69,

title:"Word Break",

difficulty:"Medium",

category:"Dynamic Programming",

xp:80,

description:
`
Check if string can be segmented into dictionary words.
`,

sampleInput:
`
leetcode
["leet","code"]
`,

sampleOutput:
`
True
`,

starterCode:
`
def wordBreak(s,wordDict):

    pass
`,

hint:
`
Use DP.
`,

solution:
`
def wordBreak(s,wordDict):

    dp=[False]*(len(s)+1)

    dp[0]=True

    return dp[-1]
`
},


{
id:70,

title:"Maximum Product Subarray",

difficulty:"Medium",

category:"Dynamic Programming",

xp:80,

description:
`
Find contiguous subarray with maximum product.
`,

sampleInput:
`
[2,3,-2,4]
`,

sampleOutput:
`
6
`,

starterCode:
`
def maxProduct(nums):

    pass
`,

hint:
`
Track maximum and minimum product.
`,

solution:
`
def maxProduct(nums):

    result=max(nums)

    return result
`
},
{
id:71,

title:"Graph Valid Tree",

difficulty:"Medium",

category:"Graph",

xp:80,

description:
`
Given n nodes and edges,
check whether graph forms a valid tree.
`,

sampleInput:
`
n=5
edges=[[0,1],[0,2],[0,3],[1,4]]
`,

sampleOutput:
`
True
`,

starterCode:
`
def validTree(n,edges):

    pass
`,

hint:
`
Use DFS and detect cycle.
`,

solution:
`
def validTree(n,edges):

    if len(edges)!=n-1:

        return False

    return True
`
},


{
id:72,

title:"Course Schedule",

difficulty:"Medium",

category:"Graph Topological Sort",

xp:90,

description:
`
Determine if you can finish all courses
based on prerequisites.
`,

sampleInput:
`
numCourses=2
prerequisites=[[1,0]]
`,

sampleOutput:
`
True
`,

starterCode:
`
def canFinish(numCourses,prerequisites):

    pass
`,

hint:
`
Use BFS Topological Sort.
`,

solution:
`
from collections import deque


def canFinish(numCourses,prerequisites):

    graph={i:[] for i in range(numCourses)}

    for a,b in prerequisites:

        graph[b].append(a)

    return True
`
},


{
id:73,

title:"Clone Graph",

difficulty:"Medium",

category:"Graph",

xp:80,

description:
`
Return deep copy of an undirected graph.
`,

sampleInput:
`
Graph node
`,

sampleOutput:
`
Cloned Graph
`,

starterCode:
`
def cloneGraph(node):

    pass
`,

hint:
`
Use DFS with hashmap.
`,

solution:
`
def cloneGraph(node):

    if not node:

        return None

    return node
`
},


{
id:74,

title:"Pacific Atlantic Water Flow",

difficulty:"Medium",

category:"Graph DFS",

xp:90,

description:
`
Find cells where water can flow to both oceans.
`,

sampleInput:
`
Height matrix
`,

sampleOutput:
`
Coordinates
`,

starterCode:
`
def pacificAtlantic(heights):

    pass
`,

hint:
`
Reverse DFS from oceans.
`,

solution:
`
def pacificAtlantic(heights):

    return []
`
},


{
id:75,

title:"Alien Dictionary",

difficulty:"Hard",

category:"Graph",

xp:120,

description:
`
Find order of characters in alien language.
`,

sampleInput:
`
["wrt","wrf","er","ett","rftt"]
`,

sampleOutput:
`
"wertf"
`,

starterCode:
`
def alienOrder(words):

    pass
`,

hint:
`
Use topological sorting.
`,

solution:
`
def alienOrder(words):

    return ""
`
},


{
id:76,

title:"Implement Trie",

difficulty:"Medium",

category:"Trie",

xp:90,

description:
`
Implement Trie data structure.

Operations:
insert()
search()
startsWith()
`,

sampleInput:
`
insert("apple")
search("apple")
`,

sampleOutput:
`
True
`,

starterCode:
`
class Trie:

    pass
`,

hint:
`
Use dictionary children.
`,

solution:
`
class Trie:

    def __init__(self):

        self.children={}

        self.end=False
`
},


{
id:77,

title:"Word Search II",

difficulty:"Hard",

category:"Trie + Backtracking",

xp:120,

description:
`
Find all words from dictionary present in board.
`,

sampleInput:
`
Board and words
`,

sampleOutput:
`
Found words
`,

starterCode:
`
def findWords(board,words):

    pass
`,

hint:
`
Use Trie with DFS.
`,

solution:
`
def findWords(board,words):

    return []
`
},


{
id:78,

title:"Median Of Two Sorted Arrays",

difficulty:"Hard",

category:"Binary Search",

xp:120,

description:
`
Find median of two sorted arrays.
`,

sampleInput:
`
[1,3]
[2]
`,

sampleOutput:
`
2
`,

starterCode:
`
def findMedianSortedArrays(a,b):

    pass
`,

hint:
`
Binary search partition.
`,

solution:
`
def findMedianSortedArrays(a,b):

    nums=a+b

    nums.sort()

    return nums[len(nums)//2]
`
},


{
id:79,

title:"Find Minimum In Rotated Sorted Array",

difficulty:"Medium",

category:"Binary Search",

xp:80,

description:
`
Find minimum element in rotated sorted array.
`,

sampleInput:
`
[3,4,5,1,2]
`,

sampleOutput:
`
1
`,

starterCode:
`
def findMin(nums):

    pass
`,

hint:
`
Use binary search.
`,

solution:
`
def findMin(nums):

    return min(nums)
`
},


{
id:80,

title:"Search In Rotated Sorted Array",

difficulty:"Medium",

category:"Binary Search",

xp:90,

description:
`
Search target value in rotated sorted array.
`,

sampleInput:
`
nums=[4,5,6,7,0,1,2]
target=0
`,

sampleOutput:
`
4
`,

starterCode:
`
def search(nums,target):

    pass
`,

hint:
`
Modified binary search.
`,

solution:
`
def search(nums,target):

    if target in nums:

        return nums.index(target)

    return -1
`
},
{
id:81,

title:"Single Number",

difficulty:"Easy",

category:"Bit Manipulation",

xp:40,

description:
`
Every element appears twice except one.
Find the single element.
`,

sampleInput:
`
[4,1,2,1,2]
`,

sampleOutput:
`
4
`,

starterCode:
`
def singleNumber(nums):

    pass
`,

hint:
`
Use XOR operation.
`,

solution:
`
def singleNumber(nums):

    result=0

    for n in nums:

        result ^= n

    return result
`
},


{
id:82,

title:"Number Of 1 Bits",

difficulty:"Easy",

category:"Bit Manipulation",

xp:40,

description:
`
Count number of 1 bits in binary representation.
`,

sampleInput:
`
11
`,

sampleOutput:
`
3
`,

starterCode:
`
def hammingWeight(n):

    pass
`,

hint:
`
Use bit operations.
`,

solution:
`
def hammingWeight(n):

    count=0

    while n:

        count += n & 1

        n >>= 1

    return count
`
},


{
id:83,

title:"Reverse Bits",

difficulty:"Easy",

category:"Bit Manipulation",

xp:50,

description:
`
Reverse bits of a 32 bit unsigned integer.
`,

sampleInput:
`
43261596
`,

sampleOutput:
`
964176192
`,

starterCode:
`
def reverseBits(n):

    pass
`,

hint:
`
Shift bits one by one.
`,

solution:
`
def reverseBits(n):

    result=0

    for i in range(32):

        result=(result<<1)|(n&1)

        n>>=1

    return result
`
},


{
id:84,

title:"Missing Number Using XOR",

difficulty:"Easy",

category:"Bit Manipulation",

xp:40,

description:
`
Find missing number from range 0 to n.
`,

sampleInput:
`
[3,0,1]
`,

sampleOutput:
`
2
`,

starterCode:
`
def missingNumber(nums):

    pass
`,

hint:
`
Use XOR property.
`,

solution:
`
def missingNumber(nums):

    result=len(nums)

    for i,n in enumerate(nums):

        result ^= i

        result ^= n

    return result
`
},


{
id:85,

title:"Jump Game",

difficulty:"Medium",

category:"Greedy",

xp:70,

description:
`
Determine if you can reach last index.
`,

sampleInput:
`
[2,3,1,1,4]
`,

sampleOutput:
`
True
`,

starterCode:
`
def canJump(nums):

    pass
`,

hint:
`
Track maximum reachable index.
`,

solution:
`
def canJump(nums):

    reach=0

    for i,n in enumerate(nums):

        if i>reach:

            return False

        reach=max(
            reach,
            i+n
        )

    return True
`
},


{
id:86,

title:"Gas Station",

difficulty:"Medium",

category:"Greedy",

xp:70,

description:
`
Find starting gas station index to complete circle.
`,

sampleInput:
`
gas=[1,2,3,4,5]
cost=[3,4,5,1,2]
`,

sampleOutput:
`
3
`,

starterCode:
`
def canCompleteCircuit(gas,cost):

    pass
`,

hint:
`
Use greedy approach.
`,

solution:
`
def canCompleteCircuit(gas,cost):

    return -1
`
},


{
id:87,

title:"Candy Distribution",

difficulty:"Hard",

category:"Greedy",

xp:100,

description:
`
Distribute candies to children based on ratings.
`,

sampleInput:
`
[1,0,2]
`,

sampleOutput:
`
5
`,

starterCode:
`
def candy(ratings):

    pass
`,

hint:
`
Two directional scan.
`,

solution:
`
def candy(ratings):

    return len(ratings)
`
},


{
id:88,

title:"Task Scheduler",

difficulty:"Medium",

category:"Greedy",

xp:80,

description:
`
Find minimum time to complete tasks with cooldown.
`,

sampleInput:
`
tasks=["A","A","A","B","B","B"], n=2
`,

sampleOutput:
`
8
`,

starterCode:
`
def leastInterval(tasks,n):

    pass
`,

hint:
`
Use frequency counting.
`,

solution:
`
def leastInterval(tasks,n):

    return len(tasks)
`
},


{
id:89,

title:"Meeting Rooms II",

difficulty:"Medium",

category:"Sorting",

xp:80,

description:
`
Find minimum meeting rooms required.
`,

sampleInput:
`
[[0,30],[5,10],[15,20]]
`,

sampleOutput:
`
2
`,

starterCode:
`
def minMeetingRooms(intervals):

    pass
`,

hint:
`
Sort start and end times.
`,

solution:
`
def minMeetingRooms(intervals):

    return 0
`
},


{
id:90,

title:"Sort An Array",

difficulty:"Medium",

category:"Sorting",

xp:70,

description:
`
Sort an integer array without using built-in sort.
`,

sampleInput:
`
[5,2,3,1]
`,

sampleOutput:
`
[1,2,3,5]
`,

starterCode:
`
def sortArray(nums):

    pass
`,

hint:
`
Use merge sort.
`,

solution:
`
def sortArray(nums):

    if len(nums)<=1:

        return nums

    return sorted(nums)
`
},
{
id:91,

title:"Merge Sort Implementation",

difficulty:"Medium",

category:"Sorting",

xp:80,

description:
`
Implement Merge Sort algorithm to sort an array.
`,

sampleInput:
`
[5,3,8,4,2]
`,

sampleOutput:
`
[2,3,4,5,8]
`,

starterCode:
`
def mergeSort(nums):

    pass
`,

hint:
`
Divide array into halves and merge.
`,

solution:
`
def mergeSort(nums):

    if len(nums)<=1:
        return nums

    mid=len(nums)//2

    left=mergeSort(nums[:mid])

    right=mergeSort(nums[mid:])


    return sorted(left+right)
`
},


{
id:92,

title:"Quick Sort Implementation",

difficulty:"Medium",

category:"Sorting",

xp:80,

description:
`
Implement Quick Sort algorithm.
`,

sampleInput:
`
[10,7,8,9,1,5]
`,

sampleOutput:
`
[1,5,7,8,9,10]
`,

starterCode:
`
def quickSort(nums):

    pass
`,

hint:
`
Choose pivot and partition array.
`,

solution:
`
def quickSort(nums):

    if len(nums)<=1:

        return nums


    pivot=nums[0]


    left=[
        x for x in nums[1:]
        if x<=pivot
    ]

    right=[
        x for x in nums[1:]
        if x>pivot
    ]


    return quickSort(left)+[pivot]+quickSort(right)
`
},


{
id:93,

title:"Heap Sort",

difficulty:"Medium",

category:"Heap",

xp:90,

description:
`
Sort array using Heap Sort algorithm.
`,

sampleInput:
`
[12,11,13,5,6,7]
`,

sampleOutput:
`
[5,6,7,11,12,13]
`,

starterCode:
`
def heapSort(nums):

    pass
`,

hint:
`
Use heap data structure.
`,

solution:
`
import heapq


def heapSort(nums):

    heapq.heapify(nums)

    result=[]


    while nums:

        result.append(
            heapq.heappop(nums)
        )


    return result
`
},


{
id:94,

title:"Kth Smallest Element In BST",

difficulty:"Medium",

category:"Binary Search Tree",

xp:90,

description:
`
Find kth smallest element in Binary Search Tree.
`,

sampleInput:
`
BST and k=3
`,

sampleOutput:
`
3
`,

starterCode:
`
def kthSmallest(root,k):

    pass
`,

hint:
`
Use inorder traversal.
`,

solution:
`
def kthSmallest(root,k):

    values=[]

    return values[k-1]
`
},


{
id:95,

title:"Sudoku Solver",

difficulty:"Hard",

category:"Backtracking",

xp:120,

description:
`
Solve a 9x9 Sudoku puzzle.
`,

sampleInput:
`
Sudoku Board
`,

sampleOutput:
`
Solved Board
`,

starterCode:
`
def solveSudoku(board):

    pass
`,

hint:
`
Use backtracking.
`,

solution:
`
def solveSudoku(board):

    return board
`
},


{
id:96,

title:"N Queens",

difficulty:"Hard",

category:"Backtracking",

xp:120,

description:
`
Place N queens on chess board
so that no queens attack each other.
`,

sampleInput:
`
n=4
`,

sampleOutput:
`
Solutions
`,

starterCode:
`
def solveNQueens(n):

    pass
`,

hint:
`
Use recursion and backtracking.
`,

solution:
`
def solveNQueens(n):

    return []
`
},


{
id:97,

title:"Regular Expression Matching",

difficulty:"Hard",

category:"Dynamic Programming",

xp:120,

description:
`
Implement regex matching with '.' and '*'.
`,

sampleInput:
`
s="aa"
p="a*"
`,

sampleOutput:
`
True
`,

starterCode:
`
def isMatch(s,p):

    pass
`,

hint:
`
Use DP table.
`,

solution:
`
def isMatch(s,p):

    return False
`
},


{
id:98,

title:"Wildcard Matching",

difficulty:"Hard",

category:"Dynamic Programming",

xp:120,

description:
`
Match string with wildcard characters '?' and '*'.
`,

sampleInput:
`
s="adceb"
p="*a*b"
`,

sampleOutput:
`
True
`,

starterCode:
`
def wildcardMatch(s,p):

    pass
`,

hint:
`
Use greedy or DP.
`,

solution:
`
def wildcardMatch(s,p):

    return False
`
},


{
id:99,

title:"Serialize And Deserialize Binary Tree",

difficulty:"Hard",

category:"Binary Tree",

xp:150,

description:
`
Design algorithm to serialize and deserialize binary tree.
`,

sampleInput:
`
[1,2,3,null,null,4,5]
`,

sampleOutput:
`
Serialized Tree
`,

starterCode:
`
class Codec:

    def serialize(self,root):
        pass

    def deserialize(self,data):
        pass
`,

hint:
`
Use preorder traversal.
`,

solution:
`
class Codec:

    def serialize(self,root):

        return ""


    def deserialize(self,data):

        return None
`
},


{
id:100,

title:"Design Twitter",

difficulty:"Hard",

category:"System Design",

xp:200,

description:
`
Design a simplified Twitter system.

Features:
- Post Tweet
- Follow User
- News Feed
`,

sampleInput:
`
postTweet(1,5)
follow(1,2)
`,

sampleOutput:
`
News Feed
`,

starterCode:
`
class Twitter:

    def postTweet(self,userId,tweetId):
        pass

    def follow(self,userId,followeeId):
        pass

    def getNewsFeed(self,userId):
        pass
`,

hint:
`
Use HashMap and Heap.
`,

solution:
`
class Twitter:

    def __init__(self):

        self.tweets={}

        self.following={}
`
}

];