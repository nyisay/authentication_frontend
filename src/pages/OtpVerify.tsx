import { useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

export default function OtpVerify() {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Expect email from login navigate() state
  const { email } = location.state as { email: string };

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < otp.length - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text");
    if (!new RegExp(`^[0-9]{${otp.length}}$`).test(text)) return;
    const digits = text.split("");
    setOtp(digits);
    digits.forEach((d, i) => {
      if (inputsRef.current[i]) inputsRef.current[i]!.value = d;
    });
    inputsRef.current[otp.length - 1]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const code = otp.join("");
      const res = await axios.post(
        "http://localhost:4000/api/verify-otp",
        { otp: code, email },
        { withCredentials: true }
      );

      if (res.data.token) {
        toast.success("Account verified successfully!");
        navigate("/welcome");
      } else {
        toast.error("Invalid or expired OTP");
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.error || "Failed to verify OTP");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:4000/api/resend-otp",
        { email },
        { withCredentials: true }
      );

      toast.success(res.data.message || "OTP resent successfully");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.error || "Failed to resend OTP");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-auto flex items-center justify-center px-6 py-6 rounded-xl">
      <div className="max-w-md mx-auto text-center bg-gradient-to-br from-white via-indigo-100 to-white px-6 sm:px-8 py-10 rounded-xl shadow-2xl border border-gray-300">
        <header className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Email Verification</h1>
          <p className="text-[15px] text-slate-500">
            Verification code sent to <b>{email}</b>.
          </p>
        </header>

        <form onSubmit={handleVerify}>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputsRef.current[i] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                defaultValue={digit}
                onChange={(e) => handleChange(e.target.value, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                onPaste={handlePaste}
                className="w-12 h-14 text-center text-2xl font-mono text-slate-900 
               bg-slate-100 border border-black hover:border-indigo-700 
               rounded p-4 outline-none focus:bg-white focus:border-black
               focus:ring-2 focus:ring-indigo-100"
              />
            ))}
          </div>

          <div className="max-w-[260px] mx-auto mt-8">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex justify-center whitespace-nowrap rounded-lg 
                         bg-gray-700 px-3.5 py-2.5 text-sm font-mono text-white 
                         shadow-sm hover:bg-gray-800 focus:outline-none focus:ring 
                         focus:ring-indigo-300 transition-colors duration-150 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify Account"}
            </button>
          </div>
        </form>

        <div className="text-sm text-slate-500 mt-4">
          Didn't receive code?{" "}
          <button
            type="button"
            disabled={loading}
            onClick={handleResend}
            className="font-medium text-indigo-500 hover:text-indigo-600 disabled:opacity-50"
          >
            Resend
          </button>
        </div>
      </div>
    </div>
  );
}
