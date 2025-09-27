import React, { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';
import './Input.css';

export interface InputProps {
  type?: 'text' | 'password' | 'number' | 'email';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  clearable?: boolean;
  disabled?: boolean;
  error?: string;
  label?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value = '',
  onChange,
  clearable = false,
  disabled = false,
  error,
  label,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [showPassword, setShowPassword] = useState(false);
  const [inputType, setInputType] = useState(type);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange?.(newValue);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
    setInputType(showPassword ? 'password' : 'text');
  };

  const clearInput = () => {
    setInputValue('');
    onChange?.('');
  };

  return (
    <div className="input-wrapper">
      {label && <label className="input-label">{label}</label>}
      <div className={`input-container ${error ? 'error' : ''} ${disabled ? 'disabled' : ''}`}>
        <input
          type={type === 'password' ? inputType : type}
          placeholder={placeholder}
          value={inputValue}
          onChange={handleChange}
          disabled={disabled}
          className="input-field"
        />
        
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="input-icon-button"
            disabled={disabled}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
        
        {clearable && inputValue && !disabled && (
          <button
            type="button"
            onClick={clearInput}
            className="input-icon-button clear-button"
          >
            <X size={16} />
          </button>
        )}
      </div>
      {error && <span className="input-error">{error}</span>}
    </div>
  );
};
