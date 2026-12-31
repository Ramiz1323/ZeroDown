import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronDown, LogIn, LogOut, UserPlus } from "lucide-react";
import { logout } from "../../features/auth/auth.slice";
import { SquashToggle } from "./LiquidPrimitives";

const NAV_ITEMS = [
  { to: "/", label: "Inspector" },
  { to: "/courses", label: "Courses" },
  { to: "/notifications", label: "Live Feed" },
];

export function GlassNavbar({ compactMode, onToggleCompact }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const navRef = useRef(null);
  const tabRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapperRef = useRef(null);

  const activePath =
    location.pathname.startsWith("/courses")
      ? "/courses"
      : NAV_ITEMS.find((item) => item.to === location.pathname)?.to ?? null;

  useEffect(() => {
    function syncPill() {
      if (!activePath || !tabRefs.current[activePath] || !navRef.current) {
        setPillStyle((prev) => ({ ...prev, opacity: 0 }));
        return;
      }
      const el = tabRefs.current[activePath];
      setPillStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        opacity: 1,
      });
    }

    syncPill();
    window.addEventListener("resize", syncPill);
    return () => window.removeEventListener("resize", syncPill);
  }, [activePath, location.pathname]);

  useEffect(() => {
    function handleOutside(e) {
      if (menuWrapperRef.current && !menuWrapperRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  async function handleLogout() {
    setMenuOpen(false);
    await dispatch(logout());
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#0d1016]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-85"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[11px] font-bold tracking-wider text-[#0d1016]">
            ZD
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight text-white">
              ZeroDown
            </p>
            <p className="text-[11px] text-slate-400">
              Maintenance Console
            </p>
          </div>
        </Link>

        {/* Center Gliding Pill Tabs */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="order-3 relative flex w-full items-center justify-center rounded-full border border-white/[0.08] bg-[#141821] p-1 sm:order-2 sm:w-auto"
        >
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${pillStyle.left}px)`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#242b38] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />

          {NAV_ITEMS.map(({ to, label }) => {
            const isActive = activePath === to;
            return (
              <Link
                key={to}
                ref={(el) => {
                  tabRefs.current[to] = el;
                }}
                to={to}
                className={`relative z-10 flex-1 rounded-full px-4 py-1.5 text-center text-xs font-medium transition-colors duration-200 sm:flex-initial ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="order-2 flex items-center gap-4 sm:order-3">
          <div className="hidden md:block">
            <SquashToggle
              checked={compactMode}
              onChange={onToggleCompact}
              label="Compact"
            />
          </div>

          <div ref={menuWrapperRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              className="flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#141821] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/20 hover:text-white"
            >
              <span className="max-w-[110px] truncate">
                {user ? user.name || user.email : "Account"}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`stitch-card absolute right-0 mt-2 w-48 origin-top-right rounded-xl p-1.5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen
                  ? "pointer-events-auto scale-100 opacity-100"
                  : "pointer-events-none scale-95 opacity-0"
              }`}
            >
              {user ? (
                <>
                  <div className="border-b border-white/[0.08] px-2.5 py-2">
                    <p className="truncate text-xs font-semibold text-white">
                      {user.name}
                    </p>
                    <p className="truncate text-[11px] text-slate-400">
                      {user.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/15"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign out</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Login</span>
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Create account</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
