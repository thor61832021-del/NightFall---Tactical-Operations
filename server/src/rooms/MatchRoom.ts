import { Room } from 'colyseus'
import { MatchState } from '../schema/MatchState.ts'

export class MatchRoom extends Room<{ state: MatchState }> {
  onCreate() {
    this.setState(new MatchState())
    this.setSimulationInterval(() => {
      this.state.tick += 1
    }, 50)
  }
}
