import { useEffect, useState, useCallback } from "react";
import type { SubjectId } from "./data";

const KEYS = {
  profile: "ad_profile",
  progress: "ad_progress",
  scores: "ad_scores",
  streak: "ad_streak",
  theme: "ad_theme",
};

export interface Profile {
  name: string;
  className: string;
}

export interface QuizAttempt {
  subject: SubjectId;
  score: number;
  total: number;
  timeSec: number;
  date: string;
  wrong: { q: string; correct: string; chosen: string; topic: string }[];
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function useLocal<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void] {
  const [state, setState] = useState<T>(initial);
  useEffect(() => { setState(read(key, initial)); }, [key]);
  const set = useCallback((v: T | ((p: T) => T)) => {
    setState((prev) => {
      const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
      write(key, next);
      return next;
    });
  }, [key]);
  return [state, set];
}

export const useProfile = () => useLocal<Profile | null>(KEYS.profile, null);
export const useProgress = () =>
  useLocal<Record<SubjectId, Record<string, boolean>>>(KEYS.progress, {
    math: {}, science: {}, social: {},
  });
export const useScores = () => useLocal<QuizAttempt[]>(KEYS.scores, []);
export const useStreak = () =>
  useLocal<{ count: number; lastDate: string }>(KEYS.streak, { count: 0, lastDate: "" });

export function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function bumpStreak(streak: { count: number; lastDate: string }) {
  const today = todayStr();
  if (streak.lastDate === today) return streak;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  return {
    count: streak.lastDate === yesterday ? streak.count + 1 : 1,
    lastDate: today,
  };
}

export function useTheme() {
  const [theme, setTheme] = useLocal<"light" | "dark">(KEYS.theme, "light");
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return [theme, setTheme] as const;
}
