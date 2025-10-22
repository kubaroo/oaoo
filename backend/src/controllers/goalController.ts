import { Request, Response } from 'express';
import { goalService } from '../services/goalService';
import { aiService } from '../services/aiService';

export class GoalController {
  // 모든 목표 가져오기
  async getGoals(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const goals = await goalService.getUserGoals(userId);
      
      res.json({
        success: true,
        goals,
      });
    } catch (error) {
      console.error('목표 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '목표 조회 중 오류가 발생했습니다.',
      });
    }
  }

  // 목표 생성
  async createGoal(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const { title, description, targetDate, category, reminder, reminderTime } = req.body;

      const goal = await goalService.createGoal(userId, {
        title,
        description,
        targetDate: targetDate ? new Date(targetDate) : undefined,
        category,
        reminder,
        reminderTime,
      });
      
      res.json({
        success: true,
        goal,
      });
    } catch (error) {
      console.error('목표 생성 오류:', error);
      res.status(500).json({
        success: false,
        message: '목표 생성 중 오류가 발생했습니다.',
      });
    }
  }

  // 목표 수정
  async updateGoal(req: Request, res: Response) {
    try {
      const { userId, goalId } = req.params;
      const { title, description, targetDate, progress, category, isCompleted, reminder, reminderTime, notes } = req.body;

      const goal = await goalService.updateGoal(goalId, userId, {
        title,
        description,
        targetDate: targetDate ? new Date(targetDate) : undefined,
        progress,
        category,
        isCompleted,
        reminder,
        reminderTime,
        notes,
      });
      
      res.json({
        success: true,
        goal,
      });
    } catch (error) {
      console.error('목표 수정 오류:', error);
      res.status(500).json({
        success: false,
        message: '목표 수정 중 오류가 발생했습니다.',
      });
    }
  }

  // 목표 삭제
  async deleteGoal(req: Request, res: Response) {
    try {
      const { userId, goalId } = req.params;

      await goalService.deleteGoal(goalId, userId);
      
      res.json({
        success: true,
        message: '목표가 삭제되었습니다.',
      });
    } catch (error) {
      console.error('목표 삭제 오류:', error);
      res.status(500).json({
        success: false,
        message: '목표 삭제 중 오류가 발생했습니다.',
      });
    }
  }

  // 완료된 목표 가져오기
  async getCompletedGoals(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const goals = await goalService.getCompletedGoals(userId);
      
      res.json({
        success: true,
        goals,
      });
    } catch (error) {
      console.error('완료된 목표 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '완료된 목표 조회 중 오류가 발생했습니다.',
      });
    }
  }

  // 진행 중인 목표 가져오기
  async getActiveGoals(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const goals = await goalService.getActiveGoals(userId);
      
      res.json({
        success: true,
        goals,
      });
    } catch (error) {
      console.error('진행 중인 목표 조회 오류:', error);
      res.status(500).json({
        success: false,
        message: '진행 중인 목표 조회 중 오류가 발생했습니다.',
      });
    }
  }

  // AI 목표 분석
  async analyzeGoal(req: Request, res: Response) {
    try {
      const { userId, goalId } = req.params;
      
      const goal = await goalService.getGoalById(goalId, userId);
      
      if (!goal) {
        return res.status(404).json({
          success: false,
          message: '목표를 찾을 수 없습니다.',
        });
      }

      const analysis = await aiService.analyzeGoal({
        title: goal.title,
        description: goal.description || undefined,
        targetDate: goal.targetDate || undefined,
        startDate: goal.startDate,
        progress: goal.progress,
        category: goal.category || undefined,
      });
      
      res.json({
        success: true,
        analysis,
      });
    } catch (error) {
      console.error('AI 분석 오류:', error);
      res.status(500).json({
        success: false,
        message: 'AI 분석 중 오류가 발생했습니다.',
      });
    }
  }
}

export const goalController = new GoalController();

