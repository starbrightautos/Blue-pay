
"use client";

import { useState } from "react";
import { Wallet, ArrowUpFromLine, ArrowLeft, ShieldCheck } from "lucide-react";

export default function BluePay() {
  const [page, setPage] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [bank, setBank] = useState("");
  const [account, setAccount] = useState("");
  const [accountName, setAccountName] = useState("");
  const [amount, setAmount] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const button = "w-full bg-blue-700 text-white p-4 rounded-xl font-bold mt-5";
  const field = "w-full border border-slate-200 rounded-xl p-4 mt-2 mb-4 outline-blue-600";

  function signup(e: React.FormEvent) {
    e.preventDefault();
    setPage("dashboard");
  }

  function bankDetails(e: React.FormEvent) {
    e.preventDefault();
    if (!bank || account.length < 10 || !accountName || Number(amount) <= 0) {
      setMessage("Please enter valid bank details and amount.");
      return;
    }
    setMessage("");
    setPage("bpc");
  }

  function verify(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) {
      setMessage("Please enter your BPC code.");
      return;
    }
    setMessage("Demo only: code verification is not connected. No withdrawal has been made.");
  }

  return (
    <main className="min-h-screen bg-slate-100 flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-white shadow-xl">
        <header className="bg-blue-800 text-white p-6">
          <div className="flex items-center gap-2 text-2xl font-black">
            <Wallet /> BLUE PAY
          </div>
          <p className="text-blue-200 text-sm mt-2">Your wallet, your way.</p>
        </header>

        <div className="p-6">
          {page !== "signup" && (
            <button onClick={() => {
              setMessage("");
              setPage(page === "bpc" ? "withdraw" : "dashboard");
            }} className="flex items-center gap-2 text-blue-700 mb-5">
              <ArrowLeft size={18}/> Back
            </button>
          )}

          {page === "signup" && (
            <>
              <h1 className="text-2xl font-bold">Create Account</h1>
              <p className="text-slate-500 text-sm mt-2 mb-6">Join Blue Pay today.</p>
              <form onSubmit={signup}>
                <label className="font-semibold text-sm">Full name</label>
                <input required className={field} placeholder="Your full name" value={name} onChange={e=>setName(e.target.value)}/>
                <label className="font-semibold text-sm">Email address</label>
                <input required type="email" className={field} placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)}/>
                <label className="font-semibold text-sm">Phone number</label>
                <input required className={field} placeholder="Your phone number" value={phone} onChange={e=>setPhone(e.target.value)}/>
                <label className="font-semibold text-sm">Password</label>
                <input required minLength={8} type="password" className={field} placeholder="Create a password" value={password} onChange={e=>setPassword(e.target.value)}/>
                <button className={button}>SIGN UP</button>
              </form>
            </>
          )}

          {page === "dashboard" && (
            <>
              <p className="text-slate-500">Welcome to Blue Pay,</p>
              <h1 className="text-xl font-bold">{name}</h1>
              <div className="bg-gradient-to-br from-blue-900 to-blue-500 text-white p-6 rounded-2xl mt-6">
                <p className="text-blue-100 text-sm">Available Balance (Demo)</p>
                <h2 className="text-3xl font-bold mt-3">₦200,000.00</h2>
                <p className="text-xs text-blue-100 mt-3">Blue Pay Wallet</p>
              </div>
              <button onClick={()=>setPage("withdraw")} className={button}>
                <span className="flex items-center justify-center gap-2"><ArrowUpFromLine/> WITHDRAW</span>
              </button>
              <div className="bg-blue-50 p-4 rounded-xl mt-5 text-sm text-blue-800">
                Welcome! You can explore the withdrawal process in this demo.
              </div>
            </>
          )}

          {page === "withdraw" && (
            <>
              <h1 className="text-2xl font-bold">Withdrawal Details</h1>
              <p className="text-sm text-slate-500 mt-2 mb-6">Enter the bank account where you want to receive payment.</p>
              <form onSubmit={bankDetails}>
                <label className="font-semibold text-sm">Bank name</label>
                <input required className={field} placeholder="Enter bank name" value={bank} onChange={e=>setBank(e.target.value)}/>
                <label className="font-semibold text-sm">Account number</label>
                <input required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} className={field} placeholder="10-digit account number" value={account} onChange={e=>setAccount(e.target.value)}/>
                <label className="font-semibold text-sm">Account holder name</label>
                <input required className={field} placeholder="Account holder name" value={accountName} onChange={e=>setAccountName(e.target.value)}/>
                <label className="font-semibold text-sm">Amount (₦)</label>
                <input required type="number" min="1" max="200000" className={field} placeholder="Enter amount" value={amount} onChange={e=>setAmount(e.target.value)}/>
                <button className={button}>CONTINUE TO BPC CODE</button>
              </form>
            </>
          )}

          {page === "bpc" && (
            <>
              <div className="text-center py-4">
                <ShieldCheck size={55} className="mx-auto text-blue-700"/>
                <h1 className="text-2xl font-bold mt-4">BPC Code</h1>
                <p className="text-slate-500 text-sm mt-2">Enter your administrator-issued BPC code.</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-sm space-y-2">
                <p><b>Bank:</b> {bank}</p>
                <p><b>Account:</b> {account}</p>
                <p><b>Account name:</b> {accountName}</p>
                <p><b>Requested amount:</b> ₦{Number(amount).toLocaleString("en-NG")}</p>
              </div>
              <form onSubmit={verify}>
                <label className="font-semibold text-sm block mt-6">BPC verification code</label>
                <input required className={field} placeholder="Enter your BPC code" value={code} onChange={e=>setCode(e.target.value)}/>
                <button className={button}>VERIFY CODE</button>
              </form>
            </>
          )}

          {message && (
            <div className="bg-amber-50 text-amber-800 p-4 rounded-xl mt-5 text-sm">
              {message}
            </div>
          )}
        </div>
        <footer className="text-center text-xs text-slate-400 p-6">
          © 2026 Blue Pay
        </footer>
      </div>
    </main>
  );
}
