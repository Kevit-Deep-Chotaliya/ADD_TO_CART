import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useState } from "react";

function App() {

  // const isAuthenticated = Boolean(
  //   localStorage.getItem("accessToken")
  // );

  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("accessToken"))  
);

  return (
    <div className="min-h-screen">

      {isAuthenticated && <Header setIsAuthenticated= {setIsAuthenticated} /> }

      <Routes>

        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Login setIsAuthenticated= {setIsAuthenticated}/>
          }
        />

        <Route
          path="/register"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Register setIsAuthenticated= {setIsAuthenticated} />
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