# Documentation Index

George Todo App의 전체 문서 목록입니다.

## 📚 문서 목록

### 1. [Data Models](./01-data-models.md)
데이터베이스 스키마 및 TypeScript 인터페이스

**포함 내용:**
- User 모델
- Todo 모델 (모든 필드 설명)
- Project 모델
- View/Filter 모델 (향후 구현)
- 관계도 (ERD)

---

### 2. [API Requirements](./02-api-requirements.md)
서버측 API 엔드포인트 명세

**포함 내용:**
- 인증 API (Signup, Login, Logout)
- Todo CRUD API
- Project CRUD API
- Error Response 형식
- JWT 인증 방식

---

### 3. [Feature Specifications](./03-feature-specifications.md)
현재 구현된 모든 기능 및 서버 연동 요구사항

**포함 내용:**
- Landing Page 기능
- Authentication (Login/Signup) 기능
- Todo App 기능
  - Sidebar 네비게이션
  - Todo 목록 표시
  - Todo CRUD 작업
  - 필터링 (미구현)
- Todo Data Properties 상세
- 구현 우선순위 (Phase 1-3)

---

### 4. [UI/UX Guidelines](./04-ui-ux-guidelines.md)
디자인 시스템 및 스타일 가이드

**포함 내용:**
- Design Principles (Minimalism, Speed, Dark Mode)
- Color Palette
- Typography
- Component 스타일
- Interactions & Transitions
- Layout 구조
- Accessibility
- Icons
- Mobile Responsiveness

---

## 🏗️ 프로젝트 구조

```
george-todo-app/
├── src/
│   ├── app/
│   │   ├── (auth)/             # 인증 페이지
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── todo/               # Todo 앱
│   │   │   ├── layout.tsx      # Sidebar
│   │   │   └── page.tsx        # Todo List
│   │   ├── layout.tsx          # Root Layout (ThemeProvider)
│   │   ├── page.tsx            # Landing Page
│   │   └── globals.css         # Global Styles (Tailwind v4)
│   ├── components/
│   │   ├── ui/                 # Shadcn UI Components
│   │   └── theme-provider.tsx
│   └── lib/
│       └── utils.ts            # cn() 유틸리티
├── docs/                       # 📚 이 문서들
└── public/
```

---

## 🚀 Quick Start

### 현재 상태
- ✅ 뷰 구현 완료 (Landing, Auth, Todo)
- ✅ 클라이언트 상태 관리 (로컬 state)
- ⏳ 서버 API 연동 필요

### 다음 단계
1. **서버 개발**
   - [API Requirements](./02-api-requirements.md) 참고
   - [Data Models](./01-data-models.md) 참고
   
2. **클라이언트 연동**
   - [Feature Specifications](./03-feature-specifications.md)의 "필요한 서버 연동" 섹션 참고
   
3. **테스트**
   - E2E 테스트 작성
   - API 통합 테스트

---

## 📋 체크리스트

### Phase 1: 기본 CRUD (우선)
- [ ] 인증 API 구현
  - [ ] POST /api/auth/signup
  - [ ] POST /api/auth/login
  - [ ] POST /api/auth/logout
- [ ] Todo API 구현
  - [ ] GET /api/todos
  - [ ] POST /api/todos
  - [ ] PATCH /api/todos/:id
  - [ ] DELETE /api/todos/:id
- [ ] 클라이언트 연동
  - [ ] Login 페이지
  - [ ] Signup 페이지
  - [ ] Todo CRUD
  - [ ] Protected Route

### Phase 2: 필터링 및 뷰
- [ ] Project API 구현
- [ ] 프로젝트별 필터링
- [ ] Today/Upcoming 뷰
- [ ] 라벨 필터링

### Phase 3: 고급 기능
- [ ] Todo 제목 인라인 수정
- [ ] 라벨 관리
- [ ] 드래그앤드롭
- [ ] 상세 설명 추가
- [ ] 키보드 단축키

---

## 🎨 주요 기술 스택

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn UI
- **Icons**: Lucide React
- **Theme**: next-themes

### Backend (권장)
- **Language**: TypeScript/Node.js 또는 Go
- **Framework**: Express/Fastify 또는 Gin
- **Database**: PostgreSQL 또는 MongoDB
- **ORM**: Prisma 또는 TypeORM
- **Authentication**: JWT

---

## 📝 문서 작성 규칙

1. **명확성**: 코드 예제 포함
2. **완전성**: 모든 필드/파라미터 설명
3. **최신성**: 구현 변경 시 문서 업데이트
4. **일관성**: 동일한 용어 사용

---

## 🔗 참고 자료

- [Shadcn UI](https://ui.shadcn.com/)
- [Linear Design](https://linear.app/homepage)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Next.js Docs](https://nextjs.org/docs)

---

## 📧 Contact

프로젝트 관련 문의: George Todo Development Team
