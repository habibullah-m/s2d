import { Inngest } from 'inngest'
import { realtimeMiddleware } from '@inngest/realtime'

export const inngest = new Inngest({
    id: 's2d',
    middleware: [realtimeMiddleware()],
    isDev: process.env.NODE_ENV === 'development',
})
