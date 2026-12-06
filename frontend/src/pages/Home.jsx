import { Link } from 'react-router-dom'
import {
  BrainCircuit, Code2, FileSearch, History, LayoutDashboard, SearchCheck, Wand2,
} from 'lucide-react'
import HeroPreview from '../components/landing/HeroPreview'
import ExtensionDownloadButton from '../components/common/ExtensionDownloadButton'
import { useAuth } from '../context/AuthContext'

const features = [
  { icon: BrainCircuit, title: 'AI-powered log analysis', text: 'Upload a log file and get the errors grouped, counted and explained in plain language.' },
  { icon: SearchCheck, title: 'Root cause detection', text: 'The AI points to the most likely cause and backs it up with the log lines it used.' },
  { icon: Code2, title: 'Real-time code analysis', text: 'The VS Code extension checks JavaScript and TypeScript as you type.' },
  { icon: Wand2, title: 'Intelligent quick fixes', text: 'Apply a suggested fix straight from the editor lightbulb.' },
  { icon: History, title: 'Investigation history', text: 'Every analysis is saved, so you can search and reopen it later.' },
  { icon: LayoutDashboard, title: 'Developer dashboard', text: 'See how many errors you have found and how severe they are, at a glance.' },
]

const steps = [
  { title: 'Upload logs', text: 'Drop a .log or .txt file from your server.' },
  { title: 'Analyze incidents', text: 'Errors are parsed, grouped and scored by severity.' },
  { title: 'Understand root causes', text: 'Read the AI explanation with evidence from your own log lines.' },
  { title: 'Apply suggested fixes', text: 'Work through the fixes in order and keep the report for later.' },
]

const extensionPoints = [
  'No account or login needed',
  'ESLint static analysis plus Gemini AI suggestions',
  'Problems appear in the VS Code Problems panel',
  'Quick Fix from the lightbulb menu',
]

export default function Home() {
  const { isAuthenticated } = useAuth()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page pb-16 pt-16 sm:pt-24">
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            Debug Smarter. Understand Faster.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-dim">
            Your AI-powered debugging companion for server logs and code analysis.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={isAuthenticated ? '/analyze' : '/register'} className="btn btn-primary btn-lg">Start investigating</Link>
            <Link to="/extension" className="btn btn-secondary btn-lg">Explore VS Code extension</Link>
          </div>
          <div className="mt-14"><HeroPreview /></div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-16 border-t border-line py-20">
        <div className="container-page">
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight">Everything you need to go from error to fix</h2>
          <p className="mt-3 max-w-xl text-dim">One platform for production logs and the code you are writing right now.</p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-canvas p-6">
                <Icon size={20} className="text-brand" />
                <h3 className="mt-4 font-medium">{title}</h3>
                <p className="mt-1.5 text-sm text-dim">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VS Code extension */}
      <section id="extension" className="scroll-mt-16 border-t border-line bg-panel py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Fix code issues before they reach production</h2>
            <p className="mt-3 max-w-md text-dim">
              Install the VS Code extension and start getting suggestions on your JavaScript and TypeScript files. You do not need to create an account.
            </p>
            <ul className="mt-6 space-y-2.5">
              {extensionPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{p}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-start gap-3">
              <ExtensionDownloadButton />
              <Link to="/extension" className="btn btn-secondary">Installation steps</Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-line-strong bg-canvas font-mono text-[0.8rem]">
            <div className="border-b border-line px-4 py-2.5 text-xs text-faint">orders.js</div>
            <div className="space-y-1 p-4 leading-relaxed">
              <p><span className="text-faint">12 </span><span className="text-brand-soft">const</span> total = items.<span className="text-sky">reduce</span>((a, b) =&gt; a + b.price)</p>
              <p className="pl-6 text-sev-medium">~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~</p>
              <p className="rounded-md border border-line-strong bg-raised px-3 py-2 font-sans text-xs text-dim">
                reduce() without an initial value throws on an empty array.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-16 border-t border-line py-20">
        <div className="container-page">
          <h2 className="text-3xl font-semibold tracking-tight">How it works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative border-t border-line-strong pt-5">
                <span className="absolute -top-px left-0 h-px w-10 bg-brand" />
                <p className="font-mono text-sm text-brand">{i + 1}</p>
                <h3 className="mt-2 font-medium">{s.title}</h3>
                <p className="mt-1.5 text-sm text-dim">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Analyze your first log file</h2>
            <p className="mt-1.5 text-dim">Create an account and get a root cause in about a minute.</p>
          </div>
          <Link to={isAuthenticated ? '/analyze' : '/register'} className="btn btn-primary btn-lg"><FileSearch size={18} /> Get started</Link>
        </div>
      </section>
    </>
  )
}
