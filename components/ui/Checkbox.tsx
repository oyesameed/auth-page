// This component handles
// the checkbox input with custom styling

// Imports
import React from 'react';
import { Check } from 'lucide-react';

// Interface for props
interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
}

// Component definition
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, id, className, labelClassName, ...props }, ref) => {

    // Generate unique ID from label if not provided
    const checkboxId = id || label.toLowerCase().replace(/\s+/g, '-');
    
    return (
      <div className="flex items-center">

        {/* Checkbox container */}  
        <div className="relative flex items-center">
          
          {/* Hidden checkbox input */}
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className="peer h-4 w-4 shrink-0 cursor-pointer appearance-none rounded border border-gray-300 bg-white transition-all checked:border-amber-600 checked:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            {...props}
          />
          
          {/* Check icon */}
          <Check className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" strokeWidth={3} />

        </div>
        
        {/* Label */}
        <label
          htmlFor={checkboxId}
          className={`ml-2.5 block text-sm font-medium text-gray-600 cursor-pointer select-none ${labelClassName}`}
        >
          {label}
        </label>

      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';