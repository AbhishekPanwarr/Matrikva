import React from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ children, className, variant = 'primary', fullWidth, size = 'md', ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95";
  
  const sizeStyles = {
    sm: "h-9 px-3 text-sm",
    md: "h-12 px-4 text-base",
    lg: "h-14 px-6 text-lg"
  };
  
  const variants = {
    primary: "bg-[#8B1C1C] text-white hover:bg-[#6B1414] shadow-md shadow-[#8B1C1C]/20",
    secondary: "bg-[#FDF3F3] text-[#8B1C1C] hover:bg-[#FCE8E8]",
    outline: "border-2 border-[#8B1C1C] text-[#8B1C1C] hover:bg-[#FDF3F3]",
    ghost: "text-[#8B1C1C] hover:bg-[#FDF3F3]",
    danger: "bg-[#8B1C1C] text-white hover:bg-[#a01717] shadow-md"
  };
  
  return (
    <button 
      className={cn(
        baseStyles,
        variants[variant],
        sizeStyles[size],
        fullWidth ? "w-full" : "",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leftAddon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, leftAddon, rightIcon, error, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && <label className="text-sm font-semibold text-[#251817]">{label}</label>}
        <div className="relative flex items-center">
          {leftAddon && (
            <div className="flex items-center justify-center h-12 px-4 bg-[#FADCDC] text-[#8B1C1C] border border-r-0 border-[#e0bfbc] rounded-l-xl font-semibold">
              {leftAddon}
            </div>
          )}
          <input
            className={cn(
              "flex h-12 w-full border border-[#e0bfbc] bg-white px-4 py-2 text-base ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#605e5a]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1C1C]/30 focus-visible:border-[#8B1C1C] disabled:cursor-not-allowed disabled:opacity-50 rounded-xl",
              leftAddon ? "rounded-l-none" : "",
              className
            )}
            ref={ref}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#605e5a]">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <p className="text-xs text-[#8B1C1C] font-medium">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export function Steps({ steps, currentStep }: { steps: string[], currentStep: number }) {
  return (
    <div className="flex justify-between items-center w-full px-4 mb-8 relative">
      <div className="absolute top-4 left-10 right-10 h-[2px] bg-[#e0bfbc]/50 z-0"></div>
      {steps.map((step, index) => {
        const isCompleted = currentStep > index + 1;
        const isActive = currentStep === index + 1;
        return (
          <div key={step} className="flex flex-col items-center relative z-10 gap-2">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300",
              isCompleted ? "bg-[#216e39] border-[#216e39] text-white shadow-md shadow-[#216e39]/30" : 
              isActive ? "bg-[#8B1C1C] border-[#8B1C1C] text-white shadow-md shadow-[#8B1C1C]/30" : 
              "bg-[#FDFBF9] border-[#e0bfbc] text-[#605e5a]"
            )}>
              {isCompleted ? "✓" : index + 1}
            </div>
            <span className={cn("text-[11px] font-bold", isActive ? "text-[#8B1C1C]" : isCompleted ? "text-[#216e39]" : "text-[#605e5a]")}>{step}</span>
          </div>
        );
      })}
    </div>
  );
}

export function StatusBadge({ status, text }: { status: 'normal' | 'monitoring' | 'high_risk' | 'danger' | 'success' | 'warning', text: string }) {
  const styles = {
    normal: "text-[#216e39] bg-[#F0F7F2] border-[#216e39]/20",
    monitoring: "text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20",
    high_risk: "text-[#8B1C1C] bg-[#FDF3F3] border-[#8B1C1C]/20",
    danger: "text-white bg-[#8B1C1C] border-[#8B1C1C]",
    success: "text-[#216e39] bg-[#F0F7F2] border-[#216e39]/20",
    warning: "text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20"
  };
  
  const dots = {
    normal: "bg-[#216e39]",
    monitoring: "bg-[#C9A227]",
    high_risk: "bg-[#8B1C1C]",
    danger: "bg-white",
    success: "bg-[#216e39]",
    warning: "bg-[#C9A227]"
  };

  return (
    <span className={cn("px-2.5 py-1 rounded-full text-[11px] font-bold border flex items-center gap-1.5 w-fit", styles[status])}>
      <span className={cn("w-1.5 h-1.5 rounded-full", dots[status])}></span>
      {text}
    </span>
  );
}

export function Card({ children, className, padding = 'normal' }: { children: React.ReactNode, className?: string, padding?: 'none' | 'sm' | 'normal' | 'lg' }) {
  const paddingStyles = {
    none: "",
    sm: "p-3",
    normal: "p-4",
    lg: "p-5"
  };
  
  return (
    <div className={cn(
      "bg-white rounded-2xl border border-[#e0bfbc]/40 shadow-sm shadow-black/5",
      paddingStyles[padding],
      className
    )}>
      {children}
    </div>
  );
}

export function SectionHeader({ title, action }: { title: string, action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="font-bold text-[15px] text-[#251817]">{title}</h3>
      {action}
    </div>
  );
}
