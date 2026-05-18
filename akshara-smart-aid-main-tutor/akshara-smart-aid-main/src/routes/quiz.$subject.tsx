import { createFileRoute, useNavigate, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { QUIZZES, SUBJECTS, type SubjectId } from "@/lib/data";
import { useScores, type QuizAttempt } from "@/lib/store";
import { Clock, ChevronLeft, ChevronRight, Send } from "lucide-react";

export const Route = createFileRoute("/quiz/$subject")({
  component: Quiz,
  parseParams: (p) => ({ subject: p.subject as SubjectId }),
});

const TIME = 10 * 60; // 10 min

function Quiz() {
  const params = Route.useParams();
  const subject = params.subject as SubjectId;
  const meta = SUBJECTS.find((s) => s.id === subject);
  const questions: typeof QUIZZES[SubjectId] = QUIZZES[subject];
  if (!meta || !questions) throw notFound();

  const [, setScores] = useScores();
  const nav = useNavigate();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [time, setTime] = useState(TIME);
  const start = useMemo(() => Date.now(), []);

  useEffect(() => {
    const id = setInterval(() => setTime((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => { if (time === 0) submit(); /* eslint-disable-next-line */ }, [time]);

  const q = questions[idx];
  const answered = answers.filter((a) => a !== null).length;

  const submit = () => {
    let score = 0;
    const wrong: QuizAttempt["wrong"] = [];
    questions.forEach((qq, i) => {
      if (answers[i] === qq.answer) score++;
      else wrong.push({
        q: qq.q,
        correct: qq.options[qq.answer],
        chosen: answers[i] === null ? "Skipped" : qq.options[answers[i] as number],
        topic: qq.topic,
      });
    });
    const attempt: QuizAttempt = {
      subject,
      score,
      total: questions.length,
      timeSec: Math.round((Date.now() - start) / 1000),
      date: new Date().toISOString(),
      wrong,
    };
    setScores((s) => [...s, attempt]);
    sessionStorage.setItem("ad_last_attempt", JSON.stringify(attempt));
    nav({ to: "/result" });
  };

  const mins = String(Math.floor(time / 60)).padStart(2, "0");
  const secs = String(time % 60).padStart(2, "0");

  return (
    <Layout hideNav>
      <PageHeader title={`${meta.name} Quiz`} subtitle={`Question ${idx + 1} of ${questions.length}`} />
      <div className="px-5 pt-4">
        <div className="flex items-center justify-between rounded-xl bg-card p-3 shadow-card">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Clock className="h-4 w-4 text-primary" />
            <span className={time < 60 ? "text-destructive" : ""}>{mins}:{secs}</span>
          </div>
          <span className="text-xs text-muted-foreground">{answered}/{questions.length} answered</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-gradient-primary transition-all" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
        </div>
      </div>

      <section className="px-5 pt-5">
        <div className="rounded-2xl bg-card p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{q.topic}</p>
          <h2 className="mt-2 text-base font-semibold leading-snug">{q.q}</h2>
          <ul className="mt-4 space-y-2">
            {q.options.map((opt, i) => {
              const selected = answers[idx] === i;
              return (
                <li key={i}>
                  <button
                    onClick={() => setAnswers((a) => a.map((v, j) => (j === idx ? i : v)))}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm transition active:scale-[0.98] ${
                      selected ? "border-primary bg-primary/10 font-semibold text-primary" : "border-border bg-background hover:border-primary/40"
                    }`}
                  >
                    <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border text-xs font-bold ${
                      selected ? "border-primary bg-primary text-primary-foreground" : "border-border"
                    }`}>{String.fromCharCode(65 + i)}</span>
                    {opt}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="sticky bottom-0 mt-6 flex gap-2 border-t border-border bg-background/95 p-4 backdrop-blur">
        <button
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          className="flex h-12 flex-1 items-center justify-center gap-1 rounded-xl border border-border bg-card text-sm font-semibold disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Prev
        </button>
        {idx === questions.length - 1 ? (
          <button onClick={submit} className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-elevated active:scale-95">
            Submit <Send className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))} className="flex h-12 flex-1 items-center justify-center gap-1 rounded-xl bg-gradient-primary text-sm font-semibold text-primary-foreground active:scale-95">
            Next <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </Layout>
  );
}
