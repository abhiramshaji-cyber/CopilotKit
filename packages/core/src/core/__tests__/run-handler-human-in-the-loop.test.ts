import { describe, expect, it } from "vitest";
import { RunHandler } from "../run-handler";
import type { CopilotKitCore } from "../core";

describe("RunHandler human-in-the-loop tools", () => {
  it("marks only the tools that ask a person", () => {
    const runHandler = new RunHandler({} as CopilotKitCore);
    runHandler.initialize([
      { name: "approve", type: "human-in-the-loop" },
      { name: "charge", type: "frontend" },
      { name: "lookup" },
    ]);

    const tools = runHandler.buildFrontendTools();

    expect(tools.map((tool) => [tool.name, tool.metadata])).toEqual([
      ["approve", { copilotkit: { humanInTheLoop: true } }],
      ["charge", undefined],
      ["lookup", undefined],
    ]);
    expect(tools[1]).not.toHaveProperty("metadata");
  });
});
