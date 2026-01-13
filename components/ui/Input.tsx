// This component handles
// the input field with 
// validation and password toggle

// Imports
import React, { forwardRef, useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Tailwind util
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Interface for props
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

// Component definition
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, type = 'text', id, icon, ...props }, ref) => {

    // Password state
    const [showPassword, setShowPassword] = useState(false);
    
    // Password logic
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
    
    // Generate IDs
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');
    const errorId = `${inputId}-error`;

    return (
      <div className="w-full space-y-1.5">
        
        {/* Input label */}
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
        </label>
        
        {/* Input container */}
        <div className="relative group">
          
          {/* Left icon */}
          {icon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 group-focus-within:text-amber-600 transition-colors">
              {icon}
            </div>
          )}
          
          {/* Input field */}
          <input
            ref={ref}
            type={inputType}
            id={inputId}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              "block w-full rounded-lg border-0 py-2.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-amber-500 sm:text-sm sm:leading-6 transition-all duration-200 font-mono",
              icon ? "pl-10" : "pl-3",
              isPassword ? "pr-10" : "pr-3",
              error
                ? "ring-red-300 focus:ring-red-500 bg-red-50"
                : "hover:ring-gray-400 bg-white",
              className
            )}
            {...props}
          />

          {/* Password toggle button */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none rounded-r-md cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}

        </div>
        
        {/* Error message */}
        {error && (
          <p
            id={errorId}
            className="mt-1 flex items-center gap-x-1.5 text-xs text-red-600 font-medium animate-fade-in"
            role="alert"
          >
            <AlertCircle className="h-3 w-3" />
            {error}
          </p>
        )}
        
      </div>
    );
  }
);

Input.displayName = 'Input';