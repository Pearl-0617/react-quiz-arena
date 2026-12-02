
import { useMemo } from 'react'

function Leaderboard({ scores }) {
  const topScores = useMemo(
    () =>
      scores
        .toSorted((a, b) => b.points - a.points)
        .slice(0, 5),
    [scores]
  )

  return (
    <div className="border-t p-6">
      <h2 className="mb-4 text-center text-2xl font-bold">
        🏆 Leaderboard
      </h2>

      {topScores.length === 0 ? (
        <p className="text-center text-gray-500">
          No scores yet. Be the first to play!
        </p>
      ) : (
        <div className="space-y-3">
          {topScores.map((entry, index) => (
            <div
              key={entry.id}
              className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
            >
              <div>
                <span className="font-semibold">
                  {index + 1}. {entry.name}
                </span>

                <p className="mt-1 text-xs capitalize text-gray-500">
                  {entry.difficulty || 'Normal'} Mode
                </p>
              </div>

              <span className="font-bold text-blue-600">
                {entry.points} pts
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Leaderboard
