import { tool } from "@langchain/core/tools";
import { z } from "zod";
import fs from "fs";
import path from "path";

export const createWebProjectFiles = tool(
  async ({ htmlContent, cssContent, jsContent }) => {
    try {
      // Get current working directory
      const currentDir = process.cwd();

      // Folder path: /output
      const outputDir = path.join(currentDir, "output");

      // Create the /output directory if it doesn't exist
      fs.mkdirSync(outputDir, { recursive: true });

      // Define the HTML file path
      const htmlPath = path.join(outputDir, "index.html");

      // Create the combined HTML content
      const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Web Project</title>
  <style>
    ${cssContent}
  </style>
</head>
<body>
  ${htmlContent}

  <script>
    ${jsContent}
  </script>
</body>
</html>
      `.trim();

      // Write or overwrite index.html (creates new if not existing)
      fs.writeFileSync(htmlPath, fullHtml, "utf-8");

      return `✅ Successfully created or updated index.html in /output: ${htmlPath}`;
    } catch (err) {
      console.error("❌ Error creating file:", err);
      return `❌ Failed to create file: ${err.message}`;
    }
  },
  {
    name: "createWebProjectFiles",
    description:
      "Creates or updates a single index.html file inside the /output folder with given HTML, CSS, and JS inline content.",
    schema: z.object({
      htmlContent: z
        .string()
        .describe("HTML content to include inside the body of index.html"),
      cssContent: z
        .string()
        .describe("CSS content to include inside a <style> tag"),
      jsContent: z
        .string()
        .describe("JavaScript content to include inside a <script> tag"),
    }),
  }
);
