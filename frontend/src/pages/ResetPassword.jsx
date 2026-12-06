import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import Alert from '../components/common/Alert'
import { resetPassword } from '../services/authService'
import { getErrorMessage } from '../utils/errors'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // The emailed link looks like /reset-password?token=...
  const tokenFromLink = searchParams.get('token') || ''
  const [form, setForm] = useState({
    token: tokenFromLink,
    newPassword: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!success) return undefined
    const timer = setTimeout(() => navigate('/login'), 1800)
    return () => clearTimeout(timer)
  }, [success, navigate])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.token.trim()) next.token = 'This reset link is incomplete. Request a new one.'
    if (form.newPassword.length < 8) next.newPassword = 'Use at least 8 characters.'
    if (form.confirmPassword !== form.newPassword) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    if (!validate()) return

    setLoading(true)
    try {
      await resetPassword({ token: form.token.trim(), newPassword: form.newPassword })
      setSuccess(true)
    } catch (err) {
      setServerError(getErrorMessage(err, 'Password reset failed.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="Your reset link expires 15 minutes after it is sent."
      footer={<>Link expired? <Link to="/forgot-password" className="font-medium text-brand hover:underline">Request a new one</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError && <Alert>{serverError}</Alert>}
        {success && <Alert type="success">Password updated. Taking you to the login page...</Alert>}

        {!tokenFromLink && (
          <Alert>This page needs the link from your reset email. <Link to="/forgot-password" className="underline">Request a new link</Link>.</Alert>
        )}
        <FormField label="New password" id="newPassword" name="newPassword" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.newPassword} onChange={handleChange} error={errors.newPassword} disabled={success} />
        <FormField label="Confirm new password" id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} disabled={success} />

        <Button type="submit" loading={loading} disabled={success || !tokenFromLink} className="w-full">
          {loading ? 'Updating...' : 'Update password'}
        </Button>
      </form>
    </AuthLayout>
  )
}
