import { Request, Response } from 'express';
import { EventService } from '../services/eventService';

export class EventController {
  // 일정 목록 조회
  static async getEvents(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const { startDate, endDate } = req.query;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'userId가 필요합니다.',
        });
      }

      const start = startDate ? new Date(startDate as string) : undefined;
      const end = endDate ? new Date(endDate as string) : undefined;

      const result = await EventService.getEvents(userId, start, end);
      return res.json(result);
    } catch (error) {
      console.error('Get events error:', error);
      return res.status(500).json({
        success: false,
        message: '일정 조회 중 오류가 발생했습니다.',
      });
    }
  }

  // 일정 생성
  static async createEvent(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const eventData = req.body;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'userId가 필요합니다.',
        });
      }

      const result = await EventService.createEvent(userId, eventData);
      return res.json(result);
    } catch (error) {
      console.error('Create event error:', error);
      return res.status(500).json({
        success: false,
        message: '일정 생성 중 오류가 발생했습니다.',
      });
    }
  }

  // 일정 수정
  static async updateEvent(req: Request, res: Response) {
    try {
      const { userId, id } = req.params;
      const eventData = req.body;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'userId가 필요합니다.',
        });
      }

      const result = await EventService.updateEvent(id, userId, eventData);
      return res.json(result);
    } catch (error) {
      console.error('Update event error:', error);
      return res.status(500).json({
        success: false,
        message: '일정 수정 중 오류가 발생했습니다.',
      });
    }
  }

  // 일정 삭제
  static async deleteEvent(req: Request, res: Response) {
    try {
      const { userId, id } = req.params;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'userId가 필요합니다.',
        });
      }

      const result = await EventService.deleteEvent(id, userId);
      return res.json(result);
    } catch (error) {
      console.error('Delete event error:', error);
      return res.status(500).json({
        success: false,
        message: '일정 삭제 중 오류가 발생했습니다.',
      });
    }
  }

  // 특정 일정 조회
  static async getEventById(req: Request, res: Response) {
    try {
      const { userId, id } = req.params;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'userId가 필요합니다.',
        });
      }

      const result = await EventService.getEventById(id, userId);
      return res.json(result);
    } catch (error) {
      console.error('Get event error:', error);
      return res.status(500).json({
        success: false,
        message: '일정 조회 중 오류가 발생했습니다.',
      });
    }
  }
}

