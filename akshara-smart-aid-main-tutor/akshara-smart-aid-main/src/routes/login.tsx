import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useProfile } from "@/lib/store";
import { GraduationCap, ArrowRight, User } from "lucide-react";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const [, setProfile] = useProfile();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [className, setClassName] = useState("Class 10 (SSLC)");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setProfile({ name: name.trim(), className });
    nav({ to: "/dashboard" });
  };

  return (
    <div className="app-shell flex flex-col bg-background">
      <div className="bg-gradient-hero px-6 pb-10 pt-12 text-primary-foreground">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
          <GraduationCap className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-bold">Welcome, scholar 👋</h1>
        <p className="mt-1 text-sm text-white/85">Let's set up your learning journey.</p>
      </div>

      <form onSubmit={submit} className="-mt-6 flex flex-1 flex-col gap-5 rounded-t-3xl bg-background px-6 pt-8">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your name</label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aarav Kumar"
              className="h-12 w-full rounded-xl border border-input bg-card pl-10 pr-3 text-sm outline-none ring-ring/40 focus:ring-2"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Class</label>
          <div className="grid grid-cols-2 gap-2">
            {["Class 9", "Class 10 (SSLC)", "Class 11", "Class 12"].map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setClassName(c)}
                className={`h-12 rounded-xl border text-sm font-medium transition ${
                  className === c
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-foreground hover:border-primary/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!name.trim()}
          className="mt-auto mb-8 flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-elevated transition active:scale-95 disabled:opacity-50"
        >
          Start Learning <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
