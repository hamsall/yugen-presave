/**
 * Single source of truth for all release-specific data.
 *
 * Nothing platform-specific should be hardcoded in components — when a
 * pending identifier (Spotify URI, Apple Music link, Amazon link) lands,
 * this file is the only thing that should need to change.
 *
 * See AGENTS.md → "Status as of this build" for the provenance of each
 * value below (what's confirmed vs. still pending).
 */

export type Platform = "spotify" | "apple-music" | "amazon-music" | "youtube-music";

export type PlatformLink = {
  platform: Platform;
  label: string;
  /** null = not yet available. Renders a "Coming soon" state, never hidden. */
  url: string | null;
  /**
   * Optional embeddable widget URL (e.g. CD Baby's Show.co pre-save
   * widget). When present, the CTA opens this in an in-page modal instead
   * of navigating away, so the OAuth hand-off to Spotify/Apple happens
   * without ever leaving the site. `url` is still kept as the plain
   * fallback link (used if embedding ever fails, and as the "open
   * directly" escape hatch inside the modal itself).
   */
  embedUrl?: string;
};

export type ReleaseConfig = {
  /**
   * The pre-save switch. `true` shows the countdown, pre-save buttons and
   * modal; `false` shows plain listen links. Before turning it on for a new
   * release, update the date, artwork and each platform's url/embedUrl.
   */
  presaveEnabled: boolean;
  /** EP title — "Yūgen" (with the macron on the u; confirmed via the
   *  Spotify for Artists listing, not a stylistic lowercase choice). */
  title: string;
  artist: string;
  /** ISO 8601 timestamp, including explicit UTC offset. */
  releaseDate: string;
  /** Path under /public. */
  coverArtSrc: string;
  coverArtAlt: string;
  existingSingle: {
    title: string;
    /** Spotify's own oEmbed iframe URL for the already-live single. */
    spotifyEmbedUrl: string;
  };
  platforms: PlatformLink[];
};

export const releaseConfig: ReleaseConfig = {
  presaveEnabled: false,
  title: "Yūgen",
  artist: "Sam Hall",
  // The day distribution finished across all platforms. During the pre-save
  // we counted down to the earliest moment (24 September) instead.
  releaseDate: "2026-09-25T00:00:00+01:00",
  coverArtSrc: "/yugen-cover.jpg",
  coverArtAlt: "Cover art for 'Yūgen' by Sam Hall",
  existingSingle: {
    // Confirmed via the Spotify embed itself (rendered title): "Ghost Girl".
    // Not the same track as the "Yūgen"-titled instant-gratification track
    // mentioned in working-backwards.md for the (separate, pending) Apple
    // Music pre-order path — two different songs, don't conflate them.
    title: "Ghost Girl",
    spotifyEmbedUrl: "https://open.spotify.com/embed/track/5Y6S5ckQMKrSpAOMfgBtKR",
  },
  platforms: [
    // Direct store links now the EP is out. The Show.co pre-save campaign
    // that lived here before release is recorded in AGENTS.md.
    {
      platform: "spotify",
      label: "Spotify",
      url: "https://open.spotify.com/album/0oDjObLTKHWZuBRAnQ2enA",
    },
    {
      platform: "apple-music",
      label: "Apple Music",
      url: "https://music.apple.com/gb/album/y%C5%ABgen-ep/6810440796",
    },
    {
      platform: "youtube-music",
      label: "YouTube Music",
      url: "https://music.youtube.com/playlist?list=OLAK5uy_mvoLtxpbhiuLWH1mFsUhPdQcXRYkQ5gLU",
    },
    {
      platform: "amazon-music",
      label: "Amazon Music",
      url: "https://music.amazon.com/albums/B0HJ9QMDD5",
    },
  ],
};
