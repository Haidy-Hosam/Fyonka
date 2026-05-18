import React, { useState } from 'react';
type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type AvatarShape = 'circle' | 'rounded';
export interface AvatarProps extends
  Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  src?: string;
  name?: string;
  alt?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: 'online' | 'offline' | 'busy' | 'away';
}
const sizeClasses: Record<AvatarSize, string> = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl'
};
const statusColors = {
  online: 'bg-accent-rose-gold',
  offline: 'bg-foreground-subtle',
  busy: 'bg-primary',
  away: 'bg-tertiary-hover'
};
const statusSize: Record<AvatarSize, string> = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
  xl: 'w-4 h-4'
};
function getInitials(name?: string) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function Avatar({
  src,
  name,
  alt,
  size = 'md',
  shape = 'circle',
  status,
  className = '',
  ...props
}: AvatarProps) {
  const [errored, setErrored] = useState(false);
  const showImage = src && !errored;
  const initials = getInitials(name);
  const radius = shape === 'circle' ? 'rounded-full' : 'rounded-md';
  return (
    <span
      {...props}
      className={`relative inline-flex items-center justify-center overflow-hidden bg-secondary text-foreground font-body font-medium select-none ${sizeClasses[size]} ${radius} ${className}`}
      aria-label={alt || name || 'Avatar'}>
      
      {showImage ?
      <img
        src={src}
        alt={alt || name || ''}
        onError={() => setErrored(true)}
        className="w-full h-full object-cover" /> :


      <span aria-hidden>{initials}</span>
      }
      {status &&
      <span
        className={`absolute bottom-0 right-0 block ${statusSize[size]} ${statusColors[status]} rounded-full ring-2 ring-background`}
        aria-label={`Status: ${status}`} />

      }
    </span>);

}
export default Avatar;