import { useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({children}) => { 
    
    const [user, setUser] = useState(null) // global state to hold user data

    //This is how we wrap our entire app with the context provider so that all the components inside it can have access to the user data and setUser function.
    return(
        <UserContext.Provider value={{user, setUser}}> // we pass the user and setUser function as value to the provider so that any component consuming this context can access and modify the user data.
        {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider