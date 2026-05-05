import { binarySearchProblems } from "./binary-search.ts";
import { bstProblems } from "./binary-search-tree.ts";
import { frequencyProblems } from "./frequency.ts";
import { hashMapProblems } from "./hash-map.ts";
import { intervalsProblems } from "./intervals.ts";
import { prefixSumProblems } from "./prefix-sum.ts";
import { slidingWindowProblems } from "./sliding-window.ts";
import { stackProblems } from "./stack.ts";
import { twoPointersProblems } from "./two-pointers.ts";
import type { AnyProblem } from "../types/problem.ts";

export const allProblems: AnyProblem[] = [
  ...hashMapProblems,
  ...twoPointersProblems,
  ...slidingWindowProblems,
  ...stackProblems,
  ...binarySearchProblems,
  ...intervalsProblems,
  ...bstProblems,
  ...frequencyProblems,
  ...prefixSumProblems,
];

export const problemsByDomain: Record<Domain, AnyProblem[]> = {
  "binary-search": binarySearchProblems,
  "binary-search-tree": bstProblems,
  frequency: frequencyProblems,
  "hash-map": hashMapProblems,
  intervals: intervalsProblems,
  "prefix-sum": prefixSumProblems,
  "sliding-window": slidingWindowProblems,
  stack: stackProblems,
  "two-pointers": twoPointersProblems,
};

export type Domain =
  | "binary-search"
  | "binary-search-tree"
  | "frequency"
  | "hash-map"
  | "intervals"
  | "prefix-sum"
  | "sliding-window"
  | "stack"
  | "two-pointers";

export {
  binarySearchProblems,
  bstProblems,
  frequencyProblems,
  hashMapProblems,
  intervalsProblems,
  prefixSumProblems,
  slidingWindowProblems,
  stackProblems,
  twoPointersProblems,
};
