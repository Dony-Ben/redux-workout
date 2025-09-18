import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./features/counter";

function App() {
    const count = useSelector((state) => state.Counter.value)
    const dispach = useDispatch()

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Redux Coutner</h1>
            <h2>{count}</h2>
            <button onClick={() => dispach(increment())}>+</button>
            <button onClick={() => dispach(decrement())}>-</button>
            <button onClick={() => dispach(reset())}>Reset</button>
        </div>
    )
}  

export default App;