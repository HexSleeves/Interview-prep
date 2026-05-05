import type { SolutionVariant } from "../../types/problem.ts";

type Input = { nums: number[]; target: number };
type Output = number;

const modifiedBinarySearch = (input: Input): Output => {
  const { nums, target } = input;
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;

    if (nums[left]! <= nums[mid]!) {
      // Left half [left..mid] is sorted.
      if (target >= nums[left]! && target < nums[mid]!) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right half [mid..right] is sorted.
      if (target > nums[mid]! && target <= nums[right]!) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "optimized",
    title: "Modified Binary Search",
    description:
      "At each step, identify the sorted half. If target lies in that half's range, recurse there; else the other.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    implementation: modifiedBinarySearch,
  },
];
