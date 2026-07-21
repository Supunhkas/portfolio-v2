import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {siteConfig.social.map((link) => {
        const Icon = icons[link.icon];
        return (
          <a
            key={link.label}
            href={link.url}
            target={link.icon === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}
