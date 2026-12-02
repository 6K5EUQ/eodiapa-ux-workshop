/**
 * AI 연결
 *
 * 워크숍용 공용 서버를 거쳐 실제 AI 모델을 호출해요. API 키는 필요 없어요.
 * 이 파일은 고치지 않아도 돼요.
 */
const ENDPOINT = import.meta.env.VITE_AI_ENDPOINT ?? 'https://eodiapa-ux-workshop.vercel.app/api/ai'
const TIMEOUT_MS = 20000

export class AIError extends Error {}

/** 지시문(system)과 사용자의 글(user)을 AI에게 보내고, AI의 답을 글자 그대로 돌려줘요. */
export async function askAI(system: string, user: string): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system, user }),
      signal: controller.signal,
    })
    const data = await res.json().catch(() => null)
    if (!res.ok || typeof data?.text !== 'string') {
      throw new AIError(data?.error ?? 'AI_ERROR')
    }
    return data.text
  } catch (e) {
    if (e instanceof AIError) throw e
    throw new AIError(controller.signal.aborted ? 'AI_TIMEOUT' : 'AI_UNREACHABLE')
  } finally {
    clearTimeout(timer)
  }
}

/** AI의 답에서 JSON 부분만 꺼내요. JSON이 아니면 null을 돌려줘요. */
export function parseJson<T>(text: string): T | null {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start < 0 || end <= start) return null
  try {
    return JSON.parse(text.slice(start, end + 1)) as T
  } catch {
    return null
  }
}
