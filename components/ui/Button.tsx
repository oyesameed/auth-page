// This component handles
// the button variants and states


// Imports
import React from 'react';
import { Loader2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Tailwind util
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Interface for props
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
}

// Component defination
export const Button: React.FC<ButtonProps> = ({
  children,
  isLoading,
  variant = 'primary',
  className,
  disabled,
  ...props
}) => {

  // Base classes for button
  const baseStyles = "relative flex w-full justify-center rounded-lg px-3 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.99]";
  
  // Variant classes for button
  const variants = {
    primary: "bg-gray-900 text-white hover:bg-gray-800 focus-visible:outline-amber-600 border border-transparent",
    secondary: "bg-white text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-amber-600",
    ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100 shadow-none focus-visible:outline-amber-600",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], className)}
      disabled={isLoading || disabled}
      {...props}
    >

      {/* Loading indicator */}
      {isLoading && (
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Loader2 className="h-4 w-4 animate-spin text-current" />
        </span>
      )}

      {/* Text */}
      <span className={cn("flex items-center justify-center gap-2", isLoading && "invisible")}>
        {children}
      </span>

    </button>
  );
};