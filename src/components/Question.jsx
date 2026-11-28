
function Question({ question, onAnswer, selectedAnswer }) {
  return (
    <div className="p-6">
      <div className="mb-4 flex justify-between items-center">
        <span className="text-sm font-semibold text-blue-600">
          {question.topic}
        </span>
        <span className="text-sm text-gray-500">
          Question #{question.id}
        </span>
      </div>

      <h2 className="text-xl font-bold mb-6">
        {question.question}
      </h2>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = question.answer === index;

          let buttonStyle =
            "border-gray-300 hover:border-blue-500 hover:bg-blue-50";

          if (selectedAnswer !== null && isCorrect) {
            buttonStyle = "border-green-500 bg-green-100 text-green-800";
          } else if (isSelected && !isCorrect) {
            buttonStyle = "border-red-500 bg-red-100 text-red-800";
          }

          return (
            <button
              key={index}
              onClick={() => onAnswer(index)}
              disabled={selectedAnswer !== null}
              className={`w-full text-left p-4 border-2 rounded-lg transition ${buttonStyle} ${
                selectedAnswer !== null ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <span className="font-semibold mr-3">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {selectedAnswer !== null && (
        <p className="mt-5 text-center font-semibold">
          {selectedAnswer === question.answer
            ? "Correct! +10 points"
            : "Incorrect answer"}
        </p>
      )}
    </div>
  );
}

export default Question;
