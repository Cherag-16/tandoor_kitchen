"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "terracotta" | "outline" | "gold" | "cream";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = "terracotta",
  size = "md",
  className,
  onClick,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.25;
    const y = (clientY - (top + height / 2)) * 0.25;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantStyles = {
    terracotta:
      "bg-terracotta-500 hover:bg-terracotta-600 text-white shadow-luxury hover:shadow-card-hover border border-terracotta-600/30",
    outline:
      "bg-transparent hover:bg-terracotta-50 text-terracotta-700 border border-terracotta-500/30 hover:border-terracotta-500",
    gold:
      "bg-spice-500 hover:bg-spice-600 text-white shadow-luxury border border-spice-600/30",
    cream:
      "bg-cream-100 hover:bg-cream-200 text-espresso-900 border border-cream-300 shadow-sm",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-xs font-semibold tracking-luxury uppercase rounded-full",
    md: "px-6 py-3 text-xs font-semibold tracking-luxury uppercase rounded-full",
    lg: "px-8 py-4 text-sm font-semibold tracking-luxury uppercase rounded-full",
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.2 }}
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center justify-center transition-colors duration-200 cursor-pointer select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...(props as any)}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};
