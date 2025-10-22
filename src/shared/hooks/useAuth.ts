import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthState, LoginFormData, SignupFormData } from '../types';
import { apiClient } from '../services/api';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: false,
    user: null,
    isLoading: true,
  });

  // Storage 함수들
  const saveUserData = async (user: User) => {
    try {
      await AsyncStorage.setItem('user_data', JSON.stringify(user));
    } catch (error) {
      console.error('사용자 데이터 저장 실패:', error);
    }
  };

  const loadUserData = async (): Promise<User | null> => {
    try {
      const userData = await AsyncStorage.getItem('user_data');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('사용자 데이터 로드 실패:', error);
      return null;
    }
  };

  const removeUserData = async () => {
    try {
      await AsyncStorage.removeItem('user_data');
    } catch (error) {
      console.error('사용자 데이터 삭제 실패:', error);
    }
  };

  // アプリ起動時に保存されたユーザーデータを読み込み
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      // 저장된 토큰이 있는지 확인
      const token = await apiClient.getToken();
      console.log('저장된 토큰:', token);
      if (token) {
        // 토큰이 있으면 사용자 데이터 로드
        const user = await loadUserData();
        console.log('로드된 사용자 데이터:', user);
        if (user) {
          setAuthState({
            isLoggedIn: true,
            user,
            isLoading: false,
          });
          return;
        }
      }

      // 토큰이 없거나 사용자 데이터가 없으면 로그아웃 상태
      console.log('토큰 또는 사용자 데이터 없음, 로그아웃 상태로 설정');
      setAuthState({
        isLoggedIn: false,
        user: null,
        isLoading: false,
      });
    } catch (error) {
      console.log('認証初期化エラー:', error);
      setAuthState({
        isLoggedIn: false,
        user: null,
        isLoading: false,
      });
    }
  };

  const login = async (formData: LoginFormData): Promise<boolean> => {
    try {
      // 서버 API로 로그인 요청
      const response = await apiClient.login({
        email: formData.email.trim(),
        password: formData.password || '', // 비밀번호 필드가 있다면 사용
      });

      if (response.success && response.user) {
        const user: User = {
          id: response.user.id,
          username: response.user.username || formData.username.trim(),
          email: response.user.email || formData.email.trim(),
          loginDate: new Date().toISOString(),
        };

        // 사용자 데이터 저장
        await saveUserData(user);

        setAuthState({
          isLoggedIn: true,
          user,
          isLoading: false,
        });

        Alert.alert('成功', 'ログインしました！');
        return true;
      } else {
        Alert.alert('エラー', response.message || 'ログインに失敗しました');
        return false;
      }
    } catch (error) {
      console.log('ログインエラー:', error);
      Alert.alert('エラー', 'ログインに失敗しました');
      return false;
    }
  };

  const signup = async (formData: SignupFormData): Promise<boolean> => {
    try {
      // バリデーション
      if (
        !formData.username.trim() ||
        !formData.email.trim() ||
        !formData.password.trim() ||
        !formData.confirmPassword.trim()
      ) {
        Alert.alert('エラー', 'すべてのフィールドを入力してください');
        return false;
      }

      if (formData.password !== formData.confirmPassword) {
        Alert.alert('エラー', 'パスワードが一致しません');
        return false;
      }

      if (formData.password.length < 6) {
        Alert.alert('エラー', 'パスワードは6文字以上で入力してください');
        return false;
      }

      // 서버 API로 회원가입 요청
      const response = await apiClient.signup({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password.trim(),
      });

      if (response.success && response.user) {
        const user: User = {
          id: response.user.id,
          username: formData.username.trim(),
          email: formData.email.trim(),
          signupDate: new Date().toISOString(),
        };

        // 사용자 데이터 저장
        await saveUserData(user);

        setAuthState({
          isLoggedIn: true,
          user,
          isLoading: false,
        });

        Alert.alert('成功', 'アカウントが作成されました！');
        return true;
      } else {
        Alert.alert(
          'エラー',
          response.message || 'アカウント作成に失敗しました'
        );
        return false;
      }
    } catch (error) {
      console.log('サインアップエラー:', error);
      Alert.alert('エラー', 'アカウント作成に失敗しました');
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // 서버에서 로그아웃 처리
      await apiClient.logout();

      // 로컬 데이터 삭제
      await removeUserData();

      setAuthState({
        isLoggedIn: false,
        user: null,
        isLoading: false,
      });

      Alert.alert('成功', 'ログアウトしました');
    } catch (error) {
      console.log('ログアウトエラー:', error);
      Alert.alert('エラー', 'ログアウトに失敗しました');
    }
  };

  return {
    ...authState,
    login,
    signup,
    logout,
  };
};
