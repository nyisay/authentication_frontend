import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface RegisterProps {
  onRegistered?: (msg: string) => void;
}

type Strength = "Weak" | "Medium" | "Strong";

function getPasswordStrength(password: string): { score: number; label: Strength } {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 2) return { score: (score / 5) * 100, label: "Weak" };
  if (score === 3 || score === 4) return { score: (score / 5) * 100, label: "Medium" };
  return { score: 100, label: "Strong" };
}

export default function Register({ onRegistered }: RegisterProps) {
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const { score, label } = getPasswordStrength(password);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:4000/api/register",
        { username, password, email },
        { withCredentials: true }
      );

      onRegistered?.("Registered OK");
      toast.success("Registration successful! You can now log in.");
      navigate("/login");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.error || err.message);
      } else {
        toast.error("Something went wrong during registration");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="max-w-md mx-auto shadow-lg border bg-gradient-to-br from-indigo-200 via-white to-indigo-100">

      <form onSubmit={submit}>
        <CardHeader className="text-center">
          <h2 className="text-2xl font-bold text-indigo-700">Create an Account</h2>
          <p className="text-gray-900 text-sm mt-1">Sign up to get started</p>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
              <Input
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="pl-10"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
              <Input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="pl-10"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
              <Input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create password"
                className="pl-10 pr-10"
              />
              <div
                className="absolute right-3 top-2.5 text-gray-400 w-5 h-5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </div>
            </div>

            {password && (
              <div className="mt-3 space-y-2">
                <Progress
                  value={score}
                  className={`h-2 rounded-lg transition-all ${
                    label === "Weak"
                      ? "[&>div]:bg-red-500"
                      : label === "Medium"
                      ? "[&>div]:bg-yellow-400"
                      : "[&>div]:bg-green-500"
                  }`}
                />
                <Alert className="rounded-lg">
                  <AlertTitle>Password Strength: {label}</AlertTitle>
                  <AlertDescription>
                    {label === "Weak" &&
                      "Try adding more characters, numbers, and symbols."}
                    {label === "Medium" &&
                      "Good, but you can make it stronger with more complexity."}
                    {label === "Strong" && "Your password is strong."}
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </div>
        </CardContent>

        <br />

        <CardFooter className="flex flex-col space-y-3">
          <Button type="submit" variant="default" disabled={loading} className="w-full py-2 bg-gray-700 text-white rounded-lg">
            {loading ? "Registering..." : "Register"}
          </Button>
          <p className="text-center text-gray-700 text-sm font-semibold">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-600 font-semibold cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
