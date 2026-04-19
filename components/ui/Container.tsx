import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "section" | "article" | "main";
  size?: "sm" | "md" | "lg" | "xl";
};

const sizes = {
  sm: "max-w-4xl",
  md: "max-w-6xl",
  lg: "max-w-7xl",
  xl: "max-w-[90rem]",
};

export function Container({
  as: Tag = "div",
  size = "lg",
  className,
  ...rest
}: Props) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[100vw] px-4 sm:px-8 lg:px-12",
        sizes[size],
        className
      )}
      {...rest}
    />
  );
}
