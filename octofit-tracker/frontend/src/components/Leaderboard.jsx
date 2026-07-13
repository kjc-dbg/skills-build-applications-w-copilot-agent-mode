import { useEffect, useState } from 'react'

function normalizeItems(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

function Leaderboard() {
  const [entries, setEntries] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`
  const localEndpoint = 'http://localhost:8000/api/leaderboard/'
  const endpoint = import.meta.env.VITE_CODESPACE_NAME ? codespaceEndpoint : localEndpoint

  useEffect(() => {
    let isMounted = true

    async function loadLeaderboard() {
      try {
        const response = await fetch(endpoint)
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

        const payload = await response.json()
        if (isMounted) {
          setEntries(normalizeItems(payload))
          setStatus('ready')
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Failed to load leaderboard')
          setStatus('error')
        }
      }
    }

    loadLeaderboard()
    return () => {
      isMounted = false
    }
  }, [endpoint])

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h4 mb-3">Leaderboard</h2>
        <p className="text-secondary small mb-3">Source: {endpoint}</p>

        {status === 'loading' && <p className="mb-0">Loading leaderboard...</p>}
        {status === 'error' && <p className="mb-0 text-danger">{error}</p>}

        {status === 'ready' && (
          <div className="table-responsive">
            <table className="table table-striped align-middle mb-0">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>User</th>
                  <th>Team</th>
                  <th>Points</th>
                  <th>Period</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry._id}>
                    <td>{entry.rank ?? '-'}</td>
                    <td>{entry.user?.name ?? 'Unknown'}</td>
                    <td>{entry.team?.name ?? 'Unknown'}</td>
                    <td>{entry.points ?? '-'}</td>
                    <td>{entry.period ?? '-'}</td>
                  </tr>
                ))}
                {entries.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-secondary py-4">
                      No leaderboard entries found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default Leaderboard
