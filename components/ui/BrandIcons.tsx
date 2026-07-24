import type { SVGProps } from "react";

export interface BrandIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function GitHubIcon({ size = 24, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.24c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.04 1.77 2.71 1.26 3.38.96.1-.75.4-1.26.73-1.55-2.57-.3-5.28-1.29-5.28-5.73 0-1.27.45-2.3 1.2-3.11-.13-.3-.52-1.47.1-3.07 0 0 .99-.31 3.17 1.19a10.8 10.8 0 0 1 5.77 0c2.2-1.5 3.16-1.19 3.16-1.19.64 1.6.24 2.78.12 3.07.74.81 1.19 1.84 1.19 3.1 0 4.46-2.71 5.44-5.3 5.73.42.36.8 1.07.8 2.15v3.19c0 .31.2.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 24, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M5.34 7.43a2.07 2.07 0 1 0 0-4.13 2.07 2.07 0 0 0 0 4.13ZM3.55 20.45H7.1V9H3.55v11.45ZM9.35 9v11.45h3.55v-5.67c0-1.49.28-2.94 2.14-2.94 1.82 0 1.85 1.71 1.85 3.04v5.57h3.56v-6.29c0-3.08-.67-5.45-4.27-5.45-1.73 0-2.9.95-3.37 1.85h-.05V9H9.35Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 24, ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}