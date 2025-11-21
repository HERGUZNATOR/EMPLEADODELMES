import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Employee, WinnerSelection } from "../types";

// Initialize the client
// The API key is injected automatically into process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const evaluateEmployees = async (employees: Employee[]): Promise<WinnerSelection> => {
  if (employees.length === 0) {
    throw new Error("No hay empleados para evaluar.");
  }

  const prompt = `
    Actúa como un experto en Recursos Humanos y Liderazgo. 
    Analiza la siguiente lista de empleados y sus logros recientes para elegir al "Empleado del Mes".
    
    Evalúa a CADA empleado en tres categorías (0-100):
    1. Impacto (Resultados tangibles)
    2. Trabajo en Equipo (Colaboración y cultura)
    3. Innovación (Creatividad y mejora de procesos)

    Selecciona un ganador absoluto basándote en el rendimiento general.
    Proporciona un título honorífico creativo para el ganador (ej. "Maestro de la Eficiencia", "Héroe del Cliente").
    Justifica tu decisión con un párrafo persuasivo.

    Datos de empleados:
    ${JSON.stringify(employees.map(e => ({ id: e.id, name: e.name, role: e.role, achievements: e.achievements })))}
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      winnerId: { type: Type.STRING, description: "El ID del empleado ganador" },
      title: { type: Type.STRING, description: "Un título creativo y corto para el ganador" },
      reasoning: { type: Type.STRING, description: "Explicación detallada de por qué ganó" },
      scores: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            employeeId: { type: Type.STRING },
            impact: { type: Type.NUMBER },
            teamwork: { type: Type.NUMBER },
            innovation: { type: Type.NUMBER },
          },
          required: ["employeeId", "impact", "teamwork", "innovation"],
        },
      },
    },
    required: ["winnerId", "title", "reasoning", "scores"],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.4, // Low temperature for consistent scoring
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as WinnerSelection;
    } else {
      throw new Error("No se recibió texto de Gemini.");
    }
  } catch (error) {
    console.error("Error evaluando empleados:", error);
    throw error;
  }
};
