import { FaGithub, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { socialLinks } from "@/lib/site";

const social = [
  { label: "PixelMart on X", href: socialLinks.x, Icon: FaXTwitter },
  { label: "PixelMart on Instagram", href: socialLinks.instagram, Icon: FaInstagram },
  { label: "PixelMart on GitHub", href: socialLinks.github, Icon: FaGithub },
];

/** Icon links. The negative margin lines the first icon up with the text. */
export function SocialLinks() {
  return (
    <ul className="-ml-2.5 flex gap-1">
      {social.map(({ label, href, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-10 place-items-center rounded-sm text-muted outline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus"
          >
            <Icon aria-hidden className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
