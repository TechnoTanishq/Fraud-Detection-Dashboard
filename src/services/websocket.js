import { Client } from "@stomp/stompjs";

let stompClient = null;

export const connectWebSocket = (onMessageReceived) => {

  stompClient = new Client({
    brokerURL: "ws://localhost:8083/ws-fraud-monitor",
    reconnectDelay: 5000,
    debug: (str) => {
      console.log("WS Debug:", str);
    }
  });

  stompClient.onConnect = () => {
    console.log("✅ Connected to Fraud WebSocket");

    stompClient.subscribe("/topic/fraud-events", (message) => {
      const event = JSON.parse(message.body);
      onMessageReceived(event);
    });
  };

  stompClient.activate();
};

export const disconnectWebSocket = () => {
  if (stompClient) {
    stompClient.deactivate();
  }
};