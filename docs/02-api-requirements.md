# API Requirements

서버측에서 구현해야 하는 API 엔드포인트 목록입니다.

## 인증 (Authentication)

### POST /api/auth/signup
회원가입

**Request Body:**
```typescript
{
  email: string;        // 이메일
  password: string;     // 비밀번호 (최소 8자)
  confirmPassword: string;  // 비밀번호 확인
}
```

**Response:**
```typescript
{
  user: {
    id: string;
    email: string;
    createdAt: string;
  };
  token: string;  // JWT 토큰
}
```

**Validation:**
- 이메일 형식 검증
- 비밀번호 최소 8자
- `password`와 `confirmPassword` 일치 여부
- 이메일 중복 체크

---

### POST /api/auth/login
로그인

**Request Body:**
```typescript
{
  email: string;
  password: string;
}
```

**Response:**
```typescript
{
  user: {
    id: string;
    email: string;
  };
  token: string;  // JWT 토큰
}
```

---

### POST /api/auth/logout
로그아웃 (선택적)

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```typescript
{
  success: boolean;
}
```

---

## Todos

모든 Todo API는 인증이 필요합니다 (`Authorization: Bearer {token}`).

### GET /api/todos
Todo 목록 조회

**Query Parameters:**
```typescript
{
  projectId?: string;     // 프로젝트 필터
  completed?: boolean;    // 완료 여부 필터
  label?: string;         // 라벨 필터
  view?: "inbox" | "today" | "upcoming";  // 뷰 타입
}
```

**Response:**
```typescript
{
  todos: Todo[];
  total: number;
}
```

---

### POST /api/todos
Todo 생성

**Request Body:**
```typescript
{
  title: string;          // 필수
  label?: string;         // 선택
  projectId?: string;     // 선택
}
```

**Response:**
```typescript
{
  todo: Todo;
}
```

**Server Logic:**
- `id` 자동 생성 (Linear 스타일: "GEO-1", "GEO-2", ...)
- `completed`는 기본값 `false`
- `userId`는 인증된 사용자 ID
- `createdAt`, `updatedAt` 자동 생성

---

### PATCH /api/todos/:id
Todo 수정

**Request Body:**
```typescript
{
  title?: string;
  completed?: boolean;    // 체크박스 토글용
  label?: string;
  projectId?: string;
}
```

**Response:**
```typescript
{
  todo: Todo;
}
```

**Validation:**
- Todo 소유자 확인 (userId 일치)

---

### DELETE /api/todos/:id
Todo 삭제

**Response:**
```typescript
{
  success: boolean;
}
```

**Validation:**
- Todo 소유자 확인 (userId 일치)

---

## Projects

### GET /api/projects
프로젝트 목록 조회

**Response:**
```typescript
{
  projects: Project[];
}
```

---

### POST /api/projects
프로젝트 생성

**Request Body:**
```typescript
{
  name: string;
  color: string;  // Tailwind 색상 (예: "indigo-500")
}
```

**Response:**
```typescript
{
  project: Project;
}
```

---

### PATCH /api/projects/:id
프로젝트 수정

**Request Body:**
```typescript
{
  name?: string;
  color?: string;
}
```

**Response:**
```typescript
{
  project: Project;
}
```

---

### DELETE /api/projects/:id
프로젝트 삭제

**Response:**
```typescript
{
  success: boolean;
}
```

**Note:** 프로젝트 삭제 시 연결된 Todo들의 `projectId`를 `null`로 설정하거나 함께 삭제

---

## Error Responses

모든 API는 에러 발생 시 다음 형식으로 응답합니다:

```typescript
{
  error: {
    code: string;         // 에러 코드 (예: "UNAUTHORIZED", "NOT_FOUND")
    message: string;      // 에러 메시지
    details?: any;        // 추가 상세 정보
  };
}
```

### HTTP Status Codes
- `200 OK`: 성공
- `201 Created`: 생성 성공
- `400 Bad Request`: 잘못된 요청
- `401 Unauthorized`: 인증 실패
- `403 Forbidden`: 권한 없음
- `404 Not Found`: 리소스 없음
- `500 Internal Server Error`: 서버 오류

---

## Authentication

JWT 토큰 기반 인증을 사용합니다.

**토큰 구조:**
```typescript
{
  userId: string;
  email: string;
  iat: number;  // 발급 시간
  exp: number;  // 만료 시간 (7일 권장)
}
```

**헤더 형식:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
