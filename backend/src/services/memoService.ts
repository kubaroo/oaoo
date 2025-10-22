import { prisma } from '../lib/prisma';

export class MemoService {
  // 폴더의 모든 메모 가져오기
  async getFolderMemos(folderId: string, userId: string) {
    return await prisma.memo.findMany({
      where: { folderId, userId },
      orderBy: [
        { isPinned: 'desc' },
        { updatedAt: 'desc' }
      ]
    });
  }

  // 사용자의 모든 메모 가져오기
  async getUserMemos(userId: string) {
    return await prisma.memo.findMany({
      where: { userId },
      include: {
        folder: true
      },
      orderBy: [
        { isPinned: 'desc' },
        { updatedAt: 'desc' }
      ]
    });
  }

  // 메모 생성
  async createMemo(userId: string, folderId: string, title: string, content: string) {
    return await prisma.memo.create({
      data: {
        userId,
        folderId,
        title,
        content
      }
    });
  }

  // 메모 수정
  async updateMemo(memoId: string, userId: string, data: { title?: string; content?: string; isPinned?: boolean }) {
    return await prisma.memo.update({
      where: { id: memoId, userId },
      data
    });
  }

  // 메모 삭제
  async deleteMemo(memoId: string, userId: string) {
    return await prisma.memo.delete({
      where: { id: memoId, userId }
    });
  }

  // 메모 검색
  async searchMemos(userId: string, query: string) {
    return await prisma.memo.findMany({
      where: {
        userId,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { content: { contains: query, mode: 'insensitive' } }
        ]
      },
      include: {
        folder: true
      },
      orderBy: { updatedAt: 'desc' }
    });
  }
}

export const memoService = new MemoService();

