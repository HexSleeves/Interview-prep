import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { strs: string[] };
type Output = string[][];

const compareOutput = (expected: Output, received: Output): boolean => {
  if (expected.length !== received.length) return false;
  // Group order is unspecified; within-group order is also unspecified.
  // Canonicalize: sort each group, then sort the list of groups by their joined string.
  const canonicalize = (groups: Output): string[] =>
    groups.map((g) => [...g].sort().join("|")).sort();
  const a = canonicalize(expected);
  const b = canonicalize(received);
  return a.every((value, idx) => value === b[idx]);
};

export const problem: ProblemDefinition<Input, Output> = {
  id: "hash-004",
  title: "Group Anagrams",
  description: `Given an array of strings strs, group the anagrams together. You can return the answer in any order.

Example 1:
  Input: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
  Output: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]

Example 2:
  Input: strs = [""]
  Output: [[""]]

Example 3:
  Input: strs = ["a"]
  Output: [["a"]]

Constraints:
- 1 <= strs.length <= 10^4
- 0 <= strs[i].length <= 100
- strs[i] consists of lowercase English letters.

Note: Group order and order within each group don't matter for correctness.`,
  difficulty: "medium",
  tags: ["hash-map", "string", "sorting"],
  hints: [
    "Anagrams share something invariant — what is it?",
    "Sorted letters work as a stable key per anagram class.",
    "A 26-length count array (or stringified version) avoids the O(k log k) sort cost.",
  ],
  testCases: [
    {
      input: { strs: ["eat", "tea", "tan", "ate", "nat", "bat"] },
      expected: [
        ["bat"],
        ["nat", "tan"],
        ["ate", "eat", "tea"],
      ],
      description: "Classic example",
    },
    {
      input: { strs: [""] },
      expected: [[""]],
      description: "Single empty string",
    },
    {
      input: { strs: ["a"] },
      expected: [["a"]],
      description: "Single character",
    },
    {
      input: { strs: ["abc", "bca", "cab", "xyz", "zyx"] },
      expected: [
        ["abc", "bca", "cab"],
        ["xyz", "zyx"],
      ],
      description: "Two groups of multiple",
    },
    {
      input: { strs: ["a", "b", "c"] },
      expected: [["a"], ["b"], ["c"]],
      description: "All distinct",
    },
  ],
  compareOutput,
};
