import { useState } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  function updateValue(newValue) {
    const updatedValue =
      typeof newValue === "function" ? newValue(value) : newValue;

    setValue(updatedValue);
    localStorage.setItem(key, JSON.stringify(updatedValue));
  }

  return [value, updateValue];
}

export default useLocalStorage;