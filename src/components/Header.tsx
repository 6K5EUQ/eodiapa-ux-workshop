import { CalendarDays, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = {
  showBack: boolean
  onBack: () => void
  onLogo: () => void
  onBookings: () => void
}

export default function Header({ showBack, onBack, onLogo, onBookings }: Props) {
  return (
    <header className="flex h-14 items-center justify-between border-b px-2">
      <div className="flex items-center">
        {showBack && (
          <Button variant="ghost" size="icon" onClick={onBack} aria-label="뒤로 가기" className="size-11">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </Button>
        )}
        <Button variant="ghost" onClick={onLogo} className="h-11 px-3 text-lg font-bold text-primary hover:text-primary">
          어디아파
        </Button>
      </div>
      <Button variant="ghost" onClick={onBookings} className="h-11 gap-2 px-3 text-sm">
        <CalendarDays className="size-5" aria-hidden="true" />
        내 예약
      </Button>
    </header>
  )
}
