import type { Seat } from '@/types'
import { createContext } from 'react'

export const TicketContext = createContext<{
  movie: string
  adultCount: number
  setAdultCount: (count: number) => void
  studentCount: number
  setStudentCount: (count: number) => void
  seniorCount: number
  setSeniorCount: (count: number) => void
  sum: number
  selectedSeats: Seat[]
  selectSeat: (seat: Seat) => void
  removeSeat: (seat: Seat) => void
  submit: () => void
} | null>(null)
