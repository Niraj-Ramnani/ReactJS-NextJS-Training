import "./Counter.css";
import useCounter from "./useCounter";

const Counter = () => {
  const {
    count,
    handleIncrement,
    handleDecrement,
    handleReset,
  } = useCounter();

  return (
    <div className="counter-container">
      <h1>Counter App</h1>

      <h2>{count}</h2>

      <div className="button-container">
        <button onClick={handleIncrement}>Increment</button>

        <button onClick={handleDecrement}>Decrement</button>

        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;