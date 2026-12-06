import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import Alert from '../components/common/Alert'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../utils/errors'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  // After a successful signup, send the person to the login page.
  useEffect(() => {
    if (!success) return undefined
    const timer = setTimeout(() => navigate('/login'), 1800)
    return () => clearTimeout(timer)
  }, [success, navigate])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!EMAIL_PATTERN.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (form.password.length < 8) next.password = 'Use at least 8 characters.'
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    if (!validate()) return

    setLoading(true)
    try {
      await register({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      setSuccess(true)
    } catch (err) {
      setServerError(getErrorMessage(err, 'Registration failed. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start analyzing server logs in a couple of minutes."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-brand hover:underline">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError && <Alert>{serverError}</Alert>}
        {success && <Alert type="success">Account created. Taking you to the login page...</Alert>}

        <FormField label="Full name" id="name" name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} error={errors.name} disabled={success} />
        <FormField label="Email" id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={handleChange} error={errors.email} disabled={success} />
        <FormField label="Password" id="password" name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={handleChange} error={errors.password} disabled={success} />
        <FormField label="Confirm password" id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} disabled={success} />

        <Button type="submit" loading={loading} disabled={success} className="w-full">
          {loading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
    </AuthLayout>
  )
}
