import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import netflix_spinner from "./assets/netflix_spinner.gif";
import { auth, logout } from "./firebase";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Player from "./pages/Player/Player";

const GUEST_SESSION_KEY = "nflix_guest";

const App = () => {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(() => !auth);
  const [isGuest, setIsGuest] = useState(() => {
    try {
      return sessionStorage.getItem(GUEST_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!auth) {
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleGuestLogin = () => {
    try {
      sessionStorage.setItem(GUEST_SESSION_KEY, "1");
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setIsGuest(true);
  };

  const handleLogout = async () => {
    try {
      sessionStorage.removeItem(GUEST_SESSION_KEY);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setIsGuest(false);
    await logout();
  };

  const isAuthenticated = Boolean(user) || isGuest;

  if (!authReady && !isGuest) {
    return (
      <div className="login-spinner">
        <img src={netflix_spinner} alt="Loading" />
      </div>
    );
  }

  return (
    <div>
      <ToastContainer theme="dark" />
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Home onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <Login onGuestLogin={handleGuestLogin} />
            )
          }
        />
        <Route
          path="/player/:id"
          element={
            isAuthenticated ? <Player /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />}
        />
      </Routes>
    </div>
  );
};

export default App;
