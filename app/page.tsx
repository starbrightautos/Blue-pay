"use client";

import { useState } from "react";
import {
Wallet,
ArrowDownToLine,
ArrowUpFromLine,
History,
User,
Home,
CreditCard,
ShieldCheck,
Bell,
Menu,
X,
} from "lucide-react";

export default function HomePage() {
const [page, setPage] = useState("Dashboard");
const [menuOpen, setMenuOpen] = useState(false);

const balance = 200000;

const navigation = [
{ name: "Dashboard", icon: Home },
{ name: "Buy BPC", icon: CreditCard },
{ name: "Withdraw", icon: ArrowUpFromLine },
{ name: "Transactions", icon: History },
{ name: "Profile", icon: User },
];

return (
<main className="min-h-screen bg-slate-50 text-slate-800">
<header className="bg-blue-800 text-white px-5 py-5 flex justify-between items-center">
<div>
<h1 className="text-2xl font-bold">BLUE PAY</h1>
<p className="text-blue-200 text-xs">Your trusted finance platform</p>
</div>
<button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
{menuOpen ? <X /> : <Menu />}
</button>
</header>

  <nav className={`${menuOpen ? "block" : "hidden"} bg-white p-4 shadow`}>
    {navigation.map((item) => (
      <button
        key={item.name}
        onClick={() => {
          setPage(item.name);
          setMenuOpen(false);
        }}
        className="flex items-center gap-3 w-full p-3 text-left hover:bg-blue-50 rounded-lg"
      >
        <item.icon size={19} />
        {item.name}
      </button>
    ))}
  </nav>

  <section className="max-w-3xl mx-auto p-5">
    {page === "Dashboard" && (
      <>
        <h2 className="text-xl font-bold mb-4">Welcome to Blue Pay</h2>

        <div className="bg-gradient-to-r from-blue-800 to-blue-500 text-white rounded-2xl p-6 shadow-lg">
          <p className="text-blue-100">Available Balance</p>
          <h2 className="text-3xl font-bold mt-3">
            ₦{balance.toLocaleString("en-NG")}.00
          </h2>
          <p className="text-sm mt-3 text-blue-100">Blue Pay Wallet</p>
        </div>

        <h3 className="font-bold mt-7 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          {navigation.slice(1).map((item) => (
            <button
              key={item.name}
              onClick={() => setPage(item.name)}
              className="bg-white p-5 rounded-xl shadow-sm flex flex-col gap-3 items-start hover:bg-blue-50"
            >
              <item.icon className="text-blue-700" size={25} />
              <span className="font-semibold">{item.name}</span>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl p-5 mt-6 shadow-sm">
          <h3 className="font-bold">Welcome to Blue Pay</h3>
          <p className="text-sm text-slate-500 mt-2">
            Manage your wallet, BPC purchases and withdrawal requests in one place.
          </p>
        </div>
      </>
    )}

    {page === "Buy BPC" && (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold">Buy BPC</h2>
        <p className="text-slate-500 mt-2">
          Follow the official payment instructions to purchase BPC.
        </p>
        <p className="mt-5 text-sm text-slate-600">
          Payment verification and BPC crediting will be connected in a later step.
        </p>
      </div>
    )}

    {page === "Withdraw" && (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold">Withdrawal Request</h2>
        <p className="text-slate-500 mt-2">
          Withdrawal requests will be enabled after secure account and payment processing are connected.
        </p>
      </div>
    )}

    {page === "Transactions" && (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold">Transaction History</h2>
        <p className="text-slate-500 mt-2">No transactions available yet.</p>
      </div>
    )}

    {page === "Profile" && (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold">My Profile</h2>
        <p className="text-slate-500 mt-2">
          Your account information will appear here after registration.
        </p>
      </div>
    )}
  </section>

  <footer className="text-center text-xs text-slate-400 py-6">
    © 2026 Blue Pay. All rights reserved.
  </footer>
</main>

);
}