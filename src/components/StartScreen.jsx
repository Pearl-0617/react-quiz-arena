
import { useContext } from "react";
import { SettingsContext, SECONDS_PER_QUESTION } from "../SettingsContext";

function StartScreen({ onStart, questionCount }) {
  const { difficulty, setDifficulty, secondsPerQuestion } = useContext(SettingsContext);

  return (
    <div className="text-center p-8">
      <h2 className="text-3xl font-bold mb-4">
        Ready to Play?
      </h2>

      <p className="text-gray-600 mb-2">
        Test your React knowledge!
      </p>

      <p className="mb-6">
        {questionCount} questions • 10 points per correct answer
      </p>

      <h3 className="font-bold mb-3">Choose Difficulty</h3>

      <div className="flex justify-center gap-3 mb-4">
        {Object.keys(SECONDS_PER_QUESTION).map((level) => (
          <button
            key={level}
            onClick={() => setDifficulty(level)}
            className={`px-4 py-2 rounded-lg font-bold capitalize transition ${
              difficulty === level
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300 text-gray-700"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <p className="text-gray-500 mb-6">
        {secondsPerQuestion} seconds per question
      </p>

      <button
        onClick={onStart}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition"
      >
        Start Quiz
      </button>
    </div>
  );
}

export default StartScreen;
