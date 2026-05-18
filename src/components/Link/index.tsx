import React from 'react';
type LinkVariant = 'default' | 'subtle' | 'inline' | 'standalone';
export interface LinkProps extends
  React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkVariant;
  external?: boolean;
  underline?: 'always' | 'hover' | 'none';
}
const variantClasses: Record<LinkVariant, string> = {
  default: 'text-primary hover:text-primary-hover visited:text-tertiary-hover',
  subtle: 'text-foreground hover:text-primary visited:text-foreground-muted',
  inline: 'text-primary hover:text-primary-hover visited:text-tertiary-hover',
  standalone:
  'inline-flex items-center gap-1 text-primary font-medium hover:text-primary-hover visited:text-tertiary-hover'
};
const underlineClasses = {
  always: 'underline underline-offset-4 decoration-1',
  hover: 'no-underline hover:underline underline-offset-4 decoration-1',
  none: 'no-underline'
};
function Link({
  variant = 'default',
  external = false,
  underline,
  className = '',
  children,
  href,
  ...props
}: LinkProps) {
  const resolvedUnderline =
  underline ?? (
  variant === 'inline' ?
  'always' :
  variant === 'standalone' ?
  'none' :
  'hover');
  const externalProps = external ?
  {
    target: '_blank',
    rel: 'noopener noreferrer'
  } :
  {};
  return (
    <a
      href={href}
      {...externalProps}
      {...props}
      className={`font-body transition-colors duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm ${variantClasses[variant]} ${underlineClasses[resolvedUnderline]} ${className}`}>
      
      {children}
      {external &&
      <span aria-hidden className="ml-0.5 text-xs">
          ↗
        </span>
      }
    </a>);

}
export default Link;