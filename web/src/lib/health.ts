export async function checkHealth(get: typeof fetch = fetch): Promise<boolean> {
  try {
    const response = await get('/health')
    if (!response.ok) return false
    const body = await response.json()
    return body.status === 'ok'
  } catch {
    return false
  }
}
