import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { useProfile, useTheme } from "@/lib/store";
import { Moon, Sun, LogOut, User, Trash2, Info } from "lucide-react";

export const Route = createFileRoute("/settings")({ component: Settings });

function Settings() {
  const [profile, setProfile] = useProfile();
  const [theme, setTheme] = useTheme();
  const nav = useNavigate();

  const reset = () => {
    if (!confirm("Reset all progress and quiz history?")) return;
    localStorage.removeItem("ad_progress");
    localStorage.removeItem("ad_scores");
    localStorage.removeItem("ad_streak");
    location.reload();
  };

  const logout = () => {
    setProfile(null);
    localStorage.removeItem("ad_profile");
    nav({ to: "/login" });
  };

  return (
    <Layout>
      <PageHeader title="Settings" back={false} />

      <section className="mx-5 mt-4 rounded-2xl bg-gradient-primary p-4 text-primary-foreground shadow-card">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
            <User className="h-6 w-6" />
          </div>
          <div>
            <p className="text-base font-bold">{profile?.name ?? "Student"}</p>
            <p className="text-xs text-white/85">{profile?.className}</p>
          </div>
        </div>
      </section>

      <section className="px-5 pt-6">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preferences</h2>
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex w-full items-center gap-3 p-4 text-left hover:bg-muted/40"
          >
            {theme === "dark" ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
            <div className="flex-1">
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground capitalize">{theme} mode</p>
            </div>
            <span className={`flex h-6 w-11 items-center rounded-full p-0.5 transition ${theme === "dark" ? "bg-primary" : "bg-muted"}`}>
              <span className={`h-5 w-5 rounded-full bg-card shadow transition ${theme === "dark" ? "translate-x-5" : ""}`} />
            </span>
          </button>
        </div>
      </section>

      <section className="px-5 pt-6">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Data</h2>
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <button onClick={reset} className="flex w-full items-center gap-3 border-b border-border p-4 text-left hover:bg-muted/40">
            <Trash2 className="h-5 w-5 text-destructive" />
            <div className="flex-1">
              <p className="text-sm font-medium">Reset progress</p>
              <p className="text-xs text-muted-foreground">Clear chapters and quiz history</p>
            </div>
          </button>
          <button onClick={logout} className="flex w-full items-center gap-3 p-4 text-left hover:bg-muted/40">
            <LogOut className="h-5 w-5 text-destructive" />
            <div className="flex-1">
              <p className="text-sm font-medium">Sign out</p>
              <p className="text-xs text-muted-foreground">Remove profile from this device</p>
            </div>
          </button>
        </div>
      </section>

      <section className="px-5 py-6">
        <div className="rounded-2xl border border-dashed border-border p-4 text-center">
          <Info className="mx-auto h-5 w-5 text-muted-foreground" />
          <p className="mt-2 text-xs font-semibold">Akshara-Deepa Tutor</p>
          <p className="text-[11px] text-muted-foreground">v1.0 · Offline-first · Made for SSLC students</p>
        </div>
      </section>
    </Layout>
  );
}
