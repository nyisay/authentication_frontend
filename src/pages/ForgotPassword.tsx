import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { toast } from "sonner";


export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:4000/api/forgot-password", { email });
      toast.success(res.data.message || "Reset token sent!");

      navigate("/reset-password", { state: { email } });
    } catch (err: unknown) {
      if(axios.isAxiosError(err)){
      toast.error(err.response?.data?.error || "Failed to send reset token");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-gradient-to-br from-indigo-200 via-white to-indigo-100 rounded-2xl shadow-lg space-y-5">
      <h2 className="text-xl font-bold text-center">Forgot Password?</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full pl-10 py-2 border rounded-lg"
          />
        </div>
        <button type="submit" disabled={loading} className="w-full py-1 my-2 bg-green-500 text-white rounded-xl">
          {loading ? "Sending..." : "Send Reset Token"}
        </button>
      </form>
    </div>
  );
}
