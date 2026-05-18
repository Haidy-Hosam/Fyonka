import React from 'react';
type CardVariant = 'elevated' | 'outlined' | 'soft';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}
const variantClasses: Record<CardVariant, string> = {
  elevated: 'bg-background shadow-md border border-background-subtle/60',
  outlined: 'bg-background border border-background-subtle',
  soft: 'bg-secondary border border-secondary-hover/40'
};
const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8'
};
export function Card({
  variant = 'elevated',
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`rounded-lg transition-all duration-300 ease-out ${variantClasses[variant]} ${paddingClasses[padding]} ${interactive ? 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer' : ''} ${className}`}>
      
      {children}
    </div>);

}
export interface CardSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  divider?: boolean;
}
export function CardHeader({
  divider = true,
  className = '',
  children,
  ...props
}: CardSectionProps) {
  return (
    <div
      {...props}
      className={`pb-4 ${divider ? 'border-b border-background-subtle mb-4' : ''} ${className}`}>
      
      {children}
    </div>);

}
export function CardBody({
  className = '',
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} className={className}>
      {children}
    </div>);

}
export function CardFooter({
  divider = true,
  className = '',
  children,
  ...props
}: CardSectionProps) {
  return (
    <div
      {...props}
      className={`pt-4 mt-4 ${divider ? 'border-t border-background-subtle' : ''} flex items-center gap-2 ${className}`}>
      
      {children}
    </div>);

}
export default Card;