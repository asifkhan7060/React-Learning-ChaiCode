import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(10) // useState is a Hook that allows you to have state variables in functional components. 

  const addValue = () => {
    console.log("Counter Value : ", counter);
    
    setCounter(counter + 1); //if u repeatedly call setCounter like below, only the last call will be considered as React batches state updates for performance reasons.
    setCounter(counter + 1); //So here, the counter will only increment by 1 instead of 5 becuz of batching.
    setCounter(counter + 1);
    setCounter(counter + 1);
    setCounter(counter + 1);
  }

  //if u really want to increment multiple times based on the previous state, u can use the functional update form of setCounter like below

  const subValue = () => {
    console.log("Counter Value : ", counter);
    //if u really want to increment multiple times based on the previous state, u can use the functional update form of setCounter like below
    setCounter(prevCounter => prevCounter - 1); //Here u will decrement by 5 as each call gets the latest state value.
    setCounter(prevCounter => prevCounter - 1);
    setCounter(prevCounter => prevCounter - 1);
    setCounter(prevCounter => prevCounter - 1);
    setCounter(prevCounter => prevCounter - 1);

  }


  return (
    <>
      <h1>Hello Everyone</h1>
      <h2>Counter Value : {counter} </h2>

      <button onClick={addValue}>Add Value : {counter} </button>
      <br />
      <br />
      <button onClick={subValue}>Subtract Value : {counter} </button>
      <p>footer : {counter}</p>
    </>
  )
}

export default App
