import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", icon, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-outline">{icon}</span>
          </div>
        )}
        <input
          ref={ref}
          className={`block w-full ${icon ? "pl-10" : "pl-3"} pr-3 py-3 border border-[#333333]/20 rounded-lg text-on-surface placeholder:text-outline-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all bg-surface-container-lowest ${className}`}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";
