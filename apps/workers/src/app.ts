import express from 'express'
import cors from 'cors'
import type { Express } from 'express'

const app: Express = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('TypeScript + pnpm Backend Running 🚀')
})

export default app
