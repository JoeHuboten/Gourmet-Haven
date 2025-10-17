'use client'

import React from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-background bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-surface p-6 rounded-lg shadow-lg max-w-lg w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-text-main">{title}</h2>
          <button
            onClick={onClose}
            className="text-text-subtle hover:text-text-main text-2xl"
          >
            &times;
          </button>
        </div>
        <div className="text-text-main">{children}</div>
      </div>
    </div>
  )
}
