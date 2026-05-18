
# Text

Typography primitive for Haidy's Workspace. Uses Playfair Display for headings, Poppins for body, and Lora italic for editorial subtitles.

## Props
- `variant`: `'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'subtitle' | 'body' | 'body-lg' | 'caption' | 'overline'`
- `tone`: `'default' | 'muted' | 'subtle' | 'primary' | 'inverse'`
- `as`: override the rendered HTML tag
- `italic`: force italic
- All standard HTML attributes are supported

## Usage
```tsx
<Text variant="h1">Welcome back, Haidy</Text>
<Text variant="subtitle" tone="muted">A new chapter for your studio</Text>
<Text>Standard body paragraph.</Text>
```
