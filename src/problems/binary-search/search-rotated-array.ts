import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { nums: number[]; target: number };
type Output = number;

export const problem: ProblemDefinition<Input, Output> = {
  id: "bs-002",
  title: "Search in Rotated Sorted Array",
  description: `There is an integer array nums sorted in ascending order (with distinct values).

Prior to being passed to your function, nums is possibly rotated at an unknown pivot index k (1 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed). For example, [0, 1, 2, 4, 5, 6, 7] might be rotated at pivot index 3 and become [4, 5, 6, 7, 0, 1, 2].

Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.

You must write an algorithm with O(log n) runtime complexity.

Example 1:
  Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 0
  Output: 4

Example 2:
  Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 3
  Output: -1

Example 3:
  Input: nums = [1], target = 0
  Output: -1

Constraints:
- 1 <= nums.length <= 5000
- -10^4 <= nums[i] <= 10^4
- All values of nums are unique.
- nums is guaranteed to be rotated at some pivot.
- -10^4 <= target <= 10^4`,
  difficulty: "medium",
  tags: ["binary-search", "array"],
  hints: [
    "Even after rotation, at any midpoint, ONE side is fully sorted.",
    "Compare nums[left] and nums[mid] — if nums[left] <= nums[mid], the left half is sorted.",
    "If target lies in that sorted half's range, search there. Otherwise, search the other half.",
    "Standard binary search structure, but the 'which half' decision uses the sorted-side check.",
  ],
  testCases: [
    {
      input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 },
      expected: 4,
      description: "Target in rotated portion",
    },
    {
      input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 3 },
      expected: -1,
      description: "Target absent",
    },
    {
      input: { nums: [1], target: 0 },
      expected: -1,
      description: "Single element no match",
    },
    {
      input: { nums: [1, 3], target: 3 },
      expected: 1,
      description: "Two elements",
    },
    {
      input: { nums: [3, 1], target: 1 },
      expected: 1,
      description: "Two elements rotated",
    },
    {
      input: { nums: [5, 1, 3], target: 5 },
      expected: 0,
      description: "Target at pivot",
    },
    {
      input: { nums: [4, 5, 6, 7, 8, 1, 2, 3], target: 8 },
      expected: 4,
      description: "Target on the sorted-left boundary",
    },
  ],
};
