function Leaderboard({ scores }) {
  return (
    <div className="p-6 border-t">
      <h2 className="text-2xl font-bold text-center mb-4">
        🏆 Leaderboard
      </h2>

      {scores.length === 0 ? (
        <p className="text-center text-gray-500">
          No scores yet. Be the first to play!
        </p>
      ) : (
        <div className="space-y-3">
          {scores.map((entry, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
            >
              <div>
                <span className="font-semibold">
                  {index + 1}. {entry.name}
                </span>

                <p className="text-xs text-gray-500 capitalize mt-1">
                  {entry.difficulty || "Normal"} Mode
                </p>
              </div>

              <span className="font-bold text-blue-600">
                {entry.score} pts
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Leaderboard;