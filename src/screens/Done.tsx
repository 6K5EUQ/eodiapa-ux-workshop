import { CircleCheck } from 'lucide-react'
import { HOSPITAL } from '@/data/hospital'
import { formatDateTime } from '@/lib/format'
import type { Booking } from '@/lib/storage'
import ScreenTitle from '@/components/ScreenTitle'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

type Props = {
  booking: Booking
  onHome: () => void
  onBookings: () => void
}

export default function Done({ booking, onHome, onBookings }: Props) {
  return (
    <div className="pt-6">
      <CircleCheck className="size-10 text-success" aria-hidden="true" />
      <div className="mt-4">
        <ScreenTitle>예약이 완료됐어요</ScreenTitle>
      </div>

      <Card className="mt-6 gap-0 p-4">
        <dl className="flex flex-col gap-3 text-base">
          <div>
            <dt className="text-sm text-muted-foreground">날짜와 시간</dt>
            <dd className="font-semibold">{formatDateTime(booking.datetime)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">진료</dt>
            <dd>
              {booking.department} · {booking.doctorName} 교수
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">진료받을 분</dt>
            <dd>{booking.patient.name}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">장소</dt>
            <dd>
              {HOSPITAL.name}
              <span className="block text-sm text-muted-foreground">{HOSPITAL.address}</span>
            </dd>
          </div>
        </dl>
      </Card>

      <div className="mt-8 flex flex-col gap-2">
        <Button onClick={onBookings} className="h-12 w-full text-base">
          내 예약 보기
        </Button>
        <Button variant="ghost" onClick={onHome} className="h-12 w-full text-base">
          처음으로
        </Button>
      </div>
    </div>
  )
}
