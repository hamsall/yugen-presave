import { CoverArtCard } from "@/components/CoverArtCard";
import { LinkList } from "@/components/LinkList";
import { Section } from "@/components/Section";
import { Shows } from "@/components/Shows";
import { SubstackSignup } from "@/components/SubstackSignup";
import { releaseConfig } from "@/lib/release";
import { merch, profile, shows, socials } from "@/lib/site";

// Rebuild at most hourly, so past shows disappear without a redeploy.
export const revalidate = 3600;

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-10 px-4 py-12">
      <header className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
        <p className="mt-2 text-sm text-mist">{profile.tagline}</p>
      </header>

      <Section heading={releaseConfig.presaveEnabled ? "Pre-save the EP" : "Out now"}>
        <CoverArtCard />
      </Section>
      <Shows shows={shows} />
      <LinkList heading="Follow" links={socials} />
      <LinkList heading="Merch" links={merch} />
      <SubstackSignup />
    </main>
  );
}
