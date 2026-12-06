// Turns any Axios / network error into one readable message for the UI.
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error?.response?.data?.message) return error.response.data.message
  if (error?.code === 'ECONNABORTED') return 'The request took too long. Please try again.'
  if (error?.request && !error.response) {
    return 'Cannot reach the server. Check that the backend is running and the API URL is correct.'
  }
  return error?.message || fallback
}
