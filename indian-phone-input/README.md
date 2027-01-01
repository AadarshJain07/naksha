# Indian Phone Input

A zero-dependency React input for Indian (`+91`) mobile numbers.

![Indian Phone Input preview](./preview.jpg)

- Auto-formats digits as `XXXXX XXXXX`
- Validates 10-digit numbers starting with `6`, `7`, `8`, or `9`
- Handles error, valid, and disabled states
- Accessible labels, `aria-invalid`, and numeric mobile keypad
- Themeable with CSS variables

## Usage

Copy `IndianPhoneInput.jsx` and `IndianPhoneInput.css` into your project:

```jsx
import { IndianPhoneInput } from './IndianPhoneInput';

export default function App() {
  return (
    <IndianPhoneInput
      label="Mobile number"
      required
      onChange={(digits, { valid, error }) => {
        console.log(digits, valid, error);
      }}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | Controlled 10-digit value |
| `defaultValue` | `string` | `''` | Initial value (uncontrolled) |
| `onChange` | `(digits, { valid, error }) => void` | — | Fires on every input change |
| `label` | `string` | `'Mobile number'` | Field label |
| `placeholder` | `string` | `'98765 43210'` | Input placeholder |
| `required` | `boolean` | `false` | Shows required marker |
| `disabled` | `boolean` | `false` | Disables the input |
