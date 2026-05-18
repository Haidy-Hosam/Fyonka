
# Select

Dropdown picker built from scratch (not a native `<select>`) so it can match the design system. Supports keyboard navigation, controlled and uncontrolled use, and disabled options.

## Props
- `options`: `{ label: string; value: string; disabled?: boolean }[]` — required
- `value` / `onChange`: controlled value pair
- `defaultValue`: uncontrolled initial value
- `placeholder`: shown when nothing is selected
- `label`: optional field label
- `helperText`: neutral description shown beneath the field
- `errorText`: switches to error styling when present
- `disabled`: disables the entire control
- `fullWidth`: defaults to `true`

## Keyboard
- `Enter` / `Space` / `ArrowDown` open the menu
- `ArrowUp` / `ArrowDown` move the highlight
- `Enter` selects, `Esc` closes

## Usage
```tsx
const [fabric, setFabric] = useState('linen')

<Select
  label="Fabric"
  options={[{ label: 'Linen', value: 'linen' }, { label: 'Silk', value: 'silk' }]}
  value={fabric}
  onChange={setFabric}
/>
```
