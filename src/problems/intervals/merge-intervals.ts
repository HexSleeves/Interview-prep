import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { intervals: number[][] };
type Output = number[][];

const compareOutput = (expected: Output, received: Output): boolean => {
  if (expected.length !== received.length) return false;
  // Order is unspecified — sort by start before comparing.
  const sortKey = (a: number[]): string => `${a[0]},${a[1]}`;
  const a = [...expected].map(sortKey).sort();
  const b = [...received].map(sortKey).sort();
  return a.every((value, idx) => value === b[idx]);
};

export const problem: ProblemDefinition<Input, Output> = {
  id: "int-001",
  title: "Merge Intervals",
  description: `Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

Example 1:
  Input: intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]
  Output: [[1, 6], [8, 10], [15, 18]]
  Explanation: Since intervals [1, 3] and [2, 6] overlap, merge them into [1, 6].

Example 2:
  Input: intervals = [[1, 4], [4, 5]]
  Output: [[1, 5]]
  Explanation: Intervals [1, 4] and [4, 5] are considered overlapping (touching counts).

Constraints:
- 1 <= intervals.length <= 10^4
- intervals[i].length == 2
- 0 <= start_i <= end_i <= 10^4

Note: Output order doesn't have to match the example. Touching intervals (end == next start) merge.`,
  difficulty: "medium",
  tags: ["intervals", "array", "sorting"],
  hints: [
    "Sort by start. After that, every overlap is between an interval and the one immediately before it.",
    "Walk the sorted list. If current.start <= last.end, extend last.end to max(last.end, current.end).",
    "Otherwise, start a new interval in your output.",
  ],
  testCases: [
    {
      input: { intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] },
      expected: [[1, 6], [8, 10], [15, 18]],
      description: "Classic example",
    },
    {
      input: { intervals: [[1, 4], [4, 5]] },
      expected: [[1, 5]],
      description: "Touching intervals merge",
    },
    {
      input: { intervals: [[1, 4], [0, 4]] },
      expected: [[0, 4]],
      description: "Out-of-order overlap",
    },
    {
      input: { intervals: [[1, 4], [0, 0]] },
      expected: [[0, 0], [1, 4]],
      description: "Disjoint, second starts before first",
    },
    {
      input: { intervals: [[1, 4], [2, 3]] },
      expected: [[1, 4]],
      description: "Second fully contained in first",
    },
    {
      input: { intervals: [[1, 4]] },
      expected: [[1, 4]],
      description: "Single interval",
    },
    {
      input: { intervals: [[1, 4], [5, 6]] },
      expected: [[1, 4], [5, 6]],
      description: "Adjacent but not touching",
    },
  ],
  compareOutput,
};
