import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const location = useLocation();

  // Check login status whenever the route changes
  const isAuthenticated = Boolean(
    localStorage.getItem("accessToken")
  );

  return (
    <div className="min-h-screen">

      {isAuthenticated && <Header />}

      <Routes>

        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Login />
          }
        />

        <Route
          path="/register"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Register />
          }
        />

        <Route
          path="/"
          element={
            isAuthenticated
              ? <Home />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/cart"
          element={
            isAuthenticated
              ? <Cart />
              : <Navigate to="/login" replace />
          }
        />

      </Routes>
    </div>
  );
}

export default App;