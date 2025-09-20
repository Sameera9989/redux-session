

import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const App = () => {
 const counter=  useSelector(store=>store.counter) // to get the data from store

 const dispatch = useDispatch(); // to update the data to store

 const handleIncrement=()=>{

    dispatch({type:"INCREMENT_COUNT", payload:1})

 }
 const handleDecrement= () =>{

  dispatch({type:"DECREMENT_COUNT", payload:1})
 }
  return (
    <>
    <h1>Counter Value:{counter}</h1>
    <button onClick={handleIncrement}>increment</button>
    <button onClick={handleDecrement}>decrement</button>
    </>
  )
}

export default App