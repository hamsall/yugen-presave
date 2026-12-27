import type { ComponentType } from "react";
import type { LinkItem, SocialIcon } from "@/lib/site";
import { InstagramIcon } from "./icons/InstagramIcon";
import { SoundCloudIcon } from "./icons/SoundCloudIcon";
import { TikTokIcon } from "./icons/TikTokIcon";
import { YouTubeIcon } from "./icons/YouTubeIcon";
import { Section } from "./Section";

const ICONS: Record<SocialIcon, ComponentType<{ className?: string }>> = {
  soundcloud: SoundCloudIcon,
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
};

const rowClassName =
  "relative flex min-h-14 items-center justify-center rounded-full px-12 py-3 text-center";

/** A titled stack of pill links. Renders nothing when the list is empty. */
export function LinkList({ heading, links }: { heading: string; links: LinkItem[] }) {
  if (links.length === 0) return null;

  return (
    <Section heading={heading}>
      <ul className="flex flex-col gap-3">
        {links.map(({ label, href, description, icon }) => {
          const Icon = icon ? ICONS[icon] : null;
          const content = (
            <>
              {Icon && <Icon className="absolute left-5 h-6 w-6" />}
              <span>
                <span className="block font-semibold">{label}</span>
                {href === null && <span className="block text-xs">Coming soon</span>}
                {description && <span className="block text-xs text-card-faint">{description}</span>}
              </span>
            </>
          );

          return (
            <li key={label}>
              {href === null ? (
                // Not a link yet, so it isn't focusable or styled like one.
                <span className={`${rowClassName} border border-mist/40 text-mist`}>{content}</span>
              ) : (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${rowClassName} bg-card text-card-ink transition-colors hover:bg-card-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950`}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
