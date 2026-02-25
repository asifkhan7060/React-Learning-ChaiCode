import React, {useState, useContext} from 'react'
import UserContext from '../context/UserContext'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    //Since we have setuser and user in the context provider we can access it here using useContext hook
    const {setUser} = useContext(UserContext) //Here we used setUser to update the user data in the context

    const handleSubmit = (e) => {
        e.preventDefault() // prevent page reload on form submit
        setUser({username, password}) //username and password will be set in the global context state
    }
  return (
    <div>
        <h2>Login</h2>
        <input type='text'
        value={username}
        onChange={(e) => setUsername(e.target.value) }
        placeholder='username'  />

        {" "} 

        <input type='text' 
        value={password}
        onChange={(e) => setPassword(e.target.value) }
        placeholder='password'  />

        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login