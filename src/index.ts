import "dotenv/config";
import { createChatModel } from "./config/model";
import { runTopicAnalysisChain } from "./chains/topicAnalysisChain";

async function main() {
  const model = createChatModel();

  const result = await runTopicAnalysisChain(model, {
    topic: "Introducción a LangChain",
    studentLevel: "universitario con conocimientos básicos de programación",
    expectedUseCase: "construir aplicaciones que integren modelos de lenguaje con flujos de procesamiento estructurado",
  });

  console.log("\n=== Resultado del análisis ===\n");
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error("Error al ejecutar la chain:", err);
  process.exit(1);
});
