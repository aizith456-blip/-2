
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { PostPage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateOutline = async (topic: string): Promise<PostPage[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `请根据以下主题，为小红书创作一个具有爆款潜质的多图帖子大纲。要求如下：
1. 生成 5-7 页的内容。
2. 第一页必须是【封面】，后面是【内容】，最后一页是【总结】。
3. 风格需要符合小红书的高级感、实用性或情绪价值。
4. 每一页需要包含：标题、副标题（可选）、正文、以及专门给AI绘画模型使用的视觉描述词（visualPrompt）。
5. 视觉描述词应该是描述一个精美的插画或摄影场景，包含构图、光影、色彩等关键词。

主题: "${topic}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING, description: "封面, 内容, 或 总结" },
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            content: { type: Type.STRING },
            visualPrompt: { type: Type.STRING, description: "详细的英文或中文视觉描述，用于生成图片背景" }
          },
          required: ["type", "title", "content", "visualPrompt"]
        }
      }
    }
  });

  const rawData = JSON.parse(response.text || '[]');
  return rawData.map((item: any, index: number) => ({
    id: `page-${index}`,
    ...item
  }));
};

export const generatePageImage = async (page: PostPage): Promise<string | null> => {
  const prompt = `A highly aesthetic Xiaohongshu style post cover background. Theme: ${page.visualPrompt}. The composition should leave some space for text overlays. Vibrant colors, soft lighting, 4k quality, trendy social media aesthetic.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
