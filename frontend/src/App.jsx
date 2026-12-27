import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { AppRouter } from "./app/router.jsx";
import { fetchCurrentUser } from "./features/auth/auth.slice.js";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <main>
      <AppRouter />
    </main>
  );
};

export default App;
