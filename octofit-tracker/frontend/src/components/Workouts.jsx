import CollectionPage from './CollectionPage'

const fields = [
  { key: 'title', label: 'Workout' },
  { key: 'focusArea', label: 'Focus' },
  { key: 'difficulty', label: 'Difficulty' },
  { key: 'durationMinutes', label: 'Minutes' },
  { key: 'recommendedFor', label: 'Recommended For' },
  { key: 'exercises', label: 'Exercises' },
]

function Workouts() {
  return (
    <CollectionPage
      resource="workouts"
      title="Workouts"
      description="Suggested training plans for strength, endurance, mobility, and recovery."
      fields={fields}
    />
  )
}

export default Workouts
