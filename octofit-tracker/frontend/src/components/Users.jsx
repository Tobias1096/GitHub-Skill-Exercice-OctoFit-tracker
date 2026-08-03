import CollectionPage from './CollectionPage'

const fields = [
  { key: 'displayName', label: 'Name' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
  { key: 'fitnessGoal', label: 'Goal' },
  { key: 'teamName', label: 'Team' },
]

function Users() {
  return (
    <CollectionPage
      resource="users"
      title="Users"
      description="Athletes registered in OctoFit with their goals and team membership."
      fields={fields}
    />
  )
}

export default Users
