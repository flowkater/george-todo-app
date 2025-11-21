# UI/UX Guidelines

Linear 스타일의 디자인 가이드라인입니다.

## Design Principles

### 1. Minimalism
- 불필요한 요소 제거
- 중요한 기능에 집중
- 명확한 시각적 계층 구조

### 2. Speed & Efficiency
- 빠른 로딩 시간
- 즉각적인 피드백
- 키보드 단축키 지원 (향후)

### 3. Dark Mode First
- 다크 모드를 기본값으로 설정
- 눈의 피로를 줄이는 색상 팔레트
- 고대비 요소로 가독성 향상

---

## Color Palette

### Primary Colors
```css
--background: oklch(0.145 0 0);           /* 다크 배경 */
--foreground: oklch(0.985 0 0);           /* 밝은 텍스트 */
--card: oklch(0.205 0 0);                 /* 카드 배경 */
--muted: oklch(0.269 0 0);                /* Muted 배경 */
--border: oklch(1 0 0 / 10%);             /* 경계선 */
```

### Project Colors
- **Indigo** (`indigo-500`): Personal 프로젝트
- **Rose** (`rose-500`): Work 프로젝트

### Label Colors
현재는 기본 `secondary` 색상 사용. 향후 라벨별 색상 지정 가능:
- Design: Purple
- Dev: Blue
- Feature: Green
- Task: Gray

---

## Typography

### Font Family
- **Sans**: Geist Sans (기본)
- **Mono**: Geist Mono (ID 표시용)

### Font Sizes
- **Heading 1** (Hero): `text-3xl sm:text-5xl md:text-6xl lg:text-7xl`
- **Heading 2** (Section): `text-3xl md:text-6xl`
- **Heading 3** (Card): `font-bold`
- **Body**: 기본 크기
- **Small**: `text-sm` (설명, 라벨)
- **XSmall**: `text-xs` (ID, Badge)

---

## Components

### Todo Item

**구조:**
```
[Checkbox] [ID] [Title] [Label Badge] [Actions Menu]
```

**스타일:**
- Hover 시 배경색 변경 (`hover:bg-muted/50`)
- Completed 시:
  - 텍스트 취소선 (`line-through`)
  - 텍스트 색상 변경 (`text-muted-foreground`)
- Actions 버튼은 hover 시에만 표시 (`opacity-0 group-hover:opacity-100`)

**Spacing:**
- Padding: `p-4`
- Gap between items: `gap-4`

---

### Badge

```tsx
<span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">
  {label}
</span>
```

**색상:**
- Background: `bg-secondary`
- Text: `text-secondary-foreground`
- Border: `border-transparent`

---

### Input

**TODO 입력 필드:**
```tsx
<Input
  placeholder="Add a new task..."
  className="pl-9"  // Plus 아이콘용 왼쪽 패딩
/>
```

**아이콘:**
- Plus 아이콘 (`lucide-react`)
- 위치: `absolute left-3 top-3`
- 색상: `text-muted-foreground`

---

### Sidebar

**너비:** `w-64` (고정)

**섹션 구분:**
- Border bottom: `border-b`
- Separator: `my-4`

**링크 스타일:**
- Active: `bg-muted px-3 py-2 text-primary`
- Inactive: `px-3 py-2 text-muted-foreground`
- Hover: `hover:text-primary`

**프로젝트 Dot:**
- 크기: `h-2 w-2`
- 모양: `rounded-full`
- 색상: 프로젝트별 지정

---

## Interactions

### Hover Effects

1. **Todo Item**
   - 배경색 변경
   - Actions 버튼 표시

2. **Sidebar Links**
   - 텍스트 색상 변경 (`hover:text-primary`)

3. **Buttons**
   - Subtle한 opacity 변경
   - 부드러운 transition (`transition-all`)

---

### Transitions

모든 상태 변화는 부드러운 transition 적용:
```css
transition-colors
transition-opacity
transition-all
```

---

## Layout

### 랜딩 페이지

**구조:**
```
Header (Sticky)
  ├─ Logo
  └─ Navigation (Login, Signup)
Main
  ├─ Hero Section
  │   ├─ Badge (Twitter follow)
  │   ├─ Heading
  │   ├─ Description
  │   └─ CTAs
  └─ Features Section
      └─ Feature Cards (Grid)
```

**중앙 정렬:**
- 모든 섹션: `center-container` 클래스 사용
- Max width 제한:
  - Header: `max-w-screen-2xl`
  - Hero: `max-w-[64rem]`
  - Features: `max-w-5xl`

---

### Todo 앱 레이아웃

**구조:**
```
Sidebar (Fixed, w-64)
  ├─ Logo
  ├─ Main Navigation
  ├─ Projects
  └─ User Menu
Main (Flex-1)
  ├─ Header (Title + Actions)
  ├─ Todo List (Scrollable)
  └─ Input (Bottom)
```

**Responsive:**
- Desktop: Sidebar 표시 (`md:flex`)
- Mobile: Sidebar 숨김 (향후 햄버거 메뉴로 구현)

---

## Accessibility

### 현재 구현
- ✅ Semantic HTML (`header`, `main`, `nav`, `section`)
- ✅ Screen reader labels (`sr-only`)
- ✅ Keyboard navigation (기본 Tab 동작)
- ✅ Focus styles (Shadcn 기본값)

### 향후 구현 필요
- [ ] ARIA labels for icons
- [ ] Keyboard shortcuts (e.g., `Cmd+K` for quick add)
- [ ] Focus trap in modals
- [ ] Announcements for dynamic updates

---

## Icons

**라이브러리:** `lucide-react`

**사용 중인 아이콘:**
- `CheckCircle2`: 로고, 완료
- `Inbox`: Inbox 뷰
- `Calendar`: Today 뷰
- `LayoutGrid`: Upcoming 뷰
- `ListTodo`: Filters 뷰
- `User`: 유저 프로필
- `Settings`: 설정
- `Plus`: Todo 추가
- `MoreHorizontal`: Actions 메뉴
- `Trash2`: 삭제
- `ArrowRight`: CTA 버튼

**아이콘 크기:**
- Sidebar: `h-4 w-4`
- Logo: `h-6 w-6`
- Input: `h-4 w-4`

---

## Animation

### Subtle Micro-interactions
- Checkbox 체크 애니메이션 (Radix 기본값)
- Dropdown 메뉴 fade-in
- Hover 상태 transition

### No Excessive Animation
- Linear 스타일에 맞게 최소한의 애니메이션만 사용
- 성능과 접근성 우선

---

## Mobile Responsiveness

### Breakpoints (Tailwind)
- `sm`: 640px
- `md`: 768px (Sidebar 표시 시작)
- `lg`: 1024px
- `xl`: 1280px

### Mobile Optimizations
- Header: 로고만 표시 (`hidden md:flex`)
- Hero: 텍스트 크기 조정 (responsive classes)
- Sidebar: 숨김 (향후 햄버거 메뉴)
- Todo List: 전체 너비 사용

---

## Best Practices

1. **일관성**: 모든 페이지에서 동일한 패턴 사용
2. **피드백**: 모든 액션에 즉각적인 피드백 제공
3. **명확성**: 버튼과 링크는 명확한 레이블 사용
4. **성능**: 불필요한 리렌더링 방지 (React.memo, useMemo 등)
5. **접근성**: WCAG 2.1 AA 기준 준수
