import api from './api'

export async function getDashboardStats() {
  const { data } = await api.get('/api/dashboard/stats')
  return data.data // { totalInvestigations, totalErrors, severityCounts }
}
