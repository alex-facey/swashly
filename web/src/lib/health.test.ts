import { describe, expect, it } from 'vitest'
import { checkHealth } from './health'

const answer = (body: string, status = 200) => async () => new Response(body, { status })

describe('checkHealth', () => {
  it('is true when the API says ok', async () => {
    expect(await checkHealth(answer('{"status":"ok"}'))).toBe(true)
  })

  it('is false when the API returns an error code', async () => {
    expect(await checkHealth(answer('{"status":"ok"}', 500))).toBe(false)
  })

  it('is false when the reply is not JSON', async () => {
    expect(await checkHealth(answer('<html></html>'))).toBe(false)
  })

  it('is false when the API cannot be reached', async () => {
    const offline = async () => {
      throw new TypeError('offline')
    }
    expect(await checkHealth(offline)).toBe(false)
  })
})
