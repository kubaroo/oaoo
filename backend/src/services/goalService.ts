import { prisma } from '../lib/prisma';

export class GoalService {
  // 사용자의 모든 목표 가져오기
  async getUserGoals(userId: string) {
    return await prisma.goal.findMany({
      where: { userId },
      orderBy: [
        { isCompleted: 'asc' }, // 미완료가 먼저
        { targetDate: 'asc' },  // 목표일이 가까운 순
      ],
    });
  }

  // 목표 생성
  async createGoal(userId: string, data: {
    title: string;
    description?: string;
    targetDate?: Date;
    category?: string;
    reminder?: boolean;
    reminderTime?: string;
  }) {
    return await prisma.goal.create({
      data: {
        userId,
        ...data,
      },
    });
  }

  // 목표 수정
  async updateGoal(goalId: string, userId: string, data: {
    title?: string;
    description?: string;
    targetDate?: Date;
    progress?: number;
    category?: string;
    isCompleted?: boolean;
    reminder?: boolean;
    reminderTime?: string;
    notes?: string;
  }) {
    return await prisma.goal.update({
      where: { id: goalId, userId },
      data,
    });
  }

  // 목표 삭제
  async deleteGoal(goalId: string, userId: string) {
    return await prisma.goal.delete({
      where: { id: goalId, userId },
    });
  }

  // 목표 상세 조회
  async getGoalById(goalId: string, userId: string) {
    return await prisma.goal.findUnique({
      where: { id: goalId, userId },
    });
  }

  // 완료된 목표만 가져오기
  async getCompletedGoals(userId: string) {
    return await prisma.goal.findMany({
      where: { userId, isCompleted: true },
      orderBy: { updatedAt: 'desc' },
    });
  }

  // 진행 중인 목표만 가져오기
  async getActiveGoals(userId: string) {
    return await prisma.goal.findMany({
      where: { userId, isCompleted: false },
      orderBy: { targetDate: 'asc' },
    });
  }
}

export const goalService = new GoalService();


