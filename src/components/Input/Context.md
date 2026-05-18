
# Input

Text input with label, helper text, and validation states. Pairs with `Button` and `Select` to build forms.

## Props
- `label`: string — optional field label
- `helperText`: string — neutral description shown beneath the field
- `errorText`: string — when present, switches to error styling
- `successText`: string — when present (and no error), switches to success styling
- `leftIcon` / `rightIcon`: ReactNode — adornments inside the field
- `fullWidth`: boolean — defaults to `true`
- All standard `<input>` props are supported

## Usage
```tsx
<Input label="Email" placeholder="you@haidy.studio" />
<Input label="Password" type="password" errorText="Required" />
```
