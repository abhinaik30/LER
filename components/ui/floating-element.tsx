"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface FloatingElementProps {
  children: React.ReactNode
  className?: string
  delay?: number
  float?: boolean
  duration?: number
}

export function FloatingElement({
  children,
  className = "",
  delay = 0,
  float = false,
  duration = 3,
}: FloatingElementProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
      style={{
        animation: isVisible && float ? `float ${duration}s ease-in-out infinite` : undefined,
      }}
    >
      {children}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  )
}
