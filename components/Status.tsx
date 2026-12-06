"use client";

import { useEffect, useState } from "react";

// A live "what Calvin is probably doing" line. A public static site can't read
// a private calendar, so this approximates the week in Central time. Edit the
// schedule below as your routine changes (EMT, new job, etc.).

const SHIFT_START = 22 * 60;      // 10:00 PM
const SHIFT_END = 6 * 60 + 30;    // 6:30 AM
const WORK_NIGHTS = new Set([1, 2, 3, 4, 5, 6]); // nights a shift begins: Mon–Sat (Sun off)
const CHURCH = { day: 0, start: 9 * 60, end: 10 * 60 + 30 }; // Sunday morning

const DEFAULT_LINE = "Paramedic and nursing student";

function centralNow(): { day: number; mins: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const days: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = days[get("weekday")] ?? 0;
  let hour = parseInt(get("hour"), 10);
  if (hour === 24) hour = 0;
  return { day, mins: hour * 60 + parseInt(get("minute"), 10) };
}

function statusFor(day: number, mins: number): { text: string; onShift: boolean } {
  const prevDay = (day + 6) % 7;
  const onShift = (mins >= SHIFT_START && WORK_NIGHTS.has(day)) || (mins < SHIFT_END && WORK_NIGHTS.has(prevDay));
  if (onShift) return { text: "On shift: CNA at St. Joseph", onShift: true };
  if (day === CHURCH.day && mins >= CHURCH.start && mins <= CHURCH.end) return { text: "At church", onShift: false };
  const cameOffShift = WORK_NIGHTS.has(prevDay);
  if (mins >= SHIFT_END && mins < 13 * 60)
    return { text: cameOffShift ? "Asleep after a night shift" : "Probably asleep", onShift: false };
  if (mins >= 13 * 60 && mins < 18 * 60) return { text: "Awake: gym, studying, or picking up a shift", onShift: false };
  if (mins >= 18 * 60 && mins < SHIFT_START)
    return WORK_NIGHTS.has(day)
      ? { text: "Heading in for a night shift soon", onShift: false }
      : { text: "Off tonight, around Appleton", onShift: false };
  return { text: "Off tonight", onShift: false };
}

export default function Status() {
  const [state, setState] = useState<{ text: string; onShift: boolean }>({ text: DEFAULT_LINE, onShift: true });

  useEffect(() => {
    const update = () => {
      const { day, mins } = centralNow();
      setState(statusFor(day, mins));
    };
    update();
    const id = setInterval(update, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className={`status ${state.onShift ? "is-on" : "is-off"}`}>
      <span className="dot" aria-hidden="true" />
      {state.text}
    </p>
  );
}
