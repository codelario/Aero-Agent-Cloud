import { Agent, Mastra } from "@mastra/core";
import { openai } from "@ai-sdk/openai";

export const mastraAgent = new Agent({
  name: "Agent",
  instructions: "Eres un asistente técnico experto en despliegue en la nube.",
  model: openai("gpt-4o")
});

export const mastra = new Mastra({
  agents: { agent: mastraAgent }
});
