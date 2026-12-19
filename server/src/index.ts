import { Server } from 'colyseus'
import { MatchRoom } from './rooms/MatchRoom.ts'

const port = Number(process.env.PORT ?? 2567)
if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new RangeError(`PORT must be an integer between 1 and 65535; received "${process.env.PORT}"`)
}

const server = new Server()
server.define('match', MatchRoom)

await server.listen(port)
console.info(`Colyseus match server listening on port ${port}`)
