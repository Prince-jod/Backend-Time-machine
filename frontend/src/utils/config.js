// Central place for values that change between machines / deployments.
// Edit them in a .env file (see .env.example), not in the code.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Paste your VSIX / GitHub release link into .env when it is ready.
export const EXTENSION_DOWNLOAD_URL = import.meta.env.VITE_EXTENSION_DOWNLOAD_URL || ''

export const GITHUB_URL = import.meta.env.VITE_GITHUB_URL || ''
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || ''

// Must match the limit in the backend upload middleware (5 MB).
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024
export const ALLOWED_EXTENSIONS = ['.log', '.txt']
