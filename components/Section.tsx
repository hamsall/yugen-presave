import { useId, type ReactNode } from "react";

export function Section({ heading, children }: { heading: string; children: ReactNode }) {
  const id = useId();

  return (
    <section aria-labelledby={id} className="w-full">
      <h2
        id={id}
        className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.25em] text-accent-bright"
      >
        {heading}
      </h2>
      {children}
    </section>
  );
}
