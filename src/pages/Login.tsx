import Logo from "@/components/Logo";
import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background bg-grid-glow px-5 text-white">
      <Card className="w-full max-w-md">

        {/* Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <Logo />

          <div>
            <h2 className="text-xl font-bold">
              Just To Earn
            </h2>

            <p className="text-xs text-white/50">
              Earn With Just To Earn
            </p>
          </div>
        </Link>

        <h1 className="font-display text-2xl font-semibold">
          Welcome back
        </h1>

        <p className="mt-1 text-sm text-white/50">
          Log in to manage your links.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-4"
        >
          <Input
            id="email"
            type="email"
            label="Email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            id="password"
            type="password"
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-xs text-white/50 hover:text-white"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            isLoading={loading}
            className="w-full"
          >
            Log in
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-white/50">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-primary-light hover:underline"
          >
            Sign up
          </Link>
        </p>

      </Card>
    </div>
  );
}