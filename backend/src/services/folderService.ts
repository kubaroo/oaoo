import { prisma } from '../lib/prisma';

export class FolderService {
  // 사용자의 모든 폴더 가져오기 (삭제되지 않은 것만)
  async getUserFolders(userId: string) {
    return await prisma.folder.findMany({
      where: { 
        userId,
        isDeleted: false
      },
      include: {
        _count: {
          select: { 
            memos: {
              where: { isDeleted: false }
            }
          }
        }
      },
      orderBy: { order: 'asc' }
    });
  }

  // 휴지통 폴더 가져오기
  async getTrashFolders(userId: string) {
    return await prisma.folder.findMany({
      where: { 
        userId,
        isDeleted: true
      },
      include: {
        _count: {
          select: { memos: true }
        }
      },
      orderBy: { deletedAt: 'desc' }
    });
  }

  // 폴더 생성
  async createFolder(userId: string, name: string, icon?: string, type?: string) {
    const maxOrder = await prisma.folder.findFirst({
      where: { userId, isDeleted: false },
      orderBy: { order: 'desc' },
      select: { order: true }
    });

    return await prisma.folder.create({
      data: {
        userId,
        name,
        icon: icon || '📁',
        type: type || 'custom',
        order: (maxOrder?.order || 0) + 1
      }
    });
  }

  // 폴더 수정
  async updateFolder(folderId: string, userId: string, data: { name?: string; icon?: string; backgroundColor?: string | null; textColor?: string | null }) {
    // undefined 값 제거 (Prisma는 undefined를 허용하지 않음)
    const updateData: any = {};
    if (data.name !== undefined) updateData.name = data.name;
    if (data.icon !== undefined) updateData.icon = data.icon;
    if (data.backgroundColor !== undefined) updateData.backgroundColor = data.backgroundColor;
    if (data.textColor !== undefined) updateData.textColor = data.textColor;

    return await prisma.folder.update({
      where: { id: folderId, userId },
      data: updateData
    });
  }

  // 폴더를 휴지통으로 이동 (소프트 삭제)
  async moveToTrash(folderId: string, userId: string) {
    // 폴더와 그 안의 메모를 모두 휴지통으로 이동
    await prisma.memo.updateMany({
      where: { folderId, userId },
      data: {
        isDeleted: true,
        deletedAt: new Date()
      }
    });

    return await prisma.folder.update({
      where: { id: folderId, userId },
      data: {
        isDeleted: true,
        deletedAt: new Date()
      }
    });
  }

  // 폴더 복구
  async restoreFolder(folderId: string, userId: string) {
    // 폴더와 그 안의 메모를 모두 복구
    await prisma.memo.updateMany({
      where: { folderId, userId },
      data: {
        isDeleted: false,
        deletedAt: null
      }
    });

    return await prisma.folder.update({
      where: { id: folderId, userId },
      data: {
        isDeleted: false,
        deletedAt: null
      }
    });
  }

  // 폴더 영구 삭제
  async permanentlyDeleteFolder(folderId: string, userId: string) {
    return await prisma.folder.delete({
      where: { id: folderId, userId }
    });
  }

  // 10일 이상 지난 휴지통 항목 자동 삭제
  async cleanupOldTrash() {
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);

    // 10일 이상 지난 폴더 찾기
    const oldFolders = await prisma.folder.findMany({
      where: {
        isDeleted: true,
        deletedAt: {
          lt: tenDaysAgo
        }
      }
    });

    // 영구 삭제
    for (const folder of oldFolders) {
      await prisma.folder.delete({
        where: { id: folder.id }
      });
    }

    return oldFolders.length;
  }

  // 기본 폴더 생성 (회원가입 시)
  async createDefaultFolders(userId: string) {
    const defaultFolders = [
      { name: '모든 메모', icon: '📁', type: 'system', order: 0 },
      { name: '메모', icon: '📁', type: 'icloud', order: 1 },
      { name: '기술공부', icon: '📁', type: 'icloud', order: 2 },
      { name: '단어', icon: '📁', type: 'icloud', order: 3 },
      { name: '면접', icon: '📁', type: 'icloud', order: 4 },
      { name: '일기', icon: '📁', type: 'icloud', order: 5 },
      { name: '회사', icon: '📁', type: 'icloud', order: 6 },
      { name: '최근 삭제됨', icon: '🗑️', type: 'system', order: 7 },
    ];

    return await prisma.folder.createMany({
      data: defaultFolders.map(folder => ({
        ...folder,
        userId
      }))
    });
  }
}

export const folderService = new FolderService();

