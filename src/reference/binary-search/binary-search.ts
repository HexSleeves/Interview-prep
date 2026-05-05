import type { SolutionVariant } from "../../types/problem.ts";

type Input = { nums: number[]; target: number };
type Output = number;

const iterative = (input: Input): Output => {
  const { nums, target } = input;
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid]! < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
};

const recursive = (input: Input): Output => {
  const { nums, target } = input;
  const search = (left: number, right: number): number => {
    if (left > right) return -1;
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid]! < target) return search(mid + 1, right);
    return search(left, mid - 1);
  };
  return search(0, nums.length - 1);
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "iterative",
    title: "Iterative Binary Search",
    description: "Halve the [left, right] range until target is found or range is empty.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    implementation: iterative,
  },
  {
    id: "recursive",
    title: "Recursive Binary Search",
    description: "Same logic via recursion. Same time complexity, O(log n) call stack.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(log n)",
    implementation: recursive,
  },
];
