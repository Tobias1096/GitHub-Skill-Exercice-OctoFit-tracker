import CollectionPage from './CollectionPage'

const fields = [
  { key: 'username', label: 'User' },
  { key: 'activityType', label: 'Activity' },
  { key: 'durationMinutes', label: 'Minutes' },
  { key: 'distanceMiles', label: 'Miles' },
  { key: 'caloriesBurned', label: 'Calories' },
  { key: 'activityDate', label: 'Date' },
]

function Activities() {
  return (
    <CollectionPage
      resource="activities"
      title="Activities"
      description="Recent training sessions captured from the OctoFit activity stream."
      fields={fields}
    />
  )
}

export default Activities
