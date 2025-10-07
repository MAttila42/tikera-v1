import type { Room, Seat } from '@/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { TicketContext } from '@/contexts/TicketContext'
import { Armchair } from 'lucide-react'
import { use, useCallback, useMemo } from 'react'

function Seats({
  room,
  bookings,
}: {
  room: Room
  bookings: Seat[]
}) {
  const {
    sum,
    selectedSeats,
    selectSeat,
    removeSeat,
  } = use(TicketContext)!

  const seats = Array.from({ length: room.rows }, (_, i) => {
    return Array.from({ length: room.seatsPerRow }, (_, j) => {
      return {
        row: i + 1,
        seat: j + 1,
      }
    })
  })

  const allUsed = useMemo(() => selectedSeats.length >= sum, [selectedSeats, sum])
  const selectedCount = useMemo(() => selectedSeats.length, [selectedSeats])

  const handleSelectSeat = (seat: Seat) => {
    const alreadyBooked = bookings.some(b => b.row === seat.row && b.seat === seat.seat)
    if (alreadyBooked) {
      return
    }

    const selected = selectedSeats.some(s => s.row === seat.row && s.seat === seat.seat)
    if (selected)
      removeSeat(seat)
    else if (!allUsed)
      selectSeat(seat)
  }

  const isDisabled = useCallback((seat: { row: number, seat: number }) => {
    const alreadySelected = selectedSeats.some(s => s.row === seat.row && s.seat === seat.seat)
    const alreadyBooked = bookings.some(b => b.row === seat.row && b.seat === seat.seat)

    return (allUsed || alreadyBooked) && !alreadySelected
  }, [selectedSeats, bookings, allUsed])

  return (
    <>
      <p>
        Select your seats:
        {' '}
        <span className="font-bold">{`${selectedCount}/${sum}`}</span>
      </p>
      <div className="w-full">
        <ToggleGroup
          type="multiple"
          className="mx-auto w-max flex flex-col gap-0 of-hidden rounded-lg"
        >
          {seats.map((row, i) => (
            <div key={i} className="flex">
              {row.map((seat) => {
                return (
                  <ToggleGroupItem
                    key={`${seat.row}-${seat.seat}`}
                    value={`${seat.row}-${seat.seat}`}
                    size="sm"
                    className="rounded-none"
                    disabled={isDisabled(seat)}
                    onClick={() => handleSelectSeat(seat)}
                  >
                    <Armchair className="w-2" />
                  </ToggleGroupItem>
                )
              })}
            </div>
          ))}
        </ToggleGroup>
      </div>
    </>
  )
}

export default Seats
