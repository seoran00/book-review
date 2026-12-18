import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <header>
        <nav style={{ display: "flex", gap: "16px", padding: "16px" }}>
          <Link to="/">홈</Link>
          <Link to="/reviews">리뷰 목록</Link>
          <Link to="/reviews/new">새 리뷰</Link>
          <Link to="/profile">프로필</Link>
          <Link to="/login">로그인</Link>
        </nav>
      </header>
      <main style={{ padding: "16px" }}>
        <Outlet />
      </main>
    </div>
  );
}