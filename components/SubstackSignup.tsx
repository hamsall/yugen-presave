import { substackUrl } from "@/lib/site";
import { Section } from "./Section";

/**
 * Substack's own signup form. It can't be restyled, but subscribers go
 * straight onto the existing list and this site never handles their email.
 */
export function SubstackSignup() {
  return (
    <Section heading="Mailing list">
      <p className="mb-3 text-center text-sm text-mist">
        New subscribers get music, writing, design and tea. You can switch any of them off later.
      </p>
      <div className="overflow-hidden rounded-2xl bg-white">
        <iframe
          title="Subscribe to Sam's Scribbles on Substack"
          src={`${substackUrl}/embed`}
          className="block h-[34rem] w-full border-0 min-[360px]:h-[31rem]"
          loading="lazy"
        />
      </div>
    </Section>
  );
}
