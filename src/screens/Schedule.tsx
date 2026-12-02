import { useMemo, useState } from 'react'
import { TIMES, isTaken, nextWeekdays, toKey, type Doctor } from '@/data/hospital'
import { getBookings } from '@/lib/storage'
import { formatDate, formatTime } from '@/lib/format'
import ScreenTitle from '@/components/ScreenTitle'
import { Button } from '@/components/ui/button'
import type { Slot } from '@/App'

type Props = {
  doctor: Doctor
  initial: Slot | null
  onNext: (slot: Slot) => void
}

export default function Schedule({ doctor, initial, onNext }: Props) {
  const days = useMemo(() => nextWeekdays(5).map(toKey), [])
  const booked = useMemo(() => getBookings().map((b) => `${b.doctorId}|${b.datetime}`), [])
  const [date, setDate] = useState(initial?.date ?? days[0])
  const [time, setTime] = useState<string | null>(initial?.time ?? null)

  return (
    <div>
      <ScreenTitle>언제 오실 수 있나요?</ScreenTitle>
      <p className="mt-2 text-base text-muted-foreground">
        {doctor.department} · {doctor.name} 교수
      </p>

      <section aria-labelledby="date-title" className="mt-6">
        <h2 id="date-title" className="text-lg font-semibold">
          날짜
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {days.map((d) => (
            <Button
              key={d}
              variant={d === date ? 'default' : 'outline'}
              aria-pressed={d === date}
              onClick={() => {
                setDate(d)
                setTime(null)
              }}
              className="h-12 text-base"
            >
              {formatDate(d)}
            </Button>
          ))}
        </div>
      </section>

      <section aria-labelledby="time-title" className="mt-6">
        <h2 id="time-title" className="text-lg font-semibold">
          시간
        </h2>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {TIMES.map((t) => {
            const taken = isTaken(doctor, date, t, booked)
            return (
              <Button
                key={t}
                variant={t === time ? 'default' : 'outline'}
                aria-pressed={t === time}
                disabled={taken}
                onClick={() => setTime(t)}
                className="h-14 flex-col gap-0 text-sm"
              >
                <span className={taken ? 'line-through' : ''}>{formatTime(t)}</span>
                {taken && <span className="text-xs">마감</span>}
              </Button>
            )
          })}
        </div>
      </section>

      <Button
        disabled={!time}
        onClick={() => time && onNext({ date, time })}
        className="mt-8 h-12 w-full text-base"
      >
        {time ? `${formatDate(date)} ${formatTime(time)}로 계속하기` : '시간을 골라주세요'}
      </Button>
    </div>
  )
}
