import React, { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./abi";

function App() {
  const [account, setAccount] = useState("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);
  }

  async function markAttendance() {
    if (!account) {
      alert("Connect Wallet First");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CONTRACT_ABI,
      signer
    );

    const tx = await contract.markAttendance(name, subject);
    await tx.wait();

    alert("Attendance Marked Successfully");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Blockchain Attendance System</h1>

      <button onClick={connectWallet}>
        {account ? "Connected" : "Connect Wallet"}
      </button>

      <br /><br />

      <input
        placeholder="Student Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Subject"
        onChange={(e) => setSubject(e.target.value)}
      />

      <br /><br />

      <button onClick={markAttendance}>Mark Attendance</button>
    </div>
  );
}

export default App;