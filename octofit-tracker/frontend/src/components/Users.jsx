import CollectionPage from './CollectionPage'

const fields = [
  { key: 'displayName', label: 'Name' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
  { key: 'fitnessGoal', label: 'Goal' },
  { key: 'teamName', label: 'Team' },
]

const endpoint = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`
  : 'http://localhost:8000/api/users/'

function Users() {
  return (
    <CollectionPage
      resource="users"
      endpoint={endpoint}
      title="Users"
      description="Athletes registered in OctoFit with their goals and team membership."
      fields={fields}
    />
  )
}

export default Users
