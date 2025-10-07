import NumberInput from '@/components/NumberInput'
import {
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table'
import { TicketContext } from '@/contexts/TicketContext'
import { use } from 'react'

function Tickets({
  avaliableCount,
}: {
  avaliableCount: number
}) {
  const {
    adultCount,
    setAdultCount,
    studentCount,
    setStudentCount,
    seniorCount,
    setSeniorCount,
    selectedSeats,
  } = use(TicketContext)!

  return (
    <>
      <DialogTitle className="pt-4 text-center">Tickets</DialogTitle>

      <Table>
        <TableBody>
          <TableRow>
            <TableCell>
              <div className="flex flex-col">
                <h2>Adult</h2>
                <p className="text-xs text-muted-foreground">2 500 HUF</p>
              </div>
            </TableCell>
            <TableCell>
              <NumberInput
                defaultValue={adultCount}
                min={Math.max(0, selectedSeats.length - studentCount - seniorCount)}
                max={Math.min(avaliableCount, avaliableCount - studentCount - seniorCount)}
                onValueChange={setAdultCount}
              />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <div className="flex flex-col">
                <h2>Student</h2>
                <p className="text-xs text-muted-foreground">2 000 HUF</p>
              </div>
            </TableCell>
            <TableCell>
              <NumberInput
                defaultValue={studentCount}
                min={Math.max(0, selectedSeats.length - adultCount - seniorCount)}
                max={Math.min(avaliableCount, avaliableCount - adultCount - seniorCount)}
                onValueChange={setStudentCount}
              />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <div className="flex flex-col">
                <h2>Senior</h2>
                <p className="text-xs text-muted-foreground">1 800 HUF</p>
              </div>
            </TableCell>
            <TableCell>
              <NumberInput
                defaultValue={seniorCount}
                min={Math.max(0, selectedSeats.length - adultCount - studentCount)}
                max={Math.min(avaliableCount, avaliableCount - adultCount - studentCount)}
                onValueChange={setSeniorCount}
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <p className="text-right">
        Total:
        <span className="font-bold">
          {` ${adultCount * 2500 + studentCount * 2000 + seniorCount * 1800} HUF`}
        </span>
      </p>
    </>
  )
}

export default Tickets
