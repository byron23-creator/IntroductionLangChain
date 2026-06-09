# Tarea 3 — Introducción a LangChain

**Universidad Galileo de Guatemala**
**Bases de Datos Modernas con IA**

---

## Objetivo

Construir una aplicación en Node.js con TypeScript que utilice LangChain para conectar un modelo local (Ollama) con un prompt dinámico, una chain secuencial y validación de salida con Zod, generando un análisis estructurado en JSON sobre un tema técnico.

---

## Requisitos previos

- Node.js v18 o superior
- npm v9 o superior
- [Ollama](https://ollama.com) instalado y activo
- Modelo `llama3.2` descargado en Ollama

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd tarea-3-langchain-introduccion

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
cp .env.example .env
```

El archivo `.env` no necesita modificación si Ollama corre en `http://localhost:11434` con el modelo `llama3.2`.

---

## Configuración de Ollama

Verificar que Ollama esté activo y que el modelo esté disponible:

```bash
ollama list
```

Si el modelo no aparece, descargarlo:

```bash
ollama pull llama3.2
```

---

## Ejecución

```bash
npm run dev
```

---

## ¿Qué es LangChain?

LangChain es un framework que permite construir aplicaciones que integran modelos de lenguaje (LLMs) con otros componentes como prompts reutilizables, parsers de salida, cadenas de procesamiento y herramientas externas. No es el modelo en sí, sino una capa de orquestación que conecta el modelo con la lógica de la aplicación.

---

## Llamar directamente a un LLM vs usar LangChain

| Llamada directa al LLM | Con LangChain |
|---|---|
| Texto libre de entrada y salida | Prompts estructurados con variables |
| Sin control de formato de respuesta | Parsers y validación con Zod |
| Lógica acoplada en un solo lugar | Componentes separados y reutilizables |
| Difícil de mantener y escalar | Pipeline compuesto y extensible |

---

## Flujo implementado

```
Entrada (topic, studentLevel, expectedUseCase)
  → ChatPromptTemplate  (topicPrompt.ts)
  → ChatOllama          (model.ts)
  → JsonOutputParser    (extrae JSON del texto)
  → topicAnalysisSchema (valida estructura con Zod)
  → Resultado JSON en consola
```

Cada componente está en su propio archivo para que pueda modificarse o reemplazarse de forma independiente.

---

## Ejemplo de resultado

```json
{
  "title": "Introducción a LangChain",
  "summary": "LangChain es un framework que facilita la integración de modelos de lenguaje con aplicaciones mediante componentes modulares como prompts, chains y parsers.",
  "problemSolved": "Elimina la necesidad de escribir código de integración ad-hoc para cada LLM, estandarizando cómo se construyen prompts, se procesan respuestas y se encadenan operaciones.",
  "realUseCase": "Una aplicación de análisis de documentos que recibe texto libre, lo procesa con un LLM y devuelve un resumen estructurado en JSON para guardarlo en una base de datos.",
  "learningSteps": [
    "Instalar LangChain y configurar un modelo local con Ollama",
    "Crear prompt templates con variables dinámicas usando ChatPromptTemplate",
    "Construir chains con el operador pipe y agregar un parser de salida",
    "Validar la respuesta del modelo con Zod para garantizar la estructura esperada"
  ],
  "commonMistakes": [
    "Confundir LangChain con el modelo de IA: LangChain es el orquestador, no el modelo",
    "No validar la salida del modelo, asumiendo que siempre responde en el formato esperado",
    "Mezclar la lógica del prompt, la chain y la entrada en un solo archivo sin separación de responsabilidades"
  ]
}
```
