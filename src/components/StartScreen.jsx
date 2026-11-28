
function StartScreen({ onStart, questionCount }) {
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
