import CollectionPage from './CollectionPage'

const fields = [
  { key: 'rank', label: 'Rank' },
  { key: 'username', label: 'User' },
  { key: 'teamName', label: 'Team' },
  { key: 'points', label: 'Points' },
  { key: 'totalActiveMinutes', label: 'Active Minutes' },
]

const endpoint = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`
  : 'http://localhost:8000/api/leaderboard/'

function Leaderboard() {
  return (
    <CollectionPage
      resource="leaderboard"
      endpoint={endpoint}
      title="Leaderboard"
      description="Ranked OctoFit athletes based on activity points and weekly movement."
      fields={fields}
    />
  )
}

export default Leaderboard
