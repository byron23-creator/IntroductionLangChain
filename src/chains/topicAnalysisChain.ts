import { ChatOllama } from "@langchain/ollama";
import { JsonOutputParser } from "@langchain/core/output_parsers";
import { topicPrompt } from "../prompts/topicPrompt";
import { topicAnalysisSchema, TopicAnalysis } from "../schemas/topicAnalysisSchema";

// Parámetros que recibe la chain para construir el prompt dinámicamente
export interface TopicAnalysisInput {
  topic: string;
  studentLevel: string;
  expectedUseCase: string;
}

// Construye y ejecuta la chain: prompt -> modelo -> parser -> validación con zod
// Cada paso es independiente y reutilizable, lo que permite reemplazar cualquier componente sin afectar los demás
export async function runTopicAnalysisChain(
  model: ChatOllama,
  input: TopicAnalysisInput
): Promise<TopicAnalysis> {
  // JsonOutputParser extrae el JSON del texto de respuesta del modelo
  const parser = new JsonOutputParser<TopicAnalysis>();

  // La chain conecta los tres componentes en secuencia usando el operador pipe de LangChain
  const chain = topicPrompt.pipe(model).pipe(parser);

  const raw = await chain.invoke(input);

  // Zod valida que la estructura devuelta sea exactamente la esperada por el schema
  return topicAnalysisSchema.parse(raw);
}
