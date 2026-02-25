import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  //const counter = 10; // const cant be used as we make to increment in function  

  //what if using let
  //let counter = 10; //Even if you use let and change the value, React will NOT update the UI — only state (useState) can trigger re-renders


  const [counter, setCounter] = useState(10) // useState is a Hook that allows you to have state variables in functional components. 
  // You pass the initial state (10 in this case) to this function and it returns a variable with the current state value (counter) and another function to update this value (setCounter).

  const addValue = () => {
    console.log("Counter Value : ", counter);
    //counter = counter + 1; cant be used as we cant change the value of state variable directly
    if(counter < 20)
    setCounter(counter + 1);
  }

  const subValue = () => {
    console.log("Counter Value : ", counter);
    //counter = counter + 1; cant be used as we cant change the value of state variable directly
    if(counter > 0)
    setCounter(counter - 1);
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
