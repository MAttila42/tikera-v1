import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Minus, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'

function NumberInput({
  defaultValue = 0,
  min = 0,
  max = Infinity,
  onValueChange,
}: {
  defaultValue?: number
  min?: number
  max?: number
  onValueChange?: (value: number) => void
}) {
  const [value, setValue] = useState(defaultValue)
  const changeValue = (newValue: number) => {
    if (Number.isNaN(newValue) || newValue < min)
      setValue(min)
    else if (newValue > max)
      setValue(max)
    else
      setValue(newValue)
  }

  useEffect(() => {
    onValueChange?.(value)
  }, [value, onValueChange])

  return (
    <div className="flex gap-2">
      <Button
        disabled={value === min}
        onClick={() => changeValue(value - 1)}
      >
        <Minus />
      </Button>
      <Input
        type="number"
        className="w-12 text-center"
        value={value}
        onChange={e => changeValue(Number(e.currentTarget.value))}
      />
      <Button
        disabled={value === max}
        onClick={() => changeValue(value + 1)}
      >
        <Plus />
      </Button>
    </div>
  )
}

export default NumberInput
