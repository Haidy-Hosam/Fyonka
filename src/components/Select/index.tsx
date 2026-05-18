import React, { useEffect, useState, useRef, useId } from 'react';
import { ChevronDownIcon, CheckIcon } from 'lucide-react';
export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}
export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorText?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  id?: string;
  className?: string;
}
function Select({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Select an option',
  label,
  helperText,
  errorText,
  disabled = false,
  fullWidth = true,
  id,
  className = ''
}: SelectProps) {
  const autoId = useId();
  const selectId = id || autoId;
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | undefined>(
    defaultValue
  );
  const current = isControlled ? value : internalValue;
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasError = Boolean(errorText);
  const selectedOption = options.find((o) => o.value === current);
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (
      containerRef.current &&
      !containerRef.current.contains(e.target as Node))
      {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);
  const choose = (opt: SelectOption) => {
    if (opt.disabled) return;
    if (!isControlled) setInternalValue(opt.value);
    onChange?.(opt.value);
    setOpen(false);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (
    !open && (
    e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown'))
    {
      e.preventDefault();
      setOpen(true);
      setHighlight(options.findIndex((o) => o.value === current));
      return;
    }
    if (!open) return;
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight((h) => Math.min(options.length - 1, h + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight((h) => Math.max(0, h - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const opt = options[highlight];
      if (opt) choose(opt);
    }
  };
  const triggerBorder = hasError ?
  'border-primary-hover focus:ring-primary/30 focus:border-primary-hover' :
  'border-background-subtle focus:ring-primary/20 focus:border-primary';
  return (
    <div className={`${fullWidth ? 'w-full' : 'inline-block'} ${className}`}>
      {label &&
      <label
        htmlFor={selectId}
        className="block font-body text-sm font-medium text-foreground mb-2">
        
          {label}
        </label>
      }

      <div className="relative" ref={containerRef}>
        <button
          type="button"
          id={selectId}
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-invalid={hasError || undefined}
          disabled={disabled}
          onClick={() => setOpen((v) => !v)}
          onKeyDown={onKeyDown}
          className={`w-full flex items-center justify-between gap-2 bg-background rounded-md border px-4 py-3 font-body text-sm transition-all duration-300 ease-out focus:outline-none focus:ring-4 ${triggerBorder} ${disabled ? 'opacity-60 cursor-not-allowed bg-background-muted' : 'hover:border-tertiary'}`}>
          
          <span
            className={
            selectedOption ? 'text-foreground' : 'text-foreground-subtle'
            }>
            
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDownIcon
            className={`w-4 h-4 text-foreground-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          
        </button>

        {open && !disabled &&
        <ul
          role="listbox"
          tabIndex={-1}
          className="absolute z-30 mt-2 w-full max-h-60 overflow-auto bg-background border border-background-subtle rounded-md shadow-md py-1 animate-[fadeIn_0.2s_ease-out]">
          
            {options.map((opt, i) => {
            const isSelected = opt.value === current;
            const isHighlighted = i === highlight;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                aria-disabled={opt.disabled || undefined}
                onMouseEnter={() => setHighlight(i)}
                onClick={() => choose(opt)}
                className={`flex items-center justify-between gap-2 px-4 py-2 font-body text-sm cursor-pointer transition-colors ${opt.disabled ? 'opacity-50 cursor-not-allowed text-foreground-subtle' : isHighlighted ? 'bg-secondary text-foreground' : 'text-foreground hover:bg-background-muted'}`}>
                
                  <span>{opt.label}</span>
                  {isSelected && <CheckIcon className="w-4 h-4 text-primary" />}
                </li>);

          })}
            <style>{`
              @keyframes fadeIn {
                from { opacity: 0; transform: translateY(-2px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `}</style>
          </ul>
        }
      </div>

      {hasError ?
      <p className="mt-1.5 font-body text-xs text-primary-hover">
          {errorText}
        </p> :
      helperText ?
      <p className="mt-1.5 font-body text-xs text-foreground-muted">
          {helperText}
        </p> :
      null}
    </div>);

}
export default Select;