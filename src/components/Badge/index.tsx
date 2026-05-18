import React from 'react';
type BadgeVariant =
'neutral' |
'primary' |
'secondary' |
'success' |
'warning' |
'danger';
type BadgeSize = 'sm' | 'md';
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}
const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-background-muted text-foreground-muted',
  primary: 'bg-primary-elevated text-foreground',
  secondary: 'bg-secondary text-foreground',
  success: 'bg-accent-rose-gold-elevated text-foreground',
  warning: 'bg-tertiary-elevated text-foreground',
  danger: 'bg-primary text-white'
};
const dotClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-foreground-subtle',
  primary: 'bg-primary',
  secondary: 'bg-tertiary',
  success: 'bg-accent-rose-gold',
  warning: 'bg-tertiary-hover',
  danger: 'bg-white'
};
const sizeClasses: Record<BadgeSize, string> = {
  sm: 'text-[10px] px-2 py-0.5 gap-1',
  md: 'text-xs px-2.5 py-1 gap-1.5'
};
function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={`inline-flex items-center font-body font-medium rounded-full tracking-wide ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      
      {dot &&
      <span
        className={`w-1.5 h-1.5 rounded-full ${dotClasses[variant]}`}
        aria-hidden />

      }
      {children}
    </span>);

}
export default Badge;