import { cn } from "@/lib/utils";
import { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

/**
 * Lumiere mark — soft square frame, rounded monoline L, and light dot.
 * Original brand mark; uses currentColor.
 */
export function LogoMark({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...rest}
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="13"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M17 15v14.5q0 2.5 2.5 2.5H31"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="31" cy="15" r="2.25" fill="currentColor" />
    </svg>
  );
}
