import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register({ setUser }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // TODO: Get API url from environment variable
      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        form,
      );

      setUser(response.data);
      navigate("/");
    } catch (err) {
      setError("Registration failed. Please try again.");
      console.error("Register error:", err);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        <h2 className="text-xl mb-4">Register</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Juan Perez"
          className="border p-2 w-full mb-3"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          name="email"
          id="email"
          placeholder="correo@correo.com"
          className="border p-2 w-full mb-3"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          name="password"
          id="password"
          placeholder="********"
          className="border p-2 w-full mb-3"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="bg-blue-500 text-white p-2 w-full">Register</button>
      </form>
    </div>
  );
}
