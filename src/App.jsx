import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AstraGuardDashboard from "./pages/AstraGuardDashboard";
import LoginPage from "./pages/LoginPage";
import TransactionReviewPage from "./pages/TransactionReviewPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<AstraGuardDashboard />} />
        <Route path="/analyst-review" element={<TransactionReviewPage />} />
      </Routes>
    </Router>
  );
}

export default App;