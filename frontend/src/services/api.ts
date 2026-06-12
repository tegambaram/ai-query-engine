import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

export const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60_000,
})

// ─── Types ───────────────────────────────────────────────────────────────────

export interface QueryResultResponse {
  question: string
  sql: string
  explanation: string
  results: Record<string, unknown>[]
  rowCount: number
  executionTimeMs: number
}

export interface ApiErrorResponse {
  status: number
  error: string
  message: string
  path: string
  timestamp: string
}

// ─── API calls ───────────────────────────────────────────────────────────────

export async function executeQuery(question: string): Promise<QueryResultResponse> {
  const { data } = await apiClient.post<QueryResultResponse>('/query', { question })
  return data
}

export async function checkHealth(): Promise<{ status: string }> {
  const { data } = await apiClient.get('/health')
  return data
}
