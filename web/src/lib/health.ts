// if the API is up , get can be swapped for a fake in tests
export async function checkHealth(get: typeof fetch = fetch): Promise<boolean> {
  try {
    const response = await get('/health')
    if (!response.ok) return false
    const body = await response.json()
    // any failure, such as no server or a bad reply, becomes false instead of a crash
    return body.status === 'ok'
  } catch {
    return false
  }
}
