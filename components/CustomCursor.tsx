'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorInnerRef = useRef<HTMLDivElement>(null)
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    let mouseX = 0
    let mouseY = 0
    let xTo = 0
    let yTo = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseEnter = () => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          opacity: 1,
          duration: 0.3,
        })
      }
    }

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          opacity: 0,
          duration: 0.3,
        })
      }
    }

    // Check for interactive elements
    const checkInteractive = (target: Element) => {
      const isInteractive =
        target instanceof HTMLButtonElement ||
        target instanceof HTMLAnchorElement ||
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.classList.contains('interactive') ||
        target.closest('button') ||
        target.closest('a[href]') ||
        target.closest('input') ||
        target.closest('textarea')

      setIsPointer(!!isInteractive)

      if (isInteractive && cursorInnerRef.current) {
        gsap.to(cursorInnerRef.current, {
          scale: 2,
          opacity: 0.5,
          duration: 0.3,
        })
      } else if (cursorInnerRef.current) {
        gsap.to(cursorInnerRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
        })
      }
    }

    const handleMouseOver = (e: MouseEvent) => {
      checkInteractive(e.target as Element)
    }

    // Animation loop
    const animate = () => {
      xTo += (mouseX - xTo) * 0.1
      yTo += (mouseY - yTo) * 0.1

      if (cursorRef.current) {
        gsap.set(cursorRef.current, {
          x: xTo,
          y: yTo,
        })
      }

      requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseover', handleMouseOver)

    animate()

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-8 h-8 pointer-events-none opacity-0 z-50"
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          ref={cursorInnerRef}
          className="w-full h-full border-2 border-editorial-accent rounded-full"
          style={{
            boxShadow: '0 0 8px rgba(200, 16, 46, 0.3)',
          }}
        />
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          div {
            display: none !important;
          }
        }
      `}</style>
    </>
  )
}
