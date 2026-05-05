import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { nums: number[] };
type Output = boolean;

export const problem: ProblemDefinition<Input, Output> = {
  id: "hash-002",
  title: "Contains Duplicate",
  description: `Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

Example 1:
  Input: nums = [1, 2, 3, 1]
  Output: true

Example 2:
  Input: nums = [1, 2, 3, 4]
  Output: false

Example 3:
  Input: nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]
  Output: true

Constraints:
- 1 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9`,
  difficulty: "easy",
  tags: ["hash-map", "array", "set"],
  hints: [
    "Sorting reveals duplicates as adjacent pairs — but costs O(n log n).",
    "A hash set lets you ask 'have I seen this before?' in O(1) on average.",
    "You can short-circuit the moment you find one repeat.",
  ],
  testCases: [
    {
      input: { nums: [1, 2, 3, 1] },
      expected: true,
      description: "Duplicate at the end",
    },
    {
      input: { nums: [1, 2, 3, 4] },
      expected: false,
      description: "All unique",
    },
    {
      input: { nums: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2] },
      expected: true,
      description: "Multiple duplicates",
    },
    {
      input: { nums: [1] },
      expected: false,
      description: "Single element",
    },
    {
      input: { nums: [-1, -1] },
      expected: true,
      description: "Negative duplicates",
    },
  ],
};
