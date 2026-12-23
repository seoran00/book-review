# 📚 책 리뷰 (Book Review)

React와 Supabase로 만든 도서 리뷰 웹 서비스입니다.
책을 읽고 남긴 감상을 **등록 · 조회 · 수정 · 삭제(CRUD)** 할 수 있는 SPA(Single Page Application)입니다.

- **배포 URL**: https://book-review-indol-three.vercel.app
- **GitHub**: https://github.com/seoran00/book-review

---

## 1. 주요 기능

| 기능 | 설명 |
|---|---|
| 리뷰 목록 | 등록된 리뷰를 최신순 카드 목록으로 표시 |
| 리뷰 상세 | 주소의 `:id`로 리뷰 1개를 불러와 표시 |
| 리뷰 등록 | 폼 입력 → 검증 → 저장 → 상세 화면으로 이동 |
| 리뷰 수정 | 기존 값이 채워진 폼에서 내용 수정 |
| 리뷰 삭제 | 삭제 후 목록으로 이동 |
| 상태 처리 | 로딩 / 에러 / 빈 상태를 공통 컴포넌트로 통일 |
| Not Found | 존재하지 않는 주소는 404 페이지 표시 |

## 2. 사용 기술

| 구분 | 기술 |
|---|---|
| UI 라이브러리 | React 18+ |
| 빌드 도구 | Vite |
| 라우팅 | React Router |
| 백엔드(DB) | Supabase |
| 언어 | JavaScript |
| 배포 | Vercel |

## 3. 페이지 구성 (라우트)

| 주소 | 화면 |
|---|---|
| `/` | 홈 |
| `/login` | 로그인 (틀만 구성) |
| `/reviews` | 리뷰 목록 |
| `/reviews/:id` | 리뷰 상세 |
| `/reviews/new` | 새 리뷰 작성 |
| `/profile` | 프로필 |
| `*` | 404 Not Found |

## 4. 폴더 구조

```
src/
├─ pages/        라우트(주소) 하나당 화면 하나
├─ components/   재사용 UI 블록 (Loading, ErrorState, EmptyState, ReviewCard, ReviewList, ReviewForm, Layout 등)
├─ hooks/        커스텀 훅 (useReviews, useReviewDetail, useCreateReview 등)
├─ lib/          Supabase 연결 설정 (supabase.js)
├─ App.jsx       라우트 정의
└─ main.jsx      앱 시작점
```

**설계 기준**
- `pages`는 "어떤 상태일 때 어떤 블록을 보여줄지"만 정합니다.
- `components`는 화면 모양만 담당하고, props로 받은 값에 따라 표시가 달라집니다.
- 데이터를 가져오고 저장하는 코드는 `hooks`로 분리했습니다.
- 로딩/에러/빈 상태는 페이지마다 따로 만들지 않고 공통 컴포넌트를 재사용합니다.

## 5. 로컬 실행 방법

### ① 프로젝트 복제
```bash
git clone https://github.com/seoran00/book-review.git
cd book-review
```

### ② 패키지 설치
```bash
npm install
```

### ③ 환경 변수 설정
프로젝트 최상위 폴더(`package.json`과 같은 위치)에 `.env` 파일을 만들고 아래 두 줄을 넣습니다.

```
VITE_SUPABASE_URL=본인의_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=본인의_SUPABASE_공개용_KEY
```

- Supabase 프로젝트의 API 설정에서 확인할 수 있습니다.
- 공개용(anon / publishable) 키만 사용하고, `service_role` 키는 절대 사용하지 않습니다.
- `.env`는 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다.

### ④ Supabase 테이블 만들기
Supabase의 SQL Editor에서 아래를 실행합니다.

```sql
create table reviews (
  id bigint generated always as identity primary key,
  title text not null,
  author text,
  content text not null,
  rating int default 5,
  created_at timestamptz default now()
);

alter table reviews enable row level security;

create policy "누구나 읽기" on reviews for select using (true);
create policy "누구나 쓰기" on reviews for insert with check (true);
create policy "누구나 수정" on reviews for update using (true);
create policy "누구나 삭제" on reviews for delete using (true);
```

> 학습용으로 누구나 읽고 쓸 수 있게 열어 둔 설정입니다. 실제 서비스에서는 로그인 사용자별 권한 규칙이 필요합니다.

### ⑤ 개발 서버 실행
```bash
npm run dev
```
브라우저에서 `http://localhost:5173`으로 접속합니다.

## 6. 배포

- **호스팅**: Vercel
- Vercel 대시보드의 **Environment Variables**에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 등록해 배포했습니다.

## 7. 배우고 정리한 것

- **컴포넌트**: 화면을 재사용 가능한 블록으로 쪼개면 같은 UI를 여러 곳에서 다시 만들지 않아도 됩니다.
- **props와 state**: props는 부모가 자식에게 넘겨주는 값, state는 컴포넌트가 스스로 기억하는 값입니다.
- **useEffect**: 화면이 나타난 뒤 실행되며, 의존성 배열의 값이 바뀌면 다시 실행됩니다. 이를 이용해 데이터를 요청합니다.
- **비동기 상태 표현**: `loading`, `error`, `data` 세 가지 상태로 로딩 / 실패 / 성공 / 빈 화면을 나눠 보여줍니다.
- **흐름**: 사용자 이벤트(클릭·입력·제출) → 상태 변경 → 렌더링 변화로 이어집니다.

@'

## 📸 배포 사이트 화면 캡처

### 1. 리뷰 목록
![리뷰 목록](./docs/screenshots/deploy-list.png)

### 2. 리뷰 상세
![리뷰 상세](./docs/screenshots/deploy-detail.png)

### 3. 리뷰 등록
![리뷰 등록](./docs/screenshots/deploy-create.png)

### 4. 리뷰 수정
![리뷰 수정](./docs/screenshots/deploy-edit.png)

### 5. 리뷰 삭제
![리뷰 삭제](./docs/screenshots/deploy-delete.png)

### 6. 404 페이지
![404 페이지](./docs/screenshots/deploy-notfound.png)

'@ | Add-Content -Path README.md -Encoding utf8