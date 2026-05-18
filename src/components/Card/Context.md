
# Card

Container for grouped content. Supports composable `CardHeader`, `CardBody`, and `CardFooter` sections.

## Props
- `variant`: `'elevated' | 'outlined' | 'soft'` — defaults to `'elevated'`
- `interactive`: boolean — adds hover lift treatment for clickable cards
- `padding`: `'none' | 'sm' | 'md' | 'lg'` — defaults to `'md'`

## Sub-components
- `CardHeader` — optional top section with bottom divider
- `CardBody` — main content area
- `CardFooter` — bottom section with top divider, lays out children in a row

## Usage
```tsx
<Card>
  <CardHeader><h3>Title</h3></CardHeader>
  <CardBody>Content here</CardBody>
  <CardFooter><Button>Action</Button></CardFooter>
</Card>
```
