import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Switch,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MainGrid } from './src/features/main/components/MainGrid';
import { useAuth } from './src/shared/hooks/useAuth';
import MemoScreen from './src/features/memo/screens/MemoScreen';
import GoalScreen from './src/features/goal/screens/GoalScreen';
import CalendarScreen from './src/features/calendar/screens/CalendarScreen';
import AiChatScreen from './src/features/ai-chat/screens/AiChatScreen';
import DiaryScreen from './src/features/diary/screens/DiaryScreen';
import DiaryWriteScreen from './src/features/diary/screens/DiaryWriteScreen';
import { CustomSettings } from './src/shared/types';
import { apiClient } from './src/shared/services/api';

interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export default function App() {
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showMemoScreen, setShowMemoScreen] = useState(false);
  const [showGoalScreen, setShowGoalScreen] = useState(false);
  const [showCalendarScreen, setShowCalendarScreen] = useState(false);
  const [showAiChatScreen, setShowAiChatScreen] = useState(false);
  const [showDiaryScreen, setShowDiaryScreen] = useState(false);
  const [showDiaryWriteScreen, setShowDiaryWriteScreen] = useState(false);
  const [userData, setUserData] = useState<User | null>(null);
  const [customSettings, setCustomSettings] = useState<CustomSettings | null>(
    null
  );
  const [signupData, setSignupData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const {
    user,
    isLoading,
    signup,
    login,
    logout,
    isLoggedIn: authIsLoggedIn,
  } = useAuth();

  // 인증 상태 감지
  useEffect(() => {
    const loadCustomSettings = async (userId: string) => {
      try {
        const response = await apiClient.getCustomSettings(userId);
        if (response.success && response.settings) {
          setCustomSettings(response.settings);
        }
      } catch (error) {
        console.error('커스텀 설정 로드 오류:', error);
      }
    };

    if (authIsLoggedIn && user) {
      setIsLoggedIn(true);
      const userDataObj = {
        id: user.id,
        username: user.username,
        email: user.email,
        createdAt: user.signupDate || new Date().toISOString(),
        updatedAt: user.loginDate || new Date().toISOString(),
      };
      setUserData(userDataObj);
      loadCustomSettings(user.id);
    } else {
      setIsLoggedIn(false);
      setUserData(null);
      setCustomSettings(null);
    }
  }, [authIsLoggedIn, user]);

  const toggleMenu = () => {
    setIsMenuVisible(!isMenuVisible);
  };

  const handleLogin = () => {
    // 로그인 모달 표시 (간단한 구현)
    Alert.prompt(
      'ログイン',
      'メールアドレスを入力してください',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '確認',
          onPress: async (email?: string) => {
            if (email) {
              Alert.prompt(
                'パスワード',
                'パスワードを入力してください',
                [
                  { text: 'キャンセル', style: 'cancel' },
                  {
                    text: 'ログイン',
                    onPress: async (password?: string) => {
                      if (password) {
                        const result = await login({
                          username: email.split('@')[0], // 이메일에서 사용자명 추출
                          email,
                          password,
                        });
                        if (result) {
                          // useAuth의 login은 boolean을 반환
                          Alert.alert('成功', 'ログインしました！');
                          setIsMenuVisible(false);
                        } else {
                          Alert.alert('エラー', 'ログインに失敗しました');
                        }
                      }
                    },
                  },
                ],
                'secure-text'
              );
            }
          },
        },
      ],
      'plain-text'
    );
    setIsMenuVisible(false);
  };

  const handleSignup = () => {
    setShowSignupModal(true);
    setIsMenuVisible(false);
  };

  const handleSignupSubmit = async () => {
    if (
      !signupData.username.trim() ||
      !signupData.email.trim() ||
      !signupData.password.trim() ||
      !signupData.confirmPassword.trim()
    ) {
      Alert.alert('エラー', 'すべてのフィールドを入力してください');
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      Alert.alert('エラー', 'パスワードが一致しません');
      return;
    }

    if (signupData.password.length < 6) {
      Alert.alert('エラー', 'パスワードは6文字以上で入力してください');
      return;
    }

    const result = await signup({
      username: signupData.username.trim(),
      email: signupData.email.trim(),
      password: signupData.password.trim(),
      confirmPassword: signupData.confirmPassword.trim(),
    });

    if (result) {
      // useAuth의 signup은 boolean을 반환
      setShowSignupModal(false);
      setSignupData({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
      Alert.alert(
        '成功',
        'アカウントが作成され、データベースに保存されました！'
      );
    }
    // useAuth의 signup에서 실패 시 내부에서 Alert를 표시하므로 별도 처리 불필요
  };

  const handleLogout = async () => {
    Alert.alert('ログアウト', 'ログアウトしますか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '確認',
        onPress: async () => {
          await logout();
          // 로그아웃 시 모든 커스텀 설정 초기화
          setCustomSettings(null);
          setUserData(null);
          // useAuth의 logout은 void를 반환하고 내부에서 Alert를 표시
        },
      },
    ]);
    setIsMenuVisible(false);
  };

  const handleOpenMemo = () => {
    if (!isLoggedIn) {
      Alert.alert(
        'ログインが必要です',
        'メモ帳を使用するにはログインが必要です。',
        [
          { text: 'キャンセル', style: 'cancel' },
          { text: 'ログイン', onPress: handleLogin },
        ]
      );
      return;
    }
    setShowMemoScreen(true);
  };

  const handleOpenGoal = () => {
    if (!isLoggedIn) {
      Alert.alert(
        'ログインが必要です',
        '目標機能を使用するにはログインが必要です。',
        [
          { text: 'キャンセル', style: 'cancel' },
          { text: 'ログイン', onPress: handleLogin },
        ]
      );
      return;
    }
    setShowGoalScreen(true);
  };

  const handleOpenCalendar = () => {
    if (!isLoggedIn) {
      Alert.alert(
        'ログインが必要です',
        'カレンダー機能を使用するにはログインが必要です。',
        [
          { text: 'キャンセル', style: 'cancel' },
          { text: 'ログイン', onPress: handleLogin },
        ]
      );
      return;
    }
    setShowCalendarScreen(true);
  };

  const handleOpenAiChat = () => {
    if (!isLoggedIn) {
      Alert.alert(
        'ログインが必要です',
        'AIチャット機能を使用するにはログインが必要です。',
        [
          { text: 'キャンセル', style: 'cancel' },
          { text: 'ログイン', onPress: handleLogin },
        ]
      );
      return;
    }
    setShowAiChatScreen(true);
  };

  const handleOpenDiary = () => {
    if (!isLoggedIn) {
      Alert.alert(
        'ログインが必要です',
        '日記機能を使用するにはログインが必要です。',
        [
          { text: 'キャンセル', style: 'cancel' },
          { text: 'ログイン', onPress: handleLogin },
        ]
      );
      return;
    }
    setShowDiaryScreen(true);
  };

  const handleOpenDiaryWrite = () => {
    setShowDiaryWriteScreen(true);
  };

  const handleSaveDiary = async (diaryData: { title: string; content: string; date: string }) => {
    try {
      // TODO: 실제 API 호출로 교체
      console.log('일기 저장:', diaryData);
      Alert.alert('저장 완료', '일기가 저장되었습니다.');
      setShowDiaryWriteScreen(false);
    } catch (error) {
      console.error('일기 저장 오류:', error);
      Alert.alert('저장 실패', '일기 저장에 실패했습니다.');
    }
  };

  // 로딩 중일 때만 로딩 화면 표시
  if (isLoading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={[styles.container, styles.loadingContainer]}>
          <Text style={styles.loadingText}>読み込み中...</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        {/* 메인 화면 - 항상 렌더링하되 메모/목표 화면이 열리면 숨김 */}
        <View
          style={{
            flex: 1,
            backgroundColor: '#f5f5f5',
            display: showMemoScreen || showGoalScreen || showCalendarScreen || showAiChatScreen || showDiaryScreen || showDiaryWriteScreen ? 'none' : 'flex',
          }}
        >
          <MainGrid
            userId={userData?.id}
            isLoggedIn={isLoggedIn}
            customSettings={customSettings}
            onOpenMemo={handleOpenMemo}
            onOpenGoal={handleOpenGoal}
            onOpenCalendar={handleOpenCalendar}
            onOpenAiChat={handleOpenAiChat}
            onOpenDiary={handleOpenDiary}
            onMenuPress={toggleMenu}
          />
        </View>

        {/* 메모 화면 - 오버레이 */}
        {showMemoScreen && (
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#000',
            }}
          >
            <MemoScreen
              customSettings={customSettings}
              userId={userData?.id}
              onClose={() => setShowMemoScreen(false)}
            />
          </View>
        )}

        {/* 목표 화면 - 오버레이 */}
        {showGoalScreen && (
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#000',
            }}
          >
            <GoalScreen
              customSettings={customSettings}
              userId={userData?.id}
              onClose={() => setShowGoalScreen(false)}
            />
          </View>
        )}

        {/* 캘린더 화면 - 오버레이 */}
        {showCalendarScreen && userData?.id && (
          <GestureHandlerRootView
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#fff',
            }}
          >
            <CalendarScreen
              userId={userData.id}
              onClose={() => setShowCalendarScreen(false)}
              customSettings={customSettings}
            />
          </GestureHandlerRootView>
        )}

        {/* AI 채팅 화면 - 오버레이 */}
        {showAiChatScreen && userData?.id && (
          <GestureHandlerRootView
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#fff',
            }}
          >
            <AiChatScreen
              userId={userData.id}
              onClose={() => setShowAiChatScreen(false)}
              customSettings={customSettings}
            />
          </GestureHandlerRootView>
        )}

        {/* 일기 화면 - 오버레이 */}
        {showDiaryScreen && userData?.id && (
          <GestureHandlerRootView
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#fff',
            }}
          >
            <DiaryScreen
              userId={userData.id}
              onClose={() => setShowDiaryScreen(false)}
              onOpenWrite={() => setShowDiaryWriteScreen(true)}
              customSettings={customSettings}
            />
          </GestureHandlerRootView>
        )}

        {/* 일기 작성 화면 - 오버레이 */}
        {showDiaryWriteScreen && userData?.id && (
          <GestureHandlerRootView
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#fff',
            }}
          >
            <DiaryWriteScreen
              userId={userData.id}
              onClose={() => setShowDiaryWriteScreen(false)}
              onSave={handleSaveDiary}
              customSettings={customSettings}
            />
          </GestureHandlerRootView>
        )}
      </View>

      {!showMemoScreen && (
        <>
          {/* ハンバーガーメニューモーダル */}
          <Modal
            visible={isMenuVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setIsMenuVisible(false)}
          >
            <TouchableOpacity
              style={styles.modalOverlay}
              activeOpacity={1}
              onPress={() => setIsMenuVisible(false)}
            >
              <View style={styles.menuContainer}>
                <View style={styles.menuHeader}>
                  <Text style={styles.menuTitle}>メニュー</Text>
                  <TouchableOpacity onPress={() => setIsMenuVisible(false)}>
                    <Text style={styles.closeButton}>✕</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.menuItems}>
                  {/* 다크모드 토글 */}
                  <View style={styles.menuItem}>
                    <Text style={styles.menuItemText}>🌙 ダークモード</Text>
                    <Switch
                      value={customSettings?.isDarkMode || false}
                      onValueChange={async (value) => {
                        if (isLoggedIn && userData?.id) {
                          try {
                            const response =
                              await apiClient.updateCustomSettings(
                                userData.id,
                                {
                                  isDarkMode: value,
                                }
                              );
                            if (response.success && response.settings) {
                              setCustomSettings(response.settings);
                            }
                          } catch (error) {
                            console.error('다크모드 설정 오류:', error);
                          }
                        } else {
                          Alert.alert(
                            'ログインが必要です',
                            'ダークモードを使用するにはログインしてください'
                          );
                        }
                      }}
                    />
                  </View>

                  {isLoggedIn ? (
                    <>
                      <TouchableOpacity
                        style={styles.menuItem}
                        onPress={handleLogout}
                      >
                        <Text style={[styles.menuItemText, styles.logoutText]}>
                          ログアウト
                        </Text>
                      </TouchableOpacity>
                    </>
                  ) : (
                    <>
                      <TouchableOpacity
                        style={styles.menuItem}
                        onPress={handleLogin}
                      >
                        <Text style={styles.menuItemText}>ログイン</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.menuItem}
                        onPress={handleSignup}
                      >
                        <Text style={styles.menuItemText}>新規登録</Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          </Modal>

          {/* 新規登録モーダル */}
          <Modal
            visible={showSignupModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowSignupModal(false)}
          >
            <KeyboardAvoidingView
              style={styles.loginModalOverlay}
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
              <View style={styles.loginContainer}>
                <View style={styles.loginHeader}>
                  <Text style={styles.loginTitle}>新規登録</Text>
                  <TouchableOpacity onPress={() => setShowSignupModal(false)}>
                    <Text style={styles.closeButton}>✕</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.loginForm}>
                  <TextInput
                    style={styles.input}
                    placeholder="ユーザー名"
                    value={signupData.username}
                    onChangeText={(text) =>
                      setSignupData((prev) => ({ ...prev, username: text }))
                    }
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="メールアドレス"
                    value={signupData.email}
                    onChangeText={(text) =>
                      setSignupData((prev) => ({ ...prev, email: text }))
                    }
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="パスワード（6文字以上）"
                    value={signupData.password}
                    onChangeText={(text) =>
                      setSignupData((prev) => ({ ...prev, password: text }))
                    }
                    secureTextEntry={true}
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="パスワード確認"
                    value={signupData.confirmPassword}
                    onChangeText={(text) =>
                      setSignupData((prev) => ({
                        ...prev,
                        confirmPassword: text,
                      }))
                    }
                    secureTextEntry={true}
                    autoCapitalize="none"
                  />

                  <TouchableOpacity
                    style={styles.loginButton}
                    onPress={handleSignupSubmit}
                  >
                    <Text style={styles.loginButtonText}>新規登録</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
          </Modal>
        </>
      )}

      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  // モーダルスタイル
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  menuContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
    maxHeight: '50%',
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    fontSize: 24,
    color: '#666',
    padding: 5,
  },
  menuItems: {
    gap: 10,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
  },
  logoutText: {
    color: '#e74c3c',
    fontWeight: '600',
  },
  // ログインモーダルスタイル
  loginModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  loginHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  loginForm: {
    gap: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  loginButton: {
    backgroundColor: '#2196F3',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
});
