export function downloadIcs(time: string) {
  const [h, m] = time.split(":").map(Number);
  const start = new Date();
  start.setHours(h, m, 0, 0);
  if (start.getTime() < Date.now()) start.setDate(start.getDate() + 1);
  const p = (n: number) => String(n).padStart(2, "0");
  const dt = `${start.getFullYear()}${p(start.getMonth() + 1)}${p(start.getDate())}T${p(h)}${p(m)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Forge180//EN", "BEGIN:VEVENT", "UID:forge180-session@forge180", `DTSTAMP:${stamp}`,
    `DTSTART:${dt}`, "DURATION:PT2H", "RRULE:FREQ=DAILY;COUNT=180", "SUMMARY:Forge180 session", "DESCRIPTION:Open Forge180 and clear today's day.",
    "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", "DESCRIPTION:Forge180 starts in 10 minutes", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "forge180-sessions.ics";
  a.click();
  URL.revokeObjectURL(a.href);
}
