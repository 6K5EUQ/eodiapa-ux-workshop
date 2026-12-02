import { useState } from 'react'
import { getBookings, removeBooking } from '@/lib/storage'
import { formatDateTime } from '@/lib/format'
import { HOSPITAL } from '@/data/hospital'
import ScreenTitle from '@/components/ScreenTitle'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

type Props = {
  onStart: () => void
}

export default function MyBookings({ onStart }: Props) {
  const [bookings, setBookings] = useState(getBookings)
  const [notice, setNotice] = useState('')

  const cancel = (id: string, label: string) => {
    removeBooking(id)
    setBookings(getBookings())
    setNotice(`${label} 예약을 취소했어요.`)
  }

  return (
    <div>
      <ScreenTitle>내 예약</ScreenTitle>
      <p role="status" className="mt-2 text-sm text-muted-foreground">
        {notice}
      </p>

      {bookings.length === 0 ? (
        <div className="mt-6 rounded-lg bg-muted p-6 text-center">
          <p className="text-base font-semibold">아직 예약이 없어요</p>
          <p className="mt-1 text-sm text-muted-foreground">증상을 적으면 맞는 진료과를 찾아드려요.</p>
          <Button onClick={onStart} className="mt-4 h-12 px-6 text-base">
            진료 예약하기
          </Button>
        </div>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {bookings.map((b) => {
            const when = formatDateTime(b.datetime)
            return (
              <li key={b.id}>
                <Card className="gap-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold">{when}</h2>
                    <Badge variant="secondary">예약 확정</Badge>
                  </div>
                  <p className="text-sm">
                    {b.department} · {b.doctorName} 교수
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {b.patient.name} · {HOSPITAL.name}
                  </p>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" className="mt-2 h-11 w-full text-sm">
                        예약 취소하기
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>이 예약을 취소할까요?</AlertDialogTitle>
                        <AlertDialogDescription>
                          {when}, {b.department} {b.doctorName} 교수 예약이에요. 취소하면 되돌릴 수 없어요.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>그대로 두기</AlertDialogCancel>
                        <AlertDialogAction variant="destructive" onClick={() => cancel(b.id, when)}>
                          예약 취소하기
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </Card>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
