import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import type { QuizAttempt } from "@/lib/store";
import { Trophy, Target, Clock, AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

export const Route = createFileRoute("/result")({ component: Result });

function Result() {
  const nav = useNavigate();
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  useEffect(() => {
    const raw = sessionStorage.getItem("ad_last_attempt");
    if (!raw) { nav({ to: "/dashboard" }); return; }
    setAttempt(JSON.parse(raw));
  }, [nav]);

  if (!attempt) return null;
  const pct = Math.round((attempt.score / attempt.total) * 100);
  const grade = pct >= 80 ? "Excellent" : pct >= 60 ? "Good" : pct >= 40 ? "Keep going" : "Needs practice";
  const color = pct >= 80 ? "success" : pct >= 60 ? "primary" : pct >= 40 ? "warning" : "destructive";
  const mins = Math.floor(attempt.timeSec / 60);
  const secs = attempt.timeSec % 60;

  return (
    <Layout>
      <PageHeader title="Quiz Result" subtitle={`${attempt.subject.toUpperCase()} · ${grade}`} />
      <section className="mx-5 mt-4 overflow-hidden rounded-3xl bg-gradient-hero p-6 text-primary-foreground shadow-elevated">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <Trophy className="h-8 w-8" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-white/75">Your score</p>
            <p className="text-4xl font-bold leading-none">{pct}%</p>
            <p className="mt-1 text-sm text-white/85">{attempt.score} / {attempt.total} correct</p>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
        </div>
      </section>

      <section className="grid grid-cols-3 gap-2 px-5 pt-4">
        <Stat icon={<CheckCircle2 className="h-4 w-4 text-success" />} label="Correct" value={attempt.score} />
        <Stat icon={<AlertCircle className="h-4 w-4 text-destructive" />} label="Wrong" value={attempt.total - attempt.score} />
        <Stat icon={<Clock className="h-4 w-4 text-primary" />} label="Time" value={`${mins}:${String(secs).padStart(2, "0")}`} />
      </section>

      {attempt.wrong.length > 0 && (
        <section className="px-5 pt-6">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Target className="h-4 w-4" /> Review wrong answers
          </h2>
          <div className="space-y-3">
            {attempt.wrong.map((w, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-4 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{w.topic}</p>
                <p className="mt-1.5 text-sm font-medium leading-snug">{w.q}</p>
                <div className="mt-3 space-y-1.5 text-xs">
                  <p className="flex items-center gap-1.5 text-destructive"><span className="font-semibold">Your answer:</span> {w.chosen}</p>
                  <p className="flex items-center gap-1.5 text-success"><span className="font-semibold">Correct:</span> {w.correct}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="px-5 py-6">
        <Link to="/recommendations" className="flex items-center justify-between rounded-2xl bg-gradient-primary p-4 text-primary-foreground shadow-elevated active:scale-95 transition">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5" />
            <div>
              <p className="text-sm font-semibold">View AI recommendations</p>
              <p className="text-xs text-white/85">Personalized next steps</p>
            </div>
          </div>
          <span className="text-lg">→</span>
        </Link>
      </section>
    </Layout>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3 text-center shadow-card">
      <div className="flex justify-center">{icon}</div>
      <p className="mt-1.5 text-base font-bold">{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
