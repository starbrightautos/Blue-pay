
"use client";

import { useState } from "react";
import {
  Wallet, Home, CreditCard, ArrowUpRight, ArrowDownLeft,
  History, User, Bell, Copy, ShieldCheck, ChevronRight,
  Eye, EyeOff, Menu, X, CheckCircle2
} from "lucide-react";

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
  const [showBalance, setShowBalance] = useState(true);
  const [notice, setNotice] = useState("");
  const [menu, setMenu] = useState(false);

  const accountNumber = "6156720876";

  const go = (p: string) => {
    setNotice("");
    setPage(p);
    setMenu(false);
  };

  const notify = (s: string) => setNotice(s);

  const field = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 mt-2 mb-4 outline-blue-600 text-sm";
  const primary = "w-full bg-blue-700 hover:bg-blue-800 text-white rounded-xl py-4 font-bold shadow-lg shadow-blue-100";

  const nav = [
    { label: "Home", icon: Home, page: "home" },
    { label: "Buy BPC", icon: CreditCard, page: "buy" },
    { label: "Withdraw", icon: ArrowUpRight, page: "withdraw" },
    { label: "Profile", icon: User, page: "profile" }
  ];

  function register(e: React.FormEvent) {
    e.preventDefault();
    go("home");
  }

  function submitBank(e: React.FormEvent) {
    e.preventDefault();
    if (account.length !== 10 || Number(amount) <= 0 || Number(amount) > 200000) {
      notify("Check your account number and withdrawal amount.");
      return;
    }
    go("code");
  }

  return (
    <main className="min-h-screen bg-[#f2f5fb] text-slate-800">
      <style jsx global>{`
        * { box-sizing:border-box }
        body { margin:0; font-family:Arial,sans-serif }
        button { cursor:pointer }
      `}</style>

      {notice && (
        <div className="fixed z-50 top-4 left-4 right-4 max-w-md mx-auto bg-slate-900 text-white p-4 rounded-xl shadow-xl text-sm">
          {notice}
        </div>
      )}

      {page === "signup" ? (
        <div className="max-w-md mx-auto min-h-screen bg-white">
          <div className="bg-gradient-to-br from-blue-950 via-blue-800 to-blue-500 px-7 pt-14 pb-12 rounded-b-[35px] text-white">
            <Wallet size={42}/>
            <h1 className="text-3xl font-black mt-5">BLUE PAY</h1>
            <h2 className="text-2xl font-bold mt-8">Create your account</h2>
            <p className="text-blue-100 text-sm mt-2">Welcome to a smarter wallet experience.</p>
          </div>
          <form onSubmit={register} className="p-6">
            <label className="text-sm font-semibold">Full name</label>
            <input required className={field} placeholder="Enter your full name" value={name} onChange={e=>setName(e.target.value)}/>
            <label className="text-sm font-semibold">Email address</label>
            <input required type="email" className={field} placeholder="Enter email address" value={email} onChange={e=>setEmail(e.target.value)}/>
            <label className="text-sm font-semibold">Phone number</label>
            <input required className={field} placeholder="Enter phone number" value={phone} onChange={e=>setPhone(e.target.value)}/>
            <label className="text-sm font-semibold">Password</label>
            <input required minLength={8} type="password" className={field} placeholder="Create password" value={password} onChange={e=>setPassword(e.target.value)}/>
            <button className={primary}>CREATE ACCOUNT</button>
            <p className="text-xs text-center text-slate-400 mt-5">Blue Pay demo registration</p>
          </form>
        </div>
      ) : (
        <div className="max-w-md mx-auto min-h-screen bg-[#f5f7fc] pb-24">

          <header className="bg-gradient-to-r from-blue-950 to-blue-600 text-white px-5 pt-6 pb-8 rounded-b-[30px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white/15 p-2 rounded-xl"><Wallet/></div>
                <div>
                  <h1 className="font-black text-xl tracking-wide">BLUE PAY</h1>
                  <p className="text-blue-200 text-xs">Your digital wallet</p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <button onClick={()=>notify("No new notifications.")}><Bell/></button>
                <button onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
              </div>
            </div>
            {menu && <div className="bg-white text-blue-900 rounded-xl p-3 mt-4 space-y-2">
              {nav.map(n=><button key={n.page} onClick={()=>go(n.page)} className="block w-full text-left p-2">{n.label}</button>)}
            </div>}
            <p className="text-blue-100 text-sm mt-7">Good day, {name.split(" ")[0] || "User"}</p>
            <p className="text-xs text-blue-200 mt-1">Welcome to your Blue Pay wallet</p>
          </header>

          <section className="px-5 -mt-1">

            {page === "home" && <>
              <div className="bg-gradient-to-br from-blue-700 to-blue-500 text-white rounded-2xl p-5 shadow-xl shadow-blue-200 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-blue-100 text-sm">Available Balance</span>
                  <button onClick={()=>setShowBalance(!showBalance)}>
                    {showBalance?<Eye size={19}/>:<EyeOff size={19}/>}
                  </button>
                </div>
                <h2 className="text-3xl font-black mt-3">
                  {showBalance?"₦200,000.00":"••••••••"}
                </h2>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-xs text-blue-100">Blue Pay Wallet</span>
                  <Wallet size={28}/>
                </div>
                <p className="text-[10px] text-blue-100 mt-2">Illustrative demo balance</p>
              </div>

              <h3 className="font-bold text-lg mt-7 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-4 gap-2">
                {[
                  {label:"Buy BPC",icon:CreditCard,action:"buy"},
                  {label:"Withdraw",icon:ArrowUpRight,action:"withdraw"},
                  {label:"History",icon:History,action:"history"},
                  {label:"Profile",icon:User,action:"profile"}
                ].map(item=>(
                  <button key={item.action} onClick={()=>go(item.action)} className="bg-white rounded-2xl p-3 flex flex-col items-center gap-2 shadow-sm text-blue-700">
                    <div className="bg-blue-50 p-3 rounded-xl"><item.icon size={22}/></div>
                    <span className="text-[10px] font-bold text-slate-600">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-5 mt-6 shadow-sm">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold">Wallet Services</h3>
                  <span className="text-blue-700 text-xs">Explore</span>
                </div>
                <button onClick={()=>go("buy")} className="w-full flex items-center gap-3 py-4 border-b">
                  <div className="bg-blue-50 text-blue-700 p-3 rounded-xl"><CreditCard/></div>
                  <div className="text-left flex-1"><b className="text-sm">Purchase BPC</b><p className="text-xs text-slate-400">View payment information</p></div>
                  <ChevronRight size={18}/>
                </button>
                <button onClick={()=>go("withdraw")} className="w-full flex items-center gap-3 py-4">
                  <div className="bg-blue-50 text-blue-700 p-3 rounded-xl"><ArrowUpRight/></div>
                  <div className="text-left flex-1"><b className="text-sm">Withdraw funds</b><p className="text-xs text-slate-400">Enter your bank details</p></div>
                  <ChevronRight size={18}/>
                </button>
              </div>
            </>}

            {page === "buy" && <div className="pt-5">
              <h2 className="text-2xl font-bold">Buy BPC</h2>
              <p className="text-sm text-slate-500 mt-2">Use these account details for your BPC payment.</p>
              <div className="bg-gradient-to-br from-blue-900 to-blue-600 rounded-2xl text-white p-5 mt-5">
                <div className="flex justify-between">
                  <Wallet size={28}/>
                  <span className="text-xs bg-white/20 px-3 py-1 rounded-full">PAYMENT ACCOUNT</span>
                </div>
                <p className="text-blue-200 text-xs mt-7">BANK</p>
                <h3 className="text-xl font-bold mt-1">OPay</h3>
                <p className="text-blue-200 text-xs mt-5">ACCOUNT NAME</p>
                <h3 className="font-bold mt-1">SAVIOUR PWANO BEKODI</h3>
                <p className="text-blue-200 text-xs mt-5">ACCOUNT NUMBER</p>
                <div className="flex justify-between items-center mt-1">
                  <h2 className="text-2xl font-black tracking-wider">615 672 0876</h2>
                  <button className="bg-white/20 p-3 rounded-xl" onClick={()=>{navigator.clipboard?.writeText(accountNumber);notify("Account number copied.");}}><Copy size={19}/></button>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-5 mt-5 shadow-sm">
                <h3 className="font-bold">Payment instructions</h3>
                <p className="text-sm text-slate-500 mt-3">1. Make payment to the OPay account above.</p>
                <p className="text-sm text-slate-500 mt-2">2. Keep your payment receipt.</p>
                <p className="text-sm text-slate-500 mt-2">3. Submit your payment for administrator verification.</p>
                <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-xl mt-4">Demo only: payments are not automatically detected or verified.</p>
              </div>
            </div>}

            {page === "withdraw" && <div className="pt-5">
              <h2 className="text-2xl font-bold">Withdraw Funds</h2>
              <p className="text-sm text-slate-500 mt-2">Enter your receiving bank details.</p>
              <form className="bg-white rounded-2xl p-5 mt-5 shadow-sm" onSubmit={e=>{e.preventDefault();if(account.length!==10||Number(amount)<=0||Number(amount)>200000){notify("Enter a valid account number and amount.");return;}go("code");}}>
                <label className="text-sm font-semibold">Bank name</label>
                <input required className={field} placeholder="Enter bank name" value={bank} onChange={e=>setBank(e.target.value)}/>
                <label className="text-sm font-semibold">Account number</label>
                <input required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} className={field} placeholder="10-digit account number" value={account} onChange={e=>setAccount(e.target.value)}/>
                <label className="text-sm font-semibold">Account holder name</label>
                <input required className={field} placeholder="Account name" value={accountName} onChange={e=>setAccountName(e.target.value)}/>
                <label className="text-sm font-semibold">Withdrawal amount (₦)</label>
                <input required type="number" min="1" max="200000" className={field} placeholder="Enter amount" value={amount} onChange={e=>setAmount(e.target.value)}/>
                <button className={primary}>CONTINUE</button>
              </form>
            </div>}

            {page === "code" && <div className="pt-5">
              <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="bg-blue-50 text-blue-700 rounded-full p-4 inline-block"><ShieldCheck size={35}/></div>
                <h2 className="text-2xl font-bold mt-4">BPC Code</h2>
                <p className="text-sm text-slate-500 mt-2">Enter your administrator-issued BPC verification code.</p>
                <div className="text-left bg-slate-50 rounded-xl p-4 mt-5 text-sm space-y-2">
                  <p>Bank: <b>{bank}</b></p>
                  <p>Account: <b>{account}</b></p>
                  <p>Account name: <b>{accountName}</b></p>
                  <p>Amount: <b>₦{Number(amount).toLocaleString("en-NG")}</b></p>
                </div>
                <input className={field} placeholder="Enter BPC code" value={code} onChange={e=>setCode(e.target.value)}/>
                <button className={primary} onClick={()=>notify("Demo only: BPC code verification is not connected. No withdrawal has been made.")}>VERIFY BPC CODE</button>
              </div>
            </div>}

            {page === "history" && <div className="bg-white rounded-2xl p-6 mt-5">
              <History className="text-blue-700"/>
              <h2 className="font-bold text-xl mt-3">Transaction History</h2>
              <p className="text-sm text-slate-500 mt-2">Your verified transactions will appear here.</p>
            </div>}

            {page === "profile" && <div className="bg-white rounded-2xl p-6 mt-5">
              <User className="text-blue-700"/>
              <h2 className="font-bold text-xl mt-3">My Profile</h2>
              <p className="text-sm mt-3">{name}</p>
              <p className="text-sm text-slate-500">{email}</p>
              <p className="text-sm text-slate-500">{phone}</p>
              <button className="text-red-600 text-sm mt-6" onClick={()=>go("signup")}>Log out of demo</button>
            </div>}

          </section>

          <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 grid grid-cols-4 py-3 z-40">
            {nav.map(n=>(
              <button key={n.page} onClick={()=>go(n.page)} className={`flex flex-col items-center gap-1 text-[10px] ${page===n.page?"text-blue-700 font-bold":"text-slate-400"}`}>
                <n.icon size={22}/>{n.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </main>
  );
}
