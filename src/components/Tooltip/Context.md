
# Tooltip

Small popover that reveals supportive hints on hover or focus. Wraps a single React element trigger.

## Props
- `content`: ReactNode — required, the tooltip body
- `placement`: `'top' | 'bottom' | 'left' | 'right'` — defaults to `'top'`
- `delay`: number (ms) — defaults to `150`
- `disabled`: boolean — turns the tooltip off without removing the wrapper
- `children`: a single React element (the trigger)

## Usage
```tsx
<Tooltip content="Save to your collection">
  <Button>Save</Button>
</Tooltip>

<Tooltip content="Includes shipping" placement="right">
  <InfoIcon className="w-4 h-4" />
</Tooltip>
```

## Notes
- The trigger should remain keyboard-focusable to support `:focus` activation.
- Use for concise hints (under ~80 characters); for richer content prefer `Modal`.
