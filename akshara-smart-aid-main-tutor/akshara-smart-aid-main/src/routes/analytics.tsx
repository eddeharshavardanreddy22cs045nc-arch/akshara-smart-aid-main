import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SUBJECTS, type SubjectId } from "@/lib/data";
import { useProgress, useScores } from "@/lib/store";
import { TrendingUp, TrendingDown, Minus, Brain } from "lucide-react";

export const Route = createFileRoute("/analytics")({ component: Analytics });

function Analytics() {
  const [scores] = useScores();
  const [progress] = useProgress();

  const stats = useMemo(() => {
    return SUBJECTS.map((s) => {
      const subjectScores = scores.filter((a) => a.subject === s.id);
      const avg = subjectScores.length
        ? Math.round(
            (subjectScores.reduce((acc, a) => acc + (a.score / a.total) * 100, 0) / subjectScores.length),
          )
        : 0;
      const done = s.chapters.filter((c) => progress[s.id]?.[c]).length;
      const completion = Math.round((done / s.chapters.length) * 100);
      return { ...s, avg, completion, attempts: subjectScores.length };
    });
  }, [scores, progress]);

  // Radar chart points
  const cx = 110, cy = 110, R = 85;
  const labels: { id: SubjectId; name: string }[] = [
    { id: "math", name: "Math" },
    { id: "science", name: "Science" },
    { id: "social", name: "Social" },
  ];
  const points = labels.map((l, i) => {
    const angle = (Math.PI * 2 * i) / 3 - Math.PI / 2;
    const v = (stats.find((s) => s.id === l.id)?.avg ?? 0) / 100;
    return {
      x: cx + Math.cos(angle) * R * v,
      y: cy + Math.sin(angle) * R * v,
      lx: cx + Math.cos(angle) * (R + 18),
      ly: cy + Math.sin(angle) * (R + 18),
      name: l.name,
    };
  });
  const polyPoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <Layout>
      <PageHeader title="Strength Map" subtitle="Visualize your performance" back={false} />

      <section className="px-5 pt-4">
        <div className="rounded-3xl bg-card p-4 shadow-card">
          <div className="flex justify-center">
            <svg width="220" height="220" viewBox="0 0 220 220">
              {gridLevels.map((lv) => {
                const pts = labels.map((_, i) => {
                  const a = (Math.PI * 2 * i) / 3 - Math.PI / 2;
                  return `${cx + Math.cos(a) * R * lv},${cy + Math.sin(a) * R * lv}`;
                }).join(" ");
                return <polygon key={lv} points={pts} fill="none" stroke="currentColor" className="text-border" strokeWidth="1" />;
              })}
              {labels.map((_, i) => {
                const a = (Math.PI * 2 * i) / 3 - Math.PI / 2;
                return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke="currentColor" className="text-border" strokeWidth="1" />;
              })}
              <polygon points={polyPoints} fill="oklch(0.55 0.22 275 / 0.25)" stroke="oklch(0.55 0.22 275)" strokeWidth="2" />
              {points.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="4" fill="oklch(0.55 0.22 275)" />
                  <text x={p.lx} y={p.ly} textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-[11px] font-semibold">{p.name}</text>
                </g>
              ))}
            </svg>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">Average quiz performance across subjects</p>
        </div>
      </section>

      <section className="px-5 pt-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Subject Breakdown</h2>
        <div className="space-y-3">
          {stats.map((s) => {
            const trend = s.avg >= 70 ? "up" : s.avg >= 40 ? "flat" : "down";
            const TIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
            const tColor = trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-warning";
            return (
              <div key={s.id} className="rounded-2xl border border-border bg-card p-4 shadow-card">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl text-white ${s.gradient}`}>{s.emoji}</div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.attempts} quiz attempt{s.attempts === 1 ? "" : "s"}</p>
                  </div>
                  <div className="text-right">
                    <p className={`flex items-center gap-1 text-sm font-bold ${tColor}`}><TIcon className="h-3.5 w-3.5" />{s.avg}%</p>
                    <p className="text-[10px] text-muted-foreground">avg score</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
                    <span>Syllabus</span><span>{s.completion}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className={`h-full rounded-full ${s.gradient}`} style={{ width: `${s.completion}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-5 py-6">
        <Link to="/recommendations" className="flex items-center justify-between rounded-2xl bg-gradient-primary p-4 text-primary-foreground shadow-elevated active:scale-95 transition">
          <div className="flex items-center gap-3">
            <Brain className="h-5 w-5" />
            <p className="text-sm font-semibold">Get smart suggestions</p>
          </div>
          <span>→</span>
        </Link>
      </section>
    </Layout>
  );
}
