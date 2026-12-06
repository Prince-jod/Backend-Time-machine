import { Link } from 'react-router-dom'
import { Bot, Lightbulb, ScanSearch, ShieldCheck, Wand2 } from 'lucide-react'
import ExtensionDownloadButton from '../components/common/ExtensionDownloadButton'

const features = [
  { icon: ScanSearch, title: 'Real-time analysis', text: 'JavaScript and TypeScript files are checked while you work.' },
  { icon: ShieldCheck, title: 'ESLint-based checks', text: 'Static analysis catches common mistakes before you run the code.' },
  { icon: Bot, title: 'Gemini AI suggestions', text: 'Each issue comes with an explanation and a suggested change.' },
  { icon: Lightbulb, title: 'VS Code diagnostics', text: 'Issues show up as underlines and in the Problems panel.' },
  { icon: Wand2, title: 'Quick Fix', text: 'Apply the suggestion from the lightbulb menu with one click.' },
]

const steps = [
  { title: 'Download the extension', text: 'Get the .vsix file using the download button above.' },
  { title: 'Open the Extensions view', text: 'In VS Code, press Ctrl+Shift+X (Cmd+Shift+X on Mac).' },
  { title: 'Install from VSIX', text: 'Click the ... menu at the top of the panel, choose "Install from VSIX...", and select the downloaded file.' },
  { title: 'Open a JS or TS file', text: 'The extension activates on JavaScript and TypeScript files. No login is needed.' },
]

export default function Extension() {
  return (
    <>
      <section className="container-page pb-14 pt-16 sm:pt-20">
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          AI code analysis, right inside VS Code
        </h1>
        <p className="mt-4 max-w-xl text-lg text-dim">
          Get ESLint findings and Gemini AI suggestions as you write JavaScript and TypeScript. No account required.
        </p>
        <div className="mt-8 flex flex-wrap items-start gap-3">
          <ExtensionDownloadButton size="lg" />
          <Link to="/" className="btn btn-secondary btn-lg">Back to home</Link>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="overflow-hidden rounded-2xl border border-line-strong bg-panel">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="text-xs text-faint">userController.js</span>
            <span className="text-xs text-faint">Illustrative example</span>
          </div>
          <div className="grid lg:grid-cols-[1.3fr_1fr]">
            <pre className="overflow-x-auto p-5 font-mono text-[0.82rem] leading-7"><code>
<span className="text-faint">14  </span><span className="text-brand-soft">async function</span> <span className="text-sky">getUser</span>(id) {'{'}{'\n'}
<span className="text-faint">15  </span>  <span className="text-brand-soft">const</span> user = <span className="text-sky">User</span>.<span className="text-sky">findById</span>(id){'\n'}
<span className="text-faint">16  </span>  <span className="underline decoration-sev-critical decoration-wavy underline-offset-4">return user.name</span>{'\n'}
<span className="text-faint">17  </span>{'}'}
            </code></pre>
            <div className="border-t border-line bg-raised p-5 lg:border-l lg:border-t-0">
              <p className="text-xs text-dim">Problems</p>
              <p className="mt-2 text-sm font-medium">findById() returns a promise that is never awaited.</p>
              <p className="mt-1.5 text-sm text-dim">user is a Promise here, so user.name is undefined.</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-brand/30 bg-brand/10 px-3 py-1.5 text-sm text-brand">
                <Wand2 size={14} /> Quick Fix: add await
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-page">
          <h2 className="text-2xl font-semibold tracking-tight">What the extension does</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-5">
                <Icon size={19} className="text-brand" />
                <h3 className="mt-3 font-medium">{title}</h3>
                <p className="mt-1.5 text-sm text-dim">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Install in four steps</h2>
            <p className="mt-2 max-w-xs text-sm text-dim">
              The extension works without logging in. It sends your code to the analysis backend, so make sure the backend is running.
            </p>
          </div>
          <ol className="space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong bg-raised font-mono text-xs text-brand">{i + 1}</span>
                <div>
                  <h3 className="font-medium">{s.title}</h3>
                  <p className="mt-0.5 text-sm text-dim">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
