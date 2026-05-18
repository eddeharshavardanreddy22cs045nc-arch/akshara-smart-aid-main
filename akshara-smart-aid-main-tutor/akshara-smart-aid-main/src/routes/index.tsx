import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { GraduationCap, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Splash,
  head: () => ({
    meta: [
      { title: "Akshara-Deepa Tutor" },
      { name: "description", content: "AI-powered self-learning companion for SSLC students." },
    ],
  }),
});

function Splash() {
  const nav = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => {
      const has = typeof window !== "undefined" && localStorage.getItem("ad_profile");
      nav({ to: has ? "/dashboard" : "/login" });
    }, 2200);
    return () => clearTimeout(t);
  }, [nav]);

  return (
    <div className="app-shell flex flex-col items-center justify-center bg-gradient-hero text-primary-foreground">
      <div className="flex flex-col items-center gap-6 px-6 text-center animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-3xl bg-white/30" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-sm shadow-elevated">
            <GraduationCap className="h-12 w-12" />
          </div>
        </div>
        <div className="animate-slide-up">
          <h1 className="text-3xl font-bold tracking-tight">Akshara-Deepa Tutor</h1>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-white/85">
            <Sparkles className="h-4 w-4" /> AI-powered self-learning companion
          </p>
        </div>
        <div className="mt-6 flex gap-1.5">
          <span className="h-2 w-2 animate-bounce rounded-full bg-white/80" style={{ animationDelay: "0ms" }} />
          <span className="h-2 w-2 animate-bounce rounded-full bg-white/80" style={{ animationDelay: "150ms" }} />
          <span className="h-2 w-2 animate-bounce rounded-full bg-white/80" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
      <p className="absolute bottom-6 text-xs text-white/70">Empowering rural education · 10th Grade SSLC</p>
    </div>
  );
}
