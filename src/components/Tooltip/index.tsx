import React, { useState, useId, cloneElement } from 'react';
type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export interface TooltipProps {
  content: React.ReactNode;
  placement?: TooltipPlacement;
  delay?: number;
  children: React.ReactElement;
  disabled?: boolean;
}
const placementClasses: Record<TooltipPlacement, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2'
};
const arrowClasses: Record<TooltipPlacement, string> = {
  top: 'top-full left-1/2 -translate-x-1/2 -mt-1 border-t-foreground border-x-transparent border-b-transparent',
  bottom:
  'bottom-full left-1/2 -translate-x-1/2 -mb-1 border-b-foreground border-x-transparent border-t-transparent',
  left: 'left-full top-1/2 -translate-y-1/2 -ml-1 border-l-foreground border-y-transparent border-r-transparent',
  right:
  'right-full top-1/2 -translate-y-1/2 -mr-1 border-r-foreground border-y-transparent border-l-transparent'
};
function Tooltip({
  content,
  placement = 'top',
  delay = 150,
  children,
  disabled = false
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState<ReturnType<
    typeof setTimeout> |
  null>(null);
  const tooltipId = useId();
  const show = () => {
    if (disabled) return;
    const id = setTimeout(() => setVisible(true), delay);
    setTimeoutId(id);
  };
  const hide = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setTimeoutId(null);
    setVisible(false);
  };
  return (
    <span className="relative inline-flex">
      {cloneElement(children, {
        onMouseEnter: show,
        onMouseLeave: hide,
        onFocus: show,
        onBlur: hide,
        'aria-describedby': visible ? tooltipId : undefined
      })}
      {visible && !disabled &&
      <span
        role="tooltip"
        id={tooltipId}
        className={`absolute z-40 pointer-events-none whitespace-nowrap font-body text-xs px-2.5 py-1.5 rounded-sm bg-foreground text-background shadow-md animate-[fadeIn_0.2s_ease-out] ${placementClasses[placement]}`}>
        
          {content}
          <span
          aria-hidden
          className={`absolute w-0 h-0 border-4 ${arrowClasses[placement]}`} />
        
          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
          `}</style>
        </span>
      }
    </span>);

}
export default Tooltip;