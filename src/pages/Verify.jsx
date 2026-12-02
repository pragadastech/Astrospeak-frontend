import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../api'
import { Wordmark } from '../components/Brand'

export default function Verify() {
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const [state, setState] = useState('working')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let live = true
    if (!token) {
      setState('error')
      setMessage('This confirmation link is not valid')
      return undefined
    }
    api('/api/auth/verify', { method: 'POST', body: { token } })
      .then(() => { if (live) setState('done') })
      .catch((ex) => {
        if (!live) return
        setState('error')
        setMessage(ex.message)
      })
    return () => { live = false }
  }, [token])

  return (
    <div className="auth-page">
      <div className="auth-art"><div><h1><Wordmark light /></h1><p>Vedic astrology, daily wishes & expert guidance.</p></div></div>
      <div className="auth-form">
        <div className="login-card">
          <h2>Email confirmation</h2>
          {state === 'working' && <p>Confirming your email…</p>}
          {state === 'done' && (
            <>
              <p>Your email is confirmed. Sign in with the email and password you chose to open your portal.</p>
              <p className="foot"><Link to="/login">Sign in</Link></p>
            </>
          )}
          {state === 'error' && (
            <>
              <p className="err">{message}</p>
              <p className="foot"><Link to="/register">Back to sign up</Link></p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
