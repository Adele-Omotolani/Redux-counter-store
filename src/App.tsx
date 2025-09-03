

import { CounterStore, type RootState } from "../src/Store/Store";
import { useDispatch, useSelector } from "react-redux";
import {
  increement,
  decreement,
  increaseByAmount,
} from "../src/Slice/CounterSlice";


function App() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<typeof CounterStore.dispatch>();

  return (
    <>
      <div className="w-full h-screen flex flex-col gap-10 bg-blue-900 text-white items-center justify-center">
        <h1 className="text-3xl font-bold">Redux + React</h1>
        <div className=" flex flex-col gap-4 items-center justify-center">
          <h2 className="text-2xl font-medium">{count}</h2>
          <div className="gap-6 flex">
            <button
              className="text-2xl font-medium py-3 px-5 bg-black rounded-2xl cursor-pointer"
              onClick={() => dispatch(increement())}
            >
              +
            </button>
            <button
              className="text-2xl font-medium py-3 px-5 bg-black rounded-2xl cursor-pointer"
              onClick={() => dispatch(decreement())}
            >
              -
            </button>
            <button
              className="text-2xl font-medium py-3 px-5 bg-black rounded-2xl cursor-pointer"
              onClick={() => dispatch(increaseByAmount(5))}
            >
              +5
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
