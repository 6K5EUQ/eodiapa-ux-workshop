import { DEPARTMENTS, type Department } from '@/data/hospital'
import { askAI, parseJson } from './client'
import { MEMO_PROMPT, TRIAGE_PROMPT } from './prompts'

/** AI가 진료과 추천에서 돌려주는 값. 지시문에 항목을 추가하면 여기에도 추가하세요. */
export type Triage = {
  /** 추천 진료과. AI가 목록에 없는 답을 하면 null */
  department: Department | null
  /** AI가 사용자에게 건네는 한마디 */
  message: string
}

/** AI가 메모 다듬기에서 돌려주는 값. 지시문에 항목을 추가하면 여기에도 추가하세요. */
export type MemoResult = {
  text: string
}

export async function recommendDepartment(symptom: string): Promise<Triage> {
  const answer = await askAI(TRIAGE_PROMPT, symptom)
  const data = parseJson<Record<string, unknown>>(answer) ?? {}
  const department = DEPARTMENTS.find((d) => d === data.department) ?? null
  const message = typeof data.message === 'string' ? data.message : ''
  return { ...data, department, message }
}

export async function tidyMemo(memo: string): Promise<MemoResult> {
  const answer = await askAI(MEMO_PROMPT, memo)
  const data = parseJson<Record<string, unknown>>(answer) ?? {}
  const text = typeof data.text === 'string' && data.text.trim() ? data.text : memo
  return { ...data, text }
}
