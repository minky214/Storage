import express from 'express'
import healthRouter from './routes/health.routes.js'

const app = express()

app.use('/api', healthRouter)
app.use((_request, response) => {
  response.status(404).json({ error: 'Not found' })
})

export default app
