import { useEffect, useState } from 'react'

function normalizeItems(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

function Users() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`
  const localEndpoint = 'http://localhost:8000/api/users/'
  const endpoint = import.meta.env.VITE_CODESPACE_NAME ? codespaceEndpoint : localEndpoint

  useEffect(() => {
    let isMounted = true

    async function loadUsers() {
      try {
        const response = await fetch(endpoint)
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

        const payload = await response.json()
        if (isMounted) {
          setUsers(normalizeItems(payload))
          setStatus('ready')
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Failed to load users')
          setStatus('error')
        }
      }
    }

    loadUsers()
    return () => {
      isMounted = false
    }
  }, [endpoint])

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h4 mb-3">Users</h2>
        <p className="text-secondary small mb-3">Source: {endpoint}</p>

        {status === 'loading' && <p className="mb-0">Loading users...</p>}
        {status === 'error' && <p className="mb-0 text-danger">{error}</p>}

        {status === 'ready' && (
          <div className="table-responsive">
            <table className="table table-striped align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Fitness Level</th>
                  <th>Goals</th>
                  <th>Team</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name ?? '-'}</td>
                    <td>{user.email ?? '-'}</td>
                    <td>{user.fitnessLevel ?? '-'}</td>
                    <td>{Array.isArray(user.goals) ? user.goals.join(', ') : '-'}</td>
                    <td>{user.team?.name ?? 'Unassigned'}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-secondary py-4">
                      No users found.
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

export default Users
