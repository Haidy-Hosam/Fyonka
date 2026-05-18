
# Link

Styled anchor for navigation and inline references. Includes hover and visited treatments aligned with the rose palette.

## Props
- `variant`: `'default' | 'subtle' | 'inline' | 'standalone'` — defaults to `'default'`
- `underline`: `'always' | 'hover' | 'none'` — overrides the variant's default underline behavior
- `external`: boolean — adds `target="_blank"`, secure rel, and a trailing indicator
- All standard `<a>` props are supported

## Usage
```tsx
<Link href="/settings">Account settings</Link>
<Link href="https://example.com" external>Press page</Link>

<p>
  Update your <Link href="/profile" variant="inline">profile</Link> anytime.
</p>
```
