// iPhone 메모장 스타일 다크모드 테마
export const DARK_THEME = {
  // 배경색
  background: '#000000', // 순수한 검정
  cardBackground: '#1C1C1E', // 다크 그레이 (iOS 스타일)

  // 텍스트
  primaryText: '#FFD700', // 금색 (주요 텍스트)
  secondaryText: '#FFFFFF', // 흰색 (일반 텍스트)
  subtleText: '#8E8E93', // 회색 (보조 텍스트)

  // 액센트
  accent: '#FFD700', // 금색 액센트
  accentSecondary: '#FFA500', // 오렌지 골드

  // 버튼 및 인터랙티브 요소
  buttonBackground: '#FFD700',
  buttonText: '#000000',

  // 경계선
  border: '#2C2C2E',
  separator: '#38383A',

  // 그리드 아이템 (다크모드)
  gridItems: {
    memo: '#FFD700', // 금색 메모
    calendar: '#B8860B', // 다크 골드
    household: '#DAA520', // 골든로드
    empty: '#2C2C2E', // 다크 그레이
  },
};

export const LIGHT_THEME = {
  // 기존 라이트 테마 (기본값)
  background: '#F5F5F5',
  cardBackground: '#FFFFFF',

  primaryText: '#333333',
  secondaryText: '#666666',
  subtleText: '#999999',

  accent: '#2196F3',
  accentSecondary: '#1976D2',

  buttonBackground: '#2196F3',
  buttonText: '#FFFFFF',

  border: '#E0E0E0',
  separator: '#F0F0F0',

  gridItems: {
    memo: '#FF9800',
    calendar: '#4CAF50',
    household: '#9C27B0',
    empty: '#757575',
  },
};

// 테마 헬퍼 함수
export const getTheme = (isDarkMode: boolean) => {
  return isDarkMode ? DARK_THEME : LIGHT_THEME;
};
