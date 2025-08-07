import { useContext } from "react";
import React  from "react";
import Usercontext from "../Usercontext";
function Profile() {
    const {user}=useContext(Usercontext)
    if(!user)return <div>Please login</div>
    return <div>welcome {user.username}</div>
    
}
export default Profile;