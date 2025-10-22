import { GoogleGenerativeAI } from '@google/generative-ai';

// Google Gemini API 초기화
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export class AIService {
  // 목표 분석 및 조언
  async analyzeGoal(goal: {
    title: string;
    description?: string;
    targetDate?: Date;
    startDate: Date;
    progress: number;
    category?: string;
  }): Promise<string> {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

      // 경과 일수 계산
      const today = new Date();
      const elapsed = Math.floor(
        (today.getTime() - new Date(goal.startDate).getTime()) / (1000 * 60 * 60 * 24)
      );

      // 남은 일수 계산
      let remaining = 0;
      if (goal.targetDate) {
        remaining = Math.floor(
          (new Date(goal.targetDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );
      }

      const prompt = `
あなたは目標達成をサポートするAIコーチです。以下の目標を分析して、具体的なアドバイスを日本語で提供してください。

【目標情報】
- タイトル: ${goal.title}
- 内容: ${goal.description || 'なし'}
- カテゴリー: ${goal.category || 'なし'}
- 開始日: ${goal.startDate.toISOString().split('T')[0]}
- 目標日: ${goal.targetDate ? new Date(goal.targetDate).toISOString().split('T')[0] : '未設定'}
- 経過日数: ${elapsed}日
- 残り日数: ${goal.targetDate ? remaining + '日' : '未設定'}
- 現在の進捗率: ${goal.progress}%

【分析してほしいこと】
1. 現在の進捗状況の評価（順調か遅れているか）
2. 目標達成のための具体的なアドバイス（3つ程度）
3. 励ましのメッセージ

簡潔に、前向きな言葉で回答してください（300文字以内）。
`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('AI 분석 오류:', error);
      
      // API 키가 없거나 오류 시 기본 메시지
      if (!process.env.GEMINI_API_KEY) {
        return `🤖 AI分析機能を使用するには、GEMINI_API_KEYを設定してください。\n\nhttps://makersuite.google.com/app/apikey で無料APIキーを取得できます。`;
      }
      
      return `現在の進捗: ${goal.progress}%\n\n目標達成に向けて頑張ってください！継続が大切です。`;
    }
  }
}

export const aiService = new AIService();

