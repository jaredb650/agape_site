"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { archive, events, isEventVisible, nyShowDate } from "./catalogue";
import { festival } from "./options";

// The calendar features the festival separately. Tickets and Up next include it in date order.
const winterShow = {
  title: "Winter Festival",
  dateISO: "2027-02-19",
  hideAfterISO: festival.lastNightISO,
  date: "Feb 19–20, 2027",
  venue: "Industry City, Brooklyn",
  ticketUrl: festival.tickets,
  image: festival.flyer,
  ticketArt: {objectPosition:"center 26%"},
};

function scheduleFor(showDate: string) {
  const upcoming: typeof events = [];
  const past = [...archive];
  for (const event of events) {
    if (isEventVisible(event, showDate)) upcoming.push(event);
    else past.push(event);
  }
  const festivalOver = !isEventVisible(winterShow, showDate);
  const tickets = festivalOver ? upcoming : [...upcoming, winterShow].sort((a, b) => a.dateISO.localeCompare(b.dateISO));
  return { upcoming, tickets, festivalOver, recent: past.slice(-4).reverse() };
}

// New York hours start on UTC hour boundaries. Align to the clock even when
// a page loads at 3:59:59, and recheck after sleep or browser back navigation.
function subscribe(notify: () => void) {
  const hour = 60 * 60 * 1000;
  let timer: number;
  function schedule() {
    window.clearTimeout(timer);
    timer = window.setTimeout(refresh, hour - Date.now() % hour);
  }
  function refresh() {
    notify();
    schedule();
  }
  schedule();
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

const ScheduleContext = createContext<ReturnType<typeof scheduleFor> | null>(null);

export function ScheduleProvider({ initialDate, children }: { initialDate: string; children: ReactNode }) {
  const date = useSyncExternalStore(subscribe, nyShowDate, () => initialDate);
  return <ScheduleContext.Provider value={scheduleFor(date)}>{children}</ScheduleContext.Provider>;
}

export function useSchedule() {
  const schedule = useContext(ScheduleContext);
  if (!schedule) throw new Error("useSchedule requires ScheduleProvider");
  return schedule;
}
