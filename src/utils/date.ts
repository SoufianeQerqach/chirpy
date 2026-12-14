const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

const TIME_UNITS: ReadonlyArray<{
  unit: Intl.RelativeTimeFormatUnit;
  seconds: number;
}> = [
  { unit: "year", seconds: 31_536_000 },
  { unit: "month", seconds: 2_592_000 },
  { unit: "week", seconds: 604_800 },
  { unit: "day", seconds: 86_400 },
  { unit: "hour", seconds: 3_600 },
  { unit: "minute", seconds: 60 },
  { unit: "second", seconds: 1 },
];

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const target = new Date(iso);
  const diffSeconds = Math.round((target.getTime() - now.getTime()) / 1000);

  if (Math.abs(diffSeconds) < 1) {
    return rtf.format(0, "second");
  }

  for (const { unit, seconds } of TIME_UNITS) {
    if (Math.abs(diffSeconds) >= seconds || unit === "second") {
      const value = Math.trunc(diffSeconds / seconds);
      return rtf.format(value, unit);
    }
  }

  return rtf.format(0, "second");
}
