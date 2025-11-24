import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { Language } from "../types";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY ?? '';
const ai = new GoogleGenAI({ apiKey });

export const generateFearNames = async (fearDescription: string, language: Language): Promise<string[]> => {
  if (!apiKey) return language === 'zh' ? ["爱抱怨的猫", "小丑", "滑稽鬼"] : ["Grumpy Cat", "The Clown", "Silly Ghost"];

  const langInstruction = language === 'zh' ? "Output the names in Chinese." : "Output the names in English.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `The user is paralyzed by fear of failure regarding: "${fearDescription}". 
      Generate 3 funny, non-threatening, or ridiculous names for this fear personified. 
      The goal is cognitive defusion (making the fear seem smaller/silly).
      ${langInstruction}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    
    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
    return language === 'zh' ? ["完美主义怪兽", "惊慌队长", "噪音制造者"] : ["The Perfectionist Gremlin", "Captain Panic", "The Noise"];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'zh' ? ["影子", "担忧先生", "烦人的收音机"] : ["The Shadow", "Mr. Worry", "The Annoying Radio"];
  }
};

export const breakDownTask = async (bigTask: string, language: Language): Promise<string[]> => {
  const fallback = language === 'zh' ? [`打开完成 "${bigTask}" 所需的工具`] : [`Open the tools needed for ${bigTask}`];
  
  if (!apiKey) return fallback;

  const langInstruction = language === 'zh' ? "Output the step in Chinese." : "Output the step in English.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `The user wants to "${bigTask}" but is procrastinating. 
      Identify the SINGLE absolute first "micro-step" to get started.
      It must take less than 2 minutes and be impossible to fail.
      ${langInstruction}
      Return ONLY a JSON array containing this one string.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
    return language === 'zh' ? ["坐下来打开应用"] : ["Sit down and open the app"];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'zh' ? ["舒服地坐好"] : ["Sit down comfortably"];
  }
};

export interface NextStepResult {
  nextStep: string;
  isTaskComplete: boolean;
}

export const getNextStep = async (bigTask: string, completedTasks: string[], language: Language): Promise<NextStepResult> => {
  if (!apiKey) return { 
    nextStep: language === 'zh' ? "继续工作2分钟" : "Continue working for 2 more minutes", 
    isTaskComplete: false 
  };

  const langInstruction = language === 'zh' ? "Ensure the 'nextStep' is in Chinese." : "Ensure the 'nextStep' is in English.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `The user is working on: "${bigTask}".
      They have just completed these micro-steps: ${JSON.stringify(completedTasks)}.
      
      Analyze if the user has likely completed the main essence of "${bigTask}".
      
      If YES (Task Complete):
      - Set "isTaskComplete" to true.
      - Set "nextStep" to a congratulatory message or final polish.
      
      If NO (Task Incomplete):
      - Set "isTaskComplete" to false.
      - Generate the SINGLE logical NEXT 2-minute micro-step in "nextStep".

      ${langInstruction}
      Return JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nextStep: { type: Type.STRING },
            isTaskComplete: { type: Type.BOOLEAN }
          }
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
    return { 
      nextStep: language === 'zh' ? "继续下一部分" : "Continue to the next part", 
      isTaskComplete: false 
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      nextStep: language === 'zh' ? "做下一件小事" : "Do the next small thing", 
      isTaskComplete: false 
    };
  }
};