import { useMemo, useState } from "react";
import type { DrivingQuizQuestion } from "@/data/drivingQuizQuestions";
import {
  NEVADA_DRIVER_HANDBOOK_URL,
  QUIZ_QUESTIONS_PER_ROUND,
  pickRandomQuizQuestions,
} from "@/data/drivingQuizQuestions";
import type { User } from "@/types";
import { useAppStore } from "@/store/appStore";

type Phase = "intro" | "active" | "results";

interface DrivingQuizPanelProps {
  activeUser: User | null;
  canShareResults: boolean;
}

export function DrivingQuizPanel({ activeUser, canShareResults }: DrivingQuizPanelProps) {
  const saveQuizResult = useAppStore((s) => s.saveDrivingQuizResult);
  const shareQuizResult = useAppStore((s) => s.shareDrivingQuizResult);

  const [phase, setPhase] = useState<Phase>("intro");
  const [questions, setQuestions] = useState<DrivingQuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [lastResultId, setLastResultId] = useState<string | null>(null);
  const [shared, setShared] = useState(false);

  const current = questions[index];
  const score = useMemo(() => {
    let correct = 0;
    answers.forEach((a, i) => {
      if (questions[i] && a === questions[i].correctIndex) correct += 1;
    });
    return correct;
  }, [answers, questions]);

  const startQuiz = () => {
    setQuestions(pickRandomQuizQuestions(QUIZ_QUESTIONS_PER_ROUND));
    setIndex(0);
    setAnswers([]);
    setLastResultId(null);
    setShared(false);
    setPhase("active");
  };

  const selectAnswer = (choiceIndex: number) => {
    const nextAnswers = [...answers, choiceIndex];
    setAnswers(nextAnswers);
    if (index + 1 >= questions.length) {
      const correct = nextAnswers.filter(
        (a, i) => a === questions[i]?.correctIndex,
      ).length;
      const userId = activeUser?.id ?? "regan";
      const displayName = activeUser?.displayName ?? "Regan";
      const id = saveQuizResult({
        userId,
        displayName,
        completedAt: new Date().toISOString(),
        questionCount: questions.length,
        correctCount: correct,
        percentCorrect: Math.round((correct / questions.length) * 100),
        sharedWithFamily: false,
      });
      setLastResultId(id);
      setPhase("results");
    } else {
      setIndex(index + 1);
    }
  };

  const handleShare = () => {
    if (!lastResultId || !canShareResults) return;
    shareQuizResult(lastResultId);
    setShared(true);
  };

  if (phase === "intro") {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Handbook practice quiz</h2>
        <p className="mt-2 text-sm text-slate-600">
          Random {QUIZ_QUESTIONS_PER_ROUND}-question round based on common Nevada Driver Handbook
          topics. Read the official book, then test yourself here.
        </p>
        <a
          href={NEVADA_DRIVER_HANDBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-950 hover:bg-amber-100"
        >
          Open Nevada Driver Handbook (PDF)
          <span aria-hidden>↗</span>
        </a>
        <button
          type="button"
          onClick={startQuiz}
          className="mt-4 block w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800 md:w-auto md:px-6"
        >
          Start random quiz
        </button>
      </section>
    );
  }

  if (phase === "active" && current) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Question {index + 1} of {questions.length}
        </p>
        <h2 className="mt-2 text-lg font-semibold text-slate-900">{current.prompt}</h2>
        {current.handbookHint ? (
          <p className="mt-1 text-xs text-slate-500">Topic: {current.handbookHint}</p>
        ) : null}
        <ul className="mt-4 space-y-2">
          {current.choices.map((choice, i) => (
            <li key={choice}>
              <button
                type="button"
                onClick={() => selectAnswer(i)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-medium text-slate-800 hover:border-slate-400 hover:bg-slate-50"
              >
                {choice}
              </button>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;

  return (
    <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
      <h2 className="text-lg font-semibold">Quiz complete</h2>
      <p className="mt-2 text-2xl font-bold">
        {score} / {questions.length} correct ({pct}%)
      </p>
      <p className="mt-2 text-sm">
        {pct >= 80
          ? "Strong round — keep reviewing the handbook before your test."
          : "Review the handbook sections for missed questions and try another round."}
      </p>
      {canShareResults ? (
        <div className="mt-4 space-y-2">
          <button
            type="button"
            disabled={shared || !lastResultId}
            onClick={handleShare}
            className="w-full rounded-lg bg-emerald-800 py-3 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-50 md:w-auto md:px-6"
          >
            {shared ? "Shared with family" : "Share result with family"}
          </button>
          <p className="text-xs text-emerald-900/80">
            Optional — notifies everyone in the app when you share.
          </p>
        </div>
      ) : (
        <p className="mt-3 text-xs text-emerald-900/80">
          Sign in as Regan to share results with the family.
        </p>
      )}
      <button
        type="button"
        onClick={startQuiz}
        className="mt-4 rounded-lg border border-emerald-700 px-4 py-2 text-sm font-semibold hover:bg-emerald-100"
      >
        New random quiz
      </button>
    </section>
  );
}
