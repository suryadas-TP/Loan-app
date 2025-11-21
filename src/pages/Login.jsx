import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const [input, setInput] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/login", input);
    login(res.data.token, res.data.user);
    navigate("/loans");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 shadow rounded w-80">
        <h1 className="text-xl font-bold mb-4">Login</h1>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Username"
          onChange={(e) => setInput({ ...input, username: e.target.value })}
        />

        <input
          className="border p-2 w-full mb-2"
          type="password"
          placeholder="Password"
          onChange={(e) => setInput({ ...input, password: e.target.value })}
        />

        <button className="bg-blue-600 text-white w-full py-2">Login</button>
      </form>
    </div>
  );
}
