import { useState } from "react";
import axios from "axios";

export default function Signup() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const signup = () => {
    axios.post("http://localhost:3001/signup", {
      username,
      password
    }).then(res => {
      alert(res.data);
    });
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="bg-white p-6 rounded shadow w-80">

        <h2 className="text-xl font-bold mb-4 text-center">Signup</h2>

        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
          className="border p-2 w-full mb-3"
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
          className="border p-2 w-full mb-3"
        />

        <button
          onClick={signup}
          className="bg-orange-500 text-black w-full p-2"
        >
          Register
        </button>

      </div>

    </div>
  );
}