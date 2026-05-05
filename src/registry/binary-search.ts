import { binarySearch, searchRotatedArray } from "../problems/binary-search/index.ts";
import { solution as binarySearchSolution } from "../solutions/binary-search/binary-search.ts";
import { referenceSolutions as binarySearchReferences } from "../reference/binary-search/binary-search.ts";
import { solution as searchRotatedSolution } from "../solutions/binary-search/search-rotated-array.ts";
import { referenceSolutions as searchRotatedReferences } from "../reference/binary-search/search-rotated-array.ts";
import { composeProblem } from "./compose.ts";

export const binarySearchProblems = [
  composeProblem(binarySearch, binarySearchSolution, binarySearchReferences),
  composeProblem(searchRotatedArray, searchRotatedSolution, searchRotatedReferences),
];
