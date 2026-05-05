import { createServerFn } from "@tanstack/react-start";
import { allProblems } from "../../registry/index.ts";

export interface ProblemSummary {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
}

export const getProblems = createServerFn({ method: "GET" }).handler((): ProblemSummary[] =>
  allProblems.map((p) => ({
    id: p.id,
    title: p.title,
    difficulty: p.difficulty,
    tags: p.tags,
  })),
);
