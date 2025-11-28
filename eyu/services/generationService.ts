// EYU 生成服务（使用 Gemini API）
import { GoogleGenAI } from "@google/genai";
import type { Project, Asset, AudienceMember, GenerationConfig } from '../types';
import { SUPPORTED_LANGUAGES } from '../constants';

if (!process.env.API_KEY) {
  throw new Error("API_KEY 環境變數未設定");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const textModel = 'gemini-2.5-flash';

/**
 * 计算目标字数（基于分钟数和语言）
 */
export const calculateWordCount = (duration: number, languageCode: string): number => {
  const lang = SUPPORTED_LANGUAGES.find(l => l.code === languageCode);
  const wordsPerMinute = lang?.wordsPerMinute || 130;
  return duration * wordsPerMinute;
};

/**
 * 组装提示词
 */
const buildPrompt = (
  assets: Asset[],
  audience: AudienceMember,
  goal: string,
  language: string,
  wordCount: number
): string => {
  const assetContext = assets
    .map(a => a.content || a.name)
    .join('\n\n---\n\n');

  const audienceTags = Object.entries(audience.tags || {})
    .map(([key, value]) => `${key}: ${value}`)
    .join(', ');

  return `你是一位專業的行銷文案撰寫專家。請根據以下資訊，為單一客戶生成個性化的行銷文案。

## 專案素材與知識庫：
${assetContext}

## 目標客戶資訊：
- 姓名：${audience.name}
- 稱謂：${audience.title || '客戶'}
- 標籤特徵：${audienceTags || '無'}

## 行銷目的：
${goal}

## 要求：
1. 語言：${language}
2. 字數限制：約 ${wordCount} 字（${wordCount * 0.9} - ${wordCount * 1.1} 字之間）
3. 必須基於專案素材的內容，不得胡亂編造
4. 針對該客戶的個人特徵進行個性化調整
5. 語氣親切、專業，符合行銷目的

請直接生成文案內容，不要包含任何前言或說明。`;
};

/**
 * 生成单个客户的个性化文案
 */
export const generatePersonalizedContent = async (
  assets: Asset[],
  audience: AudienceMember,
  config: GenerationConfig
): Promise<string> => {
  const wordCount = calculateWordCount(config.duration || 3, config.language);
  const prompt = buildPrompt(assets, audience, config.goal || '', config.language, wordCount);

  try {
    const response = await ai.models.generateContent({
      model: textModel,
      contents: prompt,
      config: {
        temperature: config.temperature || 0.7,
        maxOutputTokens: Math.ceil(wordCount * 1.5), // 预留一些token空间
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error('生成文案失败:', error);
    throw new Error(`生成失败: ${error instanceof Error ? error.message : '未知错误'}`);
  }
};

/**
 * 批量生成（用于队列处理）
 */
export const generateBatch = async (
  assets: Asset[],
  audiences: AudienceMember[],
  config: GenerationConfig,
  onProgress?: (completed: number, total: number) => void
): Promise<AudienceMember[]> => {
  const results: AudienceMember[] = [];
  const total = audiences.length;

  for (let i = 0; i < audiences.length; i++) {
    const audience = audiences[i];
    try {
      const content = await generatePersonalizedContent(assets, audience, config);
      results.push({
        ...audience,
        generatedContent: content,
        generationStatus: 'completed' as const,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      results.push({
        ...audience,
        generationStatus: 'error' as const,
        errorMessage: error instanceof Error ? error.message : '生成失败',
      });
    }

    if (onProgress) {
      onProgress(i + 1, total);
    }

    // 避免API限流，添加小延迟
    if (i < audiences.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  return results;
};
