import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, Languages, LogOut } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { theme, toggle, lang, setLang, t, user, logout } = useApp();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isAdmin = ["admin", "superadmin"].includes(user?.role);

  const linkClass = ({ isActive }) =>
    `border-b-2 py-1 text-lg font-semibold transition ${
      isActive
        ? "border-gold text-tx"
        : "border-transparent text-tx2 hover:text-tx"
    }`;

  const iconButton =
    "grid h-12 place-items-center rounded-full border border-bd bg-card " +
    "transition hover:shadow-[0_0_18px_var(--gold)]";

  return (
    <nav
      className={[
        "sticky top-0 z-20 flex flex-wrap items-center gap-x-8 gap-y-3",
        "border-b border-bd bg-bg px-[5vw] transition-all",
        scrolled ? "py-2" : "py-4",
      ].join(" ")}
    >
      <Link to="/home" aria-label="NADFLIX">
        <img
          src="/logo.png"
          alt="NADFLIX"
          className={`transition-all ${scrolled ? "h-10" : "h-14"} ${
            theme === "light" ? "brightness-75 saturate-150" : ""
          }`}
        />
      </Link>

      <div className="ml-auto flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
        <NavLink to="/home" className={linkClass}>
          {t("nav.home")}
        </NavLink>

        <NavLink to="/catalog" className={linkClass}>
          {t("nav.catalog")}
        </NavLink>

        {isAdmin && (
          <NavLink to="/admin" className={linkClass}>
            {t("nav.admin")}
          </NavLink>
        )}

        <button
          onClick={() => setLang(lang === "id" ? "en" : "id")}
          aria-label={t("lang.switch")}
          title={t("lang.switch")}
          className={`${iconButton} gap-2 px-4 text-base`}
        >
          <span className="flex items-center gap-2">
            <Languages size={20} />
            <span className="font-mono text-sm">{lang.toUpperCase()}</span>
          </span>
        </button>

        <button
          onClick={toggle}
          aria-label={t("theme.toggle")}
          title={t("theme.toggle")}
          className={`${iconButton} w-12`}
        >
          {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        <button
          onClick={logout}
          className={[
            "flex items-center gap-2 text-lg font-semibold text-tx2",
            "transition hover:text-tx",
          ].join(" ")}
        >
          <LogOut size={20} />
          <span>{t("nav.logout")}</span>
          <span className="hidden text-sm font-normal md:inline">
            ({user?.name})
          </span>
        </button>
      </div>
    </nav>
  );
}
