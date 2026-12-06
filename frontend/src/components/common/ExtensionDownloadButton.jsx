import { Download } from 'lucide-react'
import { EXTENSION_DOWNLOAD_URL } from '../../utils/config'

// The real link comes from VITE_EXTENSION_DOWNLOAD_URL in your .env file.
// Until you set it, the button stays disabled instead of pointing to a fake file.
export default function ExtensionDownloadButton({ size = 'md', variant = 'primary', label = 'Download extension' }) {
  const sizeClass = size === 'lg' ? 'btn-lg' : ''
  const ready = Boolean(EXTENSION_DOWNLOAD_URL)

  if (ready) {
    return (
      <a
        href={EXTENSION_DOWNLOAD_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-${variant} ${sizeClass}`}
      >
        <Download size={17} />
        {label}
      </a>
    )
  }

  return (
    <span className="inline-flex flex-col items-start gap-1.5">
      <button
        type="button"
        aria-disabled="true"
        onClick={(e) => e.preventDefault()}
        title="Download link not set yet"
        className={`btn btn-${variant} ${sizeClass}`}
      >
        <Download size={17} />
        {label}
      </button>
      {import.meta.env.DEV ? (
        <span className="text-xs text-faint">
          Dev note: set VITE_EXTENSION_DOWNLOAD_URL in .env to enable this button.
        </span>
      ) : (
        <span className="text-xs text-faint">Release coming soon.</span>
      )}
    </span>
  )
}
