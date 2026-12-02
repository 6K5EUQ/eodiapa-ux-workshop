const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export function formatDate(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  const day = new Date(y, m - 1, d)
  return `${m}월 ${d}일 (${WEEKDAYS[day.getDay()]})`
}

export function formatTime(time: string) {
  const [h, min] = time.split(':').map(Number)
  const period = h < 12 ? '오전' : '오후'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${period} ${hour}:${String(min).padStart(2, '0')}`
}

export function formatDateTime(datetime: string) {
  const [date, time] = datetime.split('T')
  return `${formatDate(date)} ${formatTime(time)}`
}

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length < 4) return digits
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`
}
