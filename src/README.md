# Rotora 프로젝트 구조

## 📁 폴더 구조

```
src/
├── features/           # 기능별 모듈
│   ├── memo/          # 메모 기능
│   │   ├── screens/   # 메모 관련 화면
│   │   │   ├── MemoScreen.tsx          # 메모 메인 (네비게이션 컨테이너)
│   │   │   ├── FolderScreen.tsx        # 폴더 목록
│   │   │   ├── MemoListScreen.tsx      # 메모 목록
│   │   │   ├── MemoContentScreen.tsx   # 메모 상세/편집
│   │   │   └── TrashScreen.tsx         # 휴지통
│   │   └── components/                  # 메모 관련 컴포넌트
│   │       ├── FolderItem.tsx
│   │       ├── MemoItem.tsx
│   │       ├── AppHeader.tsx
│   │       ├── SearchBar.tsx
│   │       ├── MemoEditor.tsx
│   │       ├── MemoViewer.tsx
│   │       └── index.ts
│   │
│   └── main/          # 메인 화면 기능
│       ├── screens/   # 메인 관련 화면
│       │   └── CustomizationScreen.tsx  # 커스터마이징 화면
│       └── components/                   # 메인 관련 컴포넌트
│           ├── Header.tsx
│           ├── MainGrid.tsx
│           └── FreeDraggableGrid.tsx
│
└── shared/            # 공통 모듈
    ├── components/    # 공통 컴포넌트
    ├── services/      # API 클라이언트 등
    │   └── api.ts
    ├── hooks/         # 커스텀 훅
    │   └── useAuth.ts
    ├── types/         # 타입 정의
    │   └── index.ts
    └── constants/     # 상수
        └── themes.ts
```

## 🎯 설계 원칙

### 1. 기능별 분리 (Feature-based)
- 각 기능은 독립적인 폴더에 위치
- 화면, 컴포넌트, 서비스를 기능별로 그룹화
- 기능 간 의존성 최소화

### 2. 공통 모듈 (Shared)
- 여러 기능에서 사용하는 코드는 `shared/`에 위치
- API 클라이언트, 인증 훅, 타입 정의 등
- 재사용성 극대화

### 3. Import 규칙
```typescript
// ✅ 같은 기능 내에서
import { Component } from '../components/Component';

// ✅ 공통 모듈 사용
import { apiClient } from '../../shared/services/api';
import { CustomSettings } from '../../shared/types';

// ❌ 다른 기능 직접 참조 (가능한 피하기)
import { Something } from '../../memo/...';
```

## 📦 주요 모듈

### Features

#### memo/
메모 관련 모든 기능을 담당
- 폴더 관리 (생성, 수정, 삭제, 휴지통)
- 메모 CRUD
- 검색 기능
- 3단계 네비게이션 (폴더 → 메모 목록 → 메모 상세)

#### main/
메인 화면 및 커스터마이징 기능
- 드래그 앤 드롭 그리드
- 아이템 커스터마이징
- 다크모드 설정

### Shared

#### services/api.ts
백엔드 API 통신을 담당하는 클라이언트
- 인증 (로그인, 회원가입)
- 커스텀 설정
- 폴더 API
- 메모 API

#### hooks/useAuth.ts
인증 상태 관리 훅
- 로그인 상태 유지
- 토큰 관리
- 사용자 정보 관리

#### types/index.ts
전역 타입 정의
- `CustomSettings`
- `User`
- `Folder`
- `Memo`

## 🔄 데이터 흐름

```
App.tsx
  ↓
features/main/screens/CustomizationScreen
features/main/components/MainGrid
  ↓
features/memo/screens/MemoScreen (네비게이션 컨테이너)
  ├→ FolderScreen
  ├→ MemoListScreen
  ├→ MemoContentScreen
  └→ TrashScreen
```

## 🚀 확장 가능성

새로운 기능 추가 시:
1. `src/features/` 아래에 새 폴더 생성
2. `screens/`, `components/` 구조 유지
3. 공통 로직은 `shared/`에 추가
4. 기존 기능과 독립적으로 개발 가능

예시:
```
src/features/calendar/
  ├── screens/
  │   └── CalendarScreen.tsx
  └── components/
      └── CalendarItem.tsx
```
