import type { ComponentType, SVGProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: Icon;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon: Icon,
  external = false,
  className,
  ariaLabel,
}: ButtonLinkProps) {
  const EndIcon = Icon ?? (external ? ArrowUpRight : undefined);

  return (
    <a
      href={href}
      className={cn("button-link", `button-link--${variant}`, className)}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
    >
      <span>{children}</span>
      {EndIcon ? <EndIcon aria-hidden="true" size={17} strokeWidth={1.8} /> : null}
    </a>
  );
}
