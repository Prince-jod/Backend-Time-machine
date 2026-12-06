import { useRef, useState } from 'react'
import { FileText, UploadCloud, X } from 'lucide-react'
import { formatBytes } from '../../utils/format'
import { ALLOWED_EXTENSIONS } from '../../utils/config'

// Drag-and-drop area. Shows the chosen file with a remove button.
export default function FileDropzone({ file, onSelect, onRemove, disabled }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    if (disabled) return
    const dropped = e.dataTransfer.files?.[0]
    if (dropped) onSelect(dropped)
  }

  const handleBrowse = (e) => {
    const picked = e.target.files?.[0]
    if (picked) onSelect(picked)
    e.target.value = '' // lets the same file be picked again after removal
  }

  if (file) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-line-strong bg-raised p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand"><FileText size={20} /></div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{file.name}</p>
          <p className="text-xs text-dim">{formatBytes(file.size)}</p>
        </div>
        {!disabled && (
          <button onClick={onRemove} className="flex h-8 w-8 items-center justify-center rounded-md text-dim hover:bg-white/5 hover:text-fg" aria-label="Remove file">
            <X size={17} />
          </button>
        )}
      </div>
    )
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`flex flex-col items-center rounded-xl border-2 border-dashed px-6 py-14 text-center transition-colors ${
        dragging ? 'border-brand bg-brand/10' : 'border-line-strong bg-panel'
      }`}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-raised text-brand"><UploadCloud size={24} /></div>
      <p className="text-sm font-medium">Drag and drop your log file here</p>
      <p className="mt-1 text-xs text-dim">{ALLOWED_EXTENSIONS.join(' or ')} files, up to 5 MB</p>
      <button type="button" className="btn btn-secondary btn-sm mt-5" onClick={() => inputRef.current?.click()} disabled={disabled}>
        Browse files
      </button>
      <input ref={inputRef} type="file" accept={ALLOWED_EXTENSIONS.join(',')} onChange={handleBrowse} className="hidden" aria-label="Choose a log file" />
    </div>
  )
}
