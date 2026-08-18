
import { useState } from "react";

function Counter(){

    const[count,setCount]= useState(0);

    const increaseCount=()=>{
        setCount(count+1);
    }
    const decreaseCount=()=>{
        setCount(count-1);
    }
    const plus5=()=>{
        setCount(count+5);
    }
    return<>
    <h1>{count}</h1>
    <button onClick={increaseCount}>Increment</button><br />
    <button onClick={decreaseCount}>Decrement</button><br />
    <button onClick={plus5}>+5</button><br />
    </>
}

export default Counter;