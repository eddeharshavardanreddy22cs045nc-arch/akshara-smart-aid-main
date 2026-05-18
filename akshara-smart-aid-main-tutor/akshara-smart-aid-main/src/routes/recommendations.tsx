import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SUBJECTS, type SubjectId } from "@/lib/data";
import { useProgress, useScores } from "@/lib/store";
import { Sparkles, AlertTriangle, Star, Lightbulb, Brain } from "lucide-react";

export const Route = createFileRoute("/recommendations")({ component: Recommendations });

interface Tip {
  type: "weak" | "strong" | "info";
  title: string;
  body: string;
  cta?: { label: string; subject: SubjectId };
}

function Recommendations() {
  const [scores] = useScores();
  const [progress] = useProgress();

  const tips: Tip[] = useMemo(() => {
    const out: Tip[] = [];
    SUBJECTS.forEach((s) => {
      const subjectScores = scores.filter((a) => a.subject === s.id);
      const avg = subjectScores.length
        ? subjectScores.reduce((acc, a) => acc + (a.score / a.total) * 100, 0) / subjectScores.length
        : -1;
      const done = s.chapters.filter((c) => progress[s.id]?.[c]).length;
      const completion = (done / s.chapters.length) * 100;

      if (avg < 0) {
        out.push({
          type: "info",
          title: `Try a ${s.name} quiz`,
          body: `You haven't attempted any ${s.name} quizzes yet. Start with a quick 10-question quiz to discover strengths.`,
          cta: { label: "Take quiz", subject: s.id },
        });
      } else if (avg < 50) {
        const weakTopic = subjectScores.flatMap((a) => a.wrong.map((w) => w.topic))[0] ?? s.chapters[0];
        out.push({
          type: "weak",
          title: `${s.name} needs attention`,
          body: `Average ${Math.round(avg)}%. Focus on "${weakTopic}". Revise concepts before re-attempting.`,
          cta: { label: "Practice again", subject: s.id },
        });
      } else if (avg >= 80) {
        out.push({
          type: "strong",
          title: `${s.name} — you're crushing it! 🌟`,
          body: `Average ${Math.round(avg)}%. Keep momentum with advanced practice questions.`,
        });
      }

      if (completion < 30 && s.chapters.length > 0) {
        out.push({
          type: "info",
          title: `Cover more ${s.name} chapters`,
          body: `Only ${Math.round(completion)}% of syllabus done. Aim for 1 chapter per day.`,
        });
      }
    });
    if (out.length === 0) {
      out.push({ type: "info", title: "Start your journey", body: "Take your first quiz and we'll generate personalized guidance." });
    }
    return out.slice(0, 6);
  }, [scores, progress]);

  return (
    <Layout>
      <PageHeader title="AI Recommendations" subtitle="Personalized for your learning" back={false} />

      <section className="mx-5 mt-4 rounded-3xl bg-gradient-hero p-5 text-primary-foreground shadow-elevated">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-white/75">Smart engine</p>
            <p className="text-base font-bold">{tips.length} insights ready</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-white/90">Generated from your quiz attempts and chapter progress.</p>
      </section>

      <section className="space-y-3 px-5 pt-5">
        {tips.map((t, i) => {
          const styles = {
            weak: { Icon: AlertTriangle, ring: "border-destructive/30 bg-destructive/5", chip: "bg-destructive/10 text-destructive", label: "Weak area" },
            strong: { Icon: Star, ring: "border-success/30 bg-success/5", chip: "bg-success/10 text-success", label: "Strength" },
            info: { Icon: Lightbulb, ring: "border-primary/30 bg-primary/5", chip: "bg-primary/10 text-primary", label: "Suggestion" },
          }[t.type];
          return (
            <div key={i} className={`rounded-2xl border p-4 shadow-card ${styles.ring}`}>
              <div className="flex items-start gap-3">
                <div className={`flex h-9 w-9 flex-none items-center justify-center rounded-xl ${styles.chip}`}>
                  <styles.Icon className="h-4.5 w-4.5" />
                </div>
                <div className="flex-1">
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${styles.chip}`}>{styles.label}</span>
                  <h3 className="mt-1.5 text-sm font-semibold leading-tight">{t.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.body}</p>
                  {t.cta && (
                    <Link
                      to="/quiz/$subject"
                      params={{ subject: t.cta.subject }}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background"
                    >
                      <Sparkles className="h-3 w-3" /> {t.cta.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>
      <div className="h-6" />
    </Layout>
  );
}
