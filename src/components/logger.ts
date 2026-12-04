import 'dotenv/config'
import pino, { type Logger as PinoLogger } from 'pino'
import pinoCallerModule from 'pino-caller'

export const rootLogger = pino({
    level: process.env.LOG_LEVEL ?? 'info'
})

export function createLogger(bindings: pino.Bindings, parent: PinoLogger = rootLogger): PinoLogger {
    const childLogger = parent.child(bindings)

    return process.env.NODE_ENV === 'production'
        ? childLogger
        : pinoCallerModule.pinoCaller(childLogger, { relativeTo: process.cwd() })
}
