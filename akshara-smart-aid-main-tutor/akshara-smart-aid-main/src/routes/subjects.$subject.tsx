import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SUBJECTS, type SubjectId } from "@/lib/data";
import { useProgress } from "@/lib/store";
import { Check, Brain, BookOpenCheck } from "lucide-react";

export const Route = createFileRoute("/subjects/$subject")({
  component: SubjectDetail,
  parseParams: (p) => ({ subject: p.subject as SubjectId }),
});

function SubjectDetail() {
  const { subject } = Route.useParams();
  const data = SUBJECTS.find((s) => s.id === subject);
  const [progress, setProgress] = useProgress();
  if (!data) throw notFound();

  const done = data.chapters.filter((c) => progress[data.id]?.[c]).length;
  const pct = Math.round((done / data.chapters.length) * 100);

  const toggle = (chapter: string) => {
    setProgress((p) => ({
      ...p,
      [data.id]: { ...p[data.id], [chapter]: !p[data.id]?.[chapter] },
    }));
  };

  return (
    <Layout>
      <PageHeader title={data.name} subtitle={`${done}/${data.chapters.length} chapters complete`} />
      <section className={`mx-5 mt-4 rounded-2xl p-5 text-white shadow-card ${data.gradient}`}>
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur">{data.emoji}</div>
          <div className="flex-1">
            <p className="text-sm text-white/85">Progress</p>
            <p className="text-2xl font-bold">{pct}%</p>
          </div>
          <Link
            to="/quiz/$subject"
            params={{ subject: data.id }}
            className="flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-2 text-xs font-semibold backdrop-blur active:scale-95"
          >
            <Brain className="h-4 w-4" /> Quiz
          </Link>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
        </div>
      </section>

      <section className="px-5 pt-6">
        <div className="mb-3 flex items-center gap-2">
          <BookOpenCheck className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Chapters</h2>
        </div>
        <ul className="space-y-2">
          {data.chapters.map((c, i) => {
            const checked = !!progress[data.id]?.[c];
            return (
              <li key={c}>
                <button
                  onClick={() => toggle(c)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left shadow-card transition active:scale-[0.99] ${
                    checked ? "border-success/40 bg-success/5" : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 flex-none items-center justify-center rounded-md border-2 transition ${
                      checked ? "border-success bg-success text-success-foreground" : "border-muted-foreground/30"
                    }`}
                  >
                    {checked && <Check className="h-4 w-4" strokeWidth={3} />}
                  </span>
                  <span className="flex-1 text-sm font-medium">
                    <span className="mr-1.5 text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    {c}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </Layout>
  );
}
