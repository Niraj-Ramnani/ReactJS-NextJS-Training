import "./Counter.css";
import useCounter from "./useCounter";

const Counter = () => {
  const { count, handleIncrement, handleDecrement } = useCounter();

  return (
    <div className="counter-container">
      <h1>Counter</h1>

      <p className="counter-value">{count}</p>

      <div className="counter-buttons">
        <button onClick={handleDecrement}>-</button>

        <button onClick={handleIncrement}>+</button>
      </div>
    </div>
  );
};

export default Counter;