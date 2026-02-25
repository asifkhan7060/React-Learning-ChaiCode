import { useState , useCallback, useEffect, useRef} from 'react' 
import './App.css'

function App() {

  //Use States - to manage the state of length, numberAllowed, charAllowed and password
  const [length, setLength] = useState(8)
  const [numberAllowed , setNumberAllowed]= useState(false);
  const [charAllowed , setCharAllowed]= useState(false)
  const [password, setPassword] = useState("")

  //Use Ref - to refer the input element
  const passwordRef = useRef(null)

  //Use Callback - to memoize the password generator function
  //UseCallback(() => {function will only be recreated if any of the dependencies change}, [dependencies])
  const passwordgenerator =  useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(charAllowed)  str += "!@#$%^&*()~`[]{}"

    for(let i=1 ; i< length; i++){
      let char = Math.floor(Math.random() *str.length +1) //creates random index

      pass += str.charAt(char) //accessing character at random index
    }

    setPassword(pass)

  },[length, numberAllowed, charAllowed, setPassword]) //setPassword is a state updater function which is stable and does not change between renders, so it can be safely omitted from the dependency array.

  //Use Callback - to memoize the copy to clipboard function
   const copyPasswordTOClipBoard = useCallback(()=> {
    passwordRef.current?.select();
    // passwordRef.current?.setSelectionRange(0,5); for range selection
    window.navigator.clipboard.writeText(password)

   },[password])

  //Use Effect - to generate password whenever length, charAllowed, numberAllowed or passwordgenerator function changes
  useEffect(()=>{
   passwordgenerator()
  },[length, charAllowed,numberAllowed, passwordgenerator])



  return (
     <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800 flex flex-col ml-96'
      >
        <h1 className='text-white text-center'>Password Generator </h1>
       <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input 
          
          type="text" 
          value={password}
          className='outline-none w-full  py-1 px-3 bg-white my-4 rounded-full '
          placeholder=' password'
          readOnly
          ref={passwordRef} //referring the input element
        />
         
         <button
         onClick={copyPasswordTOClipBoard} //calling the copy to clipboard function on button click
         className='outline-none bg-blue-700 text-white px-3 py-0.5 my-4  rounded-full shrink-0'>copy</button>

       </div>

       <div className='flex text-sm gap-x-2'>
         <div className=' flex items-center gap-x-1'>
          <input
           type="range" 
           min={8}
           max={100}
           value={length}
           className='cursor-pointer'
           onChange={(e)=>{setLength(e.target.value)}} //updating length state on range input change
          />

          <label>Length:{length}</label>
         </div>
          
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox"
            defaultChecked={numberAllowed} //setting defaultChecked to numberAllowed state
            id="numberInput"
            onChange={()=>{
              setNumberAllowed((prev) => !(prev)); //toggling numberAllowed state on checkbox change
            }} />

            <label htmlFor="numberInput">Number</label>

          </div>

          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox"
            defaultChecked={charAllowed} //setting defaultChecked to charAllowed state
            id="characterInput"
            onChange={ () => {
              setCharAllowed((prev) => !(prev));//toggling charAllowed state on checkbox change
            }} />

            <label htmlFor="characterInput">Character</label>

          </div>
        </div> 

      </div>
      
     </>
  )
}

export default App
