import { Link } from 'react-router-dom'
import Logo from '../common/Logo'
import { CONTACT_EMAIL, GITHUB_URL } from '../../utils/config'

function FooterLink({ to, href, children }) {
  const cls = 'text-sm text-dim hover:text-fg'
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
  return <Link to={to} className={cls}>{children}</Link>
}

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-dim">
            AI-assisted debugging for server logs and JavaScript / TypeScript code.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Product</h4>
          <ul className="space-y-2">
            <li><FooterLink to="/#features">Features</FooterLink></li>
            <li><FooterLink to="/extension">VS Code extension</FooterLink></li>
            <li><FooterLink to="/#how-it-works">How it works</FooterLink></li>
            <li><FooterLink to="/register">Create account</FooterLink></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Project</h4>
          <ul className="space-y-2">
            <li>{GITHUB_URL ? <FooterLink href={GITHUB_URL}>GitHub</FooterLink> : <span className="text-sm text-faint">GitHub (link not set)</span>}</li>
            <li>{CONTACT_EMAIL ? <FooterLink href={`mailto:${CONTACT_EMAIL}`}>Contact</FooterLink> : <span className="text-sm text-faint">Contact (email not set)</span>}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5">
        <p className="container-page text-xs text-faint">
          © {new Date().getFullYear()} AI Backend Time Machine. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
