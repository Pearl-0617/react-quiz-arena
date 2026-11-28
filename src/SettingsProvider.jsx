import { useState } from "react";
import { SettingsContext, SECONDS_PER_QUESTION } from "./SettingsContext";
import useLocalStorage from "./hooks/useLocalStorage";

function SettingsProvider({ children }) {
  const [difficulty, setDifficulty] = useLocalStorage("quiz-difficulty", "normal");

  const secondsPerQuestion = SECONDS_PER_QUESTION[difficulty];

  return (
    <SettingsContext.Provider
      value={{
        difficulty,
        setDifficulty,
        secondsPerQuestion,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export default SettingsProvider;