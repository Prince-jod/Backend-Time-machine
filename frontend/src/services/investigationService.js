import api from './api'

export async function getInvestigations() {
  const { data } = await api.get('/api/investigations')
  return data.data // array of investigations (without errorGroups / aiAnalysis)
}

export async function getInvestigation(id) {
  const { data } = await api.get(`/api/investigations/${id}`)
  return data.data
}

// onProgress receives a number from 0 to 100 while the file uploads.
export async function analyzeLogFile(file, onProgress) {
  const formData = new FormData()
  formData.append('file', file) // field name must be "file"

  const { data } = await api.post('/api/investigations/analyze', formData, {
    timeout: 180000, // AI analysis can take a while
    onUploadProgress: (event) => {
      if (event.total && onProgress) onProgress(Math.round((event.loaded * 100) / event.total))
    },
  })
  return data // { success, file, data: { investigationId, summary, ... } }
}
