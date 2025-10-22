export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  loginDate?: string;
  signupDate?: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  isLoading: boolean;
}

export interface LoginFormData {
  username: string;
  email: string;
  password?: string;
}

export interface SignupFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// 커스터마이징 관련 타입
export interface CustomTheme {
  background: string;
  primary: string;
  text: string;
}

export interface CustomTypography {
  fontSize: number;
  fontFamily: string;
  fontWeight: string;
}

export interface CustomBackground {
  type: 'color' | 'gradient' | 'image';
  value: string;
  opacity: number;
}

export interface CustomSettings {
  id?: string;
  userId?: string;
  gridOrder: string[];
  theme: CustomTheme;
  typography: CustomTypography;
  background: CustomBackground;
  itemColors?: { [key: string]: string };
  itemTextColors?: { [key: string]: string };
  itemNames?: { [key: string]: string };
  itemPositions?: { [key: string]: { x: number; y: number } };
  itemCustomization?: {
    [key: string]: {
      color?: string;
      textColor?: string;
      size?: number;
      fontSize?: number;
    };
  };
  isDarkMode?: boolean; // 다크모드 설정 추가
  updatedAt?: string;
}

export interface GridItem {
  id: string;
  title: string;
  icon: string;
  color: string;
  screen?: string;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  targetDate?: string;
  startDate: string;
  progress: number;
  category?: string;
  isCompleted: boolean;
  reminder: boolean;
  reminderTime?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
