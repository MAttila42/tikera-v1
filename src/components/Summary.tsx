import { Button } from '@/components/ui/button'
import { DialogClose, DialogTitle } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table'
import { DayContext } from '@/contexts/DayContext'
import { TicketContext } from '@/contexts/TicketContext'
import { use, useMemo } from 'react'

function Summary() {
  const { day } = use(DayContext)!
  const {
    movie,
    adultCount,
    studentCount,
    seniorCount,
    selectedSeats,
    submit,
  } = use(TicketContext)!

  const selectedRows = useMemo(() => {
    return selectedSeats.map(seat => seat.row)
      .reduce((acc, row) => {
        if (!acc.includes(row)) {
          acc.push(row)
        }
        return acc
      }, [] as number[])
      .sort((a, b) => a - b)
  }, [selectedSeats])

  return (
    <>
      <DialogTitle className="pt-4 text-center">Summary</DialogTitle>

      <div className="flex flex-col gap2">
        <div className="flex flex-col">
          <h2 className="text-md font-bold">{movie}</h2>
          <p className="text-muted-foreground">{day}</p>
        </div>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="w-min">{`${adultCount}x`}</TableCell>
              <TableCell className="">Adult</TableCell>
              <TableCell className="ws-nowrap">{`${adultCount * 2500} HUF`}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-min">{`${studentCount}x`}</TableCell>
              <TableCell className="">Student</TableCell>
              <TableCell className="ws-nowrap">{`${studentCount * 2000} HUF`}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-min">{`${seniorCount}x`}</TableCell>
              <TableCell className="">Senior</TableCell>
              <TableCell className="ws-nowrap">{`${seniorCount * 1800} HUF`}</TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <Separator className="invisible" />
        <p>Seats</p>
        <p className="flex flex-wrap text-muted-foreground">
          {selectedRows.map((row, index) => (
            <span key={index} className="pr-2">
              {`${row}. row: `}
              <span className="font-bold">
                {`seats: ${
                  selectedSeats.filter(seat => seat.row === row)
                    .map(seat => seat.seat)
                    .sort((a, b) => a - b)
                    .join(', ')
                }`}
              </span>
              {index < selectedRows.length - 1 ? ',' : ''}
            </span>
          ))}
        </p>

        <Separator className="invisible mb-2" />
        <DialogClose className="w-full">
          <Button className="w-full" onClick={submit}>Place Order</Button>
        </DialogClose>
      </div>
    </>
  )
}

export default Summary
