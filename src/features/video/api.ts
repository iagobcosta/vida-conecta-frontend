import { apiClient } from '../../services/apiClient'
import type { VideoTokenResponse } from '../../types/api'

export type VideoSessionEvent = 'JOINED' | 'COMPLETED' | 'DROPPED'

export function requestVideoToken(appointmentId: string) {
  return apiClient<VideoTokenResponse>(`/api/v1/video/appointments/${appointmentId}/token`, {
    method: 'POST',
  })
}

export function reportVideoSession(appointmentId: string, event: VideoSessionEvent) {
  return apiClient<void>(`/api/v1/video/appointments/${appointmentId}/session`, {
    method: 'POST',
    body: { event },
  })
}
