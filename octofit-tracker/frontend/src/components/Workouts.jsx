import CollectionPage from './CollectionPage'

const fields = [
  { key: 'title', label: 'Workout' },
  { key: 'focusArea', label: 'Focus' },
  { key: 'difficulty', label: 'Difficulty' },
  { key: 'durationMinutes', label: 'Minutes' },
  { key: 'recommendedFor', label: 'Recommended For' },
  { key: 'exercises', label: 'Exercises' },
]

const endpoint = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
  : 'http://localhost:8000/api/workouts/'

function Workouts() {
  return (
    <CollectionPage
      resource="workouts"
      endpoint={endpoint}
      title="Workouts"
      description="Suggested training plans for strength, endurance, mobility, and recovery."
      fields={fields}
    />
  )
}

export default Workouts
