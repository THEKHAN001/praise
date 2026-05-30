import React from "react";
import clsx from "clsx";
import { tagVariants, type TagVariant } from "@/constants/tagVariants";

type Size = "sm" | "md" | "lg";

interface TagProps {
  children?: React.ReactNode;
  variant?: TagVariant;
  size?: Size;
  dot?: boolean;
  className?: string;
}

const sizeMap: Record<Size, string> = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-3 py-1 text-xs",
  lg: "px-4 py-1.5 text-sm",
};

export default function Tag({
  children,
  variant = "gray",
  size = "md",
  dot = false,
  className,
}: TagProps) {
  const variantCfg = tagVariants[variant] ?? tagVariants.gray;

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full leading-none",
        variantCfg.container,
        sizeMap[size],
        className,
      )}
    >
      {dot && <span className={clsx("h-2 w-2 rounded-full", variantCfg.dot)} />}

      {children}
    </span>
  );
}
