import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { Card, Input, Button } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", major: "", password: "" });
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Could not create account.");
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
          <h1 className="text-[15px] font-semibold text-ink mb-5">Create your account</h1>
          <form onSubmit={submit} className="space-y-3">
            <Input placeholder="Full name" value={form.name} onChange={update("name")} required />
            <Input placeholder="College email" type="email" value={form.email} onChange={update("email")} required />
            <Input placeholder="Major / Year (e.g. CS, Yr 3)" value={form.major} onChange={update("major")} />
            <Input placeholder="Password" type="password" value={form.password} onChange={update("password")} required />
            {error && <p className="text-[12px] text-red-600">{error}</p>}
            <Button type="submit" className="w-full mt-2">Create account</Button>
          </form>
          <p className="text-[12px] text-muted text-center mt-5">
            Already have an account? <Link to="/login" className="text-brand font-medium">Sign in</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
