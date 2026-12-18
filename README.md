# 📚 책 리뷰 (Book Review)

책을 읽고 느낀 점과 감상을 기록하고 관리할 수 있는 웹 애플리케이션입니다.

## 1. 프로젝트 소개

React와 Supabase를 활용하여 도서 리뷰를 등록하고 관리할 수 있는 웹사이트입니다.

사용자가 작성한 리뷰를 데이터베이스에 저장하고, 필요할 때 조회하거나 수정 및 삭제할 수 있도록 구현했습니다.

## 2. 주요 기능

- **서평 목록 조회**: 등록된 서평 목록 확인
- **서평 상세 조회**: 개별 서평의 상세 내용 확인
- **서평 등록**: 새로운 도서 리뷰 작성
- **서평 수정**: 기존에 작성한 리뷰 내용 수정
- **서평 삭제**: 불필요한 리뷰 삭제

## 3. 사용 기술

| 구분 | 기술 |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Database | Supabase |
| Language | JavaScript |
| Version Control | Git, GitHub |
| Deployment | Vercel |

## 4. 실행 방법

### ① 프로젝트 복제

```bash
git clone https://github.com/seoran00/book-review.git
```

### ② 프로젝트 폴더 이동

```bash
cd book-review
```

### ③ 패키지 설치

```bash
npm install
```

### ④ 환경 변수 설정

프로젝트 최상위 폴더에 `.env` 파일을 생성하고 다음 항목을 설정합니다.

```env
VITE_SUPABASE_URL=본인의_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=본인의_SUPABASE_PUBLISHABLE_KEY
```

실제 URL과 키는 Supabase 프로젝트 설정에서 확인할 수 있습니다.

### ⑤ 개발 서버 실행

```bash
npm run dev
```

## 5. 배포

- **Hosting**: Vercel
- **Repository**: https://github.com/seoran00/book-review

## 6. 개발 목적

React 기반의 프론트엔드 개발 과정과 Supabase를 활용한 데이터베이스 연동을 학습하고, 실제 CRUD 기능을 갖춘 웹 애플리케이션을 구현하는 것을 목표로 제작했습니다.

---

**Book Review Project**