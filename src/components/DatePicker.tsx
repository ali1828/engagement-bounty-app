import { Calendar as CalendarIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"

interface DatePickerProps {
  value: Date | undefined
  onChange: (date: Date | undefined) => void
}

export function DatePicker({ value, onChange }: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-[240px] justify-between text-left font-normal"
        >
          <span>{value ? format(value, "dd/MM/yyyy") : "Pick a date"}</span>
          <CalendarIcon className="w-4 h-4 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-4 flex flex-col items-center"
        side="bottom"
        align="center"
      >
        <div className="mb-2 font-semibold text-center text-lg">
          Finalize Start Date
        </div>
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
        />
      </PopoverContent>
    </Popover>
  )
}
