import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { AppRouter } from "./app/router.jsx";
import { fetchCurrentUser } from "./features/auth/auth.slice.js";
import { GlassNavbar } from "./shared/ui/GlassNavbar.jsx";

const App = () => {
  const dispatch = useDispatch();
  const [compactMode, setCompactMode] = useState(false);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0d1016] text-slate-100">
      <GlassNavbar
        compactMode={compactMode}
        onToggleCompact={setCompactMode}
      />

      <main
        className={`mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 transition-all duration-200 ${
          compactMode ? "py-6" : "py-10"
        }`}
      >
        <AppRouter />
      </main>
    </div>
  );
};

export default App;
