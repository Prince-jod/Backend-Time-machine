import Logo from '../common/Logo'

// Shared frame for Login and Register: form on the left, short pitch on the right.
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1.5 text-sm text-dim">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-6 text-sm text-dim">{footer}</div>
        </div>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-line bg-panel lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_20%,rgba(124,124,255,0.18),transparent),radial-gradient(50%_40%_at_20%_90%,rgba(74,163,255,0.12),transparent)]" />
        <div className="relative flex h-full flex-col justify-center px-14">
          <div className="max-w-md rounded-xl border border-line-strong bg-canvas/70 p-5 font-mono text-[0.8rem] leading-relaxed backdrop-blur">
            <p className="text-faint">2026-03-14 10:42:07 INFO  server started on :3000</p>
            <p className="text-sev-medium">2026-03-14 10:42:31 WARN  db pool at 92% capacity</p>
            <p className="text-sev-critical">2026-03-14 10:42:33 ERROR connection timeout after 30000ms</p>
            <p className="text-sev-critical">2026-03-14 10:42:33 ERROR connection timeout after 30000ms</p>
          </div>
          <p className="mt-8 max-w-md text-lg font-medium leading-snug">
            Upload a log file. Get the probable root cause, the evidence, and a fix to try first.
          </p>
          <p className="mt-2 max-w-md text-sm text-dim">Sample log lines shown for illustration.</p>
        </div>
      </aside>
    </div>
  )
}
