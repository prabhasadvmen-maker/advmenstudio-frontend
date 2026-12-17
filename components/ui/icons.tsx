import type { SVGProps } from "react";

/**
 * Brand glyphs. lucide-react v1 no longer ships third-party brand marks,
 * so the two we need are drawn here.
 */

export function InstagramIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.86 9.86 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 1.84c2.16 0 4.19.84 5.72 2.37a8.03 8.03 0 0 1 2.37 5.71c0 4.46-3.63 8.08-8.09 8.08a8.2 8.2 0 0 1-4.12-1.13l-.3-.17-3.06.8.82-2.99-.2-.31a8.03 8.03 0 0 1-1.24-4.29c0-4.45 3.63-8.07 8.1-8.07Zm-2.4 4.1c-.17 0-.45.07-.69.32-.24.25-.9.88-.9 2.14 0 1.27.92 2.49 1.05 2.66.13.17 1.8 2.88 4.44 3.92 2.19.86 2.64.69 3.11.65.47-.04 1.53-.62 1.75-1.23.21-.6.21-1.12.15-1.23-.07-.1-.24-.17-.5-.3-.26-.13-1.53-.75-1.77-.84-.24-.08-.41-.13-.58.13-.17.25-.67.84-.82 1.01-.15.17-.3.2-.56.07-.26-.13-1.09-.4-2.08-1.28-.77-.68-1.29-1.53-1.44-1.78-.15-.26-.02-.4.11-.52.12-.12.26-.3.39-.46.13-.15.17-.26.26-.43.08-.17.04-.33-.02-.46-.07-.13-.58-1.4-.8-1.92-.2-.49-.4-.42-.55-.43h-.47Z" />
    </svg>
  );
}
