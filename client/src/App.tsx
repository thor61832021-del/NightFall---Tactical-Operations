import { useEffect, useRef, useState } from 'react'
import { Engine } from './game/Engine'

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [engineError, setEngineError] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let game: Engine
    try {
      game = new Engine(canvas)
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to initialize the 3D engine.'
      queueMicrotask(() => setEngineError(message))
      return
    }

    return () => game.dispose()
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090c10] text-slate-100">
      <canvas
        ref={canvasRef}
        aria-label="Tactical FPS scene preview"
        className="absolute inset-0 h-full w-full"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/75 via-transparent to-slate-950/90" />

      <header className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-10">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 bg-amber-400 shadow-[0_0_16px_4px_rgba(251,191,36,0.35)]" />
          <span className="text-xs font-semibold tracking-[0.3em] text-slate-200">
            NIGHTFALL
          </span>
        </div>
        <span className="text-[10px] tracking-[0.22em] text-slate-400 uppercase">
          Tactical Operations
        </span>
      </header>

      <section className="absolute bottom-12 left-6 max-w-xl sm:bottom-20 sm:left-10">
        <p className="mb-4 text-xs font-medium tracking-[0.3em] text-amber-300 uppercase">
          Urban combat // Prototype
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          The city is
          <br />
          <span className="text-slate-400">still awake.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
          Tactical FPS foundation initialized. Match systems and operator controls
          are coming online.
        </p>
        <div className="mt-8 flex items-center gap-3 text-xs tracking-[0.16em] text-slate-300 uppercase">
          <span
            className={`h-2 w-2 rounded-full ${engineError ? 'bg-red-400' : 'bg-emerald-400'}`}
          />
          {engineError ? '3D engine unavailable' : 'Rendering ready'}
        </div>
        {engineError && (
          <p role="alert" className="mt-2 text-xs text-red-300">
            {engineError}
          </p>
        )}
      </section>

      <div className="absolute bottom-6 right-6 text-[10px] tracking-[0.18em] text-slate-500 uppercase sm:bottom-10 sm:right-10">
        Client systems // Phase 01
      </div>
    </main>
  )
}

export default App
