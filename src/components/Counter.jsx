import { useState } from "react"
function Counter() {
    const [count, setCount] = useState(0)
    return(
        <div className="counter-app">
          <h1>Counter App</h1>
          <p>Count : {count}</p>
          <button className="decrease" onClick={() => setCount(prev => prev-1)}>Decrease</button>
          <button className="reset" onClick={() => setCount(0)}>Reset</button>
          <button className="increase" onClick={() => setCount(prev => prev+1)}>Increase</button>
        </div>
    )
}

export default Counter