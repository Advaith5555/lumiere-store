"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { playUiClick } from "@/lib/sound/playUiClick";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  leading?: ReactNode;
  trailing?: ReactNode;
  className?: string;
  children: ReactNode;
  /** Subtle cursor pull on hover (primary only). Default true for primary. */
  magnetic?: boolean;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-ink-900 text-sand-50 hover:bg-ink-700 shadow-soft hover:shadow-elevated",
  secondary:
    "bg-sand-100 text-ink-900 hover:bg-sand-200 border border-ink-100",
  ghost: "bg-transparent text-ink-900 hover:bg-ink-100/60",
  outline:
    "bg-transparent text-ink-900 border border-ink-900 hover:bg-ink-900 hover:text-sand-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-sm",
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-widest uppercase transition-all duration-500 ease-out-expo focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2 disabled:opacity-40 disabled:pointer-events-none";

type AsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type AsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export const Button = forwardRef<HTMLButtonElement, AsButton | AsLink>(
  function Button(
    {
      variant = "primary",
      size = "md",
      leading,
      trailing,
      className,
      children,
      magnetic = true,
      ...rest
    },
    ref
  ) {
    const cls = cn(base, variants[variant], sizes[size], className);
    const useMagnetic = variant === "primary" && magnetic;
    const content = (
      <>
        {leading && (
          <span className="transition-transform duration-500 group-hover:-translate-x-0.5">
            {leading}
          </span>
        )}
        <span>{children}</span>
        {trailing && (
          <span className="transition-transform duration-500 group-hover:translate-x-0.5">
            {trailing}
          </span>
        )}
      </>
    );

    if ("href" in rest && rest.href) {
      const { href, target, rel, onClick, ...linkRest } = rest as AsLink;
      const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        playUiClick();
        onClick?.(e);
      };
      const link = (
        <Link
          href={href}
          target={target}
          rel={rel}
          onClick={handleLinkClick}
          className={cls}
          {...linkRest}
        >
          {content}
        </Link>
      );
      return useMagnetic ? <Magnetic>{link}</Magnetic> : link;
    }

    const { onClick, ...buttonProps } = rest as AsButton;
    const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      playUiClick();
      onClick?.(e);
    };
    const btn = (
      <button
        ref={ref}
        className={cls}
        onClick={handleButtonClick}
        {...buttonProps}
      >
        {content}
      </button>
    );
    return useMagnetic ? <Magnetic>{btn}</Magnetic> : btn;
  }
);
