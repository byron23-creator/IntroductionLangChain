import { z } from "zod";

// Define la estructura esperada de la respuesta del modelo.
// Zod valida que el JSON devuelto tenga los campos correctos y sus tipos correspondientes.
export const topicAnalysisSchema = z.object({
  title: z.string(),
  summary: z.string(),
  problemSolved: z.string(),
  realUseCase: z.string(),
  learningSteps: z.array(z.string()).min(1),
  commonMistakes: z.array(z.string()).min(1),
});

export type TopicAnalysis = z.infer<typeof topicAnalysisSchema>;
