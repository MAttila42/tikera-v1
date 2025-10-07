import type { Movie, Screening, Seat } from '@/types'
import Seats from '@/components/Seats'
import Summary from '@/components/Summary'
import Tickets from '@/components/Tickets'
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  ScrollArea,
} from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Separator,
} from '@/components/ui/separator'
import { TicketContext } from '@/contexts/TicketContext'
import { useCallback, useMemo, useState } from 'react'

function MoviePopup({
  movie,
}: {
  movie: Movie
}) {
  const avaliable = (screening: Screening) => {
    const r = screening.room.rows
    const c = screening.room.seatsPerRow
    return screening.bookings.length < r * c
  }

  const [selectedScreening, setSelectedScreening] = useState<Screening | undefined>()

  const [adultCount, setAdultCount] = useState(0)
  const [studentCount, setStudentCount] = useState(0)
  const [seniorCount, setSeniorCount] = useState(0)
  const sum = useMemo(
    () => adultCount + studentCount + seniorCount,
    [adultCount, studentCount, seniorCount],
  )
  const avaliableSeatCount = useMemo(() => {
    if (!selectedScreening)
      return 0
    const r = selectedScreening.room.rows
    const c = selectedScreening.room.seatsPerRow
    return r * c - selectedScreening.bookings.length
  }, [selectedScreening])

  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([])
  const selectSeat = useCallback((seat: Seat) => {
    setSelectedSeats(prev => [...prev, seat])
  }, [setSelectedSeats])
  const removeSeat = useCallback((seat: Seat) => {
    setSelectedSeats(prev => prev.filter(s => !(s.row === seat.row && s.seat === seat.seat)))
  }, [setSelectedSeats])

  const submit = useCallback(() => {
    const screening = movie.screenings.find(s => s.start_time === selectedScreening?.start_time)
    screening!.bookings.push(...selectedSeats)
    setSelectedSeats([])
    setAdultCount(0)
    setStudentCount(0)
    setSeniorCount(0)
  }, [movie, selectedScreening, selectedSeats])

  const contextValue = useMemo(() => ({
    movie: movie.title,
    adultCount,
    setAdultCount,
    studentCount,
    setStudentCount,
    seniorCount,
    setSeniorCount,
    sum,
    selectedSeats,
    selectSeat,
    removeSeat,
    submit,
  }), [
    movie,
    adultCount,
    setAdultCount,
    studentCount,
    setStudentCount,
    seniorCount,
    setSeniorCount,
    sum,
    selectedSeats,
    selectSeat,
    removeSeat,
    submit,
  ])

  return (
    <ScrollArea className="sm:w-full">
      <DialogHeader>
        <DialogTitle>{movie.title}</DialogTitle>

        <DialogDescription className="flex flex-col gap-2">
          <span>
            {`${movie.genre} - ${movie.release_year}`}
          </span>
          <span className="relative h-30 of-hidden rounded-t-lg">
            <img
              src={`images/${movie.image}`}
              className="w-full"
              draggable="false"
            />
            <span
              className="absolute bottom-0 left-0 right-0 mt-2 h-20 from-background to-transparent bg-gradient-to-t"
            />
          </span>
          <span>{movie.description}</span>
          <span>
            {`Duration: ${movie.duration} minutes`}
          </span>
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <div className="w-full flex flex-col gap-2">
          <Separator className="my-2" />

          <Select onValueChange={v => setSelectedScreening(movie.screenings.find(s => s.start_time === v))}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a screening time" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Screening times</SelectLabel>
                {movie.screenings
                  .sort((a, b) => a.start_time.localeCompare(b.start_time))
                  .map(s => (
                    <SelectItem
                      key={s.id}
                      value={s.start_time}
                      disabled={!avaliable}
                    >
                      {s.start_time}
                    </SelectItem>
                  ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <TicketContext value={contextValue}>
            {selectedScreening
              ? (
                  <Tickets
                    avaliableCount={avaliableSeatCount}
                  />
                )
              : ''}
            {sum > 0
              ? (
                  <Seats
                    room={selectedScreening!.room}
                    bookings={selectedScreening!.bookings}
                  />
                )
              : ''}
            {sum > 0 && sum === selectedSeats.length
              ? (
                  <Summary />
                )
              : ''}
          </TicketContext>
        </div>
      </DialogFooter>
    </ScrollArea>
  )
}

export default MoviePopup
