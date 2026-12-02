import { useEffect, useRef, type ReactNode } from 'react'

export default function ScreenTitle({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return (
    <h1 ref={ref} tabIndex={-1} className="text-2xl font-bold leading-snug outline-none">
      {children}
    </h1>
  )
}
