const API_BASE_URL = 'http://192.168.0.37:3001/api';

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
    console.log('📡 API 요청:', url);

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      // 타임아웃 추가 (10초)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        controller.abort();
        console.error('⏱️ 타임아웃:', url);
      }, 10000);

      let response: Response;
      try {
        response = await fetch(url, {
          ...config,
          signal: controller.signal,
        });
      } catch (fetchError: any) {
        clearTimeout(timeoutId);
        
        // AbortError는 타임아웃
        if (fetchError.name === 'AbortError' || fetchError.name === 'AbortedError') {
          return {
            success: false,
            message: '요청 시간이 초과되었습니다. 네트워크 연결을 확인해주세요.',
          };
        }
        
        // 네트워크 에러
        if (fetchError.message === 'Network request failed' || fetchError.message?.includes('Network')) {
          console.error('❌ API 오류: Network request failed URL:', url);
          return {
            success: false,
            message: '네트워크 연결에 실패했습니다. 서버가 실행 중인지 확인해주세요.',
          };
        }
        
        throw fetchError;
      }
      
      clearTimeout(timeoutId);

      // 응답이 없거나 실패한 경우
      if (!response) {
        return {
          success: false,
          message: '서버로부터 응답을 받지 못했습니다.',
        };
      }

      // JSON 파싱 시도
      let data: any;
      try {
        const text = await response.text();
        if (!text) {
          return {
            success: false,
            message: '서버로부터 빈 응답을 받았습니다.',
          };
        }
        data = JSON.parse(text);
      } catch (parseError) {
        console.error('❌ JSON 파싱 오류:', parseError);
        return {
          success: false,
          message: '서버 응답을 파싱할 수 없습니다.',
        };
      }

      if (!response.ok) {
        console.error('❌ API 오류:', url, data.message || 'API 요청 실패');
        return {
          success: false,
          message: data.message || `API 요청 실패 (${response.status})`,
        };
      }

      return data;
    } catch (error: any) {
      console.error('❌ API 오류:', error instanceof Error ? error.message : '알 수 없는 오류', 'URL:', url);
      
      // 이미 처리된 에러는 그대로 반환
      if (error.success === false) {
        return error;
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

  async createFolder(userId: string, name: string, icon?: string, type?: string): Promise<ApiResponse> {
    return this.request(`/folders/${userId}`, {
      method: 'POST',
      body: JSON.stringify({ name, icon, type }),
    });
  }

  async updateFolder(userId: string, folderId: string, name?: string, icon?: string): Promise<ApiResponse> {
    return this.request(`/folders/${userId}/${folderId}`, {
      method: 'PUT',
      body: JSON.stringify({ name, icon }),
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

  async permanentlyDeleteFolder(userId: string, folderId: string): Promise<ApiResponse> {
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

  async createMemo(userId: string, folderId: string, title: string, content: string): Promise<ApiResponse> {
    return this.request(`/memos/${userId}`, {
      method: 'POST',
      body: JSON.stringify({ folderId, title, content }),
    });
  }

  async updateMemo(userId: string, memoId: string, title?: string, content?: string, isPinned?: boolean): Promise<ApiResponse> {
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
    return this.request(`/memos/${userId}/search?query=${encodeURIComponent(query)}`, {
      method: 'GET',
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
