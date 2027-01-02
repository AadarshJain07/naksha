# OTP Input

A zero-dependency 6-digit OTP input for React.

![OTP Input preview](./preview.png)

- Auto-focus moves to the next box as you type
- Backspace and arrow keys navigate between boxes
- Full paste support (`Ctrl+V` / SMS autofill)
- Built-in verifying, valid, error, and disabled states
- Themeable with CSS variables

## Usage

Copy `OtpInput.jsx` and `OtpInput.css` into your project:

```jsx
import { OtpInput } from './OtpInput';

export default function App() {
  return (
    <OtpInput
      length={6}
      onComplete={(code) => {
        console.log('Entered OTP:', code);
      }}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `length` | `number` | `6` | Number of digit boxes |
| `value` | `string` | — | Controlled OTP string |
| `onChange` | `(code) => void` | — | Fires on every change |
| `onComplete` | `(code) => void` | — | Fires when all boxes are filled |
| `label` | `string` | `'Verification code'` | Group label |
| `demoCode` | `string` | `'123456'` | Code that passes built-in demo check |
| `status` | `'idle' \| 'checking' \| 'valid' \| 'error'` | — | Controlled status state |
| `error` | `string` | `''` | Custom error message |
| `disabled` | `boolean` | `false` | Disables all inputs |
