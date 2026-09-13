import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  subtitle,
  title,
  description,
  centered = true,
  className,
}) => {
  return (
    <div className={cn("max-w-3xl mb-12 sm:mb-16", centered && "mx-auto text-center", className)}>
      {subtitle && (
        <div className={cn("flex items-center gap-3 mb-3", centered && "justify-center")}>
          <span className="w-8 h-[1px] bg-terracotta-400" />
          <span className="text-xs uppercase font-semibold tracking-widestPlus text-terracotta-600">
            {subtitle}
          </span>
          <span className="w-8 h-[1px] bg-terracotta-400" />
        </div>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-900 font-normal leading-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-espresso-600 text-sm sm:text-base leading-relaxed font-light max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
};
