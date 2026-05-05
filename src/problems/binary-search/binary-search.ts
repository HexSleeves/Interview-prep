import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { nums: number[]; target: number };
type Output = number;

export const problem: ProblemDefinition<Input, Output> = {
  id: "bs-001",
  title: "Binary Search",
  description: `Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.

You must write an algorithm with O(log n) runtime complexity.

Example 1:
  Input: nums = [-1, 0, 3, 5, 9, 12], target = 9
  Output: 4
  Explanation: 9 exists in nums and its index is 4.

Example 2:
  Input: nums = [-1, 0, 3, 5, 9, 12], target = 2
  Output: -1
  Explanation: 2 does not exist in nums so return -1.

Constraints:
- 1 <= nums.length <= 10^4
- -10^4 < nums[i], target < 10^4
- All the integers in nums are unique.
- nums is sorted in ascending order.`,
  difficulty: "easy",
  tags: ["binary-search", "array"],
  hints: [
    "Maintain a closed interval [left, right] of candidate indices.",
    "Compare the middle element to the target to halve the range.",
    "Watch the loop invariant: when does left > right mean 'not found'?",
    "Beware integer overflow in mid calculation in other languages — left + (right - left) / 2 is safer.",
  ],
  testCases: [
    {
      input: { nums: [-1, 0, 3, 5, 9, 12], target: 9 },
      expected: 4,
      description: "Target exists in middle-right",
    },
    {
      input: { nums: [-1, 0, 3, 5, 9, 12], target: 2 },
      expected: -1,
      description: "Target not present",
    },
    {
      input: { nums: [5], target: 5 },
      expected: 0,
      description: "Single element match",
    },
    {
      input: { nums: [5], target: 0 },
      expected: -1,
      description: "Single element no match",
    },
    {
      input: { nums: [1, 2, 3, 4, 5], target: 1 },
      expected: 0,
      description: "Target at start",
    },
    {
      input: { nums: [1, 2, 3, 4, 5], target: 5 },
      expected: 4,
      description: "Target at end",
    },
    {
      input: { nums: [-5, -3, -1, 1, 3], target: -3 },
      expected: 1,
      description: "Negatives",
    },
  ],
};
