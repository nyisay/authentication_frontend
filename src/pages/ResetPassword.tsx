import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !newPassword || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:4000/api/reset-password", {
        token,
        newPassword,
      });
      toast.success(res.data.message || "Password reset successful!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err: unknown) {
      console.error(err);
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.error || "Failed to reset password");
      } else {
        toast.error("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="w-full max-w-md bg-white/40 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-white/30 mx-auto mt-2 bg-gradient-to-br from-indigo-200 via-white to-indigo-100">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-indigo-700">
            Reset Password
          </h1>
          <p className="text-gray-800 mt-1">
            Enter your reset token and new password
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-gray-700 font-medium text-sm">
              Reset Token
            </label>
            <Input
              type="text"
              placeholder="Paste your reset token here"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium text-sm">
              New Password
            </label>
            <Input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium text-sm">
              Confirm Password
            </label>
            <Input
              type="password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-gray-700 text-white rounded-lg text-md"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </Button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Remember your password?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-700 hover:underline cursor-pointer font-medium"
            >
              Back to Login
            </span>
          </p>
        </form>
      </div>
    </>
  );
}
