"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {

  const router = useRouter();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center h-[100vh] bg-gray-50">
        <img src="/NabtaX_Logo.png" alt="Logo" className="w-24 h-24 mb-6" />
        <form onSubmit={handleSubmit} className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md w-80">
          <h2 className="text-xl font-bold mb-4 text-center text-green-800">Sign Up</h2>
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full mb-3 p-2 border-[0.5px] border-green-800 outline-green-800 rounded text-black"
          />
          <input
            name="username"
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full mb-3 p-2 border-[0.5px] border-green-800 outline-green-800 rounded text-black"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-3 p-2 border-[0.5px] border-green-800 outline-green-800 rounded text-black"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full mb-3 p-2 border-[0.5px] border-green-800 outline-green-800 rounded text-black"
          />
          <button className="w-full bg-green-800 text-white py-2 rounded font-bold hover:bg-green-900">Sign Up</button>
          <Link href="/login" className="w-fit text-sm text-blue-400 hover:text-blue-500 pt-[15px] font-semibold">Login</Link>
        </form>
      </div>
    </>
  );
}
