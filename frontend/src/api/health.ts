export interface HealthResponse {
  status: 'ok' | 'degraded'
  database: {
    status: 'connected' | 'unavailable'
  }
  timestamp: string
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch(`${apiBaseUrl}/health`)
  const health = (await response.json()) as HealthResponse

  if (!response.ok) {
    throw new Error(`健康检查请求失败：HTTP ${response.status}`)
  }

  return health
}
