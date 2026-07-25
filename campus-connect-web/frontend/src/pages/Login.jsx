import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { Card, Input, Button } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Could not sign in. Check your credentials.");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-[#F2F6FF] to-white p-6">
      <div className="w-full max-w-[380px]">
        <div className="flex items-center gap-2 justify-center mb-8">
          <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center">
            <Sparkles size={18} className="text-white" />
          </div>
          <span className="text-[19px] font-bold text-ink tracking-tight">Campus Connect</span>
        </div>
        <Card className="p-6">
          <h1 className="text-[15px] font-semibold text-ink mb-5">Sign in</h1>
          <form onSubmit={submit} className="space-y-3">
            <Input placeholder="College email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            {error && <p className="text-[12px] text-red-600">{error}</p>}
            <Button type="submit" className="w-full mt-2">Sign in</Button>
          </form>
          <p className="text-[12px] text-muted text-center mt-5">
            New here? <Link to="/signup" className="text-brand font-medium">Create an account</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
