# AstraGuard Dashboard

## Overview

AstraGuard Dashboard is the monitoring and analyst interface for the AstraGuard Fraud Detection System.  
It provides real-time visibility into transaction risk scores, fraud alerts, analyst feedback actions, and system metrics.

The dashboard enables fraud analysts to review flagged transactions, mark them as fraud or legitimate, and contribute to the adaptive learning loop of the ML engine.

---

## Purpose

The dashboard serves as:

- A real-time fraud monitoring console  
- A transaction investigation interface  
- A human-in-the-loop feedback system  
- A fraud analytics and reporting platform  

---

## Core Features

### 1. Real-Time Transaction Monitoring
Displays live incoming transactions with:
- Transaction ID
- User ID
- Amount
- Location
- Risk Score
- Final Decision (ALLOW / BLOCK / REVIEW)

---

### 2. High-Risk Alert Panel
Shows transactions that exceed risk thresholds and require analyst action.

---

### 3. Analyst Decision Interface
Analysts can:
- Mark as Fraud
- Mark as Legitimate
- Unblock Transaction (if required)

These actions are sent back to the backend and stored for adaptive model retraining.

---

### 4. Risk Breakdown View
Displays:
- Rule Engine contribution
- ML model probability score
- Velocity score
- Geo-risk score
- Impossible travel detection result

---

### 5. Fraud Analytics
Provides aggregated insights:
- Fraud rate
- False positive rate
- Total blocked transactions
- Analyst override rate

---

## Architecture Integration

The dashboard interacts with:

- Spring Boot Backend APIs
- PostgreSQL for transaction history
- Redis for fast feature retrieval
- Kafka for fraud event streaming
- ML Engine for scoring feedback

---

## Data Flow

1. Transaction processed by backend
2. Risk score generated
3. Fraud event published via Kafka
4. Dashboard consumes and displays alert
5. Analyst takes action
6. Feedback stored in database
7. ML model retrained periodically

---

## Technology Stack

Frontend: React
Backend API: Spring Boot  
Database: PostgreSQL  
Cache: Redis  
Event Streaming: Kafka  
Realtime : Websockets

---

## Security

- Role-based access control
- Secure API authentication
- Analyst action logging
- Audit trail maintenance

---



## Author

Tanishq Kathar
