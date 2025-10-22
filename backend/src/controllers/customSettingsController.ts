import { Request, Response } from 'express';
import { CustomSettingsService } from '../services/customSettingsService';

export class CustomSettingsController {
  // 사용자 설정 조회
  static async getSettings(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      console.log('설정 조회 요청:', userId);

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: '사용자 ID가 필요합니다.',
        });
      }

      const result = await CustomSettingsService.getUserSettings(userId);
      console.log('설정 조회 결과:', result);

      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      console.error('설정 조회 컨트롤러 오류:', error);
      res.status(500).json({
        success: false,
        message: '서버 오류가 발생했습니다.',
      });
    }
  }

  // 사용자 설정 업데이트
  static async updateSettings(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const newSettings = req.body;
      console.log('설정 업데이트 요청:', userId, newSettings);

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: '사용자 ID가 필요합니다.',
        });
      }

      // 입력 검증
      if (!newSettings || Object.keys(newSettings).length === 0) {
        return res.status(400).json({
          success: false,
          message: '업데이트할 설정 정보가 필요합니다.',
        });
      }

      const result = await CustomSettingsService.updateUserSettings(
        userId,
        newSettings
      );
      console.log('설정 업데이트 결과:', result);

      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      console.error('설정 업데이트 컨트롤러 오류:', error);
      res.status(500).json({
        success: false,
        message: '서버 오류가 발생했습니다.',
      });
    }
  }

  // 다크모드 토글
  static async toggleDarkMode(req: Request, res: Response) {
    try {
      const { userId } = req.params;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: '사용자 ID가 필요합니다.',
        });
      }

      const result = await CustomSettingsService.toggleDarkMode(userId);

      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      console.error('다크모드 토글 컨트롤러 오류:', error);
      res.status(500).json({
        success: false,
        message: '서버 오류가 발생했습니다.',
      });
    }
  }

  // 사용자 설정 초기화
  static async resetSettings(req: Request, res: Response) {
    try {
      const { userId } = req.params;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: '사용자 ID가 필요합니다.',
        });
      }

      const result = await CustomSettingsService.resetUserSettings(userId);

      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      console.error('설정 초기화 컨트롤러 오류:', error);
      res.status(500).json({
        success: false,
        message: '서버 오류가 발생했습니다.',
      });
    }
  }
}
