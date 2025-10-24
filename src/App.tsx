import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import OtpVerify from "./pages/OtpVerify";
import Welcome from "./pages/Welcome";
import { Toaster } from "sonner";
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";

// Layout wrapper that hides nav/header on specific pages
function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const cleanPages = ["/verify-otp", "/welcome"];
  const isCleanPage = cleanPages.includes(location.pathname);

  if (isCleanPage) {
    // Render page alone, clean layout
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
        {children}
      </div>
    );
  }

  // Default layout with header/nav
  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('bg.jpg')] bg-cover bg-center bg-no-repeat px-4 py-6">
      <div className="w-full max-w-lg rounded-2xl shadow-xl p-10 bg-indigo-50 backdrop-blur-md shadow-indigo-100/50 border-1 border-black">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-black mb-2">Authentication</h1>
          <p className="text-black text-lg font-semibold">
            Secure login with OTP verification
          </p>
        </header>

        {/* Navigation */}
        <nav className="flex justify-center gap-8 mb-8 border-b border-gray-300 pb-3">
          {[
            { path: "/register", label: "Register" },
            { path: "/login", label: "Login" },
          ].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-lg font-semibold transition-all ${
                  isActive
                    ? "text-black hover:text-gray-500 border-b-2 border-black pb-1"
                    : "text-black hover:text-gray-500"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <main className="flex justify-center">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState<string | null>(null);

  return (
    <Router>
      {/* Global Toaster — only one in your entire app */}
      <Toaster richColors position="top-center" />

      <Layout>
        <Routes>
          <Route
            path="/register"
            element={<Register onRegistered={(msg) => alert(msg)} />}
          />
          <Route
            path="/login"
            element={<Login onToken={(t) => setToken(t)} />}
          />
          <Route path="/verify-otp" element={<OtpVerify />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>
      </Layout>
    </Router>
  );
}
