import React, { useId, useState } from 'react';
import './IndianPhoneInput.css';

function formatPhone(digits) {
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)} ${digits.slice(5, 10)}`;
}

function validatePhone(digits) {
  if (!digits) return '';
  if (digits.length !== 10) return 'Enter a 10-digit mobile number.';
  if (!/^[6-9]/.test(digits)) return 'Must start with 6, 7, 8 or 9.';
  return '';
}

export function IndianPhoneInput({
  value,
  defaultValue = '',
  onChange,
  label = 'Mobile number',
  placeholder = '98765 43210',
  required = false,
  disabled = false,
}) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const [touched, setTouched] = useState(false);

  const raw = value !== undefined ? String(value) : inner;
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  const error = validatePhone(digits);
  const showError = touched && digits.length > 0 && Boolean(error);
  const showValid = digits.length === 10 && !error;

  const handleChange = (e) => {
    const next = e.target.value.replace(/\D/g, '').slice(0, 10);
    if (value === undefined) setInner(next);
    if (onChange) onChange(next, { valid: next.length === 10 && !validatePhone(next), error: validatePhone(next) });
  };

  return (
    <div className="phone-field">
      {label && (
        <div className="phone-label-row">
          <label htmlFor={id} className="phone-label">
            {label}
            {required && <span className="phone-req" aria-hidden="true">*</span>}
          </label>
          <span className="phone-count">{digits.length}/10</span>
        </div>
      )}

      <div
        className={[
          'phone-wrap',
          showError && 'is-error',
          showValid && 'is-valid',
          disabled && 'is-disabled',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span className="phone-prefix" aria-hidden="true">
          +91
        </span>

        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          className="phone-input"
          value={formatPhone(digits)}
          onChange={handleChange}
          onBlur={() => setTouched(true)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={showError}
          aria-describedby={`${id}-msg`}
        />

        {showValid && (
          <svg
            className="phone-check"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </div>

      <div id={`${id}-msg`} className="phone-msg">
        {showError ? (
          <span className="is-error" role="alert">{error}</span>
        ) : showValid ? (
          <span className="is-valid">+91 {formatPhone(digits)}</span>
        ) : (
          <span className="is-hint">Starts with 6, 7, 8 or 9</span>
        )}
      </div>
    </div>
  );
}

export default IndianPhoneInput;
