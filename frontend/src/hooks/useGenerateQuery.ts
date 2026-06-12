import { useMutation } from '@tanstack/react-query'
import { executeQuery, QueryResultResponse, ApiErrorResponse } from '../services/api'
import axios from 'axios'

export interface QueryError {
  message: string
  error: string
  status: number
}

export function useGenerateQuery() {
  return useMutation<QueryResultResponse, QueryError, string>({
    mutationFn: executeQuery,
    onError: (error) => {
      console.error('Query error:', error)
    },
  })
}

export function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorResponse | undefined
    return data?.message ?? data?.error ?? error.message ?? 'An unexpected error occurred'
  }
  if (error instanceof Error) return error.message
  return 'An unexpected error occurred'
}
