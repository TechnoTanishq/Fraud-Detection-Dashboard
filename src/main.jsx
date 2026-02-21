import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// ✅ Fix for sockjs-client
// window.global = window;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)