import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

interface LoginProps {
  onToken?: (token: string) => void;
}

export default function Login({ onToken }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:4000/api/login",
        { email, password },
        { withCredentials: true }
      );

      if (res.data.message === "OTP sent to your email") {
        toast.success("OTP sent. Please verify.");
        navigate("/verify-otp", { state: { email } });
      } else if (res.data.token) {
        onToken?.(res.data.token);
        toast.success("Logged in successfully.");
        navigate("/welcome");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.error || "Login failed");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 rounded-2xl shadow-lg space-y-5 bg-gradient-to-br from-indigo-200 via-white to-indigo-100"
    >
      <div className="text-center mb-2">
        <h2 className="text-2xl font-bold text-indigo-700">Welcome Back</h2>
        <p className="text-gray-900 text-sm mt-2">Log in to your account</p>
      </div>

      <div>
        <label>Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full pl-10 py-2 border rounded-lg"
          />
        </div>
      </div>

      <div>
        <label>Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full pl-10 py-2 border rounded-lg"
          />
          <div
            className="absolute right-3 top-2.5 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </div>
        </div>
        <div className="text-right mt-1">
          <button
            type="button"
            className="text-indigo-600 hover:underline text-sm font-semibold"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot password?
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 bg-gray-700 text-white rounded-lg"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
