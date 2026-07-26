import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Sun, Moon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

export default function Settings() {
  const { logout } = useAuth();
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem("jte_theme") as "dark" | "light") || "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("jte_theme", theme);
  }, [theme]);

  return (
    <div className="max-w-xl text-white">
      <h1 className="font-display text-2xl font-semibold">Settings</h1>
      <p className="mt-1 text-sm text-white/50">Manage your preferences and account.</p>

      <Card className="mt-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-medium">Appearance</h2>
            <p className="text-sm text-white/50">Just To Earn is dark-theme first by design.</p>
          </div>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm"
          >
            {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
            {theme === "dark" ? "Dark" : "Light"}
          </button>
        </div>
      </Card>

      <Card className="mt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-medium">Notifications</h2>
            <p className="text-sm text-white/50">Get an email when a link is close to expiring.</p>
          </div>
          <input type="checkbox" defaultChecked className="h-5 w-5 accent-primary" />
        </div>
      </Card>

      <Card className="mt-4 border-red-500/20">
        <h2 className="font-medium text-red-400">Danger zone</h2>
        <p className="mt-1 text-sm text-white/50">Sign out of Just To Earn on this device.</p>
        <Button variant="danger" size="sm" className="mt-4" onClick={() => { logout(); toast.success("Logged out"); }}>
          Log out
        </Button>
      </Card>
    </div>
  );
}
