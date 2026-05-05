import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { nums: number[] };
type Output = number[][];

const compareOutput = (expected: Output, received: Output): boolean => {
  if (expected.length !== received.length) return false;
  const canonicalize = (triplets: Output): string[] =>
    triplets.map((t) => [...t].sort((a, b) => a - b).join(",")).sort();
  const a = canonicalize(expected);
  const b = canonicalize(received);
  return a.every((value, idx) => value === b[idx]);
};

export const problem: ProblemDefinition<Input, Output> = {
  id: "tp-002",
  title: "3Sum",
  description: `Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

Notice that the solution set must not contain duplicate triplets.

Example 1:
  Input: nums = [-1, 0, 1, 2, -1, -4]
  Output: [[-1, -1, 2], [-1, 0, 1]]
  Explanation: The triplets are unique.

Example 2:
  Input: nums = [0, 1, 1]
  Output: []
  Explanation: No triplet sums to 0.

Example 3:
  Input: nums = [0, 0, 0]
  Output: [[0, 0, 0]]

Constraints:
- 3 <= nums.length <= 3000
- -10^5 <= nums[i] <= 10^5

Note: Output order doesn't matter — neither does the order within each triplet.`,
  difficulty: "medium",
  tags: ["two-pointers", "array", "sorting"],
  hints: [
    "Brute force is O(n^3). Can you fix one number and reduce to a 2Sum?",
    "Sorting unlocks two-pointer scanning AND makes deduping easier.",
    "After fixing nums[i], use two pointers from i+1 and n-1 inward.",
    "Skip duplicates at every level so you don't emit the same triplet twice.",
  ],
  testCases: [
    {
      input: { nums: [-1, 0, 1, 2, -1, -4] },
      expected: [
        [-1, -1, 2],
        [-1, 0, 1],
      ],
      description: "Classic example with duplicate -1",
    },
    {
      input: { nums: [0, 1, 1] },
      expected: [],
      description: "No triplet sums to 0",
    },
    {
      input: { nums: [0, 0, 0] },
      expected: [[0, 0, 0]],
      description: "Three zeros",
    },
    {
      input: { nums: [-2, 0, 1, 1, 2] },
      expected: [
        [-2, 0, 2],
        [-2, 1, 1],
      ],
      description: "Two distinct triplets",
    },
    {
      input: { nums: [1, 2, 3] },
      expected: [],
      description: "All positive — no zero sum possible",
    },
    {
      input: { nums: [0, 0, 0, 0] },
      expected: [[0, 0, 0]],
      description: "Four zeros — still one unique triplet",
    },
  ],
  compareOutput,
};
