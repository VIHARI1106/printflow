import { useState } from "react";
import api from "../api/axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async () => {
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login successful!");
      window.location.assign("/");
    } catch (err) {
      alert("Invalid login.");
    }
  };

  return (
    <div className="flex justify-center items-center min-height-screen">
      <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8 mt-10">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-700">Login</h1>

        <input
          className="w-full border p-3 rounded-lg mb-4 focus:ring focus:ring-blue-200"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="w-full border p-3 rounded-lg mb-4 focus:ring focus:ring-blue-200"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={submit}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}
