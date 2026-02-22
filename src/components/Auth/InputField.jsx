import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = ({
  type = 'text',
  icon,
  label,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  showStrength = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  // Password strength checker
  const getPasswordStrength = (pass) => {
    if (!pass) return 0;
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;
    return strength;
  };

  const strength = isPassword && showStrength ? getPasswordStrength(value) : 0;

  return (
    <div className="input-group">
      {icon && <span className="input-icon">{icon}</span>}
      
      <input
        type={inputType}
        value={value}
        onChange={onChange}
        placeholder={placeholder || label}
        className={`input-field ${error ? 'error' : ''}`}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        {...props}
      />
      
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: 'absolute',
            right: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-light)'
          }}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}

      {showStrength && isPassword && value && (
        <div className="password-strength">
          <div className="strength-bar">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className={`strength-segment ${i <= strength ? 'active' : ''}`}
              />
            ))}
          </div>
          <div className="strength-text">
            {strength === 0 && 'Very Weak'}
            {strength === 1 && 'Weak'}
            {strength === 2 && 'Fair'}
            {strength === 3 && 'Good'}
            {strength === 4 && 'Strong'}
          </div>
        </div>
      )}

      {error && <span className="error-text">{error}</span>}
    </div>
  );
};

export default InputField;