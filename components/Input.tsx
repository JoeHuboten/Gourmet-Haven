import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export default function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-text-main mb-2 text-sm">
          {label}
        </label>
      )}
      <input
        className={`w-full bg-surface text-text-main placeholder-text-subtle p-2 rounded border border-transparent focus:border-primary focus:outline-none ${
          error ? 'border-error' : ''
        } ${className}`}
        {...props}
      />
      {error && <p className="text-error text-sm mt-1">{error}</p>}
    </div>
  )
}
