const toHex = (arr: Uint8Array) => Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('')

export const computeEventUUID = async (title: string, year: number): Promise<string> => {
  const payload = new TextEncoder().encode(`${title}|${year}`)
  const digest = await crypto.subtle.digest('SHA-256', payload)
  return toHex(new Uint8Array(digest))
}

export const fetchEventDetails = async (year: number, context: string, uuid?: string): Promise<string> => {
  try {
    const base = (import.meta as any).env?.VITE_API_BASE || ''
    const prefix = base && typeof base === 'string' ? base.replace(/\/$/, '') : ''
    const url = `${prefix}/api/event-details`
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ year, context, uuid })
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({ text: '' }))
      return data.text || (prefix ? '后端服务响应异常，请稍后再试。' : '后端服务未在托管环境提供，请配置 VITE_API_BASE 指向后端地址。')
    }
    const data = await res.json()
    return data.text || '暂无详细信息。'
  } catch (error) {
    const base = (import.meta as any).env?.VITE_API_BASE || ''
    if (!base) {
      return '后端服务未在托管环境提供，请配置 VITE_API_BASE 指向后端地址。'
    }
    return '获取历史数据时出错，请稍后再试。'
  }
};