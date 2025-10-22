import { prisma } from '../lib/prisma';

export interface CustomSettings {
  gridOrder: string[];
  theme: {
    background: string;
    primary: string;
    text: string;
  };
  typography: {
    fontSize: number;
    fontFamily: string;
    fontWeight: string;
  };
  background: {
    type: 'color' | 'gradient' | 'image';
    value: string;
    opacity: number;
  };
  itemColors?: { [key: string]: string };
  itemTextColors?: { [key: string]: string };
  itemNames?: { [key: string]: string };
  itemPositions?: { [key: string]: { x: number; y: number } };
  isDarkMode?: boolean;
}

export class CustomSettingsService {
  // 사용자 커스텀 설정 조회
  static async getUserSettings(userId: string) {
    try {
      const settings = await prisma.userCustomSettings.findUnique({
        where: { userId },
      });

      if (!settings) {
        // 기본 설정 생성
        const defaultSettings = await this.createDefaultSettings(userId);
        return {
          success: true,
          settings: defaultSettings,
        };
      }

      return {
        success: true,
        settings: {
          id: settings.id,
          userId: settings.userId,
          gridOrder: settings.gridOrder as string[],
          theme: settings.theme as CustomSettings['theme'],
          typography: settings.typography as CustomSettings['typography'],
          background: settings.background as CustomSettings['background'],
          itemColors: settings.itemColors as any,
          itemTextColors: (settings as any).itemTextColors as any,
          itemNames: (settings as any).itemNames as any,
          itemPositions: settings.itemPositions as any,
          isDarkMode: settings.isDarkMode as boolean,
          updatedAt: settings.updatedAt,
        },
      };
    } catch (error) {
      console.error('설정 조회 오류:', error);
      return {
        success: false,
        message: '설정 조회 중 오류가 발생했습니다.',
      };
    }
  }

  // 기본 설정 생성
  static async createDefaultSettings(userId: string, isDarkMode: boolean = false) {
    try {
      const defaultSettings = await prisma.userCustomSettings.create({
        data: {
          userId,
          gridOrder: ['memo', 'calendar', 'household', 'empty'],
          theme: isDarkMode ? {
            background: '#1a1a1a',
            primary: '#FFE55C', // 노란색에 가까운 금색
            text: '#FFFFFF', // 흰색
          } : {
            background: '#f5f5f5',
            primary: '#2196F3',
            text: '#333333',
          },
          typography: {
            fontSize: 16,
            fontFamily: 'system',
            fontWeight: 'normal',
          },
          background: {
            type: 'color',
            value: isDarkMode ? '#1a1a1a' : '#f5f5f5',
            opacity: 1,
          },
          itemColors: isDarkMode ? {
            memo: '#FFE55C', // 노란색에 가까운 금색
            calendar: '#FFE55C', // 노란색에 가까운 금색
            household: '#FFE55C', // 노란색에 가까운 금색
            empty: '#FFE55C', // 노란색에 가까운 금색
          } : {
            memo: '#2196F3', // 파란색
            calendar: '#4CAF50', // 초록색
            household: '#FF9800', // 주황색
            empty: '#E0E0E0', // 연한 회색
          },
          itemTextColors: isDarkMode ? {
            memo: '#FFFFFF', // 흰색
            calendar: '#FFFFFF', // 흰색
            household: '#FFFFFF', // 흰색
            empty: '#FFFFFF', // 흰색
          } : {
            memo: '#333333', // 어두운 회색
            calendar: '#333333', // 어두운 회색
            household: '#333333', // 어두운 회색
            empty: '#333333', // 어두운 회색
          },
          itemPositions: {},
          isDarkMode,
        } as any,
      });

      return defaultSettings;
    } catch (error) {
      console.error('기본 설정 생성 오류:', error);
      throw error;
    }
  }

  // 커스텀 설정 업데이트
  static async updateUserSettings(
    userId: string,
    newSettings: Partial<CustomSettings>
  ) {
    try {
      // 기존 설정 확인
      let existingSettings = await prisma.userCustomSettings.findUnique({
        where: { userId },
      });

      // 설정이 없으면 생성
      if (!existingSettings) {
        existingSettings = await this.createDefaultSettings(userId);
      }

      // 설정 업데이트
      const updatedSettings = await prisma.userCustomSettings.update({
        where: { userId },
        data: {
          ...(newSettings.gridOrder && { gridOrder: newSettings.gridOrder }),
          ...(newSettings.theme && { theme: newSettings.theme }),
          ...(newSettings.typography && { typography: newSettings.typography }),
          ...(newSettings.background && { background: newSettings.background }),
          ...(newSettings.itemColors && { itemColors: newSettings.itemColors }),
          ...(newSettings.itemTextColors && { itemTextColors: newSettings.itemTextColors }),
          ...(newSettings.itemNames && { itemNames: newSettings.itemNames }),
          ...(newSettings.itemPositions && {
            itemPositions: newSettings.itemPositions,
          }),
          ...(newSettings.isDarkMode !== undefined && {
            isDarkMode: newSettings.isDarkMode,
          }),
        },
      });

      return {
        success: true,
        message: '설정이 업데이트되었습니다.',
        settings: updatedSettings,
      };
    } catch (error) {
      console.error('설정 업데이트 오류:', error);
      return {
        success: false,
        message: '설정 업데이트 중 오류가 발생했습니다.',
      };
    }
  }

  // 다크모드 토글
  static async toggleDarkMode(userId: string) {
    try {
      // 기존 설정 확인
      let existingSettings = await prisma.userCustomSettings.findUnique({
        where: { userId },
      });

      // 설정이 없으면 다크모드로 생성
      if (!existingSettings) {
        const defaultSettings = await this.createDefaultSettings(userId, true);
        return {
          success: true,
          message: '다크모드가 활성화되었습니다.',
          settings: defaultSettings,
        };
      }

      const newDarkMode = !existingSettings.isDarkMode;
      
      // 다크모드 상태에 따른 테마 설정
      const themeSettings = newDarkMode ? {
        background: '#1a1a1a',
        primary: '#FFE55C', // 노란색에 가까운 금색
        text: '#FFFFFF', // 흰색
      } : {
        background: '#f5f5f5',
        primary: '#2196F3',
        text: '#333333',
      };

      // 다크모드 상태에 따른 아이템 색상 설정
      const itemColors = newDarkMode ? {
        memo: '#FFE55C', // 노란색에 가까운 금색
        calendar: '#FFE55C', // 노란색에 가까운 금색
        household: '#FFE55C', // 노란색에 가까운 금색
        empty: '#FFE55C', // 노란색에 가까운 금색
      } : {
        memo: '#2196F3', // 파란색
        calendar: '#4CAF50', // 초록색
        household: '#FF9800', // 주황색
        empty: '#E0E0E0', // 연한 회색
      };

      // 다크모드 상태에 따른 아이템 텍스트 색상 설정
      const itemTextColors = newDarkMode ? {
        memo: '#FFFFFF', // 흰색
        calendar: '#FFFFFF', // 흰색
        household: '#FFFFFF', // 흰색
        empty: '#FFFFFF', // 흰색
      } : {
        memo: '#333333', // 어두운 회색
        calendar: '#333333', // 어두운 회색
        household: '#333333', // 어두운 회색
        empty: '#333333', // 어두운 회색
      };

      const updatedSettings = await prisma.userCustomSettings.update({
        where: { userId },
        data: {
          isDarkMode: newDarkMode,
          theme: themeSettings,
          background: {
            type: 'color',
            value: newDarkMode ? '#1a1a1a' : '#f5f5f5',
            opacity: 1,
          },
          itemColors: itemColors,
          itemTextColors: itemTextColors,
        } as any,
      });

      return {
        success: true,
        message: newDarkMode ? '다크모드가 활성화되었습니다.' : '라이트모드가 활성화되었습니다.',
        settings: updatedSettings,
      };
    } catch (error) {
      console.error('다크모드 토글 오류:', error);
      return {
        success: false,
        message: '다크모드 토글 중 오류가 발생했습니다.',
      };
    }
  }

  // 설정 초기화
  static async resetUserSettings(userId: string) {
    try {
      await prisma.userCustomSettings.delete({
        where: { userId },
      });

      const defaultSettings = await this.createDefaultSettings(userId);

      return {
        success: true,
        message: '설정이 초기화되었습니다.',
        settings: defaultSettings,
      };
    } catch (error) {
      console.error('설정 초기화 오류:', error);
      return {
        success: false,
        message: '설정 초기화 중 오류가 발생했습니다.',
      };
    }
  }
}
