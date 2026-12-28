
"use client";

import { useState } from "react";
import {
  Wallet, MessageCircle, Plus, BarChart3, User,
  Bell, Menu, ArrowUpRight, CreditCard, Phone,
  PlayCircle, HelpCircle, Send, X, CheckCircle,
  History, Copy, ShieldCheck
} from "lucide-react";

export default function BluePay() {
  const [page, setPage] = useState("Wallet");
  const [amount, setAmount] = useState("");
  const [bpc, setBpc] = useState("");
  const [message, setMessage] = useState("");
  const [menu, setMenu] = useState(false);
  const [balance] = useState(0);

  const account = {
    number: "6156720876",
    bank: "OPay",
    name: "SAVIOUR PWANO BEKODI"
  };

  const money = (value: number) =>
    "₦" + value.toLocaleString("en-NG");

  function submitRequest() {
    if (!amount || Number(amount) <= 0) {
      setMessage("Enter a valid amount.");
      return;
    }
    setMessage(
      "Request recorded for review. No money has been transferred."
    );
  }

  function copyAccount() {
    navigator.clipboard.writeText(account.number);
    setMessage("Account number copied!");
  }

  const buttonStyle = {
    background: "#1717ed",
    color: "white",
    border: "none",
    padding: "15px",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "bold" as const,
    width: "100%",
    cursor: "pointer"
  };

  function changePage(name: string) {
    setPage(name);
    setMessage("");
  }

  return (
    <main className="app">
      <header className="topbar">
        <button onClick={() => setMenu(!menu)}>
          <Menu size={25}/>
        </button>
        <h2>BLUEPAY</h2>
        <button onClick={() => setMessage("No new notifications.")}>
          <Bell size={24}/>
        </button>
      </header>

      {menu && (
        <div className="menu">
          {["Wallet", "Withdraw", "Buy BPC", "Transactions",
            "Data", "Profile", "Help"].map(item => (
            <button key={item} onClick={() => {
              changePage(item);
              setMenu(false);
            }}>{item}</button>
          ))}
        </div>
      )}

      <section className="content">
        {page === "Wallet" && (
          <>
            <div className="greeting">
              <div className="avatar"><User/></div>
              <h3>Welcome to Blue Pay</h3>
            </div>

            <div className="balance">
              <p>Available Balance</p>
              <h1>{money(balance)}</h1>
              <button className="whiteButton"
                onClick={() => changePage("Withdraw")}>
                Withdraw
              </button>
              <div className="target">
                <span>Daily spend target</span>
                <strong>₦200,000</strong>
                <div className="progress"><div/></div>
              </div>
            </div>

            <div className="panel">
              <h3>Quick Actions</h3>
              <div className="actions">
                <button onClick={() => changePage("Social")}>
                  <MessageCircle/><span>Platform</span>
                </button>
                <button onClick={() => changePage("Buy BPC")}>
                  <CreditCard/><span>Buy BPC</span>
                </button>
                <button onClick={() => changePage("Watch")}>
                  <PlayCircle/><span>Watch</span>
                </button>
                <button onClick={() => changePage("Airtime")}>
                  <Phone/><span>Airtime</span>
                </button>
              </div>
            </div>

            <div className="panel">
              <h3>More Services</h3>
              <div className="actions">
                <button onClick={() => changePage("Data")}>
                  <BarChart3/><span>Data</span>
                </button>
                <button onClick={() => changePage("Help")}>
                  <HelpCircle/><span>Help</span>
                </button>
                <button onClick={() => changePage("Social")}>
                  <MessageCircle/><span>Social</span>
                </button>
                <button onClick={() => changePage("Profile")}>
                  <User/><span>Profile</span>
                </button>
              </div>
            </div>

            <div className="panel">
              <h3>Recent Transactions</h3>
              <p className="muted">No transactions yet.</p>
              <button className="link"
                onClick={() => changePage("Transactions")}>
                View All →
              </button>
            </div>
          </>
        )}

        {page === "Buy BPC" && (
          <div className="panel pagePanel">
            <h2>Buy BPC Code</h2>
            <p>Make payment using the account details below.</p>

            <div className="bankBox">
              <h3>Payment Account</h3>
              <p>Account Name</p>
              <strong>{account.name}</strong>
              <p>Account Number</p>
              <strong>{account.number}</strong>
              <p>Bank</p>
              <strong>{account.bank}</strong>
              <button style={buttonStyle}
                onClick={copyAccount}>
                <Copy size={16}/> Copy Account Number
              </button>
            </div>

            <label>Enter payment amount (₦)</label>
            <input type="number" placeholder="Enter amount"
              value={amount}
              onChange={e => setAmount(e.target.value)}/>

            <label>Enter your BPC code</label>
            <input placeholder="BPC CODE"
              value={bpc}
              onChange={e => setBpc(e.target.value)}/>

            <button style={buttonStyle}
              onClick={() => setMessage(
                "Please contact the administrator to verify your payment and BPC code. No payment has been processed."
              )}>
              Submit BPC Details
            </button>
            <p className="muted">
              Payment and BPC verification must be completed by an authorized administrator.
            </p>
          </div>
        )}

        {page === "Withdraw" && (
          <div className="panel pagePanel">
            <h2>Bank Details</h2>
            <p>Available Balance: {money(balance)}</p>

            <label>Account Name</label>
            <input placeholder="Enter account name"/>

            <label>Account Number</label>
            <input placeholder="Enter account number"/>

            <label>Bank</label>
            <select defaultValue="OPay">
              <option>OPay</option>
              <option>Palmpay</option>
              <option>Moniepoint</option>
              <option>Access Bank</option>
              <option>GTBank</option>
              <option>Other</option>
            </select>

            <label>Amount (₦)</label>
            <input type="number" placeholder="Enter amount"
              value={amount}
              onChange={e => setAmount(e.target.value)}/>

            <button style={buttonStyle} onClick={submitRequest}>
              Submit Withdrawal Request
            </button>
          </div>
        )}

        {page === "Transactions" && (
          <div className="panel pagePanel">
            <History size={35}/>
            <h2>Recent Transactions</h2>
            <p className="muted">Your transactions will appear here.</p>
          </div>
        )}

        {page === "Profile" && (
          <div className="panel pagePanel">
            <User size={40}/>
            <h2>My Profile</h2>
            <p>Blue Pay Account</p>
            <p>Account holder: SAVIOUR PWANO BEKODI</p>
            <ShieldCheck size={30}/>
            <p>Account verification</p>
          </div>
        )}

        {!["Wallet", "Buy BPC", "Withdraw",
          "Transactions", "Profile"].includes(page) && (
          <div className="panel pagePanel">
            <h2>{page}</h2>
            <p>This service is coming soon.</p>
            <button style={buttonStyle}
              onClick={() => changePage("Wallet")}>
              Back to Wallet
            </button>
          </div>
        )}

        {message && (
          <div className="notice">
            {message}
            <button onClick={() => setMessage("")}>
              <X size={16}/>
            </button>
          </div>
        )}
      </section>

      <nav className="bottom">
        {[
          {name:"Wallet", icon:Wallet},
          {name:"Social", icon:MessageCircle},
          {name:"Add", icon:Plus},
          {name:"Data", icon:BarChart3},
          {name:"Profile", icon:User}
        ].map(item => {
          const Icon = item.icon;
          return (
            <button key={item.name}
              className={page === item.name ? "active" : ""}
              onClick={() => changePage(
                item.name === "Add" ? "Buy BPC" : item.name
              )}>
              <Icon size={25}/>
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <style jsx global>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          background: #f2f3f7;
          color: #101323;
          font-family: Arial, sans-serif;
        }
        .app { min-height: 100vh; padding-bottom: 90px; }
        .topbar {
          background: #1717ed;
          color: white;
          height: 65px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
          position: sticky;
          top: 0;
          z-index: 5;
        }
        .topbar button {
          color: white;
          background: transparent;
          border: 0;
        }
        .content { padding: 20px 16px; max-width: 650px; margin: auto; }
        .greeting { display: flex; align-items: center; gap: 12px; margin-bottom: 22px; }
        .avatar {
          background: #e7b500;
          color: white;
          border-radius: 50%;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
        }
        .balance {
          background: #1717ed;
          color: white;
          padding: 24px;
          border-radius: 20px;
          margin-bottom: 25px;
        }
        .balance p { margin: 0; }
        .balance h1 { font-size: 38px; margin: 12px 0; }
        .whiteButton {
          background: white;
          color: #1717ed;
          border: 0;
          border-radius: 9px;
          padding: 12px 20px;
          font-weight: bold;
          float: right;
        }
        .target {
          background: #2525bb;
          padding: 15px;
          border-radius: 12px;
          margin-top: 30px;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 12px;
        }
        .progress { grid-column: span 2; background: #6666ff; height: 9px; border-radius: 10px; }
        .progress div { width: 35%; height: 100%; background: white; border-radius: 10px; }
        .panel {
          background: white;
          border-radius: 18px;
          padding: 22px;
          margin-bottom: 22px;
          box-shadow: 0 3px 12px #00000008;
        }
        .actions {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          margin-top: 25px;
        }
        .actions button {
          background: white;
          border: 0;
          display: flex;
          align-items: center;
          flex-direction: column;
          gap: 12px;
          font-size: 12px;
          color: #333;
          padding: 5px 0;
        }
        .actions svg {
          color: #2525dc;
          background: #e9edff;
          border-radius: 50%;
          width: 53px;
          height: 53px;
          padding: 14px;
        }
        .bottom {
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          background: white;
          display: flex;
          justify-content: space-around;
          padding: 10px 5px;
          border-top: 1px solid #eee;
          z-index: 10;
        }
        .bottom button {
          border: 0;
          background: white;
          color: #777;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          padding: 5px;
        }
        .bottom .active { color: #1717ed; }
        .bottom button:nth-child(3) {
          background: #1717ed;
          color: white;
          border-radius: 50%;
          width: 55px;
          height: 55px;
          justify-content: center;
          margin-top: -25px;
        }
        .bottom button:nth-child(3) span { display: none; }
        .pagePanel { margin-top: 15px; }
        .pagePanel label { display: block; margin: 20px 0 8px; font-weight: bold; }
        .pagePanel input, .pagePanel select {
          width: 100%;
          padding: 15px;
          border: 1.5px solid #3269d8;
          border-radius: 9px;
          margin-bottom: 15px;
          font-size: 16px;
          background: white;
        }
        .bankBox {
          background: #f1f4ff;
          padding: 18px;
          border-radius: 12px;
          overflow-wrap: anywhere;
        }
        .bankBox p { color: #666; margin-bottom: 5px; }
        .bankBox strong { display: block; margin-bottom: 15px; }
        .bankBox button { display: flex; justify-content: center; align-items: center; gap: 8px; }
        .notice {
          background: #e4f5e9;
          color: #176c35;
          padding: 15px;
          border-radius: 10px;
          margin: 15px 0;
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }
        .notice button { border: 0; background: transparent; }
        .muted { color: #777; }
        .link { border: 0; background: white; color: #1717ed; font-weight: bold; }
        .menu {
          background: white;
          padding: 12px;
          position: absolute;
          z-index: 20;
          width: 220px;
          box-shadow: 0 5px 20px #0002;
        }
        .menu button {
          display: block;
          width: 100%;
          text-align: left;
          padding: 13px;
          background: white;
          border: 0;
        }
      `}</style>
    </main>
  );
}
