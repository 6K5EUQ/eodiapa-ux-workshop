export const DEPARTMENTS = ['이비인후과', '내과', '정형외과', '피부과', '안과', '신경과', '순환기내과'] as const

export type Department = (typeof DEPARTMENTS)[number]

export const HOSPITAL = {
  name: '한빛대학교병원',
  address: '경상남도 창원시 마산합포구 한빛로 100',
  phone: '055-000-0000',
}

export type Doctor = {
  id: string
  name: string
  department: Department
  specialty: string
  available: boolean
  photo: string
}

const avatar = (hue: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="hsl(${hue} 45% 88%)"/><circle cx="32" cy="25" r="11" fill="hsl(${hue} 30% 55%)"/><path d="M12 60c2-12 10-18 20-18s18 6 20 18z" fill="hsl(${hue} 30% 55%)"/></svg>`,
  )}`

const list: Omit<Doctor, 'photo'>[] = [
  { id: 'd01', name: '김서윤', department: '이비인후과', specialty: '목·코 질환, 편도염', available: true },
  { id: 'd02', name: '박도현', department: '이비인후과', specialty: '귀 질환, 어지럼증', available: false },
  { id: 'd03', name: '이하준', department: '내과', specialty: '소화기, 위·대장 질환', available: true },
  { id: 'd04', name: '정민서', department: '내과', specialty: '감염, 일반 내과', available: true },
  { id: 'd05', name: '최지호', department: '정형외과', specialty: '척추, 허리 디스크', available: true },
  { id: 'd06', name: '한예린', department: '정형외과', specialty: '무릎·어깨 관절, 스포츠 손상', available: true },
  { id: 'd07', name: '윤시우', department: '피부과', specialty: '아토피, 두드러기', available: true },
  { id: 'd08', name: '강하은', department: '피부과', specialty: '여드름, 흉터', available: false },
  { id: 'd09', name: '조은우', department: '안과', specialty: '각막, 안구건조증', available: true },
  { id: 'd10', name: '서지안', department: '안과', specialty: '망막, 녹내장', available: true },
  { id: 'd11', name: '임주원', department: '신경과', specialty: '두통, 편두통', available: true },
  { id: 'd12', name: '오채원', department: '신경과', specialty: '어지럼증, 말초신경', available: true },
  { id: 'd13', name: '신건우', department: '순환기내과', specialty: '부정맥, 흉통', available: true },
  { id: 'd14', name: '문소율', department: '순환기내과', specialty: '고혈압, 심부전', available: false },
]

export const DOCTORS: Doctor[] = list.map((d, i) => ({ ...d, photo: avatar((i * 47) % 360) }))

export const TIMES = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30']

const pad = (n: number) => String(n).padStart(2, '0')
export const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function nextWeekdays(count = 5, from = new Date()) {
  const days: Date[] = []
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  while (days.length < count) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d))
  }
  return days
}

const hash = (s: string) => {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export function isTaken(doctor: Doctor, date: string, time: string, booked: string[] = []) {
  if (!doctor.available) return true
  if (booked.includes(`${doctor.id}|${date}T${time}`)) return true
  return hash(`${doctor.id}${date}${time}`) % 10 < 4
}
