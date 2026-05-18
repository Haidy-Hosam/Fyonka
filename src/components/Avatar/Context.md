
# Avatar

User profile image with graceful fallback to initials. Supports an optional status indicator.

## Props
- `src`: string — image URL
- `name`: string — used to derive initials and as accessible label
- `alt`: string — overrides accessible label
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` — defaults to `'md'`
- `shape`: `'circle' | 'rounded'` — defaults to `'circle'`
- `status`: `'online' | 'offline' | 'busy' | 'away'` — optional status dot

## Usage
```tsx
<Avatar src="/me.jpg" name="Haidy Larsson" status="online" />
<Avatar name="Mira Okafor" /> // initials only
```
