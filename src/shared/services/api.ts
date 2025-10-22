// API Base URL 동적 해상 (Wi‑Fi 변경에도 동작)
let API_BASE_URL = 'http://localhost:3001/api';

try {
  // 1) 환경변수 우선 (Expo RN/Web 공통)
  const envUrl =
    (global as any)?.process?.env?.EXPO_PUBLIC_API_BASE_URL ||
    (typeof process !== 'undefined' && (process as any).env?.EXPO_PUBLIC_API_BASE_URL);
  if (envUrl) {
    API_BASE_URL = envUrl;
  } else if (typeof window !== 'undefined' && (window as any).location) {
    // 2) Web 환경: 동일 호스트 기준으로 3001 포트 사용
    const host = window.location.hostname;
    API_BASE_URL = `http://${host}:3001/api`;
  } else {
    // 3) Expo RN 환경: Debugger Host에서 호스트명 추출
    const Constants = require('expo-constants').default;
    const hostUri =
      Constants?.expoConfig?.hostUri ||
      Constants?.manifest2?.extra?.expoClient?.hostUri ||
      Constants?.manifest?.debuggerHost;
    if (hostUri) {
      const host = String(hostUri).split(':')[0];
      API_BASE_URL = `http://${host}:3001/api`;
    }
  }
} catch (_) {
  // 안전한 기본값 유지
}

// 디버깅: 최종 API Base URL 출력
try {
  // eslint-disable-next-line no-console
  console.log('🔗 API_BASE_URL (src/shared/services):', API_BASE_URL);
} catch (_) {}

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  settings?: T;
  user?: any;
  token?: string;
  folders?: any[];
  memos?: any[];
  folder?: any;
  memo?: any;
  goals?: any[];
  goal?: any;
  analysis?: any;
  events?: any[];
  event?: any;
}

class ApiClient {
  private baseURL: string;
  private token: string | null = null;
  private tokenLoaded: boolean = false;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.loadToken();
  }

  private async loadToken() {
    try {
      const AsyncStorage =
        require('@react-native-async-storage/async-storage').default;
      this.token = await AsyncStorage.getItem('auth_token');
      this.tokenLoaded = true;
    } catch (error) {
      console.log('토큰 로드 실패:', error);
      this.tokenLoaded = true;
    }
  }

  private async ensureTokenLoaded() {
    if (!this.tokenLoaded) {
      await this.loadToken();
    }
  }

  private async saveToken(token: string) {
    try {
      const AsyncStorage =
        require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem('auth_token', token);
      this.token = token;
    } catch (error) {
      console.log('토큰 저장 실패:', error);
    }
  }

  private async removeToken() {
    try {
      const AsyncStorage =
        require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.removeItem('auth_token');
      this.token = null;
    } catch (error) {
      console.log('토큰 삭제 실패:', error);
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      // 타임아웃 추가 (30초로 증가)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        console.error('⏱️ 타임아웃:', url);
        controller.abort();
      }, 30000);

      console.log('📡 API 요청:', url);

      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      console.log('✅ API 응답 상태:', response.status);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API 요청 실패');
      }

      return data;
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          console.error('❌ 요청 중단 (타임아웃):', url);
        } else {
          console.error('❌ API 오류:', error.message, 'URL:', url);
        }
      }
      return {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : '네트워크 오류가 발생했습니다.',
      };
    }
  }

  // 기본 HTTP 메서드
  async get(endpoint: string, options: any = {}): Promise<ApiResponse> {
    await this.ensureTokenLoaded();
    
    let url = endpoint;
    if (options.params) {
      const params = new URLSearchParams(options.params);
      url = `${endpoint}?${params.toString()}`;
    }

    return this.request(url, {
      method: 'GET',
    });
  }

  async post(endpoint: string, data: any): Promise<ApiResponse> {
    await this.ensureTokenLoaded();
    
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(endpoint: string, data: any): Promise<ApiResponse> {
    await this.ensureTokenLoaded();
    
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete(endpoint: string): Promise<ApiResponse> {
    await this.ensureTokenLoaded();
    
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }

  async signup(userData: {
    username: string;
    email: string;
    password: string;
  }): Promise<ApiResponse> {
    const response = await this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    if (response.success && response.token) {
      await this.saveToken(response.token);
    }

    return response;
  }

  async login(credentials: {
    email: string;
    password: string;
  }): Promise<ApiResponse> {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.success && response.token) {
      await this.saveToken(response.token);
    }

    return response;
  }

  async logout(): Promise<void> {
    await this.removeToken();
  }

  isAuthenticated(): boolean {
    return this.token !== null;
  }

  async getToken(): Promise<string | null> {
    await this.ensureTokenLoaded();
    return this.token;
  }

  // 커스텀 설정 API
  async getCustomSettings(userId: string): Promise<ApiResponse> {
    return this.request(`/settings/${userId}`, {
      method: 'GET',
    });
  }

  async updateCustomSettings(
    userId: string,
    settings: any
  ): Promise<ApiResponse> {
    return this.request(`/settings/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }

  async resetCustomSettings(userId: string): Promise<ApiResponse> {
    return this.request(`/settings/${userId}/reset`, {
      method: 'POST',
    });
  }

  async toggleDarkMode(userId: string): Promise<ApiResponse> {
    return this.request(`/settings/${userId}/toggle-dark-mode`, {
      method: 'POST',
    });
  }

  // 폴더 API
  async getFolders(userId: string): Promise<ApiResponse> {
    return this.request(`/folders/${userId}`, {
      method: 'GET',
    });
  }

  async createFolder(
    userId: string,
    name: string,
    icon?: string,
    type?: string
  ): Promise<ApiResponse> {
    return this.request(`/folders/${userId}`, {
      method: 'POST',
      body: JSON.stringify({ name, icon, type }),
    });
  }

  async updateFolder(
    userId: string,
    folderId: string,
    data: {
      name?: string;
      icon?: string;
      backgroundColor?: string | null;
      textColor?: string | null;
    }
  ): Promise<ApiResponse> {
    console.log('🔧 API Client - updateFolder 호출:', {
      userId,
      folderId,
      data,
      stringified: JSON.stringify(data),
    });

    return this.request(`/folders/${userId}/${folderId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async getTrashFolders(userId: string): Promise<ApiResponse> {
    return this.request(`/folders/${userId}/trash`, {
      method: 'GET',
    });
  }

  async moveToTrash(userId: string, folderId: string): Promise<ApiResponse> {
    return this.request(`/folders/${userId}/${folderId}/trash`, {
      method: 'POST',
    });
  }

  async restoreFolder(userId: string, folderId: string): Promise<ApiResponse> {
    return this.request(`/folders/${userId}/${folderId}/restore`, {
      method: 'POST',
    });
  }

  async permanentlyDeleteFolder(
    userId: string,
    folderId: string
  ): Promise<ApiResponse> {
    return this.request(`/folders/${userId}/${folderId}/permanent`, {
      method: 'DELETE',
    });
  }

  // 메모 API
  async getUserMemos(userId: string): Promise<ApiResponse> {
    return this.request(`/memos/${userId}`, {
      method: 'GET',
    });
  }

  async getFolderMemos(userId: string, folderId: string): Promise<ApiResponse> {
    return this.request(`/memos/${userId}/folder/${folderId}`, {
      method: 'GET',
    });
  }

  async createMemo(
    userId: string,
    folderId: string,
    title: string,
    content: string
  ): Promise<ApiResponse> {
    return this.request(`/memos/${userId}`, {
      method: 'POST',
      body: JSON.stringify({ folderId, title, content }),
    });
  }

  async updateMemo(
    userId: string,
    memoId: string,
    title?: string,
    content?: string,
    isPinned?: boolean
  ): Promise<ApiResponse> {
    return this.request(`/memos/${userId}/${memoId}`, {
      method: 'PUT',
      body: JSON.stringify({ title, content, isPinned }),
    });
  }

  async deleteMemo(userId: string, memoId: string): Promise<ApiResponse> {
    return this.request(`/memos/${userId}/${memoId}`, {
      method: 'DELETE',
    });
  }

  async searchMemos(userId: string, query: string): Promise<ApiResponse> {
    return this.request(
      `/memos/${userId}/search?query=${encodeURIComponent(query)}`,
      {
        method: 'GET',
      }
    );
  }

  // Goal APIs
  async getGoals(userId: string): Promise<ApiResponse> {
    return this.request(`/goals/${userId}`, {
      method: 'GET',
    });
  }

  async getActiveGoals(userId: string): Promise<ApiResponse> {
    return this.request(`/goals/${userId}/active`, {
      method: 'GET',
    });
  }

  async getCompletedGoals(userId: string): Promise<ApiResponse> {
    return this.request(`/goals/${userId}/completed`, {
      method: 'GET',
    });
  }

  async createGoal(userId: string, goalData: any): Promise<ApiResponse> {
    return this.request(`/goals/${userId}`, {
      method: 'POST',
      body: JSON.stringify(goalData),
    });
  }

  async updateGoal(
    userId: string,
    goalId: string,
    goalData: any
  ): Promise<ApiResponse> {
    return this.request(`/goals/${userId}/${goalId}`, {
      method: 'PUT',
      body: JSON.stringify(goalData),
    });
  }

  async deleteGoal(userId: string, goalId: string): Promise<ApiResponse> {
    return this.request(`/goals/${userId}/${goalId}`, {
      method: 'DELETE',
    });
  }

  async analyzeGoal(userId: string, goalId: string): Promise<ApiResponse> {
    return this.request(`/goals/${userId}/${goalId}/analyze`, {
      method: 'POST',
    });
  }

  // AI Chat
  async chatWithAI(userId: string, message: string, history: any[]): Promise<ApiResponse> {
    return this.request(`/ai/chat/${userId}`, {
      method: 'POST',
      body: JSON.stringify({
        message,
        history: history.slice(-10), // 최근 10개 메시지만 전송
      }),
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
