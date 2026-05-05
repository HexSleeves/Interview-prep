import { createServerFn } from "@tanstack/react-start";
import { getProblemResponse } from "../problems-api.ts";
import { getSolutionPathMap } from "../solution-path-map.ts";

export const getProblem = createServerFn({ method: "GET" })
  .inputValidator((id: unknown): string => {
    if (typeof id !== "string" || id.length === 0) {
      throw new Error("Problem id must be a non-empty string");
    }
    return id;
  })
  .handler(async ({ data }) => {
    const map = await getSolutionPathMap();
    const problem = await getProblemResponse(data, map);
    if (!problem) throw new Error(`Problem not found: ${data}`);
    return problem;
  });
