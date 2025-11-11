import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { llm } from "./llm/index.js";
import { END, START, StateGraph } from "@langchain/langgraph";
import z from "zod";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ArchitectNode, CoderNode, PlannerNode } from "./node/index.js";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";
import fs from "fs";
// For ES modules, get __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
app.use(cors());
// Serve static files (HTML, CSS, JS) from the root directory
app.use(express.static(path.join(__dirname, "output"), { maxAge: 0 }));

// app.use(express.static(process.cwd()));

export const state = z.object({
  query: z.string(),
  steps: z.array(z.any()).default([]),
});

app.get("/", async (req, res) => {
  const { query } = req.query;

  const chain = new StateGraph(state)
    .addNode("PlannerNode", PlannerNode)
    .addNode("ArachitectNode", ArchitectNode)
    .addNode("CoderNode", CoderNode)
    .addEdge(START, "PlannerNode")
    .addEdge("PlannerNode", "ArachitectNode")
    .addEdge("ArachitectNode", "CoderNode")
    .addEdge("CoderNode", END)
    .compile();

  const result = await chain.invoke({
    query: `${query}`,
  });
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  return res.json("<h1>Ai execution completed</h1>");
  //   console.log("Final result:", result);
  //   const htmlPath = path.join(process.cwd(), "index.html");
  //   res.sendFile(htmlPath, (err) => {
  //     if (err) {
  //       console.error("Error sending file:", err);
  //       res.status(500).send("Error loading file");
  //     }
  //   });
  //   res.send("hello");
  // });

  // app.get("/script.js", async (req, res) => {
  //   const jspath = path.join(process.cwd(), "script.js");
  //   res.sendFile(jspath, (err) => {
  //     if (err) {
  //       console.error("Error sending file:", err);
  //       res.status(500).send("Error loading file");
  //     }
  //   });
  // });
  // app.get("/style.css", async (req, res) => {
  //   const csspath = path.join(process.cwd(), "style.css");
  //   res.sendFile(csspath, (err) => {
  //     if (err) {
  //       console.error("Error sending file:", err);
  //       res.status(500).send("Error loading file");
  //     }
  //   });
});

app.get("/index.html", async (req, res) => {
  const htmlPath = path.join(__dirname, "output", "index.html"); // /output folder

  // Disable caching
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");

  res.sendFile(htmlPath, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(500).send("Error loading page");
    } else {
      // File sent successfully → delete it
      fs.unlink(htmlPath, (unlinkErr) => {
        if (unlinkErr) {
          console.error("Error deleting file:", unlinkErr);
        } else {
          console.log("✅ index.html deleted after sending");
        }
      });
    }
  });

});
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
