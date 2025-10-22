import { Request, Response } from 'express';
import { folderService } from '../services/folderService';

export class FolderController {
  // 사용자의 모든 폴더 가져오기
  async getFolders(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const folders = await folderService.getUserFolders(userId);
      
      res.json({
        success: true,
        folders
      });
    } catch (error) {
      console.error('폴더 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '폴더 조회 중 오류가 발생했습니다.'
      });
    }
  }

  // 폴더 생성
  async createFolder(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const { name, icon, type } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: '폴더 이름은 필수입니다.'
        });
      }

      const folder = await folderService.createFolder(userId, name, icon, type);
      
      res.json({
        success: true,
        folder
      });
    } catch (error) {
      console.error('폴더 생성 오류:', error);
      res.status(500).json({
        success: false,
        message: '폴더 생성 중 오류가 발생했습니다.'
      });
    }
  }

  // 폴더 수정
  async updateFolder(req: Request, res: Response) {
    try {
      const { userId, folderId } = req.params;
      const { name, icon, backgroundColor, textColor } = req.body;

      console.log('🎨 백엔드 - 폴더 수정 요청:', {
        userId,
        folderId,
        body: req.body
      });

      const updateData: any = {};
      if (name !== undefined) updateData.name = name;
      if (icon !== undefined) updateData.icon = icon;
      if (backgroundColor !== undefined) updateData.backgroundColor = backgroundColor;
      if (textColor !== undefined) updateData.textColor = textColor;

      const folder = await folderService.updateFolder(folderId, userId, updateData);
      
      console.log('🎨 백엔드 - 폴더 수정 완료:', folder);
      
      res.json({
        success: true,
        folder
      });
    } catch (error) {
      console.error('폴더 수정 오류:', error);
      res.status(500).json({
        success: false,
        message: '폴더 수정 중 오류가 발생했습니다.'
      });
    }
  }

  // 휴지통 폴더 가져오기
  async getTrashFolders(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const folders = await folderService.getTrashFolders(userId);
      
      res.json({
        success: true,
        folders
      });
    } catch (error) {
      console.error('휴지통 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '휴지통 조회 중 오류가 발생했습니다.'
      });
    }
  }

  // 폴더를 휴지통으로 이동
  async moveToTrash(req: Request, res: Response) {
    try {
      const { userId, folderId } = req.params;

      await folderService.moveToTrash(folderId, userId);
      
      res.json({
        success: true,
        message: '폴더가 휴지통으로 이동되었습니다.'
      });
    } catch (error) {
      console.error('폴더 삭제 오류:', error);
      res.status(500).json({
        success: false,
        message: '폴더 삭제 중 오류가 발생했습니다.'
      });
    }
  }

  // 폴더 복구
  async restoreFolder(req: Request, res: Response) {
    try {
      const { userId, folderId } = req.params;

      await folderService.restoreFolder(folderId, userId);
      
      res.json({
        success: true,
        message: '폴더가 복구되었습니다.'
      });
    } catch (error) {
      console.error('폴더 복구 오류:', error);
      res.status(500).json({
        success: false,
        message: '폴더 복구 중 오류가 발생했습니다.'
      });
    }
  }

  // 폴더 영구 삭제
  async permanentlyDeleteFolder(req: Request, res: Response) {
    try {
      const { userId, folderId } = req.params;

      await folderService.permanentlyDeleteFolder(folderId, userId);
      
      res.json({
        success: true,
        message: '폴더가 영구 삭제되었습니다.'
      });
    } catch (error) {
      console.error('폴더 영구 삭제 오류:', error);
      res.status(500).json({
        success: false,
        message: '폴더 영구 삭제 중 오류가 발생했습니다.'
      });
    }
  }
}

export const folderController = new FolderController();

