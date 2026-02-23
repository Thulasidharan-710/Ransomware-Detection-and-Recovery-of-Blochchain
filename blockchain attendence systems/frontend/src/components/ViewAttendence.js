import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../abi";

function ViewAttendance() {
  const [records, setRecords] = useState([]);

  const loadAttendance = async () => {
    try {
      if (!window.ethereum) return;

      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        provider
      );

      const data = await contract.getAttendance();
      setRecords(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  return (
    <div>
      <h2>Attendance Records</h2>

      {records.length === 0 && <p>No Records Found</p>}

      {records.map((record, index) => (
        <div key={index} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <p><strong>Name:</strong> {record.studentName}</p>
          <p><strong>Subject:</strong> {record.subject}</p>
          <p>
            <strong>Time:</strong>{" "}
            {new Date(Number(record.timestamp) * 1000).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ViewAttendance;