import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { heights: number[] };
type Output = number;

export const problem: ProblemDefinition<Input, Output> = {
  id: "tp-003",
  title: "Container With Most Water",
  description: `You are given an integer array heights of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, heights[i]).

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.

Notice that you may not slant the container.

Example 1:
  Input: heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]
  Output: 49
  Explanation: The lines at index 1 (height 8) and index 8 (height 7) form a container with area min(8, 7) * (8 - 1) = 7 * 7 = 49.

Example 2:
  Input: heights = [1, 1]
  Output: 1

Constraints:
- n == heights.length
- 2 <= n <= 10^5
- 0 <= heights[i] <= 10^4`,
  difficulty: "medium",
  tags: ["two-pointers", "array", "greedy"],
  hints: [
    "Brute force tries every pair: O(n^2). Too slow for 10^5.",
    "Start with the widest possible container (left=0, right=n-1).",
    "Area is bounded by the SHORTER line. Moving the taller line inward can only shrink the area.",
    "So always move the shorter side — the only side that could grow.",
  ],
  testCases: [
    {
      input: { heights: [1, 8, 6, 2, 5, 4, 8, 3, 7] },
      expected: 49,
      description: "Classic example",
    },
    {
      input: { heights: [1, 1] },
      expected: 1,
      description: "Smallest case",
    },
    {
      input: { heights: [4, 3, 2, 1, 4] },
      expected: 16,
      description: "Endpoints win",
    },
    {
      input: { heights: [1, 2, 1] },
      expected: 2,
      description: "Tiny case",
    },
    {
      input: { heights: [2, 3, 4, 5, 18, 17, 6] },
      expected: 17,
      description: "Tall lines near the right",
    },
  ],
};
