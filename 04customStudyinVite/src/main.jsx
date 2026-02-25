import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

//instead of using App component in new file as App.jsx, we can create our own custom component here
function MyApp() {

  return(
    <div>
      <h1>Custom App</h1>
    </div>
  )

}

//lets try to create a react element without using JSX (custom way)
const reactElement = {
    type : 'a',
    props : {
        href : 'https://www.example.com',
        target : '_blank',
    },
    children : 'Click here to visit example.com'
}

//Using normal way without function creation
const anotherElement = (
  <a href="https://google.com" target="_blank">Visit Google</a>
)

//Using React library with variable insertion
const anotherUser = "Hello World"
const reactElement1 = React.createElement(
  'a',
  {
    href: 'https://google.com',
    target: '_blank'
  },
  'Visit Bing',
   anotherUser
)

//Always try to use strict mode for better coding practice
createRoot(document.getElementById('root')).render(
  
    <StrictMode> <MyApp /> </StrictMode>  //<MyApp /> or MyApp(); or MYApp it is basically a function call - can work here

    //<StrictMode> <reactElement /> </StrictMode> //this will not work as reactElement is not a component also think how u call an object by function call
    
    //For without function call if we create custom code by React library then for rendering we use below code using {}
    //<StrictMode> {anotherElement } </StrictMode>

    //<StrictMode> {reactElement1} </StrictMode>
    
    //<StrictMode> <App/> </StrictMode>
    
);