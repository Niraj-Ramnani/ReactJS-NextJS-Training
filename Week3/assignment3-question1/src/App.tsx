import { useState } from "react";

const useCounter = (initialValue: number = 0) => {
  const [count, setCount] = useState(initialValue);

  const updateCount = (change: number) => {
    setCount((previousCount) => previousCount + change);
  };

  const handleIncrement = () => {
    updateCount(1);
  };

  const handleDecrement = () => {
    updateCount(-1);
  };

  const handleReset = () => {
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