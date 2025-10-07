import { createContext } from 'react'

export const DayContext = createContext<{
  day: string
  setDay: (day: string) => void
} | null>(null)
