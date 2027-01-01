"use client";

import { useEffect, useState } from "react";

const IST = 330; // minutes ahead of UTC; India has no daylight saving

function difference(now: Date) {
  const minutes = IST + now.getTimezoneOffset();
  if (minutes === 0) return "same time as you";
  const hours = Math.abs(minutes) / 60;
  return `${Number(hours.toFixed(2))}h ${minutes > 0 ? "ahead of" : "behind"} you`;
}

export function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span>India time</span>;
  const time = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  return (
    <span>
      {time} <span className="dim">{"// "}{difference(now)}</span>
    </span>
  );
}
