import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BottomNav } from "./BottomNav";

export function Layout({ children, hideNav = false, requireAuth = true }: { children: ReactNode; hideNav?: boolean; requireAuth?: boolean }) {
  const nav = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (requireAuth) {
      const has = typeof window !== "undefined" && localStorage.getItem("ad_profile");
      if (!has) {
        nav({ to: "/login" });
        return;
      }
    }
    setReady(true);
  }, [nav, requireAuth]);

  if (requireAuth && !ready) {
    return <div className="app-shell flex items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  }

  return (
    <div className="app-shell flex flex-col shadow-elevated">
      <div className="flex-1 animate-fade-in pb-2">{children}</div>
      {!hideNav && <BottomNav />}
    </div>
  );
}
