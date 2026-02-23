import React, { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../abi";

function MarkAttendance() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");

  const markAttendance = async () => {
    try {
      if (!window.ethereum) {
        alert("Install MetaMask");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );

      const tx = await contract.markAttendance(name, subject);
      await tx.wait();

      alert("Attendance Marked Successfully!");
      setName("");
      setSubject("");
    } catch (error) {
      console.error(error);
      alert("Transaction Failed");
    }
  };

  return (
    <div>
      <h2>Mark Attendance</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <button onClick={markAttendance}>Submit</button>
    </div>
  );
}

export default MarkAttendance;