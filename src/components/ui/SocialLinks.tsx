import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types/home";

const socialIcons: Record<string, LucideIcon> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  "X (Twitter)": Twitter,
};

const iconLink =
  "inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-fg";

/** Icon row for social profiles plus email. Shared by the hero and the footer. */
export function SocialLinks({
  className,
  email,
  links,
}: {
  className?: string;
  email: string;
  links: SocialLink[];
}) {
  return (
    <ul className={cn("flex gap-1", className)}>
      {links.map((link) => {
        const Icon = socialIcons[link.label] ?? ArrowUpRight;

        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${link.label} (opens in a new tab)`}
              className={iconLink}
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          </li>
        );
      })}
      <li>
        <a href={`mailto:${email}`} aria-label="Email Adarsh" className={iconLink}>
          <Mail size={18} aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
