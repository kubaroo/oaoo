# Rotora 📱

**Rotora**는 개인 생산성 향상을 위한 올인원 모바일 애플리케이션입니다. 메모, 목표 관리, 일정 관리, 가계부 등 다양한 기능을 하나의 앱에서 제공하며, 사용자 맞춤형 UI 커스터마이징이 가능합니다.

## 🎯 프로젝트 목적

- **통합 생산성 도구**: 메모, 목표, 일정, 가계부를 하나의 앱에서 관리
- **개인화된 경험**: 드래그 앤 드롭으로 자유로운 레이아웃 구성
- **직관적인 UI**: 이모지와 Material Icons를 활용한 시각적 인터페이스
- **크로스 플랫폼**: React Native + Expo를 통한 iOS/Android/Web 지원

## ✨ 주요 기능

### 📝 메모 관리
- **폴더 기반 구조**: 메모를 폴더별로 체계적 관리
- **실시간 검색**: 제목과 내용 기반 빠른 검색
- **휴지통 기능**: 삭제된 메모 복구 가능
- **핀 고정**: 중요한 메모를 상단에 고정

### 🎯 목표 관리
- **진행률 추적**: 0-100% 진행률 시각화
- **카테고리 분류**: 건강, 학습, 재정 등 목표별 분류
- **리마인더**: 목표 달성을 위한 알림 설정
- **AI 분석**: Google Gemini를 활용한 목표 분석 및 조언

### 📅 일정 관리
- **캘린더 뷰**: 월간/주간/일간 일정 확인
- **이벤트 관리**: 일정 추가, 수정, 삭제
- **알림 설정**: 중요한 일정 미리 알림

### 💰 가계부
- **수입/지출 관리**: 간편한 금액 입력 및 분류
- **카테고리별 통계**: 지출 패턴 분석
- **월별 리포트**: 수입/지출 요약 보고서

### 🎨 UI 커스터마이징
- **드래그 앤 드롭**: 아이콘 자유 배치
- **아이콘 커스터마이징**: 이모지, Material Icons, 텍스트 선택
- **색상 테마**: 배경색, 텍스트색 개별 설정
- **크기 조절**: 아이콘 크기 및 폰트 크기 조정
- **숨기기/표시**: 불필요한 기능 숨김 처리

## 🏗️ 기술 스택

### Frontend (React Native + Expo)
```
- React Native 0.81.4
- Expo SDK 54
- TypeScript
- React Native Gesture Handler (드래그 앤 드롭)
- React Native Paper (UI 컴포넌트)
- Expo Vector Icons (아이콘)
```

### Backend (Node.js + Express)
```
- Node.js + Express 5.1.0
- TypeScript
- Prisma ORM (데이터베이스)
- PostgreSQL (데이터베이스)
- JWT (인증)
- bcryptjs (비밀번호 암호화)
- Google Gemini AI (목표 분석)
```

### 개발 도구
```
- ESLint + Prettier (코드 품질)
- Swagger (API 문서화)
- Nodemon (개발 서버)
- Prisma Studio (데이터베이스 관리)
```

## 📁 프로젝트 구조

```
Rotora/
├── 📱 Frontend (React Native + Expo)
│   ├── src/
│   │   ├── features/           # 기능별 모듈
│   │   │   ├── main/          # 메인 홈 화면
│   │   │   │   ├── components/ # 재사용 컴포넌트
│   │   │   │   ├── hooks/     # 커스텀 훅
│   │   │   │   ├── styles/    # 스타일 정의
│   │   │   │   └── utils/     # 유틸리티 함수
│   │   │   ├── memo/          # 메모 기능
│   │   │   └── goal/          # 목표 관리
│   │   ├── shared/            # 공통 모듈
│   │   │   ├── components/    # 공통 컴포넌트
│   │   │   ├── services/      # API 서비스
│   │   │   └── types/         # 타입 정의
│   │   └── utils/             # 전역 유틸리티
│   ├── assets/                # 이미지, 아이콘
│   └── app.json              # Expo 설정
│
├── 🖥️ Backend (Node.js + Express)
│   ├── src/
│   │   ├── controllers/       # API 컨트롤러
│   │   ├── services/          # 비즈니스 로직
│   │   ├── routes/           # API 라우트
│   │   ├── middleware/       # 미들웨어
│   │   └── lib/              # 라이브러리 설정
│   ├── prisma/
│   │   └── schema.prisma     # 데이터베이스 스키마
│   └── package.json
│
└── 📚 문서
    ├── README.md             # 프로젝트 개요
    └── docs/                 # 상세 문서
```

## 🚀 설치 및 실행

### 1. 프로젝트 클론
```bash
git clone <repository-url>
cd Rotora
```

### 2. 의존성 설치

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### 3. 환경 변수 설정

**Backend (.env):**
```env
# 데이터베이스
DATABASE_URL="postgresql://username:password@localhost:5432/rotora"

# JWT
JWT_SECRET="your-secret-key"

# Google Gemini AI
GEMINI_API_KEY="your-gemini-api-key"

# 서버 포트
PORT=3001
```

**Frontend:**
```env
# API 엔드포인트
EXPO_PUBLIC_API_BASE_URL="http://localhost:3001"
```

### 4. 데이터베이스 설정
```bash
cd backend

# Prisma 클라이언트 생성
npm run db:generate

# 데이터베이스 마이그레이션
npm run db:push

# (선택사항) Prisma Studio 실행
npm run db:studio
```

### 5. 서버 실행

**Backend 개발 서버:**
```bash
cd backend
npm run dev
```

**Frontend 개발 서버:**
```bash
npm start

# 플랫폼별 실행
npm run ios     # iOS 시뮬레이터
npm run android # Android 에뮬레이터
npm run web     # 웹 브라우저
```

## 📱 사용 방법

### 1. 회원가입 및 로그인
- 앱 실행 후 회원가입 또는 로그인
- JWT 토큰 기반 인증 시스템

### 2. 홈 화면 커스터마이징
- **편집 모드**: 화면 길게 누르기로 편집 모드 진입
- **아이콘 이동**: 드래그 앤 드롭으로 자유 배치
- **아이콘 커스터마이징**: 아이콘 탭하여 색상, 크기, 아이콘 변경
- **기능 추가**: 우하단 ➕ 버튼으로 새 기능 추가
- **숨기기**: 아이콘 길게 누르고 "숨기기" 선택

### 3. 메모 작성 및 관리
- 📝 메모 아이콘 탭
- 폴더 생성 및 메모 작성
- 검색 기능으로 빠른 메모 찾기
- 휴지통에서 삭제된 메모 복구

### 4. 목표 설정 및 추적
- 🎯 목표 아이콘 탭
- 목표 제목, 설명, 목표일 설정
- 진행률 업데이트
- AI 분석으로 목표 달성 조언 받기

### 5. 일정 및 가계부 관리
- 📅 캘린더: 일정 추가 및 관리
- 💰 가계부: 수입/지출 기록 및 통계 확인

## 🔧 개발 가이드

### 코드 구조 원칙
- **모듈화**: 기능별로 독립적인 모듈 구성
- **재사용성**: 컴포넌트와 훅의 재사용 극대화
- **타입 안전성**: TypeScript를 통한 엄격한 타입 체크
- **성능 최적화**: React.memo, useMemo, useCallback 적극 활용

### 주요 컴포넌트

**FreeDraggableGrid**: 메인 홈 화면의 드래그 가능한 그리드
```typescript
// 커스텀 훅 사용으로 로직 분리
const { gridItems, updateItemPosition } = useGridItems();
const { saveAllSettings } = useSettingsPersistence();
const { handleGestureEvent } = useGridGesture();
```

**모달 컴포넌트들**: 각 기능별 독립적인 모달
- `EditModeModal`: 편집 모드 진입/종료
- `AddItemModal`: 새 아이템 추가
- `ColorPickerModal`: 색상 선택
- `IconSelectionModal`: 아이콘 선택

### API 설계
```typescript
// RESTful API 구조
GET    /api/auth/me          # 사용자 정보
POST   /api/auth/login       # 로그인
POST   /api/auth/register    # 회원가입

GET    /api/memos           # 메모 목록
POST   /api/memos           # 메모 생성
PUT    /api/memos/:id       # 메모 수정
DELETE /api/memos/:id       # 메모 삭제

GET    /api/goals           # 목표 목록
POST   /api/goals           # 목표 생성
POST   /api/goals/:id/analyze # AI 분석

GET    /api/settings/:userId # 사용자 설정
PUT    /api/settings/:userId # 설정 업데이트
```

### 데이터베이스 스키마
```prisma
model User {
  id        String   @id @default(cuid())
  username  String   @unique
  email     String   @unique
  password  String
  
  customSettings UserCustomSettings?
  folders        Folder[]
  memos          Memo[]
  goals          Goal[]
}

model UserCustomSettings {
  id            String  @id @default(cuid())
  userId        String  @unique
  
  itemPositions Json    @default("{}")  # 아이콘 위치
  itemNames     Json    @default("{}")  # 아이콘 이름
  itemColors    Json    @default("{}")  # 아이콘 색상
  hiddenItems   Json    @default("{}")  # 숨겨진 아이콘
  theme         Json    @default("{}")  # 테마 설정
}
```

## 🧪 테스트

```bash
# 린트 검사
npm run lint

# 코드 포맷팅
npm run format

# 타입 체크
npx tsc --noEmit
```

## 📦 빌드 및 배포

### Android APK 빌드
```bash
# 개발 빌드
expo build:android

# 프로덕션 빌드
eas build --platform android
```

### iOS 빌드
```bash
# 개발 빌드
expo build:ios

# 프로덕션 빌드
eas build --platform ios
```

### 웹 배포
```bash
# 웹 빌드
expo export:web

# 정적 파일 생성
npm run build
```

## 🤝 기여 가이드

1. **Fork** 프로젝트
2. **Feature Branch** 생성 (`git checkout -b feature/amazing-feature`)
3. **Commit** 변경사항 (`git commit -m 'Add amazing feature'`)
4. **Push** 브랜치 (`git push origin feature/amazing-feature`)
5. **Pull Request** 생성

### 코딩 컨벤션
- **파일명**: PascalCase (컴포넌트), camelCase (유틸리티)
- **함수명**: camelCase
- **상수명**: UPPER_SNAKE_CASE
- **컴포넌트**: 함수형 컴포넌트 + TypeScript
- **스타일**: StyleSheet.create() 사용

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 📞 문의 및 지원

- **이슈 리포트**: [GitHub Issues](https://github.com/your-repo/rotora/issues)
- **기능 요청**: [GitHub Discussions](https://github.com/your-repo/rotora/discussions)
- **이메일**: your-email@example.com

## 🙏 감사의 말

- **React Native Team**: 크로스 플랫폼 프레임워크 제공
- **Expo Team**: 개발 도구 및 플랫폼 제공
- **Prisma Team**: 현대적인 ORM 제공
- **Google**: Gemini AI API 제공

---

**Rotora**로 더 체계적이고 효율적인 일상을 만들어보세요! 🚀
