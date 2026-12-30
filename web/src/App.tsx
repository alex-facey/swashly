import { useEffect, useState } from 'react'
import { checkHealth } from './lib/health'

function App() {
  const [status, setStatus] = useState('checking')
  
  // checks the API once when the page first appears
  useEffect(() => {
    checkHealth().then((ok) => setStatus(ok ? 'connected' : 'not reachable'))
  }, [])

  return (
    <>
      <header className="top">
        <div className="wrap">
          <h1>Swashly</h1>
        </div>
      </header>
      <main>
        {/* the sheet of paper where the signatures will be drawn */}
        <section className="sheet"> 
          <div className="page" />
          <p className="status">API: {status}</p>
        </section>
      </main>
    </>
  )
}

export default App
