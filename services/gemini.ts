
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Always use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFiscalInconsistency = async (nfseData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise a seguinte Nota Fiscal de Serviço (NFS-e) para possíveis inconsistências fiscais ou indícios de sonegação de ISS: ${JSON.stringify(nfseData)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scoreRisco: { type: Type.NUMBER, description: "Pontuação de risco de 0 a 100" },
            inconsistencias: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de problemas encontrados"
            },
            recomendacaoFiscal: { type: Type.STRING }
          },
          required: ["scoreRisco", "inconsistencias", "recomendacaoFiscal"]
        }
      }
    });

    // Fix: Access the .text property directly (not as a method)
    const text = response.text;
    return text ? JSON.parse(text) : null;
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return null;
  }
};

export const suggestTaxRate = async (itemLc116: string, activityDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Com base no Item da Lista LC 116/03 "${itemLc116}" e na descrição da atividade "${activityDescription}", sugira a alíquota de ISS padrão (geralmente entre 2% e 5%) seguindo a legislação brasileira comum.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            aliquotaSugerida: { type: Type.NUMBER },
            justificativa: { type: Type.STRING }
          },
          required: ["aliquotaSugerida", "justificativa"]
        }
      }
    });
    // Fix: Access the .text property directly
    const text = response.text;
    return text ? JSON.parse(text) : { aliquotaSugerida: 5, justificativa: "Erro ao consultar IA. Utilizando teto padrão." };
  } catch (error) {
    console.error("Gemini suggestion failed:", error);
    return { aliquotaSugerida: 5, justificativa: "Erro ao consultar IA. Utilizando teto padrão." };
  }
};
