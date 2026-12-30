"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

/** La hora de Madrid. Se escribe en el navegador: al construir el sitio seria otra. */
export function MadridClock({ locale }: { locale: Locale }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Europe/Madrid",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 10_000);
    return () => window.clearInterval(timer);
  }, [locale]);

  return <span className="num foot__time">{time}</span>;
}
