import { Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useProfile } from "@/lib/store";
import { BottomNav } from "./BottomNav";

export function AppShell({ requireAuth = true, hideNav = false }: { requireAuth?: boolean; hideNav?: boolean }) {
  const [profile] = useProfile();
  const nav = useNavigate();
  useEffect(() => {
    if (requireAuth && profile === null) {
      // wait for hydration
      const t = setTimeout(() => {
        if (!localStorage.getItem("ad_profile")) nav({ to: "/login" });
      }, 50);
      return () => clearTimeout(t);
    }
  }, [profile, requireAuth, nav]);

  return (
    <div className="app-shell flex flex-col shadow-elevated">
      <main className="flex-1 pb-2 animate-fade-in">
        <Outlet />
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
}
