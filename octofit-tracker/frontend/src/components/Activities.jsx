import { useEffect, useState } from 'react'

function normalizeItems(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.results)) return payload.results
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

function Activities() {
  const [activities, setActivities] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const codespaceEndpoint = `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
  const localEndpoint = 'http://localhost:8000/api/activities/'
  const endpoint = import.meta.env.VITE_CODESPACE_NAME ? codespaceEndpoint : localEndpoint

  useEffect(() => {
    let isMounted = true

    async function loadActivities() {
      try {
        const response = await fetch(endpoint)
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

        const payload = await response.json()
        if (isMounted) {
          setActivities(normalizeItems(payload))
          setStatus('ready')
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Failed to load activities')
          setStatus('error')
        }
      }
    }

    loadActivities()
    return () => {
      isMounted = false
    }
  }, [endpoint])

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h4 mb-3">Activities</h2>
        <p className="text-secondary small mb-3">Source: {endpoint}</p>

        {status === 'loading' && <p className="mb-0">Loading activities...</p>}
        {status === 'error' && <p className="mb-0 text-danger">{error}</p>}

        {status === 'ready' && (
          <div className="table-responsive">
            <table className="table table-striped align-middle mb-0">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Workout</th>
                  <th>Duration (min)</th>
                  <th>Calories</th>
                  <th>Completed</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity) => (
                  <tr key={activity._id}>
                    <td>{activity.user?.name ?? 'Unknown'}</td>
                    <td>{activity.workout?.title ?? 'Unknown'}</td>
                    <td>{activity.durationMinutes ?? '-'}</td>
                    <td>{activity.caloriesBurned ?? '-'}</td>
                    <td>
                      {activity.completedAt
                        ? new Date(activity.completedAt).toLocaleDateString()
                        : '-'}
                    </td>
                  </tr>
                ))}
                {activities.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-secondary py-4">
                      No activities found.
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

export default Activities
