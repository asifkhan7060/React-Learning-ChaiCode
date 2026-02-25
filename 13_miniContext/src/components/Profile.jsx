import React, {useContext} from 'react'
import UserContext from '../context/UserContext'

function Profile() {

    //Here we are accssing the user from global Context 
    const {user} = useContext(UserContext)
    
    if (!user) return <div>please login</div>

    return <div>Welcome {user.username}</div> 
}

export default Profile