"use client";

import { useState } from "react";
import {
Home, Wallet, History, User, ArrowDownToLine,
ArrowUpFromLine, CreditCard, Bell, Eye, EyeOff,
Copy, Menu, X, ShieldCheck, LogOut, ChevronRight
} from "lucide-react";

export default function BluePay() {
const [screen, setScreen] = useState("signup");
const [balanceVisible, setBalanceVisible] = useState(true);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [password, setPassword] = useState("");
const [amount, setAmount] = useState("");
const [notice, setNotice] = useState("");
const [menu, setMenu] = useState(false);

const paymentAccount = "6156720876";

function message(text: string) {
setNotice(text);
setTimeout(() => setNotice(""), 3500);
}

function register(e: React.FormEvent) {
e.preventDefault();
if (!name || !email || !phone || password.length < 8) {
message("Complete all fields. Password must have at least 8 characters.");
return;
}
message("Demo registration complete. Connect secure authentication before using real accounts.");
setScreen("login");
}

function login(e: React.FormEvent) {
e.preventDefault();
if (!email || !password) {
message("Enter your email and password.");
return;
}
message("Demo login only. Secure authentication is not connected yet.");
}

const nav = [
{ title: "Home", icon: Home },
{ title: "Wallet", icon: Wallet },
{ title: "History", icon: History },
{ title: "Profile", icon: User }
];

function go(item: string) {
setScreen(item.toLowerCase());
setMenu(false);
}

return (
<main className="min-h-screen bg-slate-100 text-slate-800">
<style jsx global>{"* { box-sizing: border-box; } body { margin: 0; font-family: Arial, sans-serif; } button, input { font: inherit; } .blue-gradient { background: linear-gradient(135deg,#073b91,#1677ed); } .panel { background:white; border-radius:20px; padding:20px; box-shadow:0 5px 25px #0f172a0b; } .action { background:#eff6ff; color:#1556ae; border-radius:15px; padding:15px 5px; display:flex; flex-direction:column; align-items:center; gap:9px; font-size:12px; font-weight:700; } .field { width:100%; border:1px solid #dbe3ef; background:#f8fafc; padding:14px; border-radius:12px; outline:none; margin-top:7px; } .primary { width:100%; background:#0754bc; color:white; padding:15px; border-radius:12px; font-weight:700; }"}</style>

  {notice && (
    <div className="fixed top-4 left-4 right-4 z-50 bg-slate-900 text-white rounded-xl p-4 text-sm shadow-xl">
      {notice}
    </div>
  )}

  {(screen === "signup" || screen === "login") ? (
    <div className="max-w-md mx-auto min-h-screen bg-white">
      <div className="blue-gradient text-white px-7 pt-14 pb-12 rounded-b-[35px]">
        <div className="flex items-center gap-2 font-black text-2xl">
          <Wallet size={29}/> BLUE PAY
        </div>
        <h1 className="text-3xl font-bold mt-10">
          {screen === "signup" ? "Create Account" : "Welcome Back"}
        </h1>
        <p className="text-blue-100 mt-2">
          {screen === "signup" ? "Join Blue Pay today." : "Log in to your Blue Pay account."}
        </p>
      </div>

      <form onSubmit={screen === "signup" ? register : login} className="p-7 space-y-4">
        {screen === "signup" && <>
          <label className="block text-sm font-semibold">Full Name
            <input className="field" placeholder="Enter your full name" value={name} onChange={e=>setName(e.target.value)} />
          </label>
          <label className="block text-sm font-semibold">Phone Number
            <input className="field" placeholder="Enter phone number" value={phone} onChange={e=>setPhone(e.target.value)} />
          </label>
        </>}
        <label className="block text-sm font-semibold">Email Address
          <input type="email" className="field" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Password
          <input type="password" className="field" placeholder="At least 8 characters" value={password} onChange={e=>setPassword(e.target.value)} />
        </label>
        <button className="primary mt-3">
          {screen === "signup" ? "CREATE ACCOUNT" : "LOGIN"}
        </button>
        <p className="text-center text-sm text-slate-500 pt-3">
          {screen === "signup" ? "Already have an account?" : "New to Blue Pay?"}
          <button type="button" className="text-blue-700 font-bold ml-2" onClick={()=>setScreen(screen === "signup" ? "login" : "signup")}>
            {screen === "signup" ? "Login" : "Sign Up"}
          </button>
        </p>
        <p className="text-xs text-center text-slate-400">Demo interface — secure account creation will be connected next.</p>
      </form>
    </div>
  ) : (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 pb-24">
      <header className="blue-gradient text-white px-5 pt-7 pb-6 rounded-b-[28px]">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-blue-100 text-xs">WELCOME TO</p>
            <h1 className="text-xl font-black">BLUE PAY</h1>
          </div>
          <div className="flex gap-4">
            <Bell/>
            <button onClick={()=>setMenu(!menu)}><Menu/></button>
          </div>
        </div>
        {menu && <div className="bg-white text-slate-800 rounded-xl p-3 mt-4">
          {nav.map(n=><button key={n.title} onClick={()=>go(n.title)} className="block w-full text-left p-3">{n.title}</button>)}
          <button onClick={()=>setScreen("login")} className="p-3 text-red-600">Log Out</button>
        </div>}
        <p className="text-blue-100 text-sm mt-7">Available Balance</p>
        <div className="flex justify-between items-center mt-1">
          <h2 className="text-3xl font-bold">{balanceVisible ? "₦200,000.00" : "••••••••"}</h2>
          <button onClick={()=>setBalanceVisible(!balanceVisible)}>{balanceVisible ? <Eye/> : <EyeOff/>}</button>
        </div>
        <p className="text-blue-100 text-xs mt-2">Blue Pay Wallet · Demo balance</p>
      </header>

      <section className="px-5 mt-6">
        {screen === "home" && <>
          <h2 className="font-bold text-lg mb-4">Quick Actions</h2>
          <div className="grid grid-cols-4 gap-2">
            {[["Buy BPC",CreditCard],["Withdraw",ArrowUpFromLine],["Deposit",ArrowDownToLine],["History",History]].map(([label,Icon]: any)=>(
              <button key={label} className="action" onClick={()=>go(label)}>
                <Icon size={23}/>{label}
              </button>
            ))}
          </div>
          <div className="panel mt-6">
            <h3 className="font-bold">Welcome to Blue Pay</h3>
            <p className="text-sm text-slate-500 mt-2">Manage your wallet and BPC activity in one place.</p>
          </div>
        </>}

        {screen === "wallet" && <div className="panel">
          <Wallet className="text-blue-700 mb-3"/>
          <h2 className="font-bold text-xl">My Wallet</h2>
          <p className="text-slate-500 mt-2">Available demo balance</p>
          <h2 className="text-3xl font-bold text-blue-800 mt-2">₦200,000.00</h2>
          <p className="text-sm text-slate-500 mt-3">This is a demonstration balance, not withdrawable funds.</p>
        </div>}

        {screen === "buy bpc" && <div className="panel">
          <CreditCard className="text-blue-700 mb-3"/>
          <h2 className="text-xl font-bold">Buy BPC</h2>
          <p className="text-sm text-slate-500 mt-2">Make payment to the account below. BPC is not credited until payment is verified by an authorised administrator.</p>
          <div className="bg-blue-50 rounded-xl p-4 mt-5 space-y-3">
            <p className="text-xs text-slate-500">BANK</p><b>OPay</b>
            <p className="text-xs text-slate-500">ACCOUNT NAME</p><b>SAVIOUR PWANO BEKODI</b>
            <p className="text-xs text-slate-500">ACCOUNT NUMBER</p>
            <div className="flex justify-between items-center"><b>615 672 0876</b><button onClick={()=>{navigator.clipboard?.writeText(paymentAccount);message("Account number copied.");}}><Copy size={18}/></button></div>
          </div>
          <label className="block text-sm font-semibold mt-5">Amount paid (₦)
            <input className="field" type="number" min="1" placeholder="Enter amount" value={amount} onChange={e=>setAmount(e.target.value)}/>
          </label>
          <button className="primary mt-5" onClick={()=>message("Payment submission will be enabled after secure verification is connected.")}>SUBMIT PAYMENT DETAILS</button>
        </div>}

        {screen === "withdraw" && <div className="panel">
          <ArrowUpFromLine className="text-blue-700 mb-3"/>
          <h2 className="text-xl font-bold">Withdraw Funds</h2>
          <p className="text-sm text-slate-500 mt-2">BPC purchase and payment verification are required before withdrawal eligibility can be confirmed.</p>
          <label className="block text-sm font-semibold mt-5">Withdrawal amount (₦)
            <input className="field" type="number" placeholder="Enter amount"/>
          </label>
          <label className="block text-sm font-semibold mt-4">Bank name
            <input className="field" placeholder="Enter bank name"/>
          </label>
          <label className="block text-sm font-semibold mt-4">Account number
            <input className="field" placeholder="Enter account number"/>
          </label>
          <button className="primary mt-5" onClick={()=>message("Withdrawal processing will be enabled after secure wallet and admin systems are connected.")}>REQUEST WITHDRAWAL</button>
        </div>}

        {screen === "history" && <div className="panel">
          <History className="text-blue-700 mb-3"/>
          <h2 className="text-xl font-bold">Transaction History</h2>
          <p className="text-sm text-slate-500 mt-3">Your verified transactions will appear here.</p>
        </div>}

        {screen === "profile" && <div className="panel">
          <User className="text-blue-700 mb-3"/>
          <h2 className="text-xl font-bold">My Profile</h2>
          <p className="text-sm text-slate-500 mt-3">Account information and settings will appear here after secure registration is connected.</p>
          <button onClick={()=>setScreen("login")} className="text-red-600 font-bold mt-5 flex gap-2"><LogOut size={18}/> Log Out</button>
        </div>}
      </section>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 grid grid-cols-4 py-3">
        {nav.map(n=>(
          <button key={n.title} onClick={()=>go(n.title)} className={`flex flex-col items-center gap-1 text-xs ${screen === n.title.toLowerCase() ? "text-blue-700 font-bold" : "text-slate-400"}`}>
            <n.icon size={21}/>{n.title}
          </button>
        ))}
      </nav>
    </div>
  )}
</main>

);
}