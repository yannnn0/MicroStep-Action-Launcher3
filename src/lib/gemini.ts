import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ 没有找到 VITE_GEMINI_API_KEY，请检查 .env 文件！");
}

const ai = new GoogleGenAI({
  apiKey,
});

// 👉 封装一个生成文本的方法
export async function generateGeminiText(prompt: string) {
  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.0-flash", // 或 gemini-1.5-flash (都可)
      contents: prompt,
    });

    // 返回 AI 文本
    return res.text;
  } catch (err) {
    console.error("❌ Gemini 请求出错：", err);
    return "AI 出错了，请稍后再试";
  }
}
