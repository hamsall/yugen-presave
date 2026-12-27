import Image from "next/image";
import { formatReleaseDate } from "@/lib/formatReleaseDate";
import { releaseConfig } from "@/lib/release";
import { EmbeddedSingle } from "./EmbeddedSingle";
import { PlatformSaveList } from "./PlatformSaveList";

/**
 * The whole floating light card from the moodboard: cover art, platform
 * links and embedded single.
 *
 * Post-release, so there's no countdown: rendering the list straight from
 * here means the static HTML already says "Listen", with no flash of
 * pre-release state before JavaScript loads. For a future pre-save, swap
 * <PlatformSaveList> back to <CountdownAndPlatforms>.
 */
export function CoverArtCard() {
  const { title, artist, releaseDate, coverArtSrc, coverArtAlt, existingSingle, platforms } =
    releaseConfig;

  return (
    <section
      aria-labelledby="release-title"
      className="w-full max-w-sm rounded-3xl bg-card p-5 shadow-2xl shadow-black/50 sm:max-w-md sm:p-7"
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-card-faint">{artist}</p>
        <h1 id="release-title" className="mt-1 text-3xl font-semibold tracking-tight text-card-ink">
          {title}
        </h1>
        <p className="mt-1 text-sm font-medium text-accent-deep">
          Released {formatReleaseDate(releaseDate)}
        </p>
      </div>

      <div className="mt-6">
        <PlatformSaveList platforms={platforms} isReleased />
      </div>

      <div className="mt-6">
        <EmbeddedSingle title={existingSingle.title} spotifyEmbedUrl={existingSingle.spotifyEmbedUrl} />
      </div>
    </section>
  );
}
