import React, { useEffect, useState } from "react";
import { connectWebSocket, disconnectWebSocket } from "../services/websocket";

const Dashboard = () => {

  const [events, setEvents] = useState([]);

  useEffect(() => {

    connectWebSocket((event) => {
      console.log("📡 Live Event:", event);

      setEvents((prev) => [event, ...prev]);
    });

    return () => {
      disconnectWebSocket();
    };

  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>🚨 Real-Time Fraud Monitor</h2>

      {events.map((e, index) => (
        <div key={index}
          style={{
            padding: "15px",
            margin: "15px 0",
            borderRadius: "8px",
            backgroundColor:
              e.status === "BLOCKED" ? "#ffdddd" :
              e.status === "FLAGGED" ? "#fff4cc" :
              "#ddffdd"
          }}
        >
          <p><b>Txn ID:</b> {e.transactionId}</p>
          <p><b>Amount:</b> ₹{e.amount}</p>
          <p><b>Status:</b> {e.status}</p>
          <p><b>Risk Score:</b> {e.riskScore}</p>
        </div>
      ))}

    </div>
  );
};

export default Dashboard;