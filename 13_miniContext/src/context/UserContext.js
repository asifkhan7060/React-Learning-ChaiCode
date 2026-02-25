import React from 'react'

const UserContext = React.createContext()  // Create a context for user data

export default UserContext;

//Now Context is created as a UserContext variable and can be used in other components by importing this file.
//basically it now acts as a wrapper for every element and we can share the data directly without props drilling.