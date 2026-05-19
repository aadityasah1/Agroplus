"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
};

const variants = {
  primary:
    "bg-brand-600 text-white shadow-glow hover:bg-brand-700 focus-visible:outline-brand-400",
  secondary:
    "border border-brand-200 bg-brand-50 text-brand-800 hover:border-brand-300 hover:bg-brand-100 focus-visible:outline-brand-200",
  ghost:
    "border border-transparent bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:outline-slate-200"
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", fullWidth = false, ...props }, ref) => (
    <button
      ref={ref}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-55",
        variants[variant],
        fullWidth ? "w-full" : "",
        className
      ].join(" ")}
      {...props}
    />
  )
);

Button.displayName = "Button";
