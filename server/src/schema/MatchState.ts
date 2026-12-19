import { Schema, defineTypes } from '@colyseus/schema'

export class MatchState extends Schema {
  tick = 0
}

defineTypes(MatchState, {
  tick: 'number',
})
