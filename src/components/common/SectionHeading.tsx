import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
  theme?: "kitchen" | "bar";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  subtitle,
  title,
  description,
  centered = true,
  theme = "kitchen",
  className,
}) => {
  const isBar = theme === "bar";

  return (
    <div
      className={cn(
        "max-w-3xl mb-8 sm:mb-10",
        centered && "mx-auto text-center",
        className
      )}
    >
      {subtitle && (
        <div
          className={cn(
            "flex items-center gap-3 mb-2.5",
            centered && "justify-center"
          )}
        >
          <span
            className={cn(
              "w-7 h-[1px]",
              isBar ? "bg-bar-brass/70" : "bg-terracotta-400"
            )}
          />
          <span
            className={cn(
              "text-[11px] uppercase font-semibold tracking-widestPlus",
              isBar ? "text-bar-brass" : "text-terracotta-600"
            )}
          >
            {subtitle}
          </span>
          <span
            className={cn(
              "w-7 h-[1px]",
              isBar ? "bg-bar-brass/70" : "bg-terracotta-400"
            )}
          />
        </div>
      )}
      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-3",
          isBar ? "text-bar-parchment" : "text-espresso-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-sm sm:text-base leading-relaxed font-light max-w-2xl",
            centered && "mx-auto",
            isBar ? "text-bar-muted" : "text-espresso-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
