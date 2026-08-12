import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { increment, decrement } from "../../store/counterSlice";

const useCounter = () => {
  const count = useSelector((state: RootState) => state.counter.count);

  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  return {
    count,
    handleIncrement,
    handleDecrement,
  };
};

export default useCounter;