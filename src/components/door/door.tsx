"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * The front page's only job: a door, a doorbell, and whoever happens to open.
 * `nobody` has no face on purpose: the doorway stays empty.
 */
const VISITORS = [
  { id: "neighbour", face: "👵" },
  { id: "deer", face: "🦌" },
  { id: "pizza", face: "🍕" },
  { id: "nobody", face: "" },
  { id: "cat", face: "🐈" },
  { id: "ghost", face: "👻" },
  { id: "robot", face: "🤖" },
  { id: "santa", face: "🎅" },
  { id: "dog", face: "🐶" },
  { id: "sleepy", face: "🥱" },
  { id: "alien", face: "👽" },
  { id: "vampire", face: "🧛" },
  { id: "baby", face: "👶" },
  { id: "penguin", face: "🐧" },
  { id: "mirror", face: "🪞" },
  { id: "grandpa", face: "👴" },
  { id: "dinosaur", face: "🦖" },
  { id: "unicorn", face: "🦄" },
  { id: "wizard", face: "🧙" },
  { id: "astronaut", face: "🧑‍🚀" },
  { id: "clown", face: "🤡" },
  { id: "detective", face: "🕵️" },
  { id: "snowman", face: "⛄" },
  { id: "chef", face: "🧑‍🍳" },
  { id: "parcel", face: "📦" },
  { id: "sock", face: "🧦" },
  { id: "duck", face: "🦆" },
  { id: "octopus", face: "🐙" },
  { id: "sloth", face: "🦥" },
  { id: "frog", face: "🐸" },
  { id: "owl", face: "🦉" },
  { id: "plant", face: "🪴" },
  { id: "cactus", face: "🌵" },
  { id: "zombie", face: "🧟" },
  { id: "skeleton", face: "💀" },
  { id: "king", face: "🤴" },
  { id: "cow", face: "🐄" },
  { id: "hedgehog", face: "🦔" },
  { id: "dancer", face: "🕺" },
  { id: "firefighter", face: "🧑‍🚒" },
  { id: "fish", face: "🐟" },
  { id: "toiletPaper", face: "🧻" },
  { id: "moon", face: "🌝" },
  { id: "door", face: "🚪" },
  { id: "mailbox", face: "📬" },
] as const;

type Phase = "closed" | "ringing" | "open";

/** How long the door stays open before it shuts by itself. */
const OPEN_MS = 5000;

/** Two falling notes, the classic ding-dong, synthesised so no audio file is shipped. */
function plingPlong(ctx: AudioContext) {
  const now = ctx.currentTime;
  for (const [freq, at] of [
    [659.25, 0],
    [523.25, 0.42],
  ] as const) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now + at);
    gain.gain.exponentialRampToValueAtTime(0.35, now + at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + at + 1.1);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + at);
    osc.stop(now + at + 1.2);
  }
}

async function readTotal(response: Response) {
  if (!response.ok) return null;
  const data: unknown = await response.json();
  const total = (data as { total?: unknown }).total;
  return typeof total === "number" ? total : null;
}

export function Door() {
  const t = useTranslations("door");
  const [phase, setPhase] = useState<Phase>("closed");
  const [index, setIndex] = useState<number | null>(null);
  const [rings, setRings] = useState(0);
  // Everyone's rings, from the server. Null until it has answered; the page works without it.
  const [total, setTotal] = useState<number | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/ring")
      .then(readTotal)
      .then((n) => {
        // Never backwards: a press may already have been counted while this was on its way.
        if (alive && n !== null) setTotal((current) => Math.max(current ?? 0, n));
      })
      .catch(() => {});
    return () => {
      alive = false;
      if (timer.current) clearTimeout(timer.current);
      void audio.current?.close();
    };
  }, []);

  function ring() {
    if (timer.current) clearTimeout(timer.current);
    try {
      audio.current ??= new AudioContext();
      void audio.current.resume();
      plingPlong(audio.current);
    } catch {
      // No audio available: the door still opens.
    }
    // Never the same visitor twice in a row.
    let next = Math.floor(Math.random() * VISITORS.length);
    if (next === index) next = (next + 1) % VISITORS.length;
    setRings((n) => n + 1);
    // Counted at once so the number moves with the press; the server's answer then corrects it.
    setTotal((current) => (current === null ? null : current + 1));
    fetch("/api/ring", { method: "POST" })
      .then(readTotal)
      .then((n) => {
        if (n !== null) setTotal((current) => Math.max(current ?? 0, n));
      })
      .catch(() => {});
    setPhase("ringing");
    timer.current = setTimeout(() => {
      setIndex(next);
      setPhase("open");
      // Nobody holds a door open forever. Ringing again clears this timer first.
      timer.current = setTimeout(() => setPhase("closed"), OPEN_MS);
    }, 1000);
  }

  const open = phase === "open";
  const ringing = phase === "ringing";
  const visitor = index === null ? null : VISITORS[index];

  return (
    <div className="flex w-full flex-col items-center">
      {/* Door in the middle, bell on its right, and an empty column of the bell's width on its left so the door itself is centred. */}
      <div className="mt-10 flex items-center justify-center gap-2 sm:gap-6">
        <div aria-hidden="true" className="w-14 shrink-0 sm:w-16" />
        <div data-testid="door" className="relative aspect-[23/38] w-[min(230px,calc(100vw-168px))] shrink-0 sm:aspect-auto sm:h-[440px] sm:w-[270px]">
          {/* Frame and the hallway behind the door */}
          <div className="absolute inset-0 overflow-hidden rounded-t-[14px] border-[10px] border-b-0 border-[#f5f8fc] bg-[#03182f] [perspective:1100px]">
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,179,26,.55),transparent_65%)] transition-opacity duration-500 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-2 text-center text-[clamp(72px,30vw,120px)] leading-none transition-all duration-500 motion-reduce:transition-none sm:text-[140px] ${
                open ? "translate-y-0 opacity-100 delay-200" : "translate-y-6 opacity-0"
              }`}
            >
              {visitor?.face}
            </div>

            {/* The door itself, hinged on the left */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 origin-left bg-accent shadow-[inset_0_0_0_3px_rgba(5,43,85,.18)] transition-transform duration-500 ease-out motion-reduce:transition-none ${
                open ? "[transform:rotateY(-80deg)]" : ""
              }`}
            >
              <div className="absolute inset-x-5 top-5 h-[38%] rounded-md border-[3px] border-navy/20" />
              <div className="absolute inset-x-5 bottom-5 h-[40%] rounded-md border-[3px] border-navy/20" />
              <div className="absolute left-1/2 top-[47%] h-3 w-[38%] -translate-x-1/2 rounded-sm bg-navy/70" />
              <div className="absolute right-3 top-1/2 h-5 w-5 rounded-full bg-navy shadow-[0_2px_0_rgba(0,0,0,.25)]" />
            </div>
          </div>

          {/* Doormat */}
          <div aria-hidden="true" className="absolute -bottom-5 left-1/2 flex h-5 w-[78%] -translate-x-1/2 items-center justify-center rounded-sm bg-[#8a5a2b] text-[10px] font-[800] uppercase tracking-[0.2em] text-[#f6e3c5]">
            {t("mat")}
          </div>
        </div>

        {/* The doorbell */}
        <div className="flex w-14 shrink-0 flex-col items-center sm:w-16">
          {/* Two short lines on a phone, where one long line would push past the edge of the screen. */}
          <span
            aria-hidden="true"
            className={`mb-2 flex flex-col items-center text-[13px] font-[800] uppercase leading-tight tracking-wide text-accent transition-transform duration-200 motion-reduce:transition-none sm:flex-row sm:gap-1 sm:whitespace-nowrap ${
              ringing ? "-translate-y-1 scale-110" : "invisible scale-75"
            }`}
          >
            <span>pling</span>
            <span>plong!</span>
          </span>
          <button
            type="button"
            onClick={ring}
            aria-label={t("ring")}
            className="relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#f5f8fc] bg-navy shadow-[0_4px_0_rgba(0,0,0,.35)] transition-transform active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {ringing ? <span aria-hidden="true" className="absolute inset-0 rounded-full bg-accent/60 motion-safe:animate-ping" /> : null}
            <span aria-hidden="true" className="relative h-5 w-5 rounded-full bg-accent" />
          </button>
          <span aria-hidden="true" className="mt-2 text-center text-[12px] font-[700] leading-tight text-dark-muted">
            {t("ringShort")}
          </span>
        </div>
      </div>

      {/* What they say. Height is reserved so the page does not jump. */}
      <div aria-live="polite" className="mt-12 flex min-h-[112px] w-full max-w-[420px] flex-col items-center px-4 text-center">
        {open && visitor ? (
          <>
            <p className="text-[13px] font-[800] uppercase tracking-wide text-accent">{t(`visitors.${visitor.id}.name`)}</p>
            <p data-testid="visitor-line" className="mt-1 text-[20px] font-[700] leading-snug text-white">
              {t(`visitors.${visitor.id}.line`)}
            </p>
          </>
        ) : (
          <p className="text-[18px] text-dark-muted">{ringing ? t("waiting") : t("prompt")}</p>
        )}
      </div>

      <div className="mt-2 flex min-h-[52px] flex-col items-center gap-1 text-center text-[14px] text-dark-muted tabular">
        {total !== null ? (
          <p data-testid="total-rings" className="font-[700] text-dark-text">
            {t("total", { count: total })}
          </p>
        ) : null}
        {rings > 0 ? <p>{t("count", { count: rings })}</p> : null}
      </div>
    </div>
  );
}
