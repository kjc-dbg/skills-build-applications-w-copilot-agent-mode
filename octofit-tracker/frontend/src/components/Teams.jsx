import { useEffect, useState } from 'react'

function normalizeItems(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

function Teams() {
  const [teams, setTeams] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
  const localEndpoint = 'http://localhost:8000/api/teams/'
  const endpoint = import.meta.env.VITE_CODESPACE_NAME ? codespaceEndpoint : localEndpoint

  useEffect(() => {
    let isMounted = true

    async function loadTeams() {
      try {
        const response = await fetch(endpoint)
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

        const payload = await response.json()
        if (isMounted) {
          setTeams(normalizeItems(payload))
          setStatus('ready')
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Failed to load teams')
          setStatus('error')
        }
      }
    }

    loadTeams()
    return () => {
      isMounted = false
    }
  }, [endpoint])

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h4 mb-3">Teams</h2>
        <p className="text-secondary small mb-3">Source: {endpoint}</p>

        {status === 'loading' && <p className="mb-0">Loading teams...</p>}
        {status === 'error' && <p className="mb-0 text-danger">{error}</p>}

        {status === 'ready' && (
          <div className="table-responsive">
            <table className="table table-striped align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>City</th>
                  <th>Motto</th>
                  <th>Total Points</th>
                  <th>Members</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team) => (
                  <tr key={team._id}>
                    <td>{team.name ?? '-'}</td>
                    <td>{team.city ?? '-'}</td>
                    <td>{team.motto ?? '-'}</td>
                    <td>{team.totalPoints ?? 0}</td>
                    <td>{Array.isArray(team.members) ? team.members.length : 0}</td>
                  </tr>
                ))}
                {teams.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-secondary py-4">
                      No teams found.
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

export default Teams
