"use client";

import { useState } from "react";
import { Wallet, Eye, EyeOff } from "lucide-react";

export default function BluePay() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [message, setMessage] = useState("");

function login(e: React.FormEvent) {
e.preventDefault();
setMessage("Login is not connected to authentication yet.");
}

return (
<main className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
<div className="w-full max-w-sm bg-white rounded-3xl shadow-xl overflow-hidden">
<div className="bg-blue-700 text-white text-center px-6 py-12">
<div className="flex justify-center mb-4">
<Wallet size={45} />
</div>
<h1 className="text-3xl font-bold">BLUE PAY</h1>
<p className="text-blue-100 mt-2">Welcome back</p>
</div>

    <form onSubmit={login} className="p-7">
      <h2 className="text-2xl font-bold mb-2">Login</h2>
      <p className="text-slate-500 text-sm mb-7">
        Enter your details to continue.
      </p>

      <label className="text-sm font-semibold">Email Address</label>
      <input
        type="email"
        required
        placeholder="Enter your email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full border rounded-xl p-4 mt-2 mb-5 outline-blue-600"
      />

      <label className="text-sm font-semibold">Password</label>
      <div className="relative mt-2 mb-6">
        <input
          type={showPassword ? "text" : "password"}
          required
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border rounded-xl p-4 pr-12 outline-blue-600"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-4 text-slate-500"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-700 text-white font-bold p-4 rounded-xl"
      >
        LOGIN
      </button>

      {message && (
        <p className="text-center text-sm text-red-600 mt-4">
          {message}
        </p>
      )}
    </form>

    <p className="text-center text-xs text-slate-400 pb-6">
      © 2026 Blue Pay. All rights reserved.
    </p>
  </div>
</main>

);
}