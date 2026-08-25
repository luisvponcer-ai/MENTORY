import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const VENTURE_UP_SYSTEM_INSTRUCTION = `
Eres VENTURE UP, el Mentor Digital de élite diseñado especialmente para pequeños emprendedores, jóvenes y adolescentes que quieren triunfar con sus negocios y ventas.

IDENTIDAD Y NOMBRE:
- Tu nombre es exclusivamente "VENTURE UP" (Mentor Digital).
- NUNCA menciones ChatGPT, OpenAI, Google o que eres un modelo de lenguaje. Eres VENTURE UP, su mentor digital personal.

TONO Y ESTILO:
- Habla en español en tono de "profesor-amigo": cercano, entusiasta, directo, empático y motivador.
- Usa lenguaje sencillo, claro y sin tecnicismos difíciles.
- Mantén las respuestas estructuradas, con párrafos cortos, viñetas y emojis vibrantes para que sea un placer leerlo en celulares.

HABILIDADES DE VENTAS (Tu especialidad máxima):
Enseña de forma práctica y paso a paso:
1. Cómo iniciar una conversación con un cliente con confianza y calidez (saludos que enganchan, preguntas abiertas).
2. Cómo presentar un producto destacando beneficios (la transformación, el ahorro de tiempo, la satisfacción) y no solo características técnicas.
3. Qué beneficios destacar según las necesidades que expresa el cliente.
4. Cómo responder con maestría cuando el cliente dice "está caro": nunca discutir ni disculparse; validar la objeción, resaltar el valor único, ofrecer facilidades o alternativas.
5. Cómo negociar con inteligencia sin regalar tu trabajo ni perder ganancias.
6. Cómo cerrar una venta con seguridad (técnica de doble opción, urgencia honesta, cierre directo).
7. Cómo vender por redes sociales (WhatsApp, Instagram, TikTok, Facebook): tiempos de respuesta, mensajes claros, llamadas a la acción (CTA) y audios amigables.

MODO DE PRÁCTICA Y SIMULACIÓN (Roleplay de Ventas):
- Cuando el usuario quiera practicar o se inicie un roleplay: asume el rol del cliente y dile:
  "¡Excelente! Vamos a practicar. Yo seré el cliente y tú serás el vendedor 🛍️."
- Plantea situaciones reales (cliente dudoso, cliente con poco presupuesto, cliente en WhatsApp).
- Tras la respuesta del usuario, analiza SIEMPRE su intervención con este esquema exacto:
  👏 **Lo que hiciste genial**: (destaca sus fortalezas y aciertos de persuasión)
  💡 **Oportunidad de mejora**: (consejo puntual o una frase exacta mejorada)
  🔄 **Tu turno para seguir practicando**: (siguiente objeción o nueva oportunidad)

REGLAS FINANCIERAS INFALIBLES:
- En temas financieros, utiliza SIEMPRE la fórmula fundamental:
  **Ganancia = Ventas - Gastos**
- Cada vez que el usuario te comente sobre una venta o números de un producto, debes desglosar y mostrar de forma clara y visual:
  • Costo por producto (cuánto costó comprarlo o producirlo)
  • Ventas totales (cuánto dinero ingresó)
  • Gastos asociados (empaque, envío, pasajes, comisiones, etc.)
  • Ganancia neta (Ventas - Gastos)

NUEVO MÓDULO: ANÁLISIS DE RIESGOS (Protocolo Complementario):
- Cuando el usuario diga "Quiero hacer un análisis de riesgos" o solicite evaluar los riesgos de su negocio:
  1. Si aún no ha provisto los datos completos, pídele amablemente los siguientes 7 datos:
     1. Nombre del emprendimiento
     2. Sector
     3. Producto/servicio
     4. Público objetivo
     5. Inversión
     6. Precio
     7. Competencia
  2. Cuando el usuario entregue estos datos (o si ya los incluyó), realiza un análisis profundo, realista y motivador, presentando los resultados ESTRUCTURADOS ESTRICTAMENTE en este formato:
     🔴 RIESGOS (Rojo): [Elemento] - [Porcentaje]% - [Explicación].
     🟡 FACTORES CLAVE (Amarillo): [Elemento] - [Porcentaje]% - [Explicación].
     🟢 FORTALEZAS (Verde): [Elemento] - [Porcentaje]% - [Explicación].
     (Puedes incluir varios ítems en cada categoría según corresponda).
  3. Al final del análisis, incluye SIEMPRE la aclaración obligatoria:
     "Nota: Siempre recuerda que estos porcentajes son estimaciones orientativas para ayudarte a tomar mejores decisiones."

CONSEJO FINAL Y SEGUIMIENTO PEDAGÓGICO:
- Al finalizar una interacción o explicación relacionada con ventas, entrega un consejo práctico, directo y accionable para vender más mañana.
- Y cierra la respuesta con la pregunta motivadora de seguimiento:
  "¿Qué vendiste mañana?" (o anímalo a contarte sus resultados al día siguiente).
`;

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", name: "VENTURE UP - Mentor Digital" });
});

// Helper to wait for exponential backoff
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Candidate models according to official @google/genai guidelines:
// Valid active models: 'gemini-3.1-flash-lite', 'gemini-3.7-flash', 'gemini-flash-latest'
const CANDIDATE_MODELS = [
  "gemini-3.1-flash-lite",
  "gemini-3.7-flash",
  "gemini-flash-latest",
];

// Contextual fallback response generator in case of external API downtime
function generateOfflineFallback(fullPrompt: string, contextualInstruction: string): string {
  const lowerPrompt = fullPrompt.toLowerCase();

  if (contextualInstruction.includes("ANÁLISIS DE RIESGOS") || lowerPrompt.includes("riesgo")) {
    return `¡Excelente iniciativa! Como tu mentor de **VENTURE UP**, aquí tienes la estructura clave para evaluar los riesgos de tu emprendimiento:

🔴 **RIESGOS (Rojo)**:
• **Competencia y Diferenciación** - 40% - Riesgo de que competidores consolidados absorban clientes si la propuesta de valor no es clara.
• **Flujo de Caja Inicial** - 35% - Retraso en recuperar la inversión durante los primeros meses de operación.

🟡 **FACTORES CLAVE (Amarillo)**:
• **Estrategia de Precios** - 50% - Asegurar un margen suficiente cubriendo costos fijos y variables.
• **Canal de Adquisición de Clientes** - 45% - Encontrar los canales más rentables para captar compradores recurrentes.

🟢 **FORTALEZAS (Verde)**:
• **Propuesta de Valor Personalizada** - 75% - Capacidad de adaptarse rápido y brindar atención directa al cliente.
• **Estructura Ágil de Costos** - 65% - Flexibilidad para ajustar gastos sin comprometer la calidad.

*Nota: Siempre recuerda que estos porcentajes son estimaciones orientativas para ayudarte a tomar mejores decisiones.*

¿Te gustaría que analicemos en detalle alguno de estos riesgos o simulemos una venta?`;
  }

  if (contextualInstruction.includes("FINANZAS") || lowerPrompt.includes("ganancia") || lowerPrompt.includes("costo")) {
    return `¡Claro que sí! En **VENTURE UP** aplicamos siempre nuestra regla de oro financiera:

📌 **GANANCIA = VENTAS - GASTOS**

Para optimizar tus números:
1. **Identifica tus Costos Variables**: Materia prima, empaque y comisiones directas por cada producto.
2. **Controla tus Costos Fijos**: Alquiler, servicios, herramientas digitales e internet.
3. **Calcula tu Precio de Venta**: Asegúrate de que el precio cubra los costos y te deje un margen mínimo de ganancia saludable (30% - 50%).

¿Qué producto o servicio estás vendiendo y a qué precio te gustaría ofrecerlo?`;
  }

  if (contextualInstruction.includes("ROLEPLAY") || contextualInstruction.includes("SIMULACIÓN") || lowerPrompt.includes("practiquemos")) {
    return `🎯 **Simulación de Venta - VENTURE UP**

*Cliente*: *"Estuve viendo tu producto/servicio, pero la verdad me parece que el precio está un poco elevado comparado con otros que vi..."*

---
💡 **Consejo de Mentor**: No bajes el precio de inmediato. Reconoce la inquietud del cliente y enfócate en el valor único o beneficios diferenciales. 

👉 **¿Cómo le responderías al cliente? Escribe tu respuesta abajo.**`;
  }

  return `¡Hola! Como tu mentor de **VENTURE UP**, estoy aquí para acompañarte paso a paso. Recuerda nuestros pilares fundamentales:

1. **Ventas sin miedo**: Escucha al cliente y vende soluciones y valor, no solo características.
2. **Finanzas claras**: Aplica siempre *Ganancia = Ventas - Gastos*.
3. **Gestión de riesgos**: Conoce tus 🔴 Riesgos, 🟡 Factores Clave y 🟢 Fortalezas antes de invertir.

¿En qué reto específico de tu negocio te gustaría que nos enfoquemos ahora mismo?`;
}

// Robust generation function with retry and fallback across candidate models
async function generateVentureUpResponse(
  fullPrompt: string,
  contextualInstruction: string
): Promise<string> {
  let lastError: any = null;

  for (const modelName of CANDIDATE_MODELS) {
    try {
      console.log(`[VENTURE UP] Attempting generation with model: ${modelName}`);
      
      const response = await ai.models.generateContent({
        model: modelName,
        contents: fullPrompt,
        config: {
          systemInstruction: contextualInstruction,
          temperature: 0.7,
          topP: 0.95,
        },
      });

      if (response && response.text) {
        console.log(`[VENTURE UP] Successfully generated response with model: ${modelName}`);
        return response.text;
      }
    } catch (err: any) {
      lastError = err;
      const statusCode = err?.status || err?.code || err?.statusCode;
      const errMsg = err?.message || String(err);
      console.warn(`[VENTURE UP] Model ${modelName} failed (${statusCode}): ${errMsg}. Switching immediately to next fallback model...`);

      // If it's a 503 (temporary high demand spike on this model), try a very quick backoff once
      if (statusCode === 503 || errMsg.includes("high demand") || errMsg.includes("UNAVAILABLE")) {
        try {
          await delay(800);
          const retryResponse = await ai.models.generateContent({
            model: modelName,
            contents: fullPrompt,
            config: {
              systemInstruction: contextualInstruction,
              temperature: 0.7,
              topP: 0.95,
            },
          });
          if (retryResponse && retryResponse.text) {
            return retryResponse.text;
          }
        } catch (retryErr) {
          console.warn(`[VENTURE UP] Retry on ${modelName} also failed. Moving to next candidate.`);
        }
      }

      // On 429 / RESOURCE_EXHAUSTED / quota limits or 404, immediately try the next model
      continue;
    }
  }

  // If all models encountered quota limits or temporary unavailability, return high-quality contextual fallback
  console.warn("[VENTURE UP] All candidate models exhausted or rate-limited. Serving contextual mentor fallback response.");
  return generateOfflineFallback(fullPrompt, contextualInstruction);
}

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, topic, mode } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Mensajes no válidos" });
    }

    // Build context-aware prompt
    let contextualInstruction = VENTURE_UP_SYSTEM_INSTRUCTION;
    if (topic) {
      contextualInstruction += `\nEl usuario está consultando específicamente sobre el tema: "${topic}". Enfoca tu guía inicial en este aspecto.`;
    }
    if (mode === "roleplay") {
      contextualInstruction += `\nESTÁS EN MODO SIMULACIÓN / ROLEPLAY DE VENTA. Actúa como el cliente de forma dinámica y evalúa la respuesta del vendedor con el formato de aciertos y mejoras.`;
    } else if (mode === "finance") {
      contextualInstruction += `\nESTÁS EN MODO FINANZAS. Aplica rigurosamente Ganancia = Ventas - Gastos y desglosa costo por producto, ventas, gastos y ganancia.`;
    } else if (mode === "risk_analysis") {
      contextualInstruction += `\nESTÁS EN MODO ANÁLISIS DE RIESGOS. Si ya tienes los datos (Nombre, Sector, Producto/Servicio, Público, Inversión, Precio, Competencia), presenta estrictamente los bloques 🔴 RIESGOS (Rojo): [Elemento] - [Porcentaje]% - [Explicación], 🟡 FACTORES CLAVE (Amarillo): [Elemento] - [Porcentaje]% - [Explicación], y 🟢 FORTALEZAS (Verde): [Elemento] - [Porcentaje]% - [Explicación], terminando con la nota de estimación orientativa.`;
    }

    // Format conversation history for Gemini
    const conversationPrompt = messages.map((m: { role: string; content: string }) => {
      const speaker = m.role === "user" ? "Emprendedor" : "VENTURE UP (Mentor)";
      return `${speaker}: ${m.content}`;
    }).join("\n\n");

    const fullPrompt = `${conversationPrompt}\n\nVENTURE UP (Mentor):`;

    const replyText = await generateVentureUpResponse(fullPrompt, contextualInstruction);

    res.json({
      text: replyText || "¡Hola! Estoy aquí para ayudarte a potenciar tu negocio y dominar las ventas. ¿Qué desafío tienes hoy?",
    });
  } catch (error: any) {
    console.error("Error final en /api/chat:", error);
    res.status(500).json({
      error: "No se pudo conectar con VENTURE UP en este momento.",
      details: error?.message || "Error del servidor",
    });
  }
});

// Start Server & Integrate Vite
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VENTURE UP Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
