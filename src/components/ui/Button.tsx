import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center font-title-md text-title-md rounded-lg transition-colors focus-ring active:scale-95 duration-200 disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-primary-container text-on-primary hover:bg-primary",
      secondary: "bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary",
      outline: "border border-secondary/30 text-primary hover:bg-primary-container/10",
      ghost: "text-primary hover:bg-primary-container/10",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3",
      lg: "px-8 py-4 text-lg",
    };

    const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
