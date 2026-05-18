import React from 'react';
type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';
export interface ButtonProps extends
  React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}
const variantClasses: Record<ButtonVariant, string> = {
  primary:
  'bg-primary text-white hover:bg-primary-hover focus-visible:ring-primary/40 shadow-sm',
  secondary:
  'bg-secondary text-foreground hover:bg-secondary-hover focus-visible:ring-secondary-hover/40',
  tertiary:
  'bg-transparent text-foreground border border-tertiary hover:bg-tertiary-elevated focus-visible:ring-tertiary/40',
  ghost:
  'bg-transparent text-foreground hover:bg-background-muted focus-visible:ring-foreground-subtle/30'
};
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-6 text-sm gap-2',
  lg: 'h-13 px-8 text-base gap-2'
};
function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center font-body font-medium rounded-full transition-all duration-300 ease-out focus:outline-none focus-visible:ring-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-current/100 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      
      {isLoading ?
      <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> :

      leftIcon
      }
      {children}
      {!isLoading && rightIcon}
    </button>);

}
export default Button;