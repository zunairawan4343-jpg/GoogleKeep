import React, { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import { useNotesStore } from "./Store/Zustand";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Login";
import Register from "./Components/Register";

const ProtectedRoute = ({ children }) => {
  const currentUser = useNotesStore((state) => state.currentUser);

  if (!currentUser) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  const { currentUser } = useNotesStore();
  const [authChecked, setAuthChecked] = useState(false);

  // Optional: check Firebase on refresh but do not auto-login
  useEffect(() => {
    setAuthChecked(true); // Allow routes to render after initial load
  }, []);

  if (!authChecked) return null; // prevents UI flicker

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#202124]">
        <Routes>
          {/* Default route */}
          <Route
            path="/"
            element={
              currentUser ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
            }
          />

          {/* Auth pages */}
          <Route
            path="/login"
            element={currentUser ? <Navigate to="/dashboard" replace /> : <Login />}
          />

          <Route
            path="/register"
            element={currentUser ? <Navigate to="/dashboard" replace /> : <Register />}
          />

          {/* Protected dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Navbar />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
