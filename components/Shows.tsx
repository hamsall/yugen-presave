import type { Show } from "@/lib/site";
import { Section } from "./Section";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Today's date in the UK as YYYY-MM-DD, so it compares directly with Show.date. */
function todayInLondon(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
}

export function Shows({ shows }: { shows: Show[] }) {
  const today = todayInLondon();
  const upcoming = shows
    .filter((show) => show.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (upcoming.length === 0) return null;

  return (
    <Section heading="Shows">
      <ul className="flex flex-col gap-3">
        {upcoming.map((show) => (
          <li
            key={`${show.date}-${show.venue}`}
            className="flex items-center justify-between gap-3 rounded-2xl bg-card px-5 py-3 text-card-ink"
          >
            <div>
              <p className="font-semibold">{show.venue}</p>
              <p className="text-xs text-card-faint">
                <time dateTime={show.date}>{dateFormat.format(new Date(show.date))}</time> ·{" "}
                {show.city}
              </p>
            </div>
            {show.ticketUrl && (
              <a
                href={show.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-cta px-4 py-2 text-xs font-semibold uppercase text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                Tickets<span className="sr-only"> for {show.venue}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
