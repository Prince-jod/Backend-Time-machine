import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/common/PageHeader'
import Button from '../components/common/Button'
import { API_URL } from '../utils/config'

function Row({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-sm text-dim">{label}</dt>
      <dd className="text-sm font-medium">{value || '-'}</dd>
    </div>
  )
}

export default function Settings() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <>
      <PageHeader title="Settings" description="Your account and connection details." />

      <div className="max-w-2xl space-y-4">
        <section className="card px-5 py-2 sm:px-6">
          <h2 className="pt-4 text-sm font-semibold">Account</h2>
          <dl className="divide-y divide-line">
            <Row label="Name" value={user?.name} />
            <Row label="Email" value={user?.email} />
            <Row label="Role" value={user?.role} />
          </dl>
        </section>

        <section className="card px-5 py-2 sm:px-6">
          <h2 className="pt-4 text-sm font-semibold">Connection</h2>
          <dl className="divide-y divide-line">
            <Row label="Backend API" value={<span className="font-mono text-[0.8rem]">{API_URL}</span>} />
            <Row label="Session length" value="1 hour, then you log in again" />
          </dl>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="text-sm font-semibold">Not connected yet</h2>
          <p className="mt-1.5 text-sm text-dim">
            Editing your profile and changing your password from this page need backend endpoints that do not exist yet.
          </p>
        </section>

        <Button variant="secondary" onClick={() => { logout(); navigate('/login', { replace: true }) }}>
          <LogOut size={16} /> Logout
        </Button>
      </div>
    </>
  )
}
