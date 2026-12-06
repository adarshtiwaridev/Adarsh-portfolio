import { ArrowUp } from "lucide-react";

import { SocialLinks } from "@/components/ui/SocialLinks";
import type { NavItem, Profile, SocialLink } from "@/types/home";

type FooterProps = {
  navigation: NavItem[];
  profile: Profile;
  socialLinks: SocialLink[];
};

const footerLink = "text-muted transition-colors duration-150 hover:text-fg";

export function Footer({ navigation, profile, socialLinks }: FooterProps) {
  return (
    <footer className="mt-32 border-t border-line md:mt-44">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="font-display text-3xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-2 max-w-[36ch] text-muted">
            {profile.role}. {profile.location}.
          </p>
          <SocialLinks email={profile.email} links={socialLinks} className="-ml-3 mt-5" />
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="text-[15px] text-muted">Sections</p>
          <ul className="mt-3 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={footerLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-[15px] text-muted">Elsewhere</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={profile.resumeHref} target="_blank" rel="noreferrer" className={footerLink}>
                Resume (PDF)
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className={footerLink}>
                Email
              </a>
            </li>
            {profile.whatsapp ? (
              <li>
                <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className={footerLink}>
                  WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-t border-line px-4 py-6 text-[15px] text-muted sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className={`${footerLink} inline-flex items-center gap-1.5`}>
          Back to top
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
