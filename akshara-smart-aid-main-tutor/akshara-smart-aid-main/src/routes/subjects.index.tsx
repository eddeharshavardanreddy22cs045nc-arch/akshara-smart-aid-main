import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SUBJECTS } from "@/lib/data";
import { useProgress } from "@/lib/store";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/subjects/")({ component: SubjectsList });

function SubjectsList() {
  const [progress] = useProgress();
  return (
    <Layout>
      <PageHeader title="All Subjects" subtitle="Track your syllabus completion" back={false} />
      <div className="space-y-3 px-5 pt-5">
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
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur">{s.emoji}</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{s.name}</p>
                <p className="text-xs text-white/85">{done}/{s.chapters.length} chapters · {pct}%</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <ChevronRight className="h-5 w-5" />
            </Link>
          );
        })}
      </div>
    </Layout>
  );
}
