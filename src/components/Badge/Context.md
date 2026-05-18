
# Badge

Compact label for statuses, counts, or categories. Designed to sit beside titles, in list rows, or on avatars.

## Props
- `variant`: `'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'` — defaults to `'neutral'`
- `size`: `'sm' | 'md'` — defaults to `'md'`
- `dot`: boolean — show a leading status dot

## Usage
```tsx
<Badge variant="success" dot>Live</Badge>
<Badge variant="primary">12</Badge>
```
