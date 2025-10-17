import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: React.ReactNode
}

export default function Button({
  variant = 'primary',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = 'font-bold py-2 px-4 rounded transition-colors duration-200'
  
  const variantClasses = {
    primary: 'bg-primary text-background hover:bg-primary-hover',
    secondary: 'bg-surface text-text-main hover:bg-opacity-80',
    ghost: 'bg-transparent text-text-subtle hover:text-text-main',
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
