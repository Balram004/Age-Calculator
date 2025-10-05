import "./Counter.css";
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    const handleIncreament = () => {
        setCount(count + 1);
    };

    const handleDecreament = () => {
        setCount(count - 1);
    };

    return (
        <div className="counter">
            <h1>Counter</h1>
            <h2>{count}</h2>
            <button onClick={handleIncreament}>+</button>
            <button onClick={handleDecreament}>-</button>
        </div>
    );
}

export default Counter;