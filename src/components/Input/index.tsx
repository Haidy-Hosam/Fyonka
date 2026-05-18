import React, { useId } from 'react';
export interface InputProps extends
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}
function Input({
  label,
  helperText,
  errorText,
  successText,
  leftIcon,
  rightIcon,
  fullWidth = true,
  className = '',
  id,
  disabled,
  ...props
}: InputProps) {
  const autoId = useId();
  const inputId = id || autoId;
  const hasError = Boolean(errorText);
  const hasSuccess = !hasError && Boolean(successText);
  const stateRing = hasError ?
  'border-primary-hover focus-within:ring-primary/30 focus-within:border-primary-hover' :
  hasSuccess ?
  'border-accent-rose-gold focus-within:ring-accent-rose-gold/30 focus-within:border-accent-rose-gold' :
  'border-background-subtle focus-within:ring-primary/20 focus-within:border-primary';
  return (
    <div className={`${fullWidth ? 'w-full' : 'inline-block'} ${className}`}>
      {label &&
      <label
        htmlFor={inputId}
        className="block font-body text-sm font-medium text-foreground mb-2">
        
          {label}
        </label>
      }

      <div
        className={`flex items-center gap-2 bg-background rounded-md border transition-all duration-300 ease-out focus-within:ring-4 ${stateRing} ${disabled ? 'opacity-60 cursor-not-allowed bg-background-muted' : ''}`}>
        
        {leftIcon &&
        <span className="pl-4 text-foreground-subtle flex items-center">
            {leftIcon}
          </span>
        }
        <input
          id={inputId}
          disabled={disabled}
          {...props}
          className="flex-1 bg-transparent font-body text-sm text-foreground placeholder:text-foreground-subtle py-3 px-4 focus:outline-none disabled:cursor-not-allowed"
          aria-invalid={hasError || undefined}
          aria-describedby={
          hasError ?
          `${inputId}-error` :
          hasSuccess ?
          `${inputId}-success` :
          helperText ?
          `${inputId}-helper` :
          undefined
          } />
        
        {rightIcon &&
        <span className="pr-4 text-foreground-subtle flex items-center">
            {rightIcon}
          </span>
        }
      </div>

      {hasError ?
      <p
        id={`${inputId}-error`}
        className="mt-1.5 font-body text-xs text-primary-hover">
        
          {errorText}
        </p> :
      hasSuccess ?
      <p
        id={`${inputId}-success`}
        className="mt-1.5 font-body text-xs text-accent-rose-gold">
        
          {successText}
        </p> :
      helperText ?
      <p
        id={`${inputId}-helper`}
        className="mt-1.5 font-body text-xs text-foreground-muted">
        
          {helperText}
        </p> :
      null}
    </div>);

}
export default Input;