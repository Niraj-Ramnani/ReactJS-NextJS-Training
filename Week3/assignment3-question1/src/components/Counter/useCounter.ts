import { useState } from "react";

const useCounter = (initialValue: number = 0) => {
  const [count, setCount] = useState(initialValue);

  const updateCount = (change: number): void => {
    setCount((previousCount) => previousCount + change);
  };

  const handleIncrement = (): void => {
    updateCount(1);
  };

  const handleDecrement = (): void => {
    updateCount(-1);
  };

  const handleReset = (): void => {
    setCount(initialValue);
  };

  return {
    count,
    handleIncrement,
    handleDecrement,
    handleReset,
  };
};

export default useCounter;