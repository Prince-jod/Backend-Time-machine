import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import Alert from '../components/common/Alert'
import { forgotPassword } from '../services/authService'
import { getErrorMessage } from '../utils/errors'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }

    setLoading(true)
    try {
      // The backend emails a reset link. We never receive the token here.
      await forgotPassword(email.trim())
      setSent(true)
    } catch (err) {
      setError(getErrorMessage(err, 'Could not start the password reset.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your account email and we will start the reset."
      footer={<Link to="/login" className="font-medium text-brand hover:underline">Back to login</Link>}
    >
      {sent ? (
        <Alert type="success">If an account exists for that email, a reset link is on its way. Check your inbox (and spam folder). The link expires in 15 minutes.</Alert>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {error && <Alert>{error}</Alert>}
          <FormField label="Email" id="email" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit" loading={loading} className="w-full">
            {loading ? 'Please wait...' : 'Continue'}
          </Button>
        </form>
      )}
    </AuthLayout>
  )
}
