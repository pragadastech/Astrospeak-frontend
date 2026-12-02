import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { Wordmark } from '../components/Brand'

export default function Signup() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [err, setErr] = useState('')
  const [done, setDone] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setErr('')
    if (password !== confirm) {
      setErr('The two passwords do not match')
      return
    }
    setBusy(true)
    try {
      const res = await api('/api/auth/signup', { method: 'POST', body: { fullName, email, phone, password } })
      setDone(res.email || email)
    } catch (ex) {
      setErr(ex.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-art"><div><h1><Wordmark light /></h1><p>Vedic astrology, daily wishes & expert guidance.</p></div></div>
      <div className="auth-form">
        {done ? (
          <div className="login-card">
            <h2>Check your email</h2>
            <p>We sent a confirmation link to {done}. Open it, then sign in with the email and password you just chose.</p>
            <p className="foot"><Link to="/login">Go to sign in</Link></p>
          </div>
        ) : (
          <form className="login-card" onSubmit={submit}>
            <h2>Create your account</h2>
            <p>After you confirm your email, sign in to open your portal.</p>
            {err && <p className="err">{err}</p>}
            <label>Full name<input value={fullName} onChange={(e) => setFullName(e.target.value)} required autoComplete="name" /></label>
            <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
            <label>Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} required autoComplete="tel" /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" /></label>
            <label>Confirm password<input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required minLength={8} autoComplete="new-password" /></label>
            <button className="btn" type="submit" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
            <p className="foot">Already registered? <Link to="/login">Sign in</Link></p>
          </form>
        )}
      </div>
    </div>
  )
}
