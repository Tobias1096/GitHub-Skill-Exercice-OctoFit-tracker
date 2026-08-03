import CollectionPage from './CollectionPage'

const fields = [
  { key: 'username', label: 'User' },
  { key: 'activityType', label: 'Activity' },
  { key: 'durationMinutes', label: 'Minutes' },
  { key: 'distanceMiles', label: 'Miles' },
  { key: 'caloriesBurned', label: 'Calories' },
  { key: 'activityDate', label: 'Date' },
]

const endpoint = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
  : 'http://localhost:8000/api/activities/'

function Activities() {
  return (
    <CollectionPage
      resource="activities"
      endpoint={endpoint}
      title="Activities"
      description="Recent training sessions captured from the OctoFit activity stream."
      fields={fields}
    />
  )
}

export default Activities
