import React from "react";
import { useSelector,useDispatch } from "react-redux"; 
import { increment,decrement,reset } from "./CounterSlice";

function App(){
var count = useSelector((state)=>{return state.counter.value})
var dispatch = useDispatch()
  return(
    <div>
     <h1>{count}</h1>
     <button onClick={()=>{dispatch(increment())}}>Increment</button>
     <button onClick={()=>{dispatch(decrement())}}>Decrement</button>
     <button onClick={()=>{dispatch(reset())}}>reset</button>


    </div>
  )
}
export default App