import type { SolutionVariant } from "../../types/problem.ts";

type Input = { s: string };
type Output = boolean;

const isAlphanumeric = (ch: string): boolean => /^[a-z0-9]$/i.test(ch);

const filterReverseSolution = (input: Input): Output => {
  const filtered = [...input.s].filter(isAlphanumeric).join("").toLowerCase();
  return filtered === [...filtered].reverse().join("");
};

const twoPointerSolution = (input: Input): Output => {
  const s = input.s;
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    while (left < right && !isAlphanumeric(s[left]!)) left++;
    while (left < right && !isAlphanumeric(s[right]!)) right--;
    if (s[left]!.toLowerCase() !== s[right]!.toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "filter-reverse",
    title: "Filter & Reverse",
    description: "Build a clean copy and compare to its reverse.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    implementation: filterReverseSolution,
  },
  {
    id: "optimized",
    title: "Two Pointers (In Place)",
    description: "Walk inward from both ends, skipping non-alphanumeric chars.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    implementation: twoPointerSolution,
  },
];
