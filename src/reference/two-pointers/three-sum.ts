import type { SolutionVariant } from "../../types/problem.ts";

type Input = { nums: number[] };
type Output = number[][];

const sortPlusTwoPointers = (input: Input): Output => {
  const nums = [...input.nums].sort((a, b) => a - b);
  const result: number[][] = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // dedupe outer
    if (nums[i]! > 0) break; // remaining sums can only grow

    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i]! + nums[left]! + nums[right]!;
      if (sum === 0) {
        result.push([nums[i]!, nums[left]!, nums[right]!]);
        left++;
        right--;
        while (left < right && nums[left] === nums[left - 1]) left++;
        while (left < right && nums[right] === nums[right + 1]) right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "optimized",
    title: "Sort + Two Pointers",
    description: "Sort once. Fix nums[i], then converge two pointers inward.",
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1) extra (output excluded)",
    implementation: sortPlusTwoPointers,
  },
];
