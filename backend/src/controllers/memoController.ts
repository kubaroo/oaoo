import { Request, Response } from 'express';
import { memoService } from '../services/memoService';

export class MemoController {
  // 폴더의 모든 메모 가져오기
  async getFolderMemos(req: Request, res: Response) {
    try {
      const { userId, folderId } = req.params;
      const memos = await memoService.getFolderMemos(folderId, userId);
      
      res.json({
        success: true,
        memos
      });
    } catch (error) {
      console.error('메모 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '메모 조회 중 오류가 발생했습니다.'
      });
    }
  }

  // 사용자의 모든 메모 가져오기
  async getUserMemos(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const memos = await memoService.getUserMemos(userId);
      
      res.json({
        success: true,
        memos
      });
    } catch (error) {
      console.error('메모 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '메모 조회 중 오류가 발생했습니다.'
      });
    }
  }

  // 메모 생성
  async createMemo(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const { folderId, title, content } = req.body;

      if (!folderId || !title) {
        return res.status(400).json({
          success: false,
          message: '폴더 ID와 제목은 필수입니다.'
        });
      }

      const memo = await memoService.createMemo(userId, folderId, title, content || '');
      
      res.json({
        success: true,
        memo
      });
    } catch (error) {
      console.error('메모 생성 오류:', error);
      res.status(500).json({
        success: false,
        message: '메모 생성 중 오류가 발생했습니다.'
      });
    }
  }

  // 메모 수정
  async updateMemo(req: Request, res: Response) {
    try {
      const { userId, memoId } = req.params;
      const { title, content, isPinned } = req.body;

      const memo = await memoService.updateMemo(memoId, userId, { title, content, isPinned });
      
      res.json({
        success: true,
        memo
      });
    } catch (error) {
      console.error('메모 수정 오류:', error);
      res.status(500).json({
        success: false,
        message: '메모 수정 중 오류가 발생했습니다.'
      });
    }
  }

  // 메모 삭제
  async deleteMemo(req: Request, res: Response) {
    try {
      const { userId, memoId } = req.params;

      await memoService.deleteMemo(memoId, userId);
      
      res.json({
        success: true,
        message: '메모가 삭제되었습니다.'
      });
    } catch (error) {
      console.error('메모 삭제 오류:', error);
      res.status(500).json({
        success: false,
        message: '메모 삭제 중 오류가 발생했습니다.'
      });
    }
  }

  // 메모 검색
  async searchMemos(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const { query } = req.query;

      if (!query || typeof query !== 'string') {
        return res.status(400).json({
          success: false,
          message: '검색어를 입력해주세요.'
        });
      }

      const memos = await memoService.searchMemos(userId, query);
      
      res.json({
        success: true,
        memos
      });
    } catch (error) {
      console.error('메모 검색 오류:', error);
      res.status(500).json({
        success: false,
        message: '메모 검색 중 오류가 발생했습니다.'
      });
    }
  }
}

export const memoController = new MemoController();

