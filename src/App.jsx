import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useState } from "react";
import { useEffect } from "react";
import { useCart } from "./context/CartContext";
import Checkout from "./pages/Checkout";
import { Bounce, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/Footer";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";


function App() {

  // const isAuthenticated = Boolean(
  //   localStorage.getItem("accessToken")
  // );

  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("accessToken"))
  );

  const { loadCart, resetCart } = useCart();

  useEffect(() => {
    if (isAuthenticated) {
      loadCart().catch((error) => {
        console.error("cart loading failed", error);
      })
    }
    else {
      resetCart();
    }
  }, [isAuthenticated, loadCart])


  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-300">

      {isAuthenticated && (
        <Header setIsAuthenticated={setIsAuthenticated} />
      )}

      <main className="flex-1">
        <Routes>

          <Route
            path="/login"
            element={
              isAuthenticated
                ? <Navigate to="/" replace />
                : <Login setIsAuthenticated={setIsAuthenticated} />
            }
          />

          <Route
            path="/register"
            element={
              isAuthenticated
                ? <Navigate to="/" replace />
                : <Register setIsAuthenticated={setIsAuthenticated} />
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

          <Route
            path="/checkout"
            element={
              isAuthenticated
                ? <Checkout />
                : <Navigate to="/login" replace />
            }
          />

          <Route
            path="/privacy-policy"
            element={
              isAuthenticated
                ? <PrivacyPolicy />
                : <Navigate to="/login" replace />
            }
          />

          <Route
            path="/terms"
            element={
              isAuthenticated
                ? <TermsConditions />
                : <Navigate to="/login" replace />
            }
          />

        </Routes>
      </main>

      {/* Footer */}
      {isAuthenticated && <Footer />}

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />

    </div>
  );

}

export default App;