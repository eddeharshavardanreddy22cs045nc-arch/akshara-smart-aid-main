import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import { Layout } from "@/components/Layout";
import { SUBJECTS } from "@/lib/data";
import { QUOTES } from "@/lib/data";
import { useProfile, useProgress, useScores, useStreak, bumpStreak } from "@/lib/store";
import { Flame, Target, Sparkles, BookOpen, Brain, ChevronRight, Trophy } from "lucide-react";

export const Route = createFileRoute("/dashboard")({ component: Dashboard });

function Dashboard() {
  const [profile] = useProfile();
  const [progress] = useProgress();
  const [scores] = useScores();
  const [streak, setStreak] = useStreak();

  useEffect(() => { setStreak((s) => bumpStreak(s)); }, [setStreak]);

  const quote = useMemo(() => QUOTES[new Date().getDate() % QUOTES.length], []);
  const totalChapters = SUBJECTS.reduce((a, s) => a + s.chapters.length, 0);
  const doneChapters = SUBJECTS.reduce(
    (a, s) => a + s.chapters.filter((c) => progress[s.id]?.[c]).length,
    0,
  );
  const overall = Math.round((doneChapters / totalChapters) * 100);
  const recent = scores.slice(-1)[0];

  return (
    <Layout>
      <section className="bg-gradient-hero rounded-b-3xl px-5 pb-8 pt-6 text-primary-foreground shadow-elevated">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-white/70">Welcome back</p>
            <h1 className="mt-0.5 text-2xl font-bold">{profile?.name ?? "Student"} 👋</h1>
            <p className="mt-1 text-sm text-white/85">{profile?.className ?? ""}</p>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white/15 px-3 py-2 backdrop-blur">
            <Flame className="h-5 w-5 text-amber-200" />
            <span className="text-lg font-bold leading-none">{streak.count}</span>
            <span className="text-[10px] text-white/80">day streak</span>
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-white/10 p-4 backdrop-blur">
          <div className="flex justify-between text-xs text-white/85">
            <span className="font-medium">Overall syllabus</span>
            <span className="font-semibold">{overall}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${overall}%` }} />
          </div>
          <p className="mt-2 text-xs text-white/75">{doneChapters} of {totalChapters} chapters completed</p>
        </div>
      </section>

      <section className="px-5 pt-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
            <Target className="h-5 w-5 text-primary" />
            <p className="mt-2 text-xs font-medium text-muted-foreground">Today's goal</p>
            <p className="mt-0.5 text-sm font-semibold leading-tight">Complete 1 chapter</p>
          </div>
          <Link to="/quiz/$subject" params={{ subject: "math" }} className="block rounded-2xl bg-gradient-primary p-4 text-primary-foreground shadow-card active:scale-95 transition">
            <Brain className="h-5 w-5" />
            <p className="mt-2 text-xs font-medium text-white/85">Quick quiz</p>
            <p className="mt-0.5 text-sm font-semibold">Start now →</p>
          </Link>
        </div>
      </section>

      <section className="px-5 pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Your subjects</h2>
          <Link to="/subjects" className="text-xs font-medium text-primary">View all</Link>
        </div>
        <div className="space-y-3">
          {SUBJECTS.map((s) => {
            const done = s.chapters.filter((c) => progress[s.id]?.[c]).length;
            const pct = Math.round((done / s.chapters.length) * 100);
            return (
              <Link
                key={s.id}
                to="/subjects/$subject"
                params={{ subject: s.id }}
                className={`flex items-center gap-4 rounded-2xl p-4 text-white shadow-card active:scale-[0.98] transition ${s.gradient}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl backdrop-blur">{s.emoji}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{s.name}</p>
                  <p className="text-xs text-white/85">{done}/{s.chapters.length} chapters</p>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <span className="text-sm font-bold">{pct}%</span>
              </Link>
            );
          })}
        </div>
      </section>

      {recent && (
        <section className="px-5 pt-6">
          <h2 className="mb-3 text-base font-semibold">Recent activity</h2>
          <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/15">
                <Trophy className="h-5 w-5 text-warning" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold capitalize">{recent.subject} quiz</p>
                <p className="text-xs text-muted-foreground">Scored {recent.score}/{recent.total}</p>
              </div>
              <span className="text-sm font-bold text-success">{Math.round((recent.score / recent.total) * 100)}%</span>
            </div>
          </div>
        </section>
      )}

      <section className="px-5 py-6">
        <div className="rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-4">
          <div className="flex items-center gap-2 text-primary">
            <Sparkles className="h-4 w-4" />
            <p className="text-xs font-semibold uppercase tracking-wider">Daily inspiration</p>
          </div>
          <p className="mt-2 text-sm font-medium leading-snug text-foreground">"{quote}"</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <Link to="/analytics" className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 text-sm font-medium shadow-card active:scale-95 transition">
            <span>Strength map</span><ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
          <Link to="/recommendations" className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 text-sm font-medium shadow-card active:scale-95 transition">
            <span className="flex items-center gap-1.5"><BookOpen className="h-4 w-4" /> AI Tips</span><ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
