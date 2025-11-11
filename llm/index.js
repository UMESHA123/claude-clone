import dotenv from 'dotenv'
dotenv.config();
import { ChatGroq } from "@langchain/groq";

export const llm = new ChatGroq({
    apiKey: process.env.API_KEY,
    model: "meta-llama/llama-4-maverick-17b-128e-instruct"
})
