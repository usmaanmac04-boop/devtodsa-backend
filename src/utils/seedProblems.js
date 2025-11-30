const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Problem = require('../models/Problem');

dotenv.config();

const sampleProblems = [
  {
    title: "Two Sum",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    difficulty: "Easy",
    tags: ["Array", "Hash Table"],
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "nums[1] + nums[2] equals 6, so we return [1, 2]."
      }
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists."
    ],
    testCases: [
      { input: "[2,7,11,15]\n9", expectedOutput: "[0,1]", isHidden: false },
      { input: "[3,2,4]\n6", expectedOutput: "[1,2]", isHidden: false },
      { input: "[3,3]\n6", expectedOutput: "[0,1]", isHidden: true }
    ],
    starterCode: {
      javascript: "function twoSum(nums, target) {\n  // Write your code here\n}",
      python: "def twoSum(nums, target):\n    # Write your code here\n    pass",
      cpp: "#include <vector>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    // Write your code here\n}",
      java: "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your code here\n    }\n}"
    },
    acceptance: 245000,
    submissions: 500000
  },
  {
    title: "Reverse Integer",
    description: "Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-2^31, 2^31 - 1], then return 0.",
    difficulty: "Easy",
    tags: ["Math"],
    examples: [
      {
        input: "x = 123",
        output: "321",
        explanation: "Simply reverse the digits."
      },
      {
        input: "x = -123",
        output: "-321",
        explanation: "Reverse while maintaining the sign."
      }
    ],
    constraints: ["-2^31 <= x <= 2^31 - 1"],
    testCases: [
      { input: "123", expectedOutput: "321", isHidden: false },
      { input: "-123", expectedOutput: "-321", isHidden: false },
      { input: "120", expectedOutput: "21", isHidden: true }
    ],
    starterCode: {
      javascript: "function reverse(x) {\n  // Write your code here\n}",
      python: "def reverse(x):\n    # Write your code here\n    pass"
    },
    acceptance: 130000,
    submissions: 500000
  },
  {
    title: "Longest Substring Without Repeating Characters",
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    difficulty: "Medium",
    tags: ["String", "Sliding Window", "Hash Table"],
    examples: [
      {
        input: 's = "abcabcbb"',
        output: "3",
        explanation: 'The answer is "abc", with the length of 3.'
      },
      {
        input: 's = "bbbbb"',
        output: "1",
        explanation: 'The answer is "b", with the length of 1.'
      }
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces."
    ],
    testCases: [
      { input: '"abcabcbb"', expectedOutput: "3", isHidden: false },
      { input: '"bbbbb"', expectedOutput: "1", isHidden: false },
      { input: '"pwwkew"', expectedOutput: "3", isHidden: true }
    ],
    starterCode: {
      javascript: "function lengthOfLongestSubstring(s) {\n  // Write your code here\n}",
      python: "def lengthOfLongestSubstring(s):\n    # Write your code here\n    pass"
    },
    acceptance: 165000,
    submissions: 500000
  },
  {
    title: "Median of Two Sorted Arrays",
    description: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
    difficulty: "Hard",
    tags: ["Array", "Binary Search", "Divide and Conquer"],
    examples: [
      {
        input: "nums1 = [1,3], nums2 = [2]",
        output: "2.00000",
        explanation: "merged array = [1,2,3] and median is 2."
      },
      {
        input: "nums1 = [1,2], nums2 = [3,4]",
        output: "2.50000",
        explanation: "merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5."
      }
    ],
    constraints: [
      "nums1.length == m",
      "nums2.length == n",
      "0 <= m <= 1000",
      "0 <= n <= 1000"
    ],
    testCases: [
      { input: "[1,3]\n[2]", expectedOutput: "2.0", isHidden: false },
      { input: "[1,2]\n[3,4]", expectedOutput: "2.5", isHidden: false }
    ],
    starterCode: {
      javascript: "function findMedianSortedArrays(nums1, nums2) {\n  // Write your code here\n}",
      python: "def findMedianSortedArrays(nums1, nums2):\n    # Write your code here\n    pass"
    },
    acceptance: 175000,
    submissions: 500000
  },
  {
    title: "Valid Parentheses",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order.",
    difficulty: "Easy",
    tags: ["String", "Stack"],
    examples: [
      {
        input: 's = "()"',
        output: "true",
        explanation: "The string is valid."
      },
      {
        input: 's = "()[]{}"',
        output: "true",
        explanation: "All brackets are properly closed."
      },
      {
        input: 's = "(]"',
        output: "false",
        explanation: "Brackets are not properly matched."
      }
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses only '()[]{}'."],
    testCases: [
      { input: '"()"', expectedOutput: "true", isHidden: false },
      { input: '"()[]{}"', expectedOutput: "true", isHidden: false },
      { input: '"(]"', expectedOutput: "false", isHidden: true }
    ],
    starterCode: {
      javascript: "function isValid(s) {\n  // Write your code here\n}",
      python: "def isValid(s):\n    # Write your code here\n    pass"
    },
    acceptance: 310000,
    submissions: 500000
  },
  {
    title: "Merge Two Sorted Lists",
    description: "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
    difficulty: "Easy",
    tags: ["Linked List", "Recursion"],
    examples: [
      {
        input: "list1 = [1,2,4], list2 = [1,3,4]",
        output: "[1,1,2,3,4,4]",
        explanation: "The merged list is created by combining both lists."
      }
    ],
    constraints: [
      "The number of nodes in both lists is in the range [0, 50].",
      "-100 <= Node.val <= 100"
    ],
    testCases: [
      { input: "[1,2,4]\n[1,3,4]", expectedOutput: "[1,1,2,3,4,4]", isHidden: false }
    ],
    starterCode: {
      javascript: "function mergeTwoLists(list1, list2) {\n  // Write your code here\n}",
      python: "def mergeTwoLists(list1, list2):\n    # Write your code here\n    pass"
    },
    acceptance: 310000,
    submissions: 500000
  }
];

const seedProblems = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing problems
    await Problem.deleteMany({});
    console.log('🗑️  Cleared existing problems');

    // Insert sample problems
    await Problem.insertMany(sampleProblems);
    console.log('✅ Sample problems added successfully!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedProblems();