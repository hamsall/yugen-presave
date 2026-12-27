/**
 * Everything on the page apart from the release itself (see release.ts).
 * To add a show, link or piece of merch, edit this file.
 */

export type SocialIcon = "soundcloud" | "youtube" | "instagram" | "tiktok";

export type LinkItem = {
  label: string;
  /** null = not there yet. Shows as "Coming soon". */
  href: string | null;
  description?: string;
  icon?: SocialIcon;
};

export type Show = {
  /** YYYY-MM-DD. Past shows drop off the page on their own. */
  date: string;
  venue: string;
  city: string;
  /** Leave out for free or door-only shows. */
  ticketUrl?: string;
};

export const profile = {
  name: "Sam Hall",
  tagline: "Folk Music in London, UK",
};

export const substackUrl = "https://scmhall.substack.com";

export const shows: Show[] = [
  {
    date: "2027-01-31",
    venue: "The Star in Shoreditch",
    city: "London",
    ticketUrl:
      "https://www.seetickets.com/event/rough-edges-presents-the-star-in-shoreditch/the-star-in-shoreditch/3765954?src=SamHall",
  },
];

export const socials: LinkItem[] = [
  { label: "SoundCloud", icon: "soundcloud", href: "https://soundcloud.com/scmhall" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/scmhall/" },
  { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@scmhall" },
  { label: "YouTube", icon: "youtube", href: null },
];

/** The Merch section stays hidden until something is listed here. */
export const merch: LinkItem[] = [];
