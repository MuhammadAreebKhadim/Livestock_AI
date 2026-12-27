type ApiHealthResponse = {
  status: 'ok'
}

export async function getApiHealth(): Promise<ApiHealthResponse> {
  const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')
  const response = await fetch(`${apiBaseUrl}/health`)

  if (!response.ok) {
    throw new Error(`The API returned HTTP ${response.status}.`)
  }

  const payload: unknown = await response.json()
  if (
    typeof payload !== 'object' ||
    payload === null ||
    !('status' in payload) ||
    payload.status !== 'ok'
  ) {
    throw new Error('The API returned an unexpected health response.')
  }

  return { status: 'ok' }
}
