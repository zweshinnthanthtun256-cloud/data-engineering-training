import { daysBetween, todayKey } from './format';

export interface StreakInfo {
  current: number;
  longest: number;
  lastActive: string | null;
  activeToday: boolean;
  totalActiveDays: number;
}

export function computeStreak(activity: Record<string, number>, today = todayKey()): StreakInfo {
  const days = Object.keys(activity)
    .filter((d) => (activity[d] ?? 0) > 0)
    .sort();
  if (days.length === 0) {
    return { current: 0, longest: 0, lastActive: null, activeToday: false, totalActiveDays: 0 };
  }

  // Longest streak
  let longest = 1;
  let run = 1;
  for (let i = 1; i < days.length; i += 1) {
    if (daysBetween(days[i - 1], days[i]) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
  }

  const lastActive = days[days.length - 1];
  const activeToday = days.includes(today);
  const gap = daysBetween(lastActive, today);
  let current = 0;
  if (gap === 0 || gap === 1) {
    // Count backwards from lastActive
    current = 1;
    for (let i = days.length - 1; i > 0; i -= 1) {
      if (daysBetween(days[i - 1], days[i]) === 1) current += 1;
      else break;
    }
  }

  return { current, longest, lastActive, activeToday, totalActiveDays: days.length };
}

/** Returns the last `n` dates ending today, oldest first. */
export function lastNDates(n: number, today = new Date()): string[] {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    out.push(todayKey(d));
  }
  return out;
}
