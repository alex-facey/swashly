import { useEffect, useState } from 'react'
import { checkHealth } from './lib/health'

function App() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    checkHealth().then((ok) => setStatus(ok ? 'connected' : 'not reachable'))
  }, [])

  return (
    <main>
      <h1>Swashly</h1>
      <p>API: {status}</p>
    </main>
  )
}

export default App
