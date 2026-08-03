import CollectionPage from './CollectionPage'

const fields = [
  { key: 'name', label: 'Team' },
  { key: 'city', label: 'City' },
  { key: 'motto', label: 'Motto' },
  { key: 'memberUsernames', label: 'Members' },
  { key: 'weeklyGoalMinutes', label: 'Weekly Goal' },
]

function Teams() {
  return (
    <CollectionPage
      resource="teams"
      title="Teams"
      description="Training groups working toward shared weekly fitness goals."
      fields={fields}
    />
  )
}

export default Teams
