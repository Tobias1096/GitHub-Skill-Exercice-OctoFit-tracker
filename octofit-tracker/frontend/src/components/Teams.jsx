import CollectionPage from './CollectionPage'

const fields = [
  { key: 'name', label: 'Team' },
  { key: 'city', label: 'City' },
  { key: 'motto', label: 'Motto' },
  { key: 'memberUsernames', label: 'Members' },
  { key: 'weeklyGoalMinutes', label: 'Weekly Goal' },
]

const endpoint = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
  : 'http://localhost:8000/api/teams/'

function Teams() {
  return (
    <CollectionPage
      resource="teams"
      endpoint={endpoint}
      title="Teams"
      description="Training groups working toward shared weekly fitness goals."
      fields={fields}
    />
  )
}

export default Teams
