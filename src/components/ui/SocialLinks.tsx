import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./Icons";

interface SocialLinksProps {
  variant?: "light" | "dark";
  className?: string;
}

const SOCIAL_ITEMS = [
  { name: "Instagram", href: "https://www.instagram.com/ktgveda/", Icon: InstagramIcon },
  { name: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { name: "YouTube", href: "https://youtube.com", Icon: YouTubeIcon },
];

export function SocialLinks({ variant = "dark", className = "" }: SocialLinksProps) {
  const tone =
    variant === "dark"
      ? "border-white/20 text-white/85 hover:bg-white/10 hover:text-white"
      : "border-[#174D32]/20 text-[#174D32] hover:bg-[#E9F1E5]";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {SOCIAL_ITEMS.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`KTG Veda on ${name}`}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397A50] ${tone}`}
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
