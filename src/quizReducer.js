export const SECONDS_PER_QUESTION = 15;

export const initialState = {
  status: "start",
  currentQuestion: 0,
  score: 0,
  selectedAnswer: null,
  secondsLeft: 0,
};

export function quizReducer(state, action) {
  switch (action.type) {
    case "START_QUIZ":
      return {
        ...state,
        status: "playing",
        currentQuestion: 0,
        score: 0,
        selectedAnswer: null,
        secondsLeft: action.totalQuestions * SECONDS_PER_QUESTION,
      };

    case "ANSWER_QUESTION":
      if (state.selectedAnswer !== null) {
        return state;
      }

      return {
        ...state,
        selectedAnswer: action.answerIndex,
        score: action.isCorrect ? state.score + 10 : state.score,
      };

    case "NEXT_QUESTION":
      return {
        ...state,
        currentQuestion: state.currentQuestion + 1,
        selectedAnswer: null,
      };

    case "FINISH_QUIZ":
      return {
        ...state,
        status: "finished",
      };

    case "TICK":
      if (state.secondsLeft <= 1) {
        return {
          ...state,
          secondsLeft: 0,
          status: "finished",
        };
      }

      return {
        ...state,
        secondsLeft: state.secondsLeft - 1,
      };

    case "RESET_QUIZ":
      return initialState;

    default:
      return state;
  }
}