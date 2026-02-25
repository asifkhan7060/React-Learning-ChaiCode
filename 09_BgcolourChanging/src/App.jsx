import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("purple"); // default background set to black

  return (
    <>
      <div
      className={`w-300 h-screen duration-300 flex justify-center items-end`}
      style={{backgroundColor: color}}
    >
      <div className="flex gap-4 mb-8">
        <button
          className="px-6 py-2 bg-red-600 text-white font-semibold rounded-full shadow-md"
          onClick={() => setColor("red")} //can pass without function but better to use func becuz onclick expects a function
          style={{"backgroundColor": "red"}}
        >
          Red
        </button>

        <button
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded-full shadow-md"
          onClick={() => setColor("green")}
          style={{"backgroundColor": "green"}}
        >
          Green
        </button>

        <button
          className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-full shadow-md"
          onClick={() => setColor("blue")}
          style={{"backgroundColor": "blue"}}
        >
          Blue
        </button>
      </div>
    </div>
  
    </>
  );
}

export default App
