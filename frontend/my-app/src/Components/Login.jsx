import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const login = () => {
    axios.post("http://localhost:3001/login", {
      username,
      password
    }).then(res => {

      if (res.data.message === "Login Success ✅") {
        alert("Welcome to Our Page 🎉");
        navigate("/"); // go to system
      } else {
        alert("Wrong credentials ❌");
      }

    });
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="bg-white p-6 rounded shadow w-80">

        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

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
          onClick={login}
          className="bg-green-400 text-white w-full p-2"
        >
          Login
        </button>

      </div>

    </div>
  );
}