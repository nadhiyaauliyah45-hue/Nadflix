import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import RequireAuth from "./components/RequireAuth";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import MovieDetail from "./pages/MovieDetail";
import Admin from "./pages/Admin";
import { useApp } from "./context/AppContext";

export default function App() {
  const { t, user } = useApp();

  return (
    <>
      {/* Navbar hanya tampil setelah login */}
      {user && <Navbar />}

      <Routes>
        {/* Halaman awal: login */}
        <Route path="/" element={<Login />} />

        {/* Halaman yang membutuhkan login */}
        <Route element={<RequireAuth />}>
          <Route path="/home" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/admin" element={<Admin />} />
        </Route>

        <Route
          path="*"
          element={<p className="p-20 text-center text-tx2">{t("notFound")}</p>}
        />
      </Routes>

      {user && (
        <footer className="border-t border-bd p-8 text-center text-sm text-tx2">
          © NADFLIX · {t("footer.attr")}
          <br />
          {t("watch.attr")}
        </footer>
      )}
    </>
  );
}
