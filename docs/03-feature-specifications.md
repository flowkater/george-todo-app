# Feature Specifications

현재 뷰에서 구현된 모든 기능 명세입니다.

## 1. Landing Page

**경로:** `/`

### 구현된 기능
- ✅ 헤더 네비게이션
  - "George Todo" 로고
  - "Log in" 버튼 → `/login`으로 이동
  - "Sign up" 버튼 → `/signup`으로 이동
- ✅ Hero 섹션
  - 메인 타이틀: "A Linear-style Todo App for your daily tasks."
  - 설명 텍스트
  - "Get Started" 버튼 → `/login`으로 이동
  - "GitHub" 버튼 (외부 링크)
- ✅ Features 섹션
  - 3개의 Feature 카드 (Modern UI, Dark Mode, Fast & Fluid)
- ✅ 다크 모드 기본 적용
- ✅ 반응형 디자인

### 서버 연동 불필요
정적 페이지로, API 연동이 필요하지 않습니다.

---

## 2. Authentication

### 2.1 Login Page

**경로:** `/login`

#### 구현된 UI
- ✅ 이메일 입력 필드
- ✅ 비밀번호 입력 필드
- ✅ "Login" 버튼 → `/todo`로 이동 (현재 클라이언트 라우팅만)
- ✅ "Sign up" 링크 → `/signup`으로 이동

#### 필요한 서버 연동
- [ ] 폼 제출 시 `POST /api/auth/login` 호출
- [ ] JWT 토큰을 localStorage 또는 Cookie에 저장
- [ ] 로그인 성공 시 `/todo`로 리다이렉트
- [ ] 에러 처리 (이메일/비밀번호 불일치 등)

#### 클라이언트 구현 필요 사항
```typescript
const handleLogin = async (email: string, password: string) => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const { user, token } = await response.json();
    
    // 토큰 저장
    localStorage.setItem('token', token);
    
    // Todo 페이지로 이동
    router.push('/todo');
  } catch (error) {
    // 에러 처리
  }
};
```

---

### 2.2 Signup Page

**경로:** `/signup`

#### 구현된 UI
- ✅ 이메일 입력 필드
- ✅ 비밀번호 입력 필드
- ✅ 비밀번호 확인 입력 필드
- ✅ "Create account" 버튼 → `/todo`로 이동 (현재 클라이언트 라우팅만)
- ✅ "Log in" 링크 → `/login`으로 이동

#### 필요한 서버 연동
- [ ] 폼 제출 시 `POST /api/auth/signup` 호출
- [ ] 비밀번호 일치 검증 (클라이언트)
- [ ] 이메일 형식 검증 (클라이언트)
- [ ] JWT 토큰을 localStorage 또는 Cookie에 저장
- [ ] 회원가입 성공 시 `/todo`로 리다이렉트
- [ ] 에러 처리 (이메일 중복 등)

---

## 3. Todo App

**경로:** `/todo`

### 3.1 Layout (Sidebar)

#### 구현된 기능
- ✅ 로고 및 홈 링크
- ✅ 메인 네비게이션
  - **Inbox** (현재 활성화) → `/todo`
  - Today (비활성화, `#` 링크)
  - Upcoming (비활성화, `#` 링크)
  - Filters (비활성화, `#` 링크)
- ✅ Projects 섹션
  - Personal (indigo 색상 dot)
  - Work (rose 색상 dot)
  - 현재 링크만 있고 기능 없음
- ✅ 하단 메뉴
  - User Profile (클릭 이벤트 없음)
  - Settings (클릭 이벤트 없음)

#### 필요한 서버 연동
- [ ] `GET /api/projects`로 프로젝트 목록 로드
- [ ] 프로젝트 클릭 시 해당 프로젝트의 Todo만 필터링
- [ ] Today/Upcoming 뷰 구현 (날짜 필터링)
- [ ] User Profile 팝오버/모달 구현
- [ ] Settings 페이지 구현

#### 필요한 클라이언트 구현
```typescript
// 프로젝트 클릭 처리
const handleProjectClick = (projectId: string) => {
  router.push(`/todo?project=${projectId}`);
};

// Today 뷰
const handleTodayClick = () => {
  router.push(`/todo?view=today`);
};
```

---

### 3.2 Todo List Page

#### 구현된 기능 (현재 로컬 state 사용)

##### 3.2.1 Todo 표시
- ✅ Todo 목록 렌더링
  - 체크박스 (완료/미완료 토글)
  - Linear 스타일 ID 표시 (예: "GEO-1")
  - 제목 표시
  - 라벨 Badge 표시 (Design, Dev, Feature, Task 등)
- ✅ 완료된 Todo 스타일
  - 텍스트에 취소선
  - 텍스트 색상 변경 (muted)
- ✅ Hover 효과
  - 배경색 변경
  - Actions 버튼 표시 (MoreHorizontal 아이콘)

##### 3.2.2 Todo 생성
- ✅ 하단 입력 필드
  - Plus 아이콘
  - "Add a new task..." placeholder
- ✅ Enter 키로 Todo 추가
- ✅ 자동으로 ID 생성 ("GEO-{number}")
- ✅ 기본 label "Task" 할당

##### 3.2.3 Todo 수정
- ✅ 체크박스 클릭으로 완료/미완료 토글

##### 3.2.4 Todo 삭제
- ✅ Actions 드롭다운 메뉴
  - "Delete" 옵션 (휴지통 아이콘)
- ✅ 클릭 시 즉시 삭제

##### 3.2.5 상단 액션 바
- ✅ "Inbox" 제목 표시
- ✅ "Filter" 버튼 (현재 기능 없음)
- ✅ "New Issue" 버튼 (현재 기능 없음)

---

#### 필요한 서버 연동

##### Todo 로드
```typescript
useEffect(() => {
  const fetchTodos = async () => {
    const token = localStorage.getItem('token');
    const response = await fetch('/api/todos', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const { todos } = await response.json();
    setTodos(todos);
  };
  
  fetchTodos();
}, []);
```

##### Todo 생성
```typescript
const addTodo = async (title: string) => {
  const token = localStorage.getItem('token');
  const response = await fetch('/api/todos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ title, label: 'Task' })
  });
  
  const { todo } = await response.json();
  setTodos([...todos, todo]);
};
```

##### Todo 완료 토글
```typescript
const toggleTodo = async (id: string, completed: boolean) => {
  const token = localStorage.getItem('token');
  await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ completed: !completed })
  });
  
  // 로컬 state 업데이트
  setTodos(todos.map(todo => 
    todo.id === id ? { ...todo, completed: !completed } : todo
  ));
};
```

##### Todo 삭제
```typescript
const deleteTodo = async (id: string) => {
  const token = localStorage.getItem('token');
  await fetch(`/api/todos/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  // 로컬 state 업데이트
  setTodos(todos.filter(todo => todo.id !== id));
};
```

---

#### 미구현 기능 (추가 개발 필요)

##### Todo 제목 인라인 수정
- [ ] 제목 클릭 시 입력 모드로 전환
- [ ] Enter/Blur 시 저장, Escape 시 취소
- [ ] `PATCH /api/todos/:id` 호출

##### Label 수정
- [ ] 라벨 클릭 시 드롭다운으로 라벨 선택
- [ ] 라벨 목록 관리 (생성/수정/삭제)
- [ ] `PATCH /api/todos/:id` 호출

##### Filter 기능
- [ ] 라벨별 필터링
- [ ] 완료/미완료 필터링
- [ ] 프로젝트별 필터링

##### New Issue 모달
- [ ] Dialog 컴포넌트로 Todo 생성 폼 표시
- [ ] 제목, 라벨, 프로젝트, 설명 등 입력

##### 드래그앤드롭
- [ ] Todo 순서 변경
- [ ] `order` 필드 업데이트

---

## 4. 인증 상태 관리

### 필요한 구현
- [ ] Protected Route: `/todo` 접근 시 인증 체크
- [ ] 미인증 시 `/login`으로 리다이렉트
- [ ] 토큰 만료 처리
- [ ] 로그아웃 기능

```typescript
// middleware.ts 또는 _app.tsx
const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const token = localStorage.getItem('token');
  
  useEffect(() => {
    if (!token) {
      router.push('/login');
    }
  }, [token]);
  
  return token ? children : null;
};
```

---

## 5. Todo Data Properties

### 현재 사용 중인 속성
```typescript
interface Todo {
  id: string;        // "GEO-1", "GEO-2" 형식
  title: string;     // Todo 제목
  completed: boolean;  // 완료 여부
  label?: string;    // "Design", "Dev", "Feature", "Task" 등
}
```

### 서버에서 추가로 관리해야 하는 속성
```typescript
interface TodoServer extends Todo {
  userId: string;      // 작성자 ID (필수)
  projectId?: string;  // 프로젝트 ID (선택)
  createdAt: Date;     // 생성 일시
  updatedAt: Date;     // 수정 일시
}
```

---

## 6. 우선순위

### Phase 1: 기본 CRUD
1. ✅ 뷰 구현 완료
2. [ ] 인증 API 연동 (Login/Signup)
3. [ ] Todo CRUD API 연동
4. [ ] Protected Route 구현

### Phase 2: 필터링 및 뷰
1. [ ] 프로젝트별 필터링
2. [ ] Today/Upcoming 뷰
3. [ ] 라벨 필터링

### Phase 3: 고급 기능
1. [ ] Todo 제목 인라인 수정
2. [ ] 라벨 관리
3. [ ] 드래그앤드롭
4. [ ] 상세 설명 추가
