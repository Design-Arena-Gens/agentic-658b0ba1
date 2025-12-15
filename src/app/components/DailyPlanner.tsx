"use client";

import { useMemo, useState } from "react";
import { createPoetryPlan } from "../lib/plan";
import type { PoetryPlan, ScheduleBlock } from "../lib/plan";

function StatCard({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="rounded-2xl border border-dusk-200 bg-white p-4 text-center shadow-sm">
      <div className="text-sm uppercase tracking-[0.2em] text-dusk-400">{label}</div>
      <div className="mt-2 text-3xl font-semibold text-dusk-900">
        {value}
        <span className="ml-1 text-base font-medium text-dusk-500">{unit}</span>
      </div>
    </div>
  );
}

function BlockCard({ block }: { block: ScheduleBlock }) {
  return (
    <article className="group rounded-3xl border border-dusk-100 bg-white p-5 transition hover:-translate-y-1 hover:border-dusk-300 hover:shadow-xl">
      <header className="flex items-baseline justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-dusk-400">{block.time}</span>
        <span className="rounded-full bg-dusk-100 px-3 py-1 text-xs font-semibold text-dusk-600">{block.focus}</span>
      </header>
      <h3 className="mt-3 font-display text-xl text-dusk-800">{block.title}</h3>
      {block.description && <p className="mt-2 text-sm leading-6 text-dusk-600">{block.description}</p>}
      <p className="mt-3 rounded-2xl bg-dusk-50 p-3 text-sm text-dusk-700">
        <span className="font-semibold text-dusk-800">Prompt:</span> {block.prompt}
      </p>
    </article>
  );
}

function PromptCard({ prompt, index }: { prompt: string; index: number }) {
  return (
    <div className="rounded-2xl border border-dusk-100 bg-white p-5 shadow-sm">
      <div className="text-xs uppercase tracking-[0.3em] text-dusk-300">Prompt {index + 1}</div>
      <p className="mt-2 text-sm text-dusk-700">{prompt}</p>
    </div>
  );
}

export default function DailyPlanner() {
  const [seed, setSeed] = useState(() => Math.random());

  const plan: PoetryPlan = useMemo(() => {
    // use seed to recompute plan without storing full plan in state
    // eslint-disable-next-line no-unused-expressions
    seed;
    return createPoetryPlan();
  }, [seed]);

  return (
    <div className="space-y-12 pb-16">
      <section className="rounded-[2.5rem] border border-dusk-200 bg-gradient-to-br from-white via-dusk-50 to-white px-10 py-12 shadow-2xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-dusk-400">Daily Architecture</p>
            <h1 className="font-display text-4xl text-dusk-900 md:text-5xl">{plan.theme}</h1>
            <p className="text-lg leading-relaxed text-dusk-700">{plan.affirmation}</p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="rounded-full border border-dusk-300 bg-white px-5 py-2 text-sm font-medium text-dusk-600 transition hover:border-dusk-500 hover:text-dusk-800"
              onClick={() => setSeed(Math.random())}
            >
              Regenerate Day
            </button>
            <a
              className="rounded-full bg-dusk-800 px-6 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-dusk-700"
              href="#schedule"
            >
              Jump to Schedule
            </a>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <StatCard label="Writing" value={plan.writingTarget} unit="min" />
          <StatCard label="Reading" value={plan.readingTarget} unit="min" />
          <StatCard label="Movement" value={plan.movementMinutes} unit="min" />
        </div>
      </section>

      <section className="grid gap-10 md:grid-cols-5" id="schedule">
        <div className="md:col-span-3 space-y-6">
          {plan.blocks.map((block) => (
            <BlockCard key={`${block.time}-${block.title}`} block={block} />
          ))}
        </div>
        <aside className="md:col-span-2 space-y-6">
          <div className="rounded-3xl border border-dusk-200 bg-white p-6 shadow-lg">
            <h2 className="font-display text-2xl text-dusk-900">Creative Anchors</h2>
            <dl className="mt-5 space-y-4 text-sm text-dusk-700">
              <div>
                <dt className="uppercase tracking-[0.3em] text-xs text-dusk-400">Soundtrack</dt>
                <dd className="mt-1 font-medium text-dusk-800">{plan.soundtrack}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.3em] text-xs text-dusk-400">Sensory Anchor</dt>
                <dd className="mt-1 leading-6">{plan.sensoryAnchor}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            {plan.prompts.map((prompt, index) => (
              <PromptCard key={prompt} prompt={prompt} index={index} />
            ))}
          </div>

          <div className="rounded-3xl border border-dusk-100 bg-dusk-900/95 p-6 text-dusk-100 shadow-2xl">
            <h2 className="font-display text-2xl text-white">Evening Reflection</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6">
              {plan.reflectionQuestions.map((question) => (
                <li key={question} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-dusk-300" aria-hidden />
                  <span>{question}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
