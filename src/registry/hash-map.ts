import {
  twoSum,
  containsDuplicate,
  validAnagram,
  groupAnagrams,
} from "../problems/hash-map/index.ts";
import { solution as twoSumSolution } from "../solutions/hash-map/two-sum.ts";
import { referenceSolutions as twoSumReferences } from "../reference/hash-map/two-sum.ts";
import { solution as containsDuplicateSolution } from "../solutions/hash-map/contains-duplicate.ts";
import { referenceSolutions as containsDuplicateReferences } from "../reference/hash-map/contains-duplicate.ts";
import { solution as validAnagramSolution } from "../solutions/hash-map/valid-anagram.ts";
import { referenceSolutions as validAnagramReferences } from "../reference/hash-map/valid-anagram.ts";
import { solution as groupAnagramsSolution } from "../solutions/hash-map/group-anagrams.ts";
import { referenceSolutions as groupAnagramsReferences } from "../reference/hash-map/group-anagrams.ts";
import { composeProblem } from "./compose.ts";

export const hashMapProblems = [
  composeProblem(twoSum, twoSumSolution, twoSumReferences),
  composeProblem(containsDuplicate, containsDuplicateSolution, containsDuplicateReferences),
  composeProblem(validAnagram, validAnagramSolution, validAnagramReferences),
  composeProblem(groupAnagrams, groupAnagramsSolution, groupAnagramsReferences),
];
