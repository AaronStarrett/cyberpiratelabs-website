import { describe, expect, it } from "vitest";
import { workflowExamples } from "../shared/workflow-lab";

describe("Workflow Lab", () => {
  it("gives every industry a distinct control and panel", () => {
    const ids = workflowExamples.map(example => example.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(workflowExamples.map(example => example.industry)).size).toBe(ids.length);
  });

  for (const example of workflowExamples) {
    it(`${example.industry} runs three workflows across six different systems`, () => {
      expect(example.workflows).toHaveLength(3);
      const actions = example.workflows.map(workflow => workflow.actions).flat();
      expect(actions).toHaveLength(6);
      expect(new Set(actions.map(([system]) => system)).size).toBe(6);
    });

    it(`${example.industry} adapts every workflow and the outcome when the condition changes`, () => {
      expect(example.condition).toBeTruthy();
      expect(example.rule).toBeTruthy();
      for (const workflow of example.workflows) {
        for (const [, standard, alternate] of workflow.actions) {
          expect(standard.trim()).not.toBe("");
          expect(alternate.trim()).not.toBe("");
          expect(standard).not.toBe(alternate);
        }
      }
      expect(example.outcomes[0]).not.toBe(example.outcomes[1]);
    });
  }
});
