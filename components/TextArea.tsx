import React from 'react'

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export default function TextArea({ label, error, className = '', ...props }: TextAreaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-text-main mb-2 text-sm">
          {label}
        </label>
      )}
      <textarea
        className={`w-full bg-surface text-text-main placeholder-text-subtle p-2 rounded border border-transparent focus:border-primary focus:outline-none resize-none ${
          error ? 'border-error' : ''
        } ${className}`}
        rows={4}
        {...props}
      />
      {error && <p className="text-error text-sm mt-1">{error}</p>}
    </div>
  )
}
