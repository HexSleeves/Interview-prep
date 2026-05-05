import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { nums: number[]; target: number };
type Output = number[];

const compareOutput = (expected: Output, received: Output): boolean => {
  if (received.length !== 2 || expected.length !== 2) return false;
  // Index pairs are unordered — accept either order.
  const a = [...expected].sort((x, y) => x - y);
  const b = [...received].sort((x, y) => x - y);
  return a[0] === b[0] && a[1] === b[1];
};

export const problem: ProblemDefinition<Input, Output> = {
  id: "hash-001",
  title: "Two Sum",
  description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input has exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

Example 1:
  Input: nums = [2, 7, 11, 15], target = 9
  Output: [0, 1]
  Explanation: nums[0] + nums[1] == 9.

Example 2:
  Input: nums = [3, 2, 4], target = 6
  Output: [1, 2]

Example 3:
  Input: nums = [3, 3], target = 6
  Output: [0, 1]

Constraints:
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9
- Exactly one valid answer exists.`,
  difficulty: "easy",
  tags: ["hash-map", "array"],
  hints: [
    "A brute-force solution checks every pair: O(n^2).",
    "Can you remember each value's index in a single pass?",
    "For each nums[i], ask: have I already seen target - nums[i]?",
  ],
  testCases: [
    {
      input: { nums: [2, 7, 11, 15], target: 9 },
      expected: [0, 1],
      description: "Classic example",
    },
    {
      input: { nums: [3, 2, 4], target: 6 },
      expected: [1, 2],
      description: "Answer not at the start",
    },
    {
      input: { nums: [3, 3], target: 6 },
      expected: [0, 1],
      description: "Same value twice — different indices",
    },
    {
      input: { nums: [-1, -2, -3, -4, -5], target: -8 },
      expected: [2, 4],
      description: "Negatives",
    },
    {
      input: { nums: [0, 4, 3, 0], target: 0 },
      expected: [0, 3],
      description: "Two zeros",
    },
  ],
  compareOutput,
};
