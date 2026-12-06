import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Alert from '../components/common/Alert'
import Button from '../components/common/Button'
import FileDropzone from '../components/analysis/FileDropzone'
import { analyzeLogFile } from '../services/investigationService'
import { getErrorMessage } from '../utils/errors'
import { ALLOWED_EXTENSIONS, MAX_UPLOAD_BYTES } from '../utils/config'

// stage: idle -> uploading -> analyzing
export default function AnalyzeLogs() {
  const navigate = useNavigate()
  const [file, setFile] = useState(null)
  const [stage, setStage] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')

  const busy = stage !== 'idle'

  const handleSelect = (picked) => {
    setError('')
    const ext = picked.name.slice(picked.name.lastIndexOf('.')).toLowerCase()
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setError('Only .log and .txt files are supported.')
      return
    }
    if (picked.size > MAX_UPLOAD_BYTES) {
      setError('This file is larger than 5 MB. Upload a smaller log file.')
      return
    }
    if (picked.size === 0) {
      setError('This file is empty.')
      return
    }
    setFile(picked)
  }

  const handleAnalyze = async () => {
    if (!file) return
    setError('')
    setProgress(0)
    setStage('uploading')
    try {
      const result = await analyzeLogFile(file, (pct) => {
        setProgress(pct)
        if (pct >= 100) setStage('analyzing') // upload done, the server + AI are working now
      })
      navigate(`/investigations/${result.data.investigationId}`)
    } catch (err) {
      setError(getErrorMessage(err, 'Analysis failed. Please try again.'))
      setStage('idle')
    }
  }

  return (
    <>
      <PageHeader title="Analyze logs" description="Upload a server log file. The AI groups the errors and suggests a probable root cause." />

      <div className="mx-auto max-w-2xl space-y-4">
        {error && <Alert>{error}</Alert>}

        <FileDropzone file={file} onSelect={handleSelect} onRemove={() => setFile(null)} disabled={busy} />

        {stage === 'uploading' && (
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-dim"><span>Uploading</span><span className="tabular-nums">{progress}%</span></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-raised">
              <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        {stage === 'analyzing' && (
          <div className="card overflow-hidden p-5" role="status">
            <div className="flex items-center gap-3">
              <Sparkles size={18} className="text-brand" />
              <div>
                <p className="text-sm font-medium">Analyzing your logs</p>
                <p className="text-xs text-dim">Grouping errors and asking the AI for a root cause. This can take up to a minute.</p>
              </div>
            </div>
            <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-raised">
              <div className="scan-bar absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-brand to-transparent" />
            </div>
          </div>
        )}

        <Button onClick={handleAnalyze} disabled={!file} loading={busy} size="lg" className="w-full">
          {busy ? 'Analyzing...' : 'Analyze logs'}
        </Button>
      </div>
    </>
  )
}
