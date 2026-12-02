import type { Department } from '@/data/hospital'

export type Booking = {
  id: string
  doctorId: string
  doctorName: string
  department: Department
  datetime: string
  patient: {
    name: string
    birth: string
    phone: string
    visitType: 'first' | 'return'
  }
  memo: string
  status: 'CONFIRMED' | 'CANCELLED'
  createdAt: string
}

const KEY = 'eodiapa.bookings'

export function getBookings(): Booking[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export function saveBooking(b: Booking) {
  localStorage.setItem(KEY, JSON.stringify([...getBookings(), b]))
}

export function removeBooking(id: string) {
  localStorage.setItem(KEY, JSON.stringify(getBookings().filter((b) => b.id !== id)))
}
