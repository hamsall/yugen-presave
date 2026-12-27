import Image from "next/image";
import { formatReleaseDate } from "@/lib/formatReleaseDate";
import { releaseConfig } from "@/lib/release";
import { CountdownAndPlatforms } from "./CountdownAndPlatforms";
import { EmbeddedSingle } from "./EmbeddedSingle";
import { InfoTooltip } from "./InfoTooltip";
import { PlatformSaveList } from "./PlatformSaveList";

/**
 * The floating light card from the moodboard: cover art, platform links and
 * embedded single. `releaseConfig.presaveEnabled` switches it between the
 * pre-save countdown and plain listen links.
 */
export function CoverArtCard() {
  const {
    presaveEnabled,
    title,
    releaseDate,
    coverArtSrc,
    coverArtAlt,
    existingSingle,
    platforms,
  } = releaseConfig;

  return (
    <section
      aria-labelledby="release-title"
      className="w-full rounded-3xl bg-card p-5 shadow-2xl shadow-black/50 sm:p-7"
    >
      <div className="overflow-hidden rounded-2xl bg-card-muted">
        <Image
          src={coverArtSrc}
          alt={coverArtAlt}
          width={1024}
          height={1024}
          priority
          sizes="(min-width: 640px) 420px, 90vw"
          className="h-auto w-full object-cover"
        />
      </div>

      <div className="mt-5 text-center">
        <h2 id="release-title" className="text-3xl font-semibold tracking-tight text-card-ink">
          {title}
        </h2>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm font-medium text-accent-deep">
          <span>
            {presaveEnabled ? "Available" : "Released"} {formatReleaseDate(releaseDate)}
          </span>
          {presaveEnabled && (
            <InfoTooltip label="Why the exact time might shift">
              This is the earliest {title} can go live anywhere. If the countdown hits zero and
              it&rsquo;s not showing up for you yet, it should be there very soon.
            </InfoTooltip>
          )}
        </p>
      </div>

      <div className="mt-6">
        {presaveEnabled ? (
          <CountdownAndPlatforms releaseDate={releaseDate} title={title} platforms={platforms} />
        ) : (
          // Rendered on the server, so there's no flash of countdown before
          // JavaScript loads.
          <PlatformSaveList platforms={platforms} isReleased />
        )}
      </div>

      <div className="mt-6">
        <EmbeddedSingle title={existingSingle.title} spotifyEmbedUrl={existingSingle.spotifyEmbedUrl} />
      </div>
    </section>
  );
}
