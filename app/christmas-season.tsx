"use client"

import { useEffect, useState, type ReactNode } from "react"

export default function ChristmasSeason({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () =>
      setVisible(Date.now() < Date.parse("2027-01-02T00:00:00Z"))

    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])

  return visible ? <>{children}</> : null
}
