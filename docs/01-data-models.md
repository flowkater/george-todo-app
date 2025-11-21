# Data Models

## User

사용자 정보를 관리하는 모델입니다.

```typescript
interface User {
  id: string;              // 고유 식별자 (UUID)
  email: string;           // 이메일 (로그인 ID, unique)
  password: string;        // 암호화된 비밀번호 (해시)
  createdAt: Date;         // 생성 일시
  updatedAt: Date;         // 수정 일시
}
```

### 제약사항
- `email`은 unique해야 합니다
- `password`는 반드시 해시화되어 저장되어야 합니다 (bcrypt 권장)

---

## Todo

할 일 항목을 관리하는 핵심 모델입니다.

```typescript
interface Todo {
  id: string;              // Linear 스타일 ID (예: "GEO-1", "GEO-2")
  title: string;           // 할 일 제목 (필수)
  completed: boolean;      // 완료 여부
  label?: string;          // 라벨/태그 (예: "Design", "Dev", "Feature", "Task")
  userId: string;          // 작성자 ID (User.id 참조)
  projectId?: string;      // 프로젝트 ID (Project.id 참조, optional)
  createdAt: Date;         // 생성 일시
  updatedAt: Date;         // 수정 일시
}
```

### 현재 구현된 필드
현재 뷰에서 사용 중인 필드:
- `id`: Linear 스타일의 식별자 표시 (화면에 표시됨)
- `title`: Todo 제목
- `completed`: 체크박스 상태
- `label`: Badge로 표시되는 라벨

### 향후 확장 가능한 필드
```typescript
interface TodoExtended extends Todo {
  description?: string;    // 상세 설명
  dueDate?: Date;          // 마감일
  priority?: "low" | "medium" | "high";  // 우선순위
  assigneeId?: string;     // 담당자 ID
  order: number;           // 정렬 순서 (드래그앤드롭용)
}
```

### ID 생성 규칙
- 형식: `{PREFIX}-{NUMBER}`
- PREFIX: 프로젝트별 또는 전역 설정 가능 (현재: "GEO")
- NUMBER: 자동 증가 숫자 (1부터 시작)

---

## Project

프로젝트를 관리하는 모델입니다 (사이드바에 표시).

```typescript
interface Project {
  id: string;              // 고유 식별자
  name: string;            // 프로젝트 이름 (예: "Personal", "Work")
  color: string;           // 프로젝트 색상 (예: "indigo-500", "rose-500")
  userId: string;          // 소유자 ID (User.id 참조)
  createdAt: Date;         // 생성 일시
  updatedAt: Date;         // 수정 일시
}
```

### 현재 구현된 프로젝트 (하드코딩)
- Personal (색상: indigo-500)
- Work (색상: rose-500)

---

## View/Filter (향후 구현)

사용자 정의 뷰와 필터를 저장하는 모델입니다.

```typescript
interface View {
  id: string;
  name: string;            // 뷰 이름 (예: "Inbox", "Today", "Upcoming")
  type: "inbox" | "today" | "upcoming" | "custom";
  filter?: TodoFilter;     // 필터 조건
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface TodoFilter {
  completed?: boolean;
  projectId?: string;
  label?: string;
  dueDate?: {
    from?: Date;
    to?: Date;
  };
}
```

---

## 관계도

```
User (1) ──── (N) Todo
  │
  └─── (N) Project (1) ──── (N) Todo
```

- 한 명의 User는 여러 개의 Todo를 소유
- 한 명의 User는 여러 개의 Project를 소유
- 한 개의 Project는 여러 개의 Todo를 포함 (optional)
