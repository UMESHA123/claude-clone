import { llm } from "../llm/index.js";
import {
  ArachitectPrompt,
  CoderSystemPrompt,
  PlannerPrompt,
} from "../prompt/index.js";
import { PlannerSchema, TaskPlan } from "../schema/index.js";
import { createWebProjectFiles } from "../tools/index.js";
import { createReactAgent } from "@langchain/langgraph/prebuilt";

export const PlannerNode = async (state) => {
  console.log("Planning step state:", state);
  const response = await llm
    .withStructuredOutput(PlannerSchema)
    .invoke(PlannerPrompt(state.query));
  console.log("PlannerNode response:", response);

  if (response) {
    state.steps.push({
      type: "plan",
      data: response,
    });
    return state;
  }
  throw new Error("Planning failed");
};

export const ArchitectNode = async (state) => {
  console.log("Architecting step state:", state);
  const plan = state.steps[0].data;
  const response = await llm
    .withStructuredOutput(TaskPlan)
    .invoke(ArachitectPrompt(plan));
  if (response) {
    state.steps.push({
      type: "architect",
      data: response,
    });
    return state;
  }
  throw new Error("Architecting failed");
};

export const CoderNode = async (state) => {
  console.log("Coding step state:", state.query);
  let architectStep = state.steps[1]
  const userPrompt = `
Query: ${state.query || "No query provided"}
Task: ${architectStep.description || "No description provided"}
Techstack: ${architectStep.techstack || "No techstack provided"}
Feature: ${architectStep.feature || "No feature provided"}
Plan: ${architectStep.plan || "No plan provided"}
Name: ${architectStep.name || "No name provided"}
`;
  const reactAgent = await createReactAgent({
    llm,
    tools: [createWebProjectFiles], // <--- REQUIRED
  });
  await reactAgent.invoke({
    messages: [
    {
      role: "system",
      content: `${CoderSystemPrompt}`
    },
    {
      role: "user",
      content: `${userPrompt}`
    }
  ]
  });
  state.steps.push({
    type: "coder",
    data: "Complited",
  });
  return state;
};
