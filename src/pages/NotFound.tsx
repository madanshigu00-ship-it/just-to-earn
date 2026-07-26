import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background bg-grid-glow px-5 text-center text-white">
      <span className="font-display text-7xl font-semibold text-gradient">404</span>
      <h1 className="mt-4 text-xl font-medium">This link doesn't exist</h1>
      <p className="mt-2 max-w-sm text-sm text-white/50">
        The page you're looking for was moved, deleted, or never existed.
      </p>
      <Link to="/" className="mt-6">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}
