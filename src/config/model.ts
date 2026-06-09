import { ChatOllama } from "@langchain/ollama";

// Crea una instancia de ChatOllama usando los valores definidos en .env
// LangChain actúa como capa de integración: no es el modelo, sino el conector
export function createChatModel(): ChatOllama {
  const baseUrl = process.env.OLLAMA_BASE_URL ?? "http://localhost:11434";
  const model = process.env.OLLAMA_MODEL ?? "llama3.2";

  return new ChatOllama({
    baseUrl,
    model,
    temperature: 0.3,
  });
}
