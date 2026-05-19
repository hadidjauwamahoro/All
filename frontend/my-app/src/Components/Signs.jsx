import { useState } from "react";
import axios from "axios";


export default function Signup(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
}


const signup = () =>{
    axios.post("http://localhost:3001/signup", {
        username,
        password
   
   
    }).then(res =>{
        alert(res.data)
    })
}

<div className="flex justify-center items-center h-screen w-80 bg-grey-100">
    <div className="bg-white rounded shadow p-4 mb-4">
        <h2 className="text-center text-xl w-full p-4">Signup</h2>

        <input placeholder="username"
        onChange={e => setUsername(e.target.value)}
        className="boader w-full p-2 mb-3"
        />

         <input placeholder="password"
        onChange={e => setPassword(e.target.value)}
        className="boader w-full p-2 mb-3"
        />

        <button className="bg-amber-400 text-white w-full p-2">Signup</button>


    </div>

</div>