import { Link, useLocation } from "@tanstack/react-router";
import { Home, BookOpen, BarChart3, Sparkles, Settings } from "lucide-react";

const items = [
  { to: "/dashboard", label: "Home", Icon: Home },
  { to: "/subjects", label: "Subjects", Icon: BookOpen },
  { to: "/analytics", label: "Stats", Icon: BarChart3 },
  { to: "/recommendations", label: "AI", Icon: Sparkles },
  { to: "/settings", label: "Settings", Icon: Settings },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="sticky bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <ul className="grid grid-cols-5">
        {items.map(({ to, label, Icon }) => {
          const active = pathname === to || (to !== "/dashboard" && pathname.startsWith(to));
          return (
            <li key={to}>
              <Link
                to={to}
                className={`flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-full transition ${active ? "bg-primary/10" : ""}`}>
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
