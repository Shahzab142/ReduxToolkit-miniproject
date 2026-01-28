import React from 'react'
import { useDispatch, useSelector } from "react-redux"
import { increaseby1,increasebyValue, increaseby10, decreaseby1, decreaseby10 } from "../App/counterSlice"

const Counter = () => {
  const count = useSelector((state) => state.counter.value)
  const dispatch=useDispatch()

  return (
    <div>
      <h1>Counter Value={count}</h1>
      <div className="flex gap-4 px-5 py-5 m-5 p-5">
        <button className="bg-amber-400 cursor-pointer active:scale-95 hover:scale-105 transition-transform h-12 w-32 rounded" onClick={()=>{dispatch(increaseby1())}}>Increaseby1</button>
        <button className="bg-blue-700 cursor-pointer active:scale-95 hover:scale-105 transition-transform h-12 w-32 rounded text-white" onClick={()=>{dispatch(increaseby10())}}>Increaseby10</button>
        <button className="bg-red-700 cursor-pointer active:scale-95 hover:scale-105 transition-transform h-12 w-32 rounded text-white" onClick={()=>{dispatch(decreaseby1())}}>decreaseby1</button>
        <button className="bg-white cursor-pointer active:scale-95 hover:scale-105 transition-transform h-12 w-32 rounded text-black border" onClick={()=>{dispatch(decreaseby10())}}>decreaseby10</button>
        <button className="bg-green-900 cursor-pointer active:scale-95 hover:scale-105 transition-transform h-12 w-32 rounded text-white border " onClick={()=>{dispatch(increasebyValue(100))}}>IncreasebyValue</button>
      </div>
    </div>
  )
}

export default Counter