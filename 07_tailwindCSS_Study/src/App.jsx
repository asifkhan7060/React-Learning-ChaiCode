import './App.css'
import Card from './components/Card.jsx'

function App() {

  //we can directly use design from tailwind website 
  //can also use devuin tailwind css for components : https://www.devui.in/components/card
  //Main advantage of using Tailwind CSS is we can reuse the same component with design easily

      //Note : for img tag close like this ../> & instead class use className in react to avoid error
  
  //can be passed directly to UI
  let newArr = [1,2,3,4,5];
  
  //cant be passed directly to UI
  let myObj = {
    name: 'chaiaurcode',
    age: 22
  }

  //channel and anotherchannel are string props can be directly shown in UI

  return (
    <>
      <h1 className='bg-green-500 text-blue-500 p-4 rounded-xl mb-4 '>TailWind CSS</h1> //Test TailWind CSS
      
      <Card channel='chaiaurcode' someobj={newArr}/>
      <Card anotherchannel='Hahaha' anothersomeobj={myObj} />
       
    </>
  )
}

export default App
