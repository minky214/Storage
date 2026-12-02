import type { Request, Response } from 'express'
import { database } from '../services/database.js'

interface HealthResponse {
  status: 'ok' | 'degraded'
  database: {
    status: 'connected' | 'unavailable'
  }
  timestamp: string
}

export function getHealth(
  _request: Request,
  response: Response<HealthResponse>,
): void {
  try {
    database.prepare('SELECT 1').get()
    response.json({
      status: 'ok',
      database: { status: 'connected' },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('SQLite health check failed:', error)
    response.status(503).json({
      status: 'degraded',
      database: { status: 'unavailable' },
      timestamp: new Date().toISOString(),
    })
  }
}
