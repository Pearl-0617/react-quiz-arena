
import { useEffect, useRef } from 'react'

function optionClass(i, answer, correct) {
  if (answer === null)
    return 'cursor-pointer border-stone-300 hover:border-[#8B1C2C]'
  if (i === correct) return 'border-teal-600 bg-teal-50'
  if (i === answer) return 'border-red-500 bg-red-50'
  return 'border-stone-200 opacity-50'
}

function Question({
  question,
  answer,
  isLast,
  dispatch,
  lifelineUsed,
  hiddenOptions,
}) {
  const nextRef = useRef(null)

  useEffect(() => {
    if (answer !== null) nextRef.current?.focus()
  }, [answer])

  function useFiftyFifty() {
    const wrongOptions = question.options
      .map((_, i) => i)
      .filter((i) => i !== question.answer)

    for (let i = wrongOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[wrongOptions[i], wrongOptions[j]] = [
        wrongOptions[j],
        wrongOptions[i],
      ]
    }

    dispatch({
      type: 'fiftyFifty',
      hiddenOptions: wrongOptions.slice(0, 2),
    })
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[#8B1C2C]">
        {question.topic}
      </p>
      <h2 className="mb-5 text-xl font-semibold">{question.question}</h2>

     

     

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => {
          if (hiddenOptions.includes(i)) return null

          return (
            <button
              key={option}
              type="button"
              disabled={answer !== null}
              onClick={() => dispatch({ type: 'answer', option: i })}
              className={
                'rounded-lg border-2 px-4 py-3 text-left ' +
                optionClass(i, answer, question.answer)
              }
            >
              {option}
            </button>
          )
        })}
      </div>
      {answer === null && !lifelineUsed && (
        <button
          type="button"
          onClick={useFiftyFifty}
          className="mt-4 cursor-pointer rounded-lg border border-[#8B1C2C] px-4 py-2 font-semibold text-[#8B1C2C] hover:bg-red-50"
        >
          Use 50/50
        </button>
      )}

      {lifelineUsed && (
        <p className="mt-3 text-sm text-stone-500">
          50/50 lifeline used
        </p>
      )}
      {answer !== null && (
        <button
          ref={nextRef}
          type="button"
          onClick={() => dispatch({ type: 'next' })}
          className="mt-5 w-full cursor-pointer rounded-lg bg-[#8B1C2C] py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
          {isLast ? 'Finish' : 'Next'}
        </button>
      )}
    </div>
  )
}

export default Question
