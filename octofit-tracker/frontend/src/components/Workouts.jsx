import { useEffect, useState } from 'react'

function normalizeItems(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

function Workouts() {
  const [workouts, setWorkouts] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
  const localEndpoint = 'http://localhost:8000/api/workouts/'
  const endpoint = import.meta.env.VITE_CODESPACE_NAME ? codespaceEndpoint : localEndpoint

  useEffect(() => {
    let isMounted = true

    async function loadWorkouts() {
      try {
        const response = await fetch(endpoint)
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

        const payload = await response.json()
        if (isMounted) {
          setWorkouts(normalizeItems(payload))
          setStatus('ready')
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Failed to load workouts')
          setStatus('error')
        }
      }
    }

    loadWorkouts()
    return () => {
      isMounted = false
    }
  }, [endpoint])

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h4 mb-3">Workouts</h2>
        <p className="text-secondary small mb-3">Source: {endpoint}</p>

        {status === 'loading' && <p className="mb-0">Loading workouts...</p>}
        {status === 'error' && <p className="mb-0 text-danger">{error}</p>}

        {status === 'ready' && (
          <div className="table-responsive">
            <table className="table table-striped align-middle mb-0">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Duration (min)</th>
                  <th>Calories</th>
                </tr>
              </thead>
              <tbody>
                {workouts.map((workout) => (
                  <tr key={workout._id}>
                    <td>{workout.title ?? '-'}</td>
                    <td>{workout.category ?? '-'}</td>
                    <td>{workout.difficulty ?? '-'}</td>
                    <td>{workout.durationMinutes ?? '-'}</td>
                    <td>{workout.caloriesBurnEstimate ?? '-'}</td>
                  </tr>
                ))}
                {workouts.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-secondary py-4">
                      No workouts found.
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

export default Workouts
