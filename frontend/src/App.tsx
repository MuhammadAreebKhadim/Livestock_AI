import { useEffect, useState } from 'react'
import { getApiHealth } from './lib/api'

type ApiState =
  | { status: 'checking' }
  | { status: 'connected' }
  | { status: 'unavailable'; message: string }

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}

function App() {
  const [apiState, setApiState] = useState<ApiState>({ status: 'checking' })

  useEffect(() => {
    let active = true
    void getApiHealth()
      .then(() => {
        if (active) setApiState({ status: 'connected' })
      })
      .catch((error: unknown) => {
        if (active) setApiState({ status: 'unavailable', message: getErrorMessage(error) })
      })

    return () => {
      active = false
    }
  }, [])

  function checkApi() {
    setApiState({ status: 'checking' })
    void getApiHealth()
      .then(() => setApiState({ status: 'connected' }))
      .catch((error: unknown) =>
        setApiState({ status: 'unavailable', message: getErrorMessage(error) }),
      )
  }

  const apiLabel =
    apiState.status === 'connected'
      ? 'Connected'
      : apiState.status === 'checking'
        ? 'Checking'
        : 'Unavailable'

  return (
    <div className="min-h-screen bg-[#f5f7f3] text-[#26332c]">
      <header className="border-b border-[#e4e9e2] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a className="flex items-center gap-3 font-semibold tracking-tight" href="/">
            <span className="grid size-9 place-items-center rounded-xl bg-[#39784e] font-bold text-white">
              L
            </span>
            <span>
              LivestockCare <span className="text-[#668c6d]">AI</span>
            </span>
          </a>
          <span className="rounded-full bg-[#eef4ed] px-3 py-1 text-xs font-semibold tracking-wide text-[#4f7857]">
            MVP BUILD · M1.2
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.18em] text-[#64876a]">
              LIVESTOCK MONITORING, BUILT STEP BY STEP
            </p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[#23372a] sm:text-5xl">
              Better herd awareness starts with reliable signals.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#68756b]">
              This workspace is the application foundation for reviewing livestock
              activity. Video analysis and animal-health predictions are not connected
              yet.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                className="rounded-lg bg-[#39784e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2f6942] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39784e] disabled:cursor-wait disabled:opacity-70"
                disabled={apiState.status === 'checking'}
                onClick={() => {
                  checkApi()
                }}
                type="button"
              >
                {apiState.status === 'checking' ? 'Checking API…' : 'Check API connection'}
              </button>
              <span className="text-sm text-[#7d887f]">
                Current dashboard metrics are illustrative.
              </span>
            </div>
          </div>

          <section
            aria-labelledby="connection-title"
            className="rounded-2xl border border-[#e3e9e1] bg-white p-6 shadow-[0_16px_50px_-36px_rgba(35,55,42,0.35)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8b978d]">
                  Development connection
                </p>
                <h2
                  className="mt-2 text-xl font-semibold tracking-tight text-[#2c3c31]"
                  id="connection-title"
                >
                  FastAPI service
                </h2>
              </div>
              <span
                aria-label={`API status: ${apiLabel}`}
                className={`mt-1 size-3 rounded-full ${
                  apiState.status === 'connected'
                    ? 'bg-[#5c9b68]'
                    : apiState.status === 'checking'
                      ? 'animate-pulse bg-[#d2a856]'
                      : 'bg-[#c87968]'
                }`}
              />
            </div>

            <div
              aria-live="polite"
              className="mt-6 rounded-xl bg-[#f6f8f5] p-4"
              role="status"
            >
              <p className="text-sm font-semibold text-[#405247]">{apiLabel}</p>
              <p className="mt-1 break-words text-sm leading-6 text-[#78837a]">
                {apiState.status === 'connected'
                  ? 'The backend health check responded successfully.'
                  : apiState.status === 'checking'
                    ? 'Waiting for the local API at /api/health.'
                    : apiState.message}
              </p>
            </div>

            <dl className="mt-6 divide-y divide-[#edf0ec] text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#7f8a81]">Video processing</dt>
                <dd className="font-medium text-[#68756b]">Not connected</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#7f8a81]">Database</dt>
                <dd className="font-medium text-[#68756b]">Next: M1.3</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#7f8a81]">AI detection</dt>
                <dd className="font-medium text-[#68756b]">Not connected</dd>
              </div>
            </dl>
          </section>
        </section>

        <section className="mt-16 border-t border-[#e2e8e0] pt-8">
          <p className="text-sm leading-6 text-[#78837a]">
            Behavioral signals, when implemented, will support human review and will
            not constitute a veterinary diagnosis.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
