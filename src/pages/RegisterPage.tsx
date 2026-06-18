import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/logo.png'

export default function RegisterPage() {
  const { login: storeToken } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const token = await register(email, password)
      storeToken(token)
      navigate('/')
    } catch {
      setError('Registration failed. Email may already be in use.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f8fb]">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8 gap-3">
          <img src={logo} alt="FileSystem" className="h-10" />
          <p className="text-sm text-base-content/40">Create your account</p>
        </div>

        <div className="bg-white/70 backdrop-blur-xl border border-dashed border-base-300 rounded-3xl p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <label className="form-control">
              <div className="label pb-1"><span className="label-text text-xs font-medium text-base-content/60 uppercase tracking-wider">Email</span></div>
              <input
                type="email"
                className="input input-bordered bg-white/60 rounded-2xl border-base-200 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="form-control">
              <div className="label pb-1"><span className="label-text text-xs font-medium text-base-content/60 uppercase tracking-wider">Password</span></div>
              <input
                type="password"
                className="input input-bordered bg-white/60 rounded-2xl border-base-200 text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
              <div className="label pt-1"><span className="label-text-alt text-base-content/30">At least 8 characters</span></div>
            </label>

            {error && <p className="text-error text-xs text-center">{error}</p>}

            <button type="submit" className="btn btn-neutral rounded-2xl mt-1" disabled={loading}>
              {loading ? <span className="loading loading-spinner loading-sm" /> : 'Create account'}
            </button>
          </form>
        </div>

        <p className="text-xs text-center text-base-content/40 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-base-content/70 underline underline-offset-2 hover:text-base-content transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
