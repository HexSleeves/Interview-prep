import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { temperatures: number[] };
type Output = number[];

export const problem: ProblemDefinition<Input, Output> = {
  id: "stack-002",
  title: "Daily Temperatures",
  description: `Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.

Example 1:
  Input: temperatures = [73, 74, 75, 71, 69, 72, 76, 73]
  Output: [1, 1, 4, 2, 1, 1, 0, 0]

Example 2:
  Input: temperatures = [30, 40, 50, 60]
  Output: [1, 1, 1, 0]

Example 3:
  Input: temperatures = [30, 60, 90]
  Output: [1, 1, 0]

Constraints:
- 1 <= temperatures.length <= 10^5
- 30 <= temperatures[i] <= 100`,
  difficulty: "medium",
  tags: ["stack", "monotonic-stack", "array"],
  hints: [
    "Brute force is O(n^2): for each day, scan forward until you find warmer. Too slow for 10^5.",
    "Imagine a stack of unresolved cooler days. Each new day might be the answer for several of them.",
    "Maintain a stack of indices whose temperatures are strictly decreasing.",
    "When today is warmer than the top of the stack, pop and record (today - that_day) for each one.",
  ],
  testCases: [
    {
      input: { temperatures: [73, 74, 75, 71, 69, 72, 76, 73] },
      expected: [1, 1, 4, 2, 1, 1, 0, 0],
      description: "Classic example",
    },
    {
      input: { temperatures: [30, 40, 50, 60] },
      expected: [1, 1, 1, 0],
      description: "Strictly increasing",
    },
    {
      input: { temperatures: [30, 60, 90] },
      expected: [1, 1, 0],
      description: "Three rising days",
    },
    {
      input: { temperatures: [90, 80, 70] },
      expected: [0, 0, 0],
      description: "Strictly decreasing — no warmer days",
    },
    {
      input: { temperatures: [50] },
      expected: [0],
      description: "Single day",
    },
    {
      input: { temperatures: [50, 50, 50] },
      expected: [0, 0, 0],
      description: "Equal values — strictly warmer required",
    },
  ],
};
