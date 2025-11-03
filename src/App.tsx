import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import SearchIndex from "./pages/Search/Index";
import SearchDetail from "./pages/Search/Detail";
import SearchEdit from "./pages/Search/Edit";
import Members from "./pages/Member/Index";
import MemberDetail from "./pages/Member/Detail";
import Login from "./pages/Auth/Login";
import { useAuth } from "./hooks/useAuth";
import type { JSX } from "react/jsx-runtime";

// 🔒 未ログインなら /login に飛ばすコンポーネント
function PrivateRoute({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();

  if (loading) return <div>読み込み中...</div>; // 認証状態が確定するまで待つ
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ログイン画面（誰でもアクセス可） */}
        <Route path="/login" element={<Login />} />

        {/* 🔒 認証が必要なページたち */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/results"
          element={
            <PrivateRoute>
              <SearchIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/detail"
          element={
            <PrivateRoute>
              <SearchDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/add"
          element={
            <PrivateRoute>
              <SearchEdit />
            </PrivateRoute>
          }
        />
        <Route
          path="/members"
          element={
            <PrivateRoute>
              <Members />
            </PrivateRoute>
          }
        />
        <Route
          path="/members/detail"
          element={
            <PrivateRoute>
              <MemberDetail />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
