import CollectionPage from './CollectionPage'

const fields = [
  { key: 'rank', label: 'Rank' },
  { key: 'username', label: 'User' },
  { key: 'teamName', label: 'Team' },
  { key: 'points', label: 'Points' },
  { key: 'totalActiveMinutes', label: 'Active Minutes' },
]

function Leaderboard() {
  return (
    <CollectionPage
      resource="leaderboard"
      title="Leaderboard"
      description="Ranked OctoFit athletes based on activity points and weekly movement."
      fields={fields}
    />
  )
}

export default Leaderboard
