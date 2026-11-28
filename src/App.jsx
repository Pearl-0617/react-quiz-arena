import { useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import Header from "./components/Header";
import StartScreen from "./components/StartScreen";
import Question from "./components/Question";
import Timer from "./components/Timer";
import Leaderboard from "./components/Leaderboard";
import SettingsProvider from "./SettingsProvider";
import { SettingsContext } from "./SettingsContext";
import useLocalStorage from "./hooks/useLocalStorage";
import { quizReducer, initialState } from "./quizReducer";

function AppContent() {
  const { difficulty, secondsPerQuestion } = useContext(SettingsContext);

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [scores, setScores] = useLocalStorage("quiz-scores", []);

  const sortedScores = useMemo(() => {
    return [...scores].sort((a, b) => b.score - a.score).slice(0, 5);
  }, [scores]);

  const [game, dispatch] = useReducer(quizReducer, initialState);
  const scoreSaved = useRef(false);

  useEffect(() => {
    fetch("/questions.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load questions");
        }
        return response.json();
      })
      .then((data) => {
        setQuestions(data);
      })
      .catch(() => {
        setError("Unable to load quiz questions.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (game.status === "finished" && !scoreSaved.current) {
      scoreSaved.current = true;

      setScores((prevScores) => [
        ...prevScores,
        {
          name: playerName.trim() || "Anonymous",
          score: game.score,
          difficulty,
        },
      ]);
    }
  }, [game.status, game.score, playerName, difficulty, setScores]);

  function handleAnswer(answerIndex) {
    const current = questions[game.currentQuestion];

    dispatch({
      type: "ANSWER_QUESTION",
      answerIndex,
      isCorrect: answerIndex === current.answer,
    });
  }
function handleNext() {
  if (game.currentQuestion === questions.length - 1) {
    dispatch({ type: "FINISH_QUIZ" });
  } else {
    dispatch({
      type: "NEXT_QUESTION",
      secondsPerQuestion,
    });
  }
}
  function handleStart() {
    scoreSaved.current = false;

    dispatch({
      type: "START_QUIZ",
      totalQuestions: questions.length,
      secondsPerQuestion,
    });
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-2xl mx-auto p-4 mt-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <p className="text-gray-600">Loading questions...</p>
            </div>
          ) : error ? (
            <div className="p-8 text-center text-red-600">
              {error}
            </div>
          ) : game.status === "start" ? (
            <>
              <div className="p-6 pb-0">
                <label className="block font-semibold mb-2">
                  Enter your player name
                </label>

                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <StartScreen
                onStart={handleStart}
                questionCount={questions.length}
              />

              <Leaderboard scores={sortedScores} />
            </>
          ) : game.status === "playing" ? (
            <div>
              <div className="p-4 bg-gray-50 flex justify-between items-center">
                <span className="font-semibold">
                  Question {game.currentQuestion + 1} of {questions.length}
                </span>

                <span className="font-bold text-blue-600">
                  Score: {game.score}
                </span>
              </div>

              <Timer secondsLeft={game.secondsLeft} dispatch={dispatch} />

              <div className="w-full bg-gray-200 h-2">
                <div
                  className="bg-blue-600 h-2 transition-all"
                  style={{
                    width: `${((game.currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <Question
                question={questions[game.currentQuestion]}
                selectedAnswer={game.selectedAnswer}
                onAnswer={handleAnswer}
              />

              {game.selectedAnswer !== null && (
                <div className="p-6 pt-0 text-center">
                  <button
                    onClick={handleNext}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition"
                  >
                    {game.currentQuestion === questions.length - 1
                      ? "Finish Quiz"
                      : "Next Question"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center">
              {game.secondsLeft === 0 && (
                <p className="mb-3 font-semibold text-red-600">
                  ⏱ Time's up!
                </p>
              )}

              <h2 className="text-3xl font-bold mb-4">
                Quiz Completed!
              </h2>

              <p className="text-xl mb-2">
                Your final score:
              </p>

              <p className="text-4xl font-bold text-blue-600 mb-6">
                {game.score} / {questions.length * 10}
              </p>

              <p className="text-gray-600 mb-6">
                You answered {game.score / 10} out of {questions.length} questions correctly.
              </p>

              <button
                onClick={() => dispatch({ type: "RESET_QUIZ" })}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}

export default App;