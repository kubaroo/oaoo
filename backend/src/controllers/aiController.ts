import { Request, Response } from 'express';
import { aiService } from '../services/aiService';

export class AiController {
  // AI 채팅
  async chat(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const { message, history } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'メッセージが必要です。',
        });
      }

      console.log('AI 채팅 요청:', { userId, message, historyLength: history?.length || 0 });

      const aiResponse = await aiService.chat(message, history || []);
      
      res.json({
        success: true,
        message: aiResponse,
      });
    } catch (error) {
      console.error('AI 채팅 오류:', error);
      res.status(500).json({
        success: false,
        message: 'AIチャット中にエラーが発生しました。',
      });
    }
  }
}

export const aiController = new AiController();

