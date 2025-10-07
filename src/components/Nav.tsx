import { ModeToggle } from '@/components/mode-toggle'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DayContext } from '@/contexts/DayContext'
import { use } from 'react'

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

function Nav() {
  const { day, setDay } = use(DayContext)!
  return (
    <nav className="w-full flex flex-col items-center gap-2">
      <h1 className="my-2 mt-3 text-center text-4xl text-green font-black">
        Tikera
      </h1>
      <div className="flex gap-2">
        <Select defaultValue={day} onValueChange={setDay}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select a day" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {days.map(day => (
                <SelectItem key={day} value={day}>
                  {day}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <ModeToggle />
      </div>
    </nav>
  )
}

export default Nav
