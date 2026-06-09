import { ChatPromptTemplate } from "@langchain/core/prompts";

// Plantilla reutilizable: recibe topic, studentLevel y expectedUseCase como variables dinámicas.
// Separar el prompt del resto del código permite modificarlo sin tocar la lógica de la chain.
export const topicPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `Eres un experto en bases de datos modernas e inteligencia artificial.
Analiza el tema técnico que se te indique y responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional, sin bloques de código markdown.
El JSON debe seguir exactamente esta estructura:
{{
  "title": "nombre del tema",
  "summary": "explicación breve del tema",
  "problemSolved": "problema principal que resuelve",
  "realUseCase": "ejemplo concreto de uso en una aplicación real",
  "learningSteps": ["paso 1", "paso 2", "paso 3"],
  "commonMistakes": ["error común 1", "error común 2"]
}}`,
  ],
  [
    "human",
    `Tema: {topic}
Nivel del estudiante: {studentLevel}
Caso de uso esperado: {expectedUseCase}

Genera el análisis en formato JSON.`,
  ],
]);
