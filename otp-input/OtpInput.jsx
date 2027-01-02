import React, { useEffect, useId, useRef, useState } from 'react';
import './OtpInput.css';

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  label = 'Verification code',
  disabled = false,
  error = '',
  status,
  demoCode = '123456',
}) {
  const id = useId();
  const [digits, setDigits] = useState(() => {
    const seed = value ? String(value).replace(/\D/g, '').slice(0, length) : '';
    return Array.from({ length }, (_, i) => seed[i] || '');
  });
  const [localStatus, setLocalStatus] = useState('idle');
  const [localError, setLocalError] = useState('');
  const refs = useRef([]);

  useEffect(() => {
    if (value !== undefined) {
      const clean = String(value).replace(/\D/g, '').slice(0, length);
      setDigits(Array.from({ length }, (_, i) => clean[i] || ''));
    }
  }, [value, length]);

  const activeStatus = status || localStatus;
  const activeError = error || localError;
  const code = digits.join('');

  const update = (next) => {
    const joined = next.join('');
    if (value === undefined) setDigits(next);
    if (onChange) onChange(joined);

    if (joined.length === length && !next.includes('')) {
      if (onComplete) {
        onComplete(joined);
        return;
      }
      setLocalStatus('checking');
      setLocalError('');
      setTimeout(() => {
        if (joined === demoCode) {
          setLocalStatus('valid');
        } else {
          setLocalStatus('error');
          setLocalError(`Wrong code. Try ${demoCode}.`);
        }
      }, 450);
    } else {
      setLocalStatus('idle');
      setLocalError('');
    }
  };

  const handleChange = (index, raw) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      update(next);
      return;
    }

    const next = [...digits];
    const chars = clean.slice(0, length - index).split('');
    chars.forEach((ch, offset) => {
      next[index + offset] = ch;
    });
    update(next);

    const nextIndex = Math.min(index + chars.length, length - 1);
    refs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      e.preventDefault();
      const next = [...digits];
      next[index - 1] = '';
      update(next);
      refs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      refs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault();
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    const next = Array.from({ length }, (_, i) => pasted[i] || '');
    update(next);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  const handleClear = () => {
    update(Array(length).fill(''));
    setLocalStatus('idle');
    setLocalError('');
    refs.current[0]?.focus();
  };

  return (
    <div className="otp-field">
      <div className="otp-label-row">
        <label htmlFor={`${id}-0`} className="otp-label">{label}</label>
        {code.length > 0 && (
          <button type="button" className="otp-clear" onClick={handleClear} disabled={disabled}>
            Clear
          </button>
        )}
      </div>

      <div className="otp-row" role="group" aria-label={label} onPaste={handlePaste}>
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            id={`${id}-${i}`}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            value={digit}
            disabled={disabled || activeStatus === 'checking'}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onFocus={(e) => e.target.select()}
            className={[
              'otp-box',
              activeStatus === 'error' && 'is-error',
              activeStatus === 'valid' && 'is-valid',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-label={`Digit ${i + 1} of ${length}`}
            aria-invalid={activeStatus === 'error'}
          />
        ))}
      </div>

      <div className="otp-msg" aria-live="polite">
        {activeStatus === 'checking' && <span className="is-hint">Verifying…</span>}
        {activeStatus === 'valid' && <span className="is-valid">Verified</span>}
        {activeStatus === 'error' && <span className="is-error" role="alert">{activeError || 'Invalid code.'}</span>}
        {activeStatus === 'idle' && <span className="is-hint">Enter the {length}-digit code (demo: {demoCode})</span>}
      </div>
    </div>
  );
}

export default OtpInput;
