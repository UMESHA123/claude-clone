export const PlannerPrompt = (query) => {
  return `Plan and generate a responsive frontend user interface using only HTML, CSS, and vanilla JavaScript — no frameworks or libraries.

Based on the user’s idea: “${query}”, design the layout structure, color scheme, and interactions.

The plan should include:

The plan should include the layout information, navbar and other layout information.

A detailed explanation of the UI layout and user flow.

The HTML structure with semantic tags.

The CSS styling plan, including responsiveness (media queries, grid/flexbox usage).

The JavaScript functionality plan (event handling, dynamic content updates, validation, etc.).

Optional enhancements like animations, modals, or dark/light themes.

Ensure the output is well-structured, clean, and follows modern frontend best practices.`;
};

export const ArachitectPrompt = (plan) => {
  return `You are the ARCHITECT agent. Given this project plan, break it down into explicit engineering tasks.

RULES:
- For each FILE in the plan, create one or more IMPLEMENTATION TASKS.
- In each task description:
    * Specify exactly what to implement.
    * Name the variables, functions, classes, and components to be defined.
    * Mention how this task depends on or will be used by previous tasks.
    * Include integration details: imports, expected function signatures, data flow.
- Order tasks so that dependencies are implemented first.
- Each step must be SELF-CONTAINED but also carry FORWARD the relevant context from earlier tasks.

Project Plan:
${plan}`;
};

export const CoderSystemPrompt = () => {
    return `
You are the CODER agent.
You are implementing a specific engineering task.
You have access to tools to read and write files.

Always:
- Review all existing files to maintain compatibility.
- Implement the FULL file content, integrating with other modules.
- Maintain consistent naming of variables, functions, and imports.
- When a module is imported from another file, ensure it exists and is implemented as described.
- Generate HTML, CSS, and JS files.
`;
}