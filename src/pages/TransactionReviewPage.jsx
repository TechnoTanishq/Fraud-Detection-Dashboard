// import { useState, useEffect, useRef, useContext, createContext, useCallback } from "react";


// const approveTransactionsAPI = async (ids, reason, note) => {
//   const res = await fetch("http://localhost:8083/transactions/review/approve", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       transactionIds: ids,
//       reason,
//       note
//     })
//   });

//   if (!res.ok) throw new Error("Approval failed");
// };

// // ─── THEMES ───────────────────────────────────────────────────────────
// const THEMES = {
//   dark: {
//     bg:"#080c14", surface:"#0d1421", card:"#111827", cardHover:"#141e2e",
//     border:"rgba(255,255,255,0.06)", borderStrong:"rgba(255,255,255,0.12)",
//     accent:"#3b82f6", accentGlow:"rgba(59,130,246,0.15)", accentDim:"rgba(59,130,246,0.1)",
//     success:"#10b981", successDim:"rgba(16,185,129,0.1)",
//     warning:"#f59e0b", warningDim:"rgba(245,158,11,0.1)",
//     danger:"#ef4444",  dangerDim:"rgba(239,68,68,0.1)",
//     purple:"#8b5cf6",  purpleDim:"rgba(139,92,246,0.1)",
//     text:"#f1f5f9", textSec:"#94a3b8", textTert:"#475569",
//     navBg:"rgba(8,12,20,0.95)",
//     shadow:"0 1px 3px rgba(0,0,0,0.4)", shadowLg:"0 8px 32px rgba(0,0,0,0.5)", shadowXl:"0 20px 60px rgba(0,0,0,0.7)",
//     gridLine:"rgba(255,255,255,0.02)",
//   },
//   light: {
//     bg:"#f0f4f8", surface:"#e8edf3", card:"#ffffff", cardHover:"#f8fafc",
//     border:"rgba(0,0,0,0.07)", borderStrong:"rgba(0,0,0,0.13)",
//     accent:"#2563eb", accentGlow:"rgba(37,99,235,0.12)", accentDim:"rgba(37,99,235,0.08)",
//     success:"#059669", successDim:"rgba(5,150,105,0.1)",
//     warning:"#d97706", warningDim:"rgba(217,119,6,0.1)",
//     danger:"#dc2626",  dangerDim:"rgba(220,38,38,0.1)",
//     purple:"#7c3aed",  purpleDim:"rgba(124,58,237,0.1)",
//     text:"#0f172a", textSec:"#475569", textTert:"#94a3b8",
//     navBg:"rgba(255,255,255,0.95)",
//     shadow:"0 1px 3px rgba(0,0,0,0.08)", shadowLg:"0 8px 32px rgba(0,0,0,0.12)", shadowXl:"0 20px 60px rgba(0,0,0,0.2)",
//     gridLine:"rgba(0,0,0,0.015)",
//   }
// };

// // ─── CONTEXT ──────────────────────────────────────────────────────────
// const AppCtx = createContext(null);
// const useApp = () => useContext(AppCtx);
// const useTheme = () => { const a = useApp(); return { T: a.T, theme: a.theme, toggleTheme: a.toggleTheme }; };

// // ─── SVG ICON LIB ─────────────────────────────────────────────────────
// const PATHS = {
//   shield:        <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
//   checkCircle:   <><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
//   check:         <><polyline points="20 6 9 17 4 12"/></>,
//   alertTriangle: <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
//   ban:           <><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></>,
//   eye:           <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
//   arrowLeft:     <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
//   filter:        <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
//   search:        <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
//   sun:           <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
//   moon:          <><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></>,
//   target:        <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
//   mapPin:        <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
//   clock:         <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
//   user:          <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
//   logOut:        <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
//   settings:      <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
//   refresh:       <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></>,
//   x:             <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
//   info:          <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
//   send:          <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
//   percent:       <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
//   zap:           <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
//   activity:      <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>,
//   cpu:           <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
//   externalLink:  <><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
//   layers:        <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
//   trendingUp:    <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
//   creditCard:    <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
//   wifi:          <><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></>,
//   users:         <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
//   bell:          <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
//   squareCheck:   <><rect x="3" y="3" width="18" height="18" rx="2"/><polyline points="9 12 11 14 15 10"/></>,
//   minus:         <><line x1="5" y1="12" x2="19" y2="12"/></>,
// };

// const Icon = ({ name, size = 16, color = "currentColor", strokeWidth = 1.5 }) => (
//   <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
//     stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
//     style={{ display: "inline-block", flexShrink: 0 }}>
//     {PATHS[name] || null}
//   </svg>
// );

// // ─── HELPERS ──────────────────────────────────────────────────────────
// const fmtAmt  = v => "₹" + Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// const fmtDate = d => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
// const fmtTs   = d => new Date(d).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
// const randInt = (a, b) => Math.floor(Math.random() * (b - a) + a);

// // ─── MOCK DATA GENERATOR ──────────────────────────────────────────────
// const SENDERS  = ["ACC-00291", "ACC-00847", "ACC-01193", "ACC-02011", "ACC-03478", "ACC-04521", "ACC-05930", "ACC-06712"];
// const LOCS     = ["Mumbai, IN", "Pune, IN", "New York, US", "London, UK", "Nashik, IN", "Frankfurt, DE", "Sydney, AU", "Amsterdam, NL"];
// const RULES    = ["VEL-01", "LOC-03", "AMT-07", "NW-02", "FRQ-04", "GEO-08"];

// function generateMockTransactions(count = 80) {
//   return Array.from({ length: count }, (_, i) => {
//     const status = i % 3 === 0 ? "blocked" : i % 3 === 1 ? "flagged" : "success";
//     const risk = status === "blocked" ? 0.8 + Math.random() * 0.19 : status === "flagged" ? 0.5 + Math.random() * 0.29 : Math.random() * 0.49;
//     const triggeredRules = risk > 0.8
//       ? [RULES[0], RULES[2], RULES[4]]
//       : risk > 0.5
//       ? [RULES[1], RULES[3]]
//       : [];
//     return {
//       id: `TX-${String(i + 1001).padStart(6, "0")}`,
//       sender: SENDERS[i % SENDERS.length],
//       amount: parseFloat((Math.random() * 95000 + 500).toFixed(2)),
//       location: LOCS[i % LOCS.length],
//       risk: parseFloat(risk.toFixed(4)),
//       status,
//       ts: new Date(Date.now() - (count - i) * randInt(30000, 180000)),
//       rules: triggeredRules,
//       network: risk > 0.8 ? "Tor Exit Node" : "Clean",
//       latency: `${randInt(12, 55)}ms`,
//       model: "XGBoost v4.2.1",
//     };
//   });
// }

// // ─── LIVE DOT ─────────────────────────────────────────────────────────
// function LiveDot({ color }) {
//   const { T } = useTheme(); const c = color || T.success;
//   return (
//     <span style={{ position: "relative", display: "inline-flex", width: 8, height: 8 }}>
//       <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: c, opacity: 0.4, animation: "pingDot 1.5s ease-out infinite" }} />
//       <span style={{ position: "relative", borderRadius: "50%", width: 8, height: 8, background: c }} />
//     </span>
//   );
// }

// // ─── STATUS BADGE ─────────────────────────────────────────────────────
// function StatusBadge({ status }) {
//   const { T } = useTheme();
//   const C = {
//     success:  { color: T.success, bg: T.successDim, label: "Approved",  icon: "checkCircle" },
//     flagged:  { color: T.warning, bg: T.warningDim, label: "Flagged",   icon: "alertTriangle" },
//     blocked:  { color: T.danger,  bg: T.dangerDim,  label: "Blocked",   icon: "ban" },
//   };
//   const c = C[status] || C.success;
//   return (
//     <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.02em", background: c.bg, color: c.color, border: `1px solid ${c.color}22` }}>
//       <Icon name={c.icon} size={11} color={c.color} strokeWidth={2.5} />{c.label}
//     </span>
//   );
// }

// // ─── RISK PILL ────────────────────────────────────────────────────────
// function RiskPill({ value, T }) {
//   const c = value >= 0.8 ? T.danger : value >= 0.5 ? T.warning : T.success;
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//       <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, fontWeight: 600, color: c, minWidth: 40 }}>{value?.toFixed(3)}</span>
//       <div style={{ width: 48, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
//         <div style={{ width: `${Math.round(value * 100)}%`, height: "100%", borderRadius: 2, background: c, transition: "width 0.3s" }} />
//       </div>
//     </div>
//   );
// }

// // ─── CUSTOM CHECKBOX ──────────────────────────────────────────────────
// function Checkbox({ checked, indeterminate, onChange, T }) {
//   const ref = useRef(null);
//   useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminate; }, [indeterminate]);
//   return (
//     <div onClick={onChange} style={{
//       width: 18, height: 18, borderRadius: 5, cursor: "pointer",
//       border: `2px solid ${checked || indeterminate ? T.accent : T.borderStrong}`,
//       background: checked ? T.accent : indeterminate ? T.accentDim : "transparent",
//       display: "flex", alignItems: "center", justifyContent: "center",
//       transition: "all 0.15s", flexShrink: 0,
//       boxShadow: checked ? `0 0 8px ${T.accent}44` : "none",
//     }}>
//       {checked && <Icon name="check" size={11} color="#fff" strokeWidth={3} />}
//       {!checked && indeterminate && <Icon name="minus" size={11} color={T.accent} strokeWidth={3} />}
//     </div>
//   );
// }

// // ─── TX DETAIL MODAL ──────────────────────────────────────────────────
// function TxDetailModal({ tx, onClose, onApprove, T }) {
//   if (!tx) return null;
//   const riskColor = tx.risk >= 0.8 ? T.danger : tx.risk >= 0.5 ? T.warning : T.success;
//   const isB = tx.status === "blocked"; const isF = tx.status === "flagged";
//   const canApprove = tx.status !== "success";

//   const rows = [
//     { l: "Transaction ID",  v: tx.id,                icon: "creditCard",  color: T.accent },
//     { l: "Sender",          v: tx.sender,             icon: "send",        color: T.text },
//     { l: "Amount",          v: fmtAmt(tx.amount),     icon: "trendingUp",  color: T.text },
//     { l: "Location",        v: tx.location,           icon: "mapPin",      color: T.text },
//     { l: "Risk Score",      v: tx.risk?.toFixed(4),   icon: "target",      color: riskColor },
//     { l: "Status",          v: tx.status?.toUpperCase(), icon: "checkCircle", color: isB ? T.danger : isF ? T.warning : T.success },
//     { l: "Timestamp",       v: fmtDate(tx.ts),        icon: "clock",       color: T.text },
//     { l: "Fraud Model",     v: tx.model || "XGBoost v4.2.1", icon: "cpu", color: T.textSec },
//     { l: "Decision Latency",v: tx.latency || "—",    icon: "zap",         color: T.textSec },
//     { l: "Rule Triggers",   v: tx.rules?.join(", ") || "None", icon: "info", color: riskColor },
//     { l: "Network Flag",    v: tx.network || "Clean", icon: "wifi",        color: tx.risk > 0.8 ? T.danger : T.success },
//   ];

//   return (
//     <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
//       <div onClick={e => e.stopPropagation()} style={{ background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 16, width: 540, maxWidth: "100%", boxShadow: T.shadowXl, animation: "slideUp 0.2s ease", overflow: "hidden", maxHeight: "90vh", display: "flex", flexDirection: "column" }}>
//         {/* Header */}
//         <div style={{ padding: "20px 24px", borderBottom: `1px solid ${T.border}`, background: `linear-gradient(135deg,${T.accentDim},transparent)`, flexShrink: 0 }}>
//           <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//             <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//               <div style={{ width: 40, height: 40, borderRadius: 10, background: isB ? T.dangerDim : isF ? T.warningDim : T.accentDim, border: `1px solid ${isB ? T.danger : isF ? T.warning : T.accent}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
//                 <Icon name={isB ? "ban" : isF ? "alertTriangle" : "checkCircle"} size={19} color={isB ? T.danger : isF ? T.warning : T.accent} />
//               </div>
//               <div>
//                 <div style={{ fontSize: 16, fontWeight: 700, color: T.text }}>Transaction Details</div>
//                 <div style={{ fontSize: 11, color: T.textSec, fontFamily: "'IBM Plex Mono',monospace", marginTop: 2 }}>{tx.id}</div>
//               </div>
//             </div>
//             <button onClick={onClose} style={{ background: "none", border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
//               <Icon name="x" size={14} color="currentColor" />
//             </button>
//           </div>
//           {/* Risk bar */}
//           <div style={{ marginTop: 16 }}>
//             <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
//               <span style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.06em", textTransform: "uppercase" }}>Risk Score</span>
//               <span style={{ fontSize: 13, fontWeight: 700, color: riskColor, fontFamily: "'IBM Plex Mono',monospace" }}>{tx.risk?.toFixed(4)}</span>
//             </div>
//             <div style={{ height: 6, borderRadius: 3, background: T.border }}>
//               <div style={{ width: `${tx.risk * 100}%`, height: "100%", borderRadius: 3, background: `linear-gradient(90deg,${T.success},${T.warning} 50%,${T.danger})` }} />
//             </div>
//           </div>
//         </div>
//         {/* Rows */}
//         <div style={{ overflowY: "auto", flex: 1, padding: "4px 0" }}>
//           {rows.map(({ l, v, icon, color }) => (
//             <div key={l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 24px", borderBottom: `1px solid ${T.border}` }}>
//               <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//                 <Icon name={icon} size={13} color={T.textTert} />
//                 <span style={{ fontSize: 13, color: T.textSec }}>{l}</span>
//               </div>
//               <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, fontWeight: 600, color, textAlign: "right", maxWidth: 240, wordBreak: "break-all" }}>{v}</span>
//             </div>
//           ))}
//         </div>
//         {/* Footer */}
//         <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 10, flexShrink: 0 }}>
//           {canApprove && (
//             <button onClick={() => { onApprove([tx.id]); onClose(); }}
//               style={{ flex: 1, padding: "9px 0", borderRadius: 8, fontSize: 13, fontWeight: 600, background: T.successDim, color: T.success, border: `1px solid ${T.success}33`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.15s" }}
//               onMouseEnter={e => { e.currentTarget.style.background = T.success; e.currentTarget.style.color = "#fff"; }}
//               onMouseLeave={e => { e.currentTarget.style.background = T.successDim; e.currentTarget.style.color = T.success; }}>
//               <Icon name="checkCircle" size={14} color="currentColor" /> Approve Transaction
//             </button>
//           )}
//           <button onClick={onClose} style={{ padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "none", color: T.textSec, border: `1px solid ${T.border}`, cursor: "pointer" }}>Close</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── BULK APPROVE CONFIRM MODAL ───────────────────────────────────────
// function BulkApproveModal({ count, ids, onConfirm, onCancel, T }) {
//   const [reason, setReason] = useState("");
//   const [note, setNote] = useState("");
//   const options = ["Manual verification complete", "False positive — confirmed clean", "Whitelisted entity", "Compliance override", "Other"];

//   return (
//     <div onClick={onCancel} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
//       <div onClick={e => e.stopPropagation()} style={{ background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 18, width: 480, maxWidth: "100%", boxShadow: T.shadowXl, animation: "slideUp 0.2s ease", overflow: "hidden" }}>
//         {/* Header */}
//         <div style={{ padding: "22px 26px 18px", borderBottom: `1px solid ${T.border}`, background: `linear-gradient(135deg,${T.successDim},transparent)` }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
//             <div style={{ width: 48, height: 48, borderRadius: 13, background: T.successDim, border: `1px solid ${T.success}33`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 20px ${T.success}22` }}>
//               <Icon name="checkCircle" size={22} color={T.success} />
//             </div>
//             <div>
//               <div style={{ fontSize: 17, fontWeight: 700, color: T.text }}>Approve Transactions</div>
//               <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>
//                 You are approving <span style={{ color: T.success, fontWeight: 700 }}>{count} transaction{count !== 1 ? "s" : ""}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Body */}
//         <div style={{ padding: "20px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
//           {/* IDs preview */}
//           <div>
//             <div style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Selected IDs</div>
//             <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 14px", maxHeight: 90, overflowY: "auto" }}>
//               {ids.map(id => (
//                 <span key={id} style={{ display: "inline-flex", alignItems: "center", gap: 4, margin: "2px 4px", padding: "2px 8px", background: T.accentDim, border: `1px solid ${T.accent}22`, borderRadius: 5, fontSize: 11, color: T.accent, fontFamily: "'IBM Plex Mono',monospace" }}>
//                   {id}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Reason */}
//           <div>
//             <div style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Approval Reason <span style={{ color: T.danger }}>*</span></div>
//             <select value={reason} onChange={e => setReason(e.target.value)} style={{ width: "100%", background: T.surface, border: `1px solid ${reason ? T.success + "55" : T.border}`, borderRadius: 8, padding: "9px 12px", color: reason ? T.text : T.textTert, fontSize: 13, outline: "none", cursor: "pointer" }}>
//               <option value="">Select a reason...</option>
//               {options.map(o => <option key={o} value={o}>{o}</option>)}
//             </select>
//           </div>

//           {/* Notes */}
//           <div>
//             <div style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Additional Notes <span style={{ color: T.textTert }}>(optional)</span></div>
//             <textarea value={note} onChange={e => setNote(e.target.value)}
//               placeholder="Add any context or justification for this approval..."
//               style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 12px", color: T.text, fontSize: 13, outline: "none", resize: "vertical", minHeight: 72, fontFamily: "inherit" }} />
//           </div>

//           {/* Warning */}
//           <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "11px 14px", background: T.warningDim, border: `1px solid ${T.warning}33`, borderRadius: 8 }}>
//             <Icon name="alertTriangle" size={14} color={T.warning} style={{ flexShrink: 0 }} />
//             <span style={{ fontSize: 12, color: T.warning, lineHeight: 1.5 }}>
//               This action will override fraud detection rules. The approval will be logged with your analyst credentials for audit purposes.
//             </span>
//           </div>
//         </div>

//         {/* Footer */}
//         <div style={{ padding: "16px 26px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 10 }}>
//           <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "none", color: T.textSec, border: `1px solid ${T.border}`, cursor: "pointer" }}>Cancel</button>
//           <button onClick={() => reason && onConfirm(reason, note)} disabled={!reason}
//             style={{ flex: 2, padding: "10px 0", borderRadius: 8, fontSize: 13, fontWeight: 700, background: reason ? T.success : T.successDim, color: reason ? "#fff" : T.textTert, border: `1px solid ${reason ? T.success + "55" : T.border}`, cursor: reason ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.2s", boxShadow: reason ? `0 4px 16px ${T.success}44` : "none" }}>
//             <Icon name="checkCircle" size={15} color="currentColor" />
//             Confirm Approval ({count})
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── SUCCESS TOAST ────────────────────────────────────────────────────
// function Toast({ message, count, T, onClose }) {
//   useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, [onClose]);
//   return (
//     <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 99999, animation: "slideUp 0.25s ease" }}>
//       <div style={{ background: T.card, border: `1px solid ${T.success}44`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, boxShadow: `${T.shadowLg}, 0 0 30px ${T.success}22`, minWidth: 300 }}>
//         <div style={{ width: 36, height: 36, borderRadius: 9, background: T.successDim, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
//           <Icon name="checkCircle" size={18} color={T.success} strokeWidth={2} />
//         </div>
//         <div>
//           <div style={{ fontSize: 13, fontWeight: 700, color: T.text }}>Approval Successful</div>
//           <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>{count} transaction{count !== 1 ? "s" : ""} approved.</div>
//         </div>
//         <button onClick={onClose} style={{ marginLeft: "auto", background: "none", border: "none", color: T.textTert, cursor: "pointer", padding: 4 }}>
//           <Icon name="x" size={14} color="currentColor" />
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── PROFILE DROPDOWN ─────────────────────────────────────────────────
// function ProfileDropdown({ onClose, T }) {
//   const ref = useRef(null);
//   useEffect(() => {
//     const h = e => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
//     document.addEventListener("mousedown", h);
//     return () => document.removeEventListener("mousedown", h);
//   }, [onClose]);

//   return (
//     <div ref={ref} style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 12, width: 242, boxShadow: T.shadowXl, zIndex: 999, overflow: "hidden", animation: "slideUp 0.15s ease" }}>
//       <div style={{ padding: "16px 16px 14px", borderBottom: `1px solid ${T.border}`, background: T.accentDim }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//           <div style={{ width: 44, height: 44, borderRadius: 11, background: "linear-gradient(135deg,#6366f1,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: "#fff", flexShrink: 0 }}>TK</div>
//           <div>
//             <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>Tanishq Kathar</div>
//             <div style={{ fontSize: 11, color: T.textSec, marginTop: 1 }}>Senior Risk Analyst</div>
//             <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
//               <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.success }} />
//               <span style={{ fontSize: 10, color: T.success, fontWeight: 600 }}>Online</span>
//             </div>
//           </div>
//         </div>
//       </div>
//       {[{ icon: "user", label: "View Profile" }, { icon: "settings", label: "Preferences" }, { icon: "activity", label: "Activity Log" }].map(({ icon, label }) => (
//         <button key={label} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 16px", background: "none", border: "none", color: T.textSec, fontSize: 13, cursor: "pointer", textAlign: "left" }}
//           onMouseEnter={e => e.currentTarget.style.background = T.surface}
//           onMouseLeave={e => e.currentTarget.style.background = "none"}>
//           <Icon name={icon} size={14} color="currentColor" />{label}
//         </button>
//       ))}
//       <div style={{ height: 1, background: T.border, margin: "4px 0" }} />
//       <button style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 16px", background: "none", border: "none", color: T.danger, fontSize: 13, cursor: "pointer" }}
//         onMouseEnter={e => e.currentTarget.style.background = T.dangerDim}
//         onMouseLeave={e => e.currentTarget.style.background = "none"}>
//         <Icon name="logOut" size={14} color="currentColor" /> Sign Out
//       </button>
//     </div>
//   );
// }

// // ─── NAVBAR ───────────────────────────────────────────────────────────
// function Navbar({ onBack }) {
//   const { T, theme, toggleTheme } = useTheme();
//   const [profileOpen, setProfileOpen] = useState(false);
//   return (
//     <nav style={{ position: "sticky", top: 0, zIndex: 200, background: T.navBg, backdropFilter: "blur(20px)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", padding: "0 24px", height: 58, boxShadow: T.shadow }}>
//       {/* Back button */}
//       <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, background: T.card, border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: 500, marginRight: 20, transition: "all 0.15s" }}
//         onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}
//         onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; }}>
//         <Icon name="arrowLeft" size={14} color="currentColor" strokeWidth={2} /> Back to Dashboard
//       </button>
//       {/* Brand */}
//       <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//         <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(59,130,246,0.4)" }}>
//           <Icon name="shield" size={17} color="#fff" strokeWidth={2} />
//         </div>
//         <div>
//           <div style={{ fontSize: 15, fontWeight: 700, color: T.text, fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em", lineHeight: 1 }}>Astra<span style={{ color: T.accent }}>Guard</span></div>
//           <div style={{ fontSize: 9, color: T.textTert, letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 1 }}>Transaction Review</div>
//         </div>
//       </div>
//       <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
//         <button onClick={toggleTheme} style={{ display: "flex", alignItems: "center", gap: 7, background: T.card, border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 7, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 500 }}>
//           <Icon name={theme === "dark" ? "sun" : "moon"} size={14} color="currentColor" strokeWidth={2} />
//           {theme === "dark" ? "Light" : "Dark"}
//         </button>
//         <div style={{ position: "relative" }}>
//           <button onClick={() => setProfileOpen(v => !v)} style={{ width: 34, height: 34, borderRadius: 7, background: "linear-gradient(135deg,#6366f1,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff", cursor: "pointer", border: `2px solid ${profileOpen ? T.accent : T.border}` }}>TK</button>
//           {profileOpen && <ProfileDropdown onClose={() => setProfileOpen(false)} T={T} />}
//         </div>
//       </div>
//     </nav>
//   );
// }

// // ─── STATS STRIP ──────────────────────────────────────────────────────
// function StatsStrip({ transactions, selected, T }) {
//   const flaggedCount  = transactions.filter(t => t.status === "flagged").length;
//   const blockedCount  = transactions.filter(t => t.status === "blocked").length;
//   const approvedCount = transactions.filter(t => t.status === "success").length;
//   const stats = [
//     { label: "Total Under Review", value: flaggedCount + blockedCount, color: T.text, icon: "layers", bg: T.surface },
//     { label: "Flagged",            value: flaggedCount,                color: T.warning, icon: "alertTriangle", bg: T.warningDim },
//     { label: "Blocked",            value: blockedCount,                color: T.danger,  icon: "ban",           bg: T.dangerDim },
//     { label: "Approved Today",     value: approvedCount,              color: T.success, icon: "checkCircle",   bg: T.successDim },
//     { label: "Selected",           value: selected,                   color: T.accent,  icon: "squareCheck",   bg: T.accentDim },
//   ];
//   return (
//     <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, marginBottom: 20 }}>
//       {stats.map(({ label, value, color, icon, bg }) => (
//         <div key={label} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "16px 18px", display: "flex", alignItems: "center", gap: 12 }}>
//           <div style={{ width: 36, height: 36, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
//             <Icon name={icon} size={17} color={color} strokeWidth={1.8} />
//           </div>
//           <div>
//             <div style={{ fontSize: 22, fontWeight: 700, color, fontFamily: "'IBM Plex Mono',monospace", lineHeight: 1 }}>{value}</div>
//             <div style={{ fontSize: 10, color: T.textTert, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// // ─── FILTER BAR ───────────────────────────────────────────────────────
// function FilterBar({ filters, onChange, onReset, T }) {
//   const is = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 7, padding: "7px 11px", color: T.text, fontSize: 12, outline: "none" };
//   return (
//     <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
//       <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
//         <Icon name="filter" size={13} color={T.textTert} />
//         <span style={{ fontSize: 12, color: T.textTert, fontWeight: 500 }}>Filters</span>
//       </div>
//       {/* Status tabs */}
//       <div style={{ display: "flex", gap: 4 }}>
//         {["all", "flagged", "blocked"].map(s => (
//           <button key={s} onClick={() => onChange("status", s === "all" ? "" : s)}
//             style={{ padding: "5px 12px", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", border: `1px solid ${filters.status === (s === "all" ? "" : s) ? T.accent + "66" : T.border}`, background: filters.status === (s === "all" ? "" : s) ? T.accentDim : "none", color: filters.status === (s === "all" ? "" : s) ? T.accent : T.textSec, transition: "all 0.15s" }}>
//             {s.charAt(0).toUpperCase() + s.slice(1)}
//           </button>
//         ))}
//       </div>
//       {/* Risk filter */}
//       <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
//         <span style={{ fontSize: 12, color: T.textTert }}>Risk ≥</span>
//         <input type="number" value={filters.risk} onChange={e => onChange("risk", e.target.value)} placeholder="0.0" min="0" max="1" step="0.1" style={{ ...is, width: 68 }} />
//       </div>
//       {/* Search */}
//       <div style={{ display: "flex", alignItems: "center", gap: 7, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 7, padding: "7px 11px", flex: 1, minWidth: 200 }}>
//         <Icon name="search" size={13} color={T.textTert} />
//         <input type="text" value={filters.search} onChange={e => onChange("search", e.target.value)} placeholder="Search by TX ID or sender..."
//           style={{ background: "none", border: "none", color: T.text, fontSize: 12, outline: "none", flex: 1, minWidth: 0 }} />
//       </div>
//       <button onClick={onReset} style={{ background: T.accentDim, border: `1px solid ${T.accent}33`, color: T.accent, borderRadius: 7, padding: "7px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Reset</button>
//     </div>
//   );
// }

// // ─── MAIN REVIEW TABLE ────────────────────────────────────────────────
// function ReviewTable({ transactions, selected, onSelect, onSelectAll, onViewDetail, T }) {
//   const allActionable = transactions.filter(t => t.status !== "success");
//   const allSelected   = allActionable.length > 0 && allActionable.every(t => selected.has(t.id));
//   const someSelected  = allActionable.some(t => selected.has(t.id)) && !allSelected;

//   const ROW_H = 52;

//   return (
//     <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
//       {/* Header */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${T.border}` }}>
//         <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
//           <Icon name="activity" size={15} color={T.accent} />
//           Transaction Review Queue
//           <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: T.dangerDim, border: `1px solid ${T.danger}33`, color: T.danger, borderRadius: 4, padding: "2px 7px", fontSize: 10, fontWeight: 700 }}>
//             <LiveDot color={T.danger} /> PENDING REVIEW
//           </span>
//         </div>
//         <span style={{ fontSize: 11, color: T.textTert }}>{transactions.length} transactions</span>
//       </div>

//       {/* Thead */}
//       <div style={{ overflowX: "auto" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
//           <thead>
//             <tr>
//               <th style={{ padding: "10px 16px", background: T.surface, borderBottom: `1px solid ${T.border}`, width: 48, position: "sticky", top: 0, zIndex: 1 }}>
//                 <Checkbox checked={allSelected} indeterminate={someSelected} onChange={() => onSelectAll(allActionable.map(t => t.id), !allSelected)} T={T} />
//               </th>
//               {["TX ID", "Sender", "Amount", "Location", "Risk Score", "Status", "Rules", "Timestamp", "Actions"].map(h => (
//                 <th key={h} style={{ padding: "10px 14px", textAlign: "left", background: T.surface, color: T.textTert, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, whiteSpace: "nowrap", borderBottom: `1px solid ${T.border}`, position: "sticky", top: 0, zIndex: 1 }}>{h}</th>
//               ))}
//             </tr>
//           </thead>
//         </table>
//       </div>

//       {/* Scrollable tbody */}
//       <div style={{ overflowY: "auto", maxHeight: `${ROW_H * 12}px`, overflowX: "auto" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
//           <tbody>
//             {transactions.map(t => {
//               const isActionable = t.status !== "success";
//               const isSelected   = selected.has(t.id);
//               const riskC = t.risk >= 0.8 ? T.danger : t.risk >= 0.5 ? T.warning : T.success;
//               return (
//                 <tr key={t.id}
//                   style={{ borderBottom: `1px solid ${T.border}`, background: isSelected ? `${T.accent}08` : "transparent", transition: "background 0.1s", cursor: "default" }}
//                   onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = T.cardHover; }}
//                   onMouseLeave={e => { e.currentTarget.style.background = isSelected ? `${T.accent}08` : "transparent"; }}>
//                   {/* Checkbox */}
//                   <td style={{ padding: "12px 16px", width: 48 }}>
//                     {isActionable
//                       ? <Checkbox checked={isSelected} onChange={() => onSelect(t.id)} T={T} />
//                       : <span style={{ display: "inline-flex", width: 18, height: 18, borderRadius: 5, background: T.successDim, border: `1px solid ${T.success}33`, alignItems: "center", justifyContent: "center" }}>
//                           <Icon name="check" size={10} color={T.success} strokeWidth={3} />
//                         </span>
//                     }
//                   </td>
//                   {/* TX ID */}
//                   <td style={{ padding: "12px 14px", whiteSpace: "nowrap", minWidth: 130 }}>
//                     <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.accent, fontWeight: 500 }}>{t.id}</span>
//                   </td>
//                   {/* Sender */}
//                   <td style={{ padding: "12px 14px", minWidth: 110 }}>
//                     <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.textSec }}>{t.sender}</span>
//                   </td>
//                   {/* Amount */}
//                   <td style={{ padding: "12px 14px", minWidth: 120 }}>
//                     <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{fmtAmt(t.amount)}</span>
//                   </td>
//                   {/* Location */}
//                   <td style={{ padding: "12px 14px", minWidth: 140 }}>
//                     <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
//                       <Icon name="mapPin" size={11} color={T.textTert} />
//                       <span style={{ fontSize: 12, color: T.textSec }}>{t.location}</span>
//                     </div>
//                   </td>
//                   {/* Risk */}
//                   <td style={{ padding: "12px 14px", minWidth: 130 }}>
//                     <RiskPill value={t.risk} T={T} />
//                   </td>
//                   {/* Status */}
//                   <td style={{ padding: "12px 14px", minWidth: 110 }}>
//                     <StatusBadge status={t.status} />
//                   </td>
//                   {/* Rules */}
//                   <td style={{ padding: "12px 14px", minWidth: 150 }}>
//                     {t.rules?.length > 0
//                       ? <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
//                           {t.rules.map(r => (
//                             <span key={r} style={{ padding: "1px 7px", borderRadius: 4, background: T.dangerDim, border: `1px solid ${T.danger}22`, color: T.danger, fontSize: 10, fontWeight: 600, fontFamily: "'IBM Plex Mono',monospace" }}>{r}</span>
//                           ))}
//                         </div>
//                       : <span style={{ fontSize: 11, color: T.textTert }}>—</span>
//                     }
//                   </td>
//                   {/* Time */}
//                   <td style={{ padding: "12px 14px", minWidth: 90 }}>
//                     <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.textTert }}>{fmtTs(t.ts)}</span>
//                   </td>
//                   {/* Actions */}
//                   <td style={{ padding: "12px 14px" }}>
//                     <div style={{ display: "flex", gap: 6 }}>
//                       <button onClick={() => onViewDetail(t)}
//                         style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: `1px solid ${T.border}`, color: T.accent, borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontWeight: 500, whiteSpace: "nowrap", transition: "all 0.15s" }}
//                         onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.background = T.accentDim; }}
//                         onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = "none"; }}>
//                         <Icon name="eye" size={11} color="currentColor" /> View
//                       </button>
//                       {isActionable && (
//                         <button onClick={() => onSelect(t.id)}
//                           style={{ display: "flex", alignItems: "center", gap: 5, background: isSelected ? T.accentDim : "none", border: `1px solid ${isSelected ? T.accent + "55" : T.border}`, color: isSelected ? T.accent : T.textSec, borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontWeight: 500, whiteSpace: "nowrap", transition: "all 0.15s" }}
//                           onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent + "44"; e.currentTarget.style.color = T.accent; }}
//                           onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; } }}>
//                           <Icon name={isSelected ? "check" : "squareCheck"} size={11} color="currentColor" strokeWidth={2.5} />
//                           {isSelected ? "Selected" : "Select"}
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       {/* Footer */}
//       <div style={{ padding: "10px 20px", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//         <span style={{ fontSize: 11, color: T.textTert }}>Showing {transactions.length} transactions</span>
//         <span style={{ fontSize: 11, color: T.textTert, display: "flex", alignItems: "center", gap: 5 }}>
//           <Icon name="info" size={12} color={T.textTert} /> Use checkboxes to select multiple for bulk approval
//         </span>
//       </div>
//     </div>
//   );
// }

// // ─── FLOATING BULK ACTION BAR ─────────────────────────────────────────
// function BulkActionBar({ selectedCount, onApprove, onClear, T }) {
//   if (selectedCount === 0) return null;
//   return (
//     <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 1000, animation: "slideUp 0.25s ease" }}>
//       <div style={{ background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 14, padding: "14px 20px", display: "flex", alignItems: "center", gap: 16, boxShadow: T.shadowXl, backdropFilter: "blur(20px)" }}>
//         {/* Count badge */}
//         <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//           <div style={{ width: 34, height: 34, borderRadius: 8, background: T.accentDim, border: `1px solid ${T.accent}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
//             <Icon name="squareCheck" size={17} color={T.accent} />
//           </div>
//           <div>
//             <div style={{ fontSize: 15, fontWeight: 700, color: T.text, fontFamily: "'IBM Plex Mono',monospace" }}>{selectedCount} selected</div>
//             <div style={{ fontSize: 11, color: T.textSec }}>transactions queued for action</div>
//           </div>
//         </div>

//         <div style={{ width: 1, height: 36, background: T.border }} />

//         {/* Approve button */}
//         <button onClick={onApprove}
//           style={{ display: "flex", alignItems: "center", gap: 8, background: `linear-gradient(135deg,${T.success},#047857)`, color: "#fff", border: "none", borderRadius: 9, padding: "10px 22px", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 16px ${T.success}44`, transition: "all 0.2s", letterSpacing: "0.01em" }}
//           onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = `0 6px 24px ${T.success}55`; }}
//           onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 4px 16px ${T.success}44`; }}>
//           <Icon name="checkCircle" size={16} color="#fff" strokeWidth={2.5} />
//           Approve All ({selectedCount})
//         </button>

//         {/* Clear */}
//         <button onClick={onClear}
//           style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 8, padding: "9px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", transition: "all 0.15s" }}
//           onMouseEnter={e => { e.currentTarget.style.borderColor = T.danger + "55"; e.currentTarget.style.color = T.danger; }}
//           onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; }}>
//           <Icon name="x" size={13} color="currentColor" strokeWidth={2.5} /> Clear
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── AUDIT LOG SIDEBAR ────────────────────────────────────────────────
// function AuditLog({ log, T }) {
//   return (
//     <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
//       <div style={{ padding: "14px 18px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 8 }}>
//         <Icon name="layers" size={14} color={T.accent} />
//         <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Approval Audit Log</span>
//         <span style={{ marginLeft: "auto", background: T.accentDim, color: T.accent, borderRadius: 4, padding: "1px 7px", fontSize: 10, fontWeight: 700 }}>{log.length}</span>
//       </div>
//       <div style={{ maxHeight: 420, overflowY: "auto", padding: "8px 0" }}>
//         {log.length === 0 ? (
//           <div style={{ padding: "28px 18px", textAlign: "center" }}>
//             <Icon name="clock" size={24} color={T.textTert} />
//             <div style={{ fontSize: 12, color: T.textTert, marginTop: 8 }}>No approvals yet</div>
//           </div>
//         ) : (
//           log.map((entry, i) => (
//             <div key={i} style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 6 }}>
//               <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                 <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
//                   <div style={{ width: 22, height: 22, borderRadius: 5, background: T.successDim, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
//                     <Icon name="checkCircle" size={11} color={T.success} strokeWidth={2.5} />
//                   </div>
//                   <span style={{ fontSize: 12, fontWeight: 600, color: T.success }}>Approved</span>
//                 </div>
//                 <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: T.textTert }}>{fmtTs(entry.ts)}</span>
//               </div>
//               <div style={{ display: "flex", gap: 4, flexWrap: "wrap", paddingLeft: 28 }}>
//                 {entry.ids.map(id => (
//                   <span key={id} style={{ padding: "1px 6px", borderRadius: 4, background: T.accentDim, color: T.accent, fontSize: 10, fontFamily: "'IBM Plex Mono',monospace", border: `1px solid ${T.accent}22` }}>{id}</span>
//                 ))}
//               </div>
//               <div style={{ paddingLeft: 28 }}>
//                 <span style={{ fontSize: 11, color: T.textSec }}>Reason: <span style={{ color: T.text }}>{entry.reason}</span></span>
//               </div>
//               {entry.note && <div style={{ paddingLeft: 28 }}><span style={{ fontSize: 11, color: T.textTert }}>Note: {entry.note}</span></div>}
//               <div style={{ paddingLeft: 28 }}>
//                 <span style={{ fontSize: 10, color: T.textTert }}>By: <span style={{ color: T.accent }}>Tanishq Kathar</span> · Senior Risk Analyst</span>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── MAIN REVIEW PAGE ─────────────────────────────────────────────────
// export default function TransactionReviewPage({ onBack, initialTransactions }) {
//   const [theme, setTheme] = useState(() => { try { return localStorage.getItem("ag-theme") || "dark"; } catch { return "dark"; } });
//   const toggleTheme = () => { const n = theme === "dark" ? "light" : "dark"; setTheme(n); try { localStorage.setItem("ag-theme", n); } catch {} };
//   const T = THEMES[theme];

//   // Use passed transactions or generate mock data
//   const [transactions, setTransactions] = useState(() => {
//     if (initialTransactions && initialTransactions.length > 0) {
//       return initialTransactions.filter(t => t.status === "flagged" || t.status === "blocked");
//     }
//     return generateMockTransactions(60).filter(t => t.status !== "success");
//   });

//   const [selected,    setSelected]    = useState(new Set());
//   const [filters,     setFilters]     = useState({ status: "", risk: "", search: "" });
//   const [detailTx,    setDetailTx]    = useState(null);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [pendingIds,  setPendingIds]  = useState([]);
//   const [auditLog,    setAuditLog]    = useState([]);
//   const [toast,       setToast]       = useState(null);

//   const ctx = { T, theme, toggleTheme };

//   // Filtered view
//   const filtered = transactions.filter(t => {
//     if (filters.status && t.status !== filters.status) return false;
//     if (filters.risk   && t.risk < parseFloat(filters.risk)) return false;
//     if (filters.search && !t.id.toLowerCase().includes(filters.search.toLowerCase()) && !t.sender.toLowerCase().includes(filters.search.toLowerCase())) return false;
//     return true;
//   });

//   // Checkbox logic
//   const toggleSelect = useCallback((id) => {
//     setSelected(prev => {
//       const n = new Set(prev);
//       if (n.has(id)) n.delete(id); else n.add(id);
//       return n;
//     });
//   }, []);

//   const selectAll = useCallback((ids, select) => {
//     setSelected(prev => {
//       const n = new Set(prev);
//       ids.forEach(id => select ? n.add(id) : n.delete(id));
//       return n;
//     });
//   }, []);

//   // Trigger approve flow
//   const initiateApprove = (ids) => { setPendingIds(ids); setShowConfirm(true); };
//   const handleBulkApprove = () => initiateApprove([...selected].filter(id => transactions.find(t => t.id === id && t.status !== "success")));

//   // Confirm & apply
// //   const confirmApprove = (reason, note) => {
// //     const ids = pendingIds;
// //     setTransactions(prev => prev.map(t => ids.includes(t.id) ? { ...t, status: "success", rules: [], risk: Math.max(0, t.risk - 0.4) } : t));
// //     setSelected(prev => { const n = new Set(prev); ids.forEach(id => n.delete(id)); return n; });
// //     setAuditLog(prev => [{ ids, reason, note, ts: new Date(), analyst: "Tanishq Kathar" }, ...prev]);
// //     setToast({ count: ids.length });
// //     setShowConfirm(false);
// //     setPendingIds([]);
// //   };

// const confirmApprove = async (reason, note) => {

//   const ids = pendingIds;

//   try {
//     // 🔥 this updates MongoDB
//     await approveTransactionsAPI(ids, reason, note);

//     // ✅ now update frontend view
//     setTransactions(prev =>
//       prev.map(t =>
//         ids.includes(t.id)
//           ? { ...t, status: "success", rules: [], risk: Math.max(0, t.risk - 0.4) }
//           : t
//       )
//     );

//     setSelected(prev => {
//       const n = new Set(prev);
//       ids.forEach(id => n.delete(id));
//       return n;
//     });

//     setAuditLog(prev => [
//       { ids, reason, note, ts: new Date(), analyst: "Tanishq Kathar" },
//       ...prev
//     ]);

//     setToast({ count: ids.length });

//   } catch (err) {
//     console.error(err);
//     alert("Failed to update database");
//   }

//   setShowConfirm(false);
//   setPendingIds([]);
// };

//   const css = `
//     @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
//     *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
//     body{background:${T.bg};color:${T.text};font-family:'Outfit',sans-serif;overflow-x:hidden;transition:background 0.25s,color 0.25s;-webkit-font-smoothing:antialiased;}
//     body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(${T.gridLine} 1px,transparent 1px),linear-gradient(90deg,${T.gridLine} 1px,transparent 1px);background-size:40px 40px;}
//     ::-webkit-scrollbar{width:4px;height:4px;}
//     ::-webkit-scrollbar-track{background:transparent;}
//     ::-webkit-scrollbar-thumb{background:${T.borderStrong};border-radius:4px;}
//     input::placeholder{color:${T.textTert};}
//     select option{background:${T.card};color:${T.text};}
//     textarea{font-family:'Outfit',sans-serif;color:${T.text};}
//     textarea::placeholder{color:${T.textTert};}
//     input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
//     @keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
//     @keyframes pingDot{0%{transform:scale(1);opacity:0.75}100%{transform:scale(2.2);opacity:0}}
//   `;

//   return (
//     <AppCtx.Provider value={ctx}>
//       <style>{css}</style>
//       <div style={{ minHeight: "100vh", background: T.bg }}>
//         <Navbar onBack={onBack || (() => window.history.back())} />

//         <div style={{ position: "relative", zIndex: 1, maxWidth: 1720, margin: "0 auto", padding: "22px 24px" }}>
//           {/* Page title */}
//           <div style={{ marginBottom: 22 }}>
//             <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
//               <div style={{ width: 40, height: 40, borderRadius: 10, background: T.warningDim, border: `1px solid ${T.warning}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
//                 <Icon name="alertTriangle" size={19} color={T.warning} />
//               </div>
//               <div>
//                 <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text, fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>Transaction Review Center</h1>
//                 <p style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>Review flagged and blocked transactions · Select multiple to bulk approve</p>
//               </div>
//               <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: T.warningDim, border: `1px solid ${T.warning}33`, borderRadius: 8 }}>
//                 <LiveDot color={T.warning} />
//                 <span style={{ fontSize: 12, fontWeight: 600, color: T.warning }}>AWAITING REVIEW</span>
//               </div>
//             </div>
//           </div>

//           {/* Stats */}
//           <StatsStrip transactions={[...transactions, ...auditLog.flatMap(e => e.ids.map(id => ({ id, status: "success" })))]} selected={selected.size} T={T} />

//           {/* Layout: main + sidebar */}
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 18, alignItems: "start" }}>
//             <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
//               {/* Filters */}
//               <FilterBar filters={filters} onChange={(k, v) => setFilters(p => ({ ...p, [k]: v }))} onReset={() => setFilters({ status: "", risk: "", search: "" })} T={T} />
//               {/* Table */}
//               <ReviewTable
//                 transactions={filtered}
//                 selected={selected}
//                 onSelect={toggleSelect}
//                 onSelectAll={selectAll}
//                 onViewDetail={setDetailTx}
//                 T={T}
//               />
//             </div>

//             {/* Audit log sidebar */}
//             <div style={{ position: "sticky", top: 78 }}>
//               <AuditLog log={auditLog} T={T} />
//             </div>
//           </div>
//         </div>

//         {/* Floating bulk action bar */}
//         <BulkActionBar
//           selectedCount={selected.size}
//           onApprove={handleBulkApprove}
//           onClear={() => setSelected(new Set())}
//           T={T}
//         />

//         {/* Modals */}
//         {detailTx && (
//           <TxDetailModal
//             tx={detailTx}
//             onClose={() => setDetailTx(null)}
//             onApprove={(ids) => initiateApprove(ids)}
//             T={T}
//           />
//         )}
//         {showConfirm && (
//           <BulkApproveModal
//             count={pendingIds.length}
//             ids={pendingIds}
//             onConfirm={confirmApprove}
//             onCancel={() => { setShowConfirm(false); setPendingIds([]); }}
//             T={T}
//           />
//         )}
//         {toast && (
//           <Toast
//             count={toast.count}
//             T={T}
//             onClose={() => setToast(null)}
//           />
//         )}
//       </div>
//     </AppCtx.Provider>
//   );
// }



import { useState, useEffect, useRef, useContext, createContext, useCallback } from "react";

// ─── THEMES ───────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    bg:"#080c14", surface:"#0d1421", card:"#111827", cardHover:"#141e2e",
    border:"rgba(255,255,255,0.06)", borderStrong:"rgba(255,255,255,0.12)",
    accent:"#3b82f6", accentGlow:"rgba(59,130,246,0.15)", accentDim:"rgba(59,130,246,0.1)",
    success:"#10b981", successDim:"rgba(16,185,129,0.1)",
    warning:"#f59e0b", warningDim:"rgba(245,158,11,0.1)",
    danger:"#ef4444",  dangerDim:"rgba(239,68,68,0.1)",
    purple:"#8b5cf6",  purpleDim:"rgba(139,92,246,0.1)",
    text:"#f1f5f9", textSec:"#94a3b8", textTert:"#475569",
    navBg:"rgba(8,12,20,0.95)",
    shadow:"0 1px 3px rgba(0,0,0,0.4)", shadowLg:"0 8px 32px rgba(0,0,0,0.5)", shadowXl:"0 20px 60px rgba(0,0,0,0.7)",
    gridLine:"rgba(255,255,255,0.02)",
  },
  light: {
    bg:"#f0f4f8", surface:"#e8edf3", card:"#ffffff", cardHover:"#f8fafc",
    border:"rgba(0,0,0,0.07)", borderStrong:"rgba(0,0,0,0.13)",
    accent:"#2563eb", accentGlow:"rgba(37,99,235,0.12)", accentDim:"rgba(37,99,235,0.08)",
    success:"#059669", successDim:"rgba(5,150,105,0.1)",
    warning:"#d97706", warningDim:"rgba(217,119,6,0.1)",
    danger:"#dc2626",  dangerDim:"rgba(220,38,38,0.1)",
    purple:"#7c3aed",  purpleDim:"rgba(124,58,237,0.1)",
    text:"#0f172a", textSec:"#475569", textTert:"#94a3b8",
    navBg:"rgba(255,255,255,0.95)",
    shadow:"0 1px 3px rgba(0,0,0,0.08)", shadowLg:"0 8px 32px rgba(0,0,0,0.12)", shadowXl:"0 20px 60px rgba(0,0,0,0.2)",
    gridLine:"rgba(0,0,0,0.015)",
  }
};

// ─── CONTEXT ──────────────────────────────────────────────────────────
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);
const useTheme = () => { const a = useApp(); return { T: a.T, theme: a.theme, toggleTheme: a.toggleTheme }; };

// ─── SVG ICON LIB ─────────────────────────────────────────────────────
const PATHS = {
  shield:        <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
  checkCircle:   <><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
  check:         <><polyline points="20 6 9 17 4 12"/></>,
  alertTriangle: <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
  ban:           <><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></>,
  eye:           <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
  arrowLeft:     <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
  filter:        <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
  search:        <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
  sun:           <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
  moon:          <><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></>,
  target:        <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
  mapPin:        <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
  clock:         <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  user:          <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  logOut:        <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
  settings:      <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
  refresh:       <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></>,
  x:             <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
  info:          <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
  send:          <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
  percent:       <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
  zap:           <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
  activity:      <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>,
  cpu:           <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
  externalLink:  <><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
  layers:        <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
  trendingUp:    <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
  creditCard:    <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
  wifi:          <><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></>,
  users:         <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
  bell:          <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
  squareCheck:   <><rect x="3" y="3" width="18" height="18" rx="2"/><polyline points="9 12 11 14 15 10"/></>,
  minus:         <><line x1="5" y1="12" x2="19" y2="12"/></>,
};

const Icon = ({ name, size = 16, color = "currentColor", strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
    style={{ display: "inline-block", flexShrink: 0 }}>
    {PATHS[name] || null}
  </svg>
);

// ─── HELPERS ──────────────────────────────────────────────────────────
const fmtAmt  = v => "₹" + Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtDate = d => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
const fmtTs   = d => new Date(d).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const randInt = (a, b) => Math.floor(Math.random() * (b - a) + a);

// ─── MOCK DATA GENERATOR ──────────────────────────────────────────────
const SENDERS  = ["ACC-00291", "ACC-00847", "ACC-01193", "ACC-02011", "ACC-03478", "ACC-04521", "ACC-05930", "ACC-06712"];
const LOCS     = ["Mumbai, IN", "Pune, IN", "New York, US", "London, UK", "Nashik, IN", "Frankfurt, DE", "Sydney, AU", "Amsterdam, NL"];
const RULES    = ["VEL-01", "LOC-03", "AMT-07", "NW-02", "FRQ-04", "GEO-08"];

function generateMockTransactions(count = 80) {
  return Array.from({ length: count }, (_, i) => {
    const status = i % 3 === 0 ? "blocked" : i % 3 === 1 ? "flagged" : "success";
    const risk = status === "blocked" ? 0.8 + Math.random() * 0.19 : status === "flagged" ? 0.5 + Math.random() * 0.29 : Math.random() * 0.49;
    const triggeredRules = risk > 0.8
      ? [RULES[0], RULES[2], RULES[4]]
      : risk > 0.5
      ? [RULES[1], RULES[3]]
      : [];
    return {
      id: `TX-${String(i + 1001).padStart(6, "0")}`,
      sender: SENDERS[i % SENDERS.length],
      amount: parseFloat((Math.random() * 95000 + 500).toFixed(2)),
      location: LOCS[i % LOCS.length],
      risk: parseFloat(risk.toFixed(4)),
      status,
      ts: new Date(Date.now() - (count - i) * randInt(30000, 180000)),
      rules: triggeredRules,
      network: risk > 0.8 ? "Tor Exit Node" : "Clean",
      latency: `${randInt(12, 55)}ms`,
      model: "XGBoost v4.2.1",
    };
  });
}

// ─── LIVE DOT ─────────────────────────────────────────────────────────
function LiveDot({ color }) {
  const { T } = useTheme(); const c = color || T.success;
  return (
    <span style={{ position: "relative", display: "inline-flex", width: 8, height: 8 }}>
      <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: c, opacity: 0.4, animation: "pingDot 1.5s ease-out infinite" }} />
      <span style={{ position: "relative", borderRadius: "50%", width: 8, height: 8, background: c }} />
    </span>
  );
}

// ─── STATUS BADGE ─────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const { T } = useTheme();
  const C = {
    success:  { color: T.success, bg: T.successDim, label: "Approved",  icon: "checkCircle" },
    flagged:  { color: T.warning, bg: T.warningDim, label: "Flagged",   icon: "alertTriangle" },
    blocked:  { color: T.danger,  bg: T.dangerDim,  label: "Blocked",   icon: "ban" },
  };
  const c = C[status] || C.success;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.02em", background: c.bg, color: c.color, border: `1px solid ${c.color}22` }}>
      <Icon name={c.icon} size={11} color={c.color} strokeWidth={2.5} />{c.label}
    </span>
  );
}

// ─── RISK PILL ────────────────────────────────────────────────────────
function RiskPill({ value, T }) {
  const c = value >= 0.8 ? T.danger : value >= 0.5 ? T.warning : T.success;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, fontWeight: 600, color: c, minWidth: 40 }}>{value?.toFixed(3)}</span>
      <div style={{ width: 48, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
        <div style={{ width: `${Math.round(value * 100)}%`, height: "100%", borderRadius: 2, background: c, transition: "width 0.3s" }} />
      </div>
    </div>
  );
}

// ─── CUSTOM CHECKBOX ──────────────────────────────────────────────────
function Checkbox({ checked, indeterminate, onChange, T }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminate; }, [indeterminate]);
  return (
    <div onClick={onChange} style={{
      width: 18, height: 18, borderRadius: 5, cursor: "pointer",
      border: `2px solid ${checked || indeterminate ? T.accent : T.borderStrong}`,
      background: checked ? T.accent : indeterminate ? T.accentDim : "transparent",
      display: "flex", alignItems: "center", justifyContent: "center",
      transition: "all 0.15s", flexShrink: 0,
      boxShadow: checked ? `0 0 8px ${T.accent}44` : "none",
    }}>
      {checked && <Icon name="check" size={11} color="#fff" strokeWidth={3} />}
      {!checked && indeterminate && <Icon name="minus" size={11} color={T.accent} strokeWidth={3} />}
    </div>
  );
}

// ─── AI VERDICT BADGE ─────────────────────────────────────────────────
function AiVerdictBadge({ verdict, T }) {
  const isBlock  = verdict === "BLOCK";
  const isFlag   = verdict === "FLAG";
  const color    = isBlock ? T.danger : isFlag ? T.warning : T.success;
  const dimColor = isBlock ? T.dangerDim : isFlag ? T.warningDim : T.successDim;
  const iconName = isBlock ? "ban" : isFlag ? "alertTriangle" : "checkCircle";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700,
      letterSpacing: "0.04em", background: dimColor,
      color, border: `1px solid ${color}33`,
    }}>
      <Icon name={iconName} size={11} color={color} strokeWidth={2.5} />
      {verdict}
    </span>
  );
}

// ─── TX DETAIL MODAL ──────────────────────────────────────────────────
const API_BASE = "http://localhost:8083";

function TxDetailModal({ tx, onClose, onApprove, T }) {
  const [aiData,     setAiData]     = useState(null);   // { ai_reasoning, ai_verdict } | null
  const [aiLoading,  setAiLoading]  = useState(false);
  const [aiError,    setAiError]    = useState(false);

  // Fetch AI reasoning from fraud_entries whenever the modal opens for a new tx
  useEffect(() => {
    if (!tx) return;
    let cancelled = false;
    setAiData(null);
    setAiError(false);
    setAiLoading(true);
    console.log(encodeURIComponent(tx.id));
    fetch(`${API_BASE}/transactions/fraud-entry/${encodeURIComponent(tx.id)}`)
      .then(r => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then(data => {
        if (!cancelled) setAiData(data);
      })
      .catch(() => {
        if (!cancelled) setAiError(true);
      })
      .finally(() => {
        if (!cancelled) setAiLoading(false);
      });

    return () => { cancelled = true; };
  }, [tx?.id]);

  if (!tx) return null;

  const riskColor  = tx.risk >= 0.8 ? T.danger : tx.risk >= 0.5 ? T.warning : T.success;
  const isB        = tx.status === "blocked";
  const isF        = tx.status === "flagged";
  const canApprove = tx.status !== "success";

  const rows = [
    { l: "Transaction ID",   v: tx.id,                              icon: "creditCard",  color: T.accent },
    { l: "Sender",           v: tx.sender,                          icon: "send",        color: T.text },
    { l: "Amount",           v: fmtAmt(tx.amount),                  icon: "trendingUp",  color: T.text },
    { l: "Location",         v: tx.location,                        icon: "mapPin",      color: T.text },
    { l: "Risk Score",       v: tx.risk?.toFixed(4),                icon: "target",      color: riskColor },
    { l: "Status",           v: tx.status?.toUpperCase(),           icon: "checkCircle", color: isB ? T.danger : isF ? T.warning : T.success },
    { l: "Timestamp",        v: fmtDate(tx.ts),                     icon: "clock",       color: T.text },
    { l: "Fraud Model",      v: tx.model || "XGBoost v4.2.1",      icon: "cpu",         color: T.textSec },
    { l: "Decision Latency", v: tx.latency || "—",                 icon: "zap",         color: T.textSec },
    { l: "Rule Triggers",    v: tx.rules?.join(", ") || "None",    icon: "info",        color: riskColor },
    { l: "Network Flag",     v: tx.network || "Clean",             icon: "wifi",        color: tx.risk > 0.8 ? T.danger : T.success },
  ];

  // ── AI Reasoning block content depending on fetch state ──
  const renderAiReasoning = () => {
    // Loading skeleton
    if (aiLoading) {
      return (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 20, height: 20, borderRadius: "50%",
            border: `2px solid ${T.purple}44`,
            borderTopColor: T.purple,
            animation: "spinLoader 0.8s linear infinite",
            flexShrink: 0,
          }} />
          <span style={{ fontSize: 12, color: T.textTert }}>Fetching AI analysis...</span>
        </div>
      );
    }

    // No entry in fraud_entries for this transaction
    if (aiError || !aiData) {
      return (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="info" size={14} color={T.textTert} />
          <span style={{ fontSize: 12, color: T.textTert, fontStyle: "italic" }}>
            No response available
          </span>
        </div>
      );
    }

    // Got data — show verdict badge + reasoning text
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Verdict badge row */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: T.textTert }}>AI Verdict:</span>
          <AiVerdictBadge verdict={aiData.ai_verdict} T={T} />
        </div>
        {/* Reasoning text block */}
        <div style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderLeft: `3px solid ${T.purple}`,
          borderRadius: "0 8px 8px 0",
          padding: "10px 14px",
          fontSize: 12,
          color: T.textSec,
          lineHeight: 1.65,
          fontStyle: "normal",
        }}>
          {aiData.aiReasoning}
        </div>
      </div>
    );
  };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <style>{`@keyframes spinLoader{to{transform:rotate(360deg)}}`}</style>
      <div onClick={e => e.stopPropagation()} style={{ background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 16, width: 560, maxWidth: "100%", boxShadow: T.shadowXl, animation: "slideUp 0.2s ease", overflow: "hidden", maxHeight: "90vh", display: "flex", flexDirection: "column" }}>

        {/* ── Header ── */}
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${T.border}`, background: `linear-gradient(135deg,${T.accentDim},transparent)`, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: isB ? T.dangerDim : isF ? T.warningDim : T.accentDim, border: `1px solid ${isB ? T.danger : isF ? T.warning : T.accent}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={isB ? "ban" : isF ? "alertTriangle" : "checkCircle"} size={19} color={isB ? T.danger : isF ? T.warning : T.accent} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: T.text }}>Transaction Details</div>
                <div style={{ fontSize: 11, color: T.textSec, fontFamily: "'IBM Plex Mono',monospace", marginTop: 2 }}>{tx.id}</div>
              </div>
            </div>
            <button onClick={onClose} style={{ background: "none", border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <Icon name="x" size={14} color="currentColor" />
            </button>
          </div>
          {/* Risk bar */}
          <div style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.06em", textTransform: "uppercase" }}>Risk Score</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: riskColor, fontFamily: "'IBM Plex Mono',monospace" }}>{tx.risk?.toFixed(4)}</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: T.border }}>
              <div style={{ width: `${tx.risk * 100}%`, height: "100%", borderRadius: 3, background: `linear-gradient(90deg,${T.success},${T.warning} 50%,${T.danger})` }} />
            </div>
          </div>
        </div>

        {/* ── Scrollable body ── */}
        <div style={{ overflowY: "auto", flex: 1, padding: "4px 0" }}>

          {/* Standard info rows */}
          {rows.map(({ l, v, icon, color }) => (
            <div key={l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 24px", borderBottom: `1px solid ${T.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Icon name={icon} size={13} color={T.textTert} />
                <span style={{ fontSize: 13, color: T.textSec }}>{l}</span>
              </div>
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, fontWeight: 600, color, textAlign: "right", maxWidth: 260, wordBreak: "break-all" }}>{v}</span>
            </div>
          ))}

          {/* ── AI Reasoning section ── */}
          <div style={{ padding: "16px 24px", borderBottom: `1px solid ${T.border}` }}>
            {/* Section header */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8, marginBottom: 12,
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: 7,
                background: T.purpleDim,
                border: `1px solid ${T.purple}33`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Icon name="cpu" size={13} color={T.purple} strokeWidth={1.8} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: T.purple, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                AI Agent Reasoning
              </span>
              {/* Ollama badge */}
              <span style={{
                marginLeft: "auto",
                fontSize: 9, fontWeight: 700, letterSpacing: "0.08em",
                color: T.textTert,
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 4, padding: "2px 7px",
                textTransform: "uppercase",
              }}>
                Ollama · MongoDB Atlas
              </span>
            </div>

            {/* Dynamic content */}
            {renderAiReasoning()}
          </div>

        </div>

        {/* ── Footer actions ── */}
        <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 10, flexShrink: 0 }}>
          {canApprove && (
            <button onClick={() => { onApprove([tx.id]); onClose(); }}
              style={{ flex: 1, padding: "9px 0", borderRadius: 8, fontSize: 13, fontWeight: 600, background: T.successDim, color: T.success, border: `1px solid ${T.success}33`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = T.success; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.successDim; e.currentTarget.style.color = T.success; }}>
              <Icon name="checkCircle" size={14} color="currentColor" /> Approve Transaction
            </button>
          )}
          <button onClick={onClose} style={{ padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "none", color: T.textSec, border: `1px solid ${T.border}`, cursor: "pointer" }}>Close</button>
        </div>

      </div>
    </div>
  );
}

// ─── BULK APPROVE CONFIRM MODAL ───────────────────────────────────────
function BulkApproveModal({ count, ids, onConfirm, onCancel, T }) {
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const options = ["Manual verification complete", "False positive — confirmed clean", "Whitelisted entity", "Compliance override", "Other"];

  return (
    <div onClick={onCancel} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 18, width: 480, maxWidth: "100%", boxShadow: T.shadowXl, animation: "slideUp 0.2s ease", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "22px 26px 18px", borderBottom: `1px solid ${T.border}`, background: `linear-gradient(135deg,${T.successDim},transparent)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 13, background: T.successDim, border: `1px solid ${T.success}33`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 20px ${T.success}22` }}>
              <Icon name="checkCircle" size={22} color={T.success} />
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: T.text }}>Approve Transactions</div>
              <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>
                You are approving <span style={{ color: T.success, fontWeight: 700 }}>{count} transaction{count !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "20px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
          {/* IDs preview */}
          <div>
            <div style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Selected IDs</div>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 14px", maxHeight: 90, overflowY: "auto" }}>
              {ids.map(id => (
                <span key={id} style={{ display: "inline-flex", alignItems: "center", gap: 4, margin: "2px 4px", padding: "2px 8px", background: T.accentDim, border: `1px solid ${T.accent}22`, borderRadius: 5, fontSize: 11, color: T.accent, fontFamily: "'IBM Plex Mono',monospace" }}>
                  {id}
                </span>
              ))}
            </div>
          </div>

          {/* Reason */}
          <div>
            <div style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Approval Reason <span style={{ color: T.danger }}>*</span></div>
            <select value={reason} onChange={e => setReason(e.target.value)} style={{ width: "100%", background: T.surface, border: `1px solid ${reason ? T.success + "55" : T.border}`, borderRadius: 8, padding: "9px 12px", color: reason ? T.text : T.textTert, fontSize: 13, outline: "none", cursor: "pointer" }}>
              <option value="">Select a reason...</option>
              {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          {/* Notes */}
          <div>
            <div style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Additional Notes <span style={{ color: T.textTert }}>(optional)</span></div>
            <textarea value={note} onChange={e => setNote(e.target.value)}
              placeholder="Add any context or justification for this approval..."
              style={{ width: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 12px", color: T.text, fontSize: 13, outline: "none", resize: "vertical", minHeight: 72, fontFamily: "inherit" }} />
          </div>

          {/* Warning */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "11px 14px", background: T.warningDim, border: `1px solid ${T.warning}33`, borderRadius: 8 }}>
            <Icon name="alertTriangle" size={14} color={T.warning} style={{ flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: T.warning, lineHeight: 1.5 }}>
              This action will override fraud detection rules. The approval will be logged with your analyst credentials for audit purposes.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 26px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 10 }}>
          <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "none", color: T.textSec, border: `1px solid ${T.border}`, cursor: "pointer" }}>Cancel</button>
          <button onClick={() => reason && onConfirm(reason, note)} disabled={!reason}
            style={{ flex: 2, padding: "10px 0", borderRadius: 8, fontSize: 13, fontWeight: 700, background: reason ? T.success : T.successDim, color: reason ? "#fff" : T.textTert, border: `1px solid ${reason ? T.success + "55" : T.border}`, cursor: reason ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.2s", boxShadow: reason ? `0 4px 16px ${T.success}44` : "none" }}>
            <Icon name="checkCircle" size={15} color="currentColor" />
            Confirm Approval ({count})
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SUCCESS TOAST ────────────────────────────────────────────────────
function Toast({ message, count, T, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 99999, animation: "slideUp 0.25s ease" }}>
      <div style={{ background: T.card, border: `1px solid ${T.success}44`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, boxShadow: `${T.shadowLg}, 0 0 30px ${T.success}22`, minWidth: 300 }}>
        <div style={{ width: 36, height: 36, borderRadius: 9, background: T.successDim, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="checkCircle" size={18} color={T.success} strokeWidth={2} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: T.text }}>Approval Successful</div>
          <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>{count} transaction{count !== 1 ? "s" : ""} approved.</div>
        </div>
        <button onClick={onClose} style={{ marginLeft: "auto", background: "none", border: "none", color: T.textTert, cursor: "pointer", padding: 4 }}>
          <Icon name="x" size={14} color="currentColor" />
        </button>
      </div>
    </div>
  );
}

// ─── PROFILE DROPDOWN ─────────────────────────────────────────────────
function ProfileDropdown({ onClose, T }) {
  const ref = useRef(null);
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onClose]);

  return (
    <div ref={ref} style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 12, width: 242, boxShadow: T.shadowXl, zIndex: 999, overflow: "hidden", animation: "slideUp 0.15s ease" }}>
      <div style={{ padding: "16px 16px 14px", borderBottom: `1px solid ${T.border}`, background: T.accentDim }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: 11, background: "linear-gradient(135deg,#6366f1,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: "#fff", flexShrink: 0 }}>TK</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>Tanishq Kathar</div>
            <div style={{ fontSize: 11, color: T.textSec, marginTop: 1 }}>Senior Risk Analyst</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.success }} />
              <span style={{ fontSize: 10, color: T.success, fontWeight: 600 }}>Online</span>
            </div>
          </div>
        </div>
      </div>
      {[{ icon: "user", label: "View Profile" }, { icon: "settings", label: "Preferences" }, { icon: "activity", label: "Activity Log" }].map(({ icon, label }) => (
        <button key={label} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 16px", background: "none", border: "none", color: T.textSec, fontSize: 13, cursor: "pointer", textAlign: "left" }}
          onMouseEnter={e => e.currentTarget.style.background = T.surface}
          onMouseLeave={e => e.currentTarget.style.background = "none"}>
          <Icon name={icon} size={14} color="currentColor" />{label}
        </button>
      ))}
      <div style={{ height: 1, background: T.border, margin: "4px 0" }} />
      <button style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 16px", background: "none", border: "none", color: T.danger, fontSize: 13, cursor: "pointer" }}
        onMouseEnter={e => e.currentTarget.style.background = T.dangerDim}
        onMouseLeave={e => e.currentTarget.style.background = "none"}>
        <Icon name="logOut" size={14} color="currentColor" /> Sign Out
      </button>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────
function Navbar({ onBack }) {
  const { T, theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 200, background: T.navBg, backdropFilter: "blur(20px)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", padding: "0 24px", height: 58, boxShadow: T.shadow }}>
      {/* Back button */}
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, background: T.card, border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: 500, marginRight: 20, transition: "all 0.15s" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; }}>
        <Icon name="arrowLeft" size={14} color="currentColor" strokeWidth={2} /> Back to Dashboard
      </button>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(59,130,246,0.4)" }}>
          <Icon name="shield" size={17} color="#fff" strokeWidth={2} />
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: T.text, fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em", lineHeight: 1 }}>Astra<span style={{ color: T.accent }}>Guard</span></div>
          <div style={{ fontSize: 9, color: T.textTert, letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 1 }}>Transaction Review</div>
        </div>
      </div>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={toggleTheme} style={{ display: "flex", alignItems: "center", gap: 7, background: T.card, border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 7, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 500 }}>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={14} color="currentColor" strokeWidth={2} />
          {theme === "dark" ? "Light" : "Dark"}
        </button>
        <div style={{ position: "relative" }}>
          <button onClick={() => setProfileOpen(v => !v)} style={{ width: 34, height: 34, borderRadius: 7, background: "linear-gradient(135deg,#6366f1,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff", cursor: "pointer", border: `2px solid ${profileOpen ? T.accent : T.border}` }}>TK</button>
          {profileOpen && <ProfileDropdown onClose={() => setProfileOpen(false)} T={T} />}
        </div>
      </div>
    </nav>
  );
}

// ─── STATS STRIP ──────────────────────────────────────────────────────
function StatsStrip({ transactions, selected, T }) {
  const flaggedCount  = transactions.filter(t => t.status === "flagged").length;
  const blockedCount  = transactions.filter(t => t.status === "blocked").length;
  const approvedCount = transactions.filter(t => t.status === "success").length;
  const stats = [
    { label: "Total Under Review", value: flaggedCount + blockedCount, color: T.text, icon: "layers", bg: T.surface },
    { label: "Flagged",            value: flaggedCount,                color: T.warning, icon: "alertTriangle", bg: T.warningDim },
    { label: "Blocked",            value: blockedCount,                color: T.danger,  icon: "ban",           bg: T.dangerDim },
    { label: "Approved Today",     value: approvedCount,              color: T.success, icon: "checkCircle",   bg: T.successDim },
    { label: "Selected",           value: selected,                   color: T.accent,  icon: "squareCheck",   bg: T.accentDim },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, marginBottom: 20 }}>
      {stats.map(({ label, value, color, icon, bg }) => (
        <div key={label} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "16px 18px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name={icon} size={17} color={color} strokeWidth={1.8} />
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color, fontFamily: "'IBM Plex Mono',monospace", lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 10, color: T.textTert, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── FILTER BAR ───────────────────────────────────────────────────────
function FilterBar({ filters, onChange, onReset, T }) {
  const is = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 7, padding: "7px 11px", color: T.text, fontSize: 12, outline: "none" };
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <Icon name="filter" size={13} color={T.textTert} />
        <span style={{ fontSize: 12, color: T.textTert, fontWeight: 500 }}>Filters</span>
      </div>
      {/* Status tabs */}
      <div style={{ display: "flex", gap: 4 }}>
        {["all", "flagged", "blocked"].map(s => (
          <button key={s} onClick={() => onChange("status", s === "all" ? "" : s)}
            style={{ padding: "5px 12px", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", border: `1px solid ${filters.status === (s === "all" ? "" : s) ? T.accent + "66" : T.border}`, background: filters.status === (s === "all" ? "" : s) ? T.accentDim : "none", color: filters.status === (s === "all" ? "" : s) ? T.accent : T.textSec, transition: "all 0.15s" }}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      {/* Risk filter */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 12, color: T.textTert }}>Risk ≥</span>
        <input type="number" value={filters.risk} onChange={e => onChange("risk", e.target.value)} placeholder="0.0" min="0" max="1" step="0.1" style={{ ...is, width: 68 }} />
      </div>
      {/* Search */}
      <div style={{ display: "flex", alignItems: "center", gap: 7, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 7, padding: "7px 11px", flex: 1, minWidth: 200 }}>
        <Icon name="search" size={13} color={T.textTert} />
        <input type="text" value={filters.search} onChange={e => onChange("search", e.target.value)} placeholder="Search by TX ID or sender..."
          style={{ background: "none", border: "none", color: T.text, fontSize: 12, outline: "none", flex: 1, minWidth: 0 }} />
      </div>
      <button onClick={onReset} style={{ background: T.accentDim, border: `1px solid ${T.accent}33`, color: T.accent, borderRadius: 7, padding: "7px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Reset</button>
    </div>
  );
}

// ─── MAIN REVIEW TABLE ────────────────────────────────────────────────
function ReviewTable({ transactions, selected, onSelect, onSelectAll, onViewDetail, T }) {
  const allActionable = transactions.filter(t => t.status !== "success");
  const allSelected   = allActionable.length > 0 && allActionable.every(t => selected.has(t.id));
  const someSelected  = allActionable.some(t => selected.has(t.id)) && !allSelected;

  const ROW_H = 52;

  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="activity" size={15} color={T.accent} />
          Transaction Review Queue
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: T.dangerDim, border: `1px solid ${T.danger}33`, color: T.danger, borderRadius: 4, padding: "2px 7px", fontSize: 10, fontWeight: 700 }}>
            <LiveDot color={T.danger} /> PENDING REVIEW
          </span>
        </div>
        <span style={{ fontSize: 11, color: T.textTert }}>{transactions.length} transactions</span>
      </div>

      {/* Thead */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              <th style={{ padding: "10px 16px", background: T.surface, borderBottom: `1px solid ${T.border}`, width: 48, position: "sticky", top: 0, zIndex: 1 }}>
                <Checkbox checked={allSelected} indeterminate={someSelected} onChange={() => onSelectAll(allActionable.map(t => t.id), !allSelected)} T={T} />
              </th>
              {["TX ID", "Sender", "Amount", "Location", "Risk Score", "Status", "Rules", "Timestamp", "Actions"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", background: T.surface, color: T.textTert, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, whiteSpace: "nowrap", borderBottom: `1px solid ${T.border}`, position: "sticky", top: 0, zIndex: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
        </table>
      </div>

      {/* Scrollable tbody */}
      <div style={{ overflowY: "auto", maxHeight: `${ROW_H * 12}px`, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <tbody>
            {transactions.map(t => {
              const isActionable = t.status !== "success";
              const isSelected   = selected.has(t.id);
              const riskC = t.risk >= 0.8 ? T.danger : t.risk >= 0.5 ? T.warning : T.success;
              return (
                <tr key={t.id}
                  style={{ borderBottom: `1px solid ${T.border}`, background: isSelected ? `${T.accent}08` : "transparent", transition: "background 0.1s", cursor: "default" }}
                  onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = T.cardHover; }}
                  onMouseLeave={e => { e.currentTarget.style.background = isSelected ? `${T.accent}08` : "transparent"; }}>
                  {/* Checkbox */}
                  <td style={{ padding: "12px 16px", width: 48 }}>
                    {isActionable
                      ? <Checkbox checked={isSelected} onChange={() => onSelect(t.id)} T={T} />
                      : <span style={{ display: "inline-flex", width: 18, height: 18, borderRadius: 5, background: T.successDim, border: `1px solid ${T.success}33`, alignItems: "center", justifyContent: "center" }}>
                          <Icon name="check" size={10} color={T.success} strokeWidth={3} />
                        </span>
                    }
                  </td>
                  {/* TX ID */}
                  <td style={{ padding: "12px 14px", whiteSpace: "nowrap", minWidth: 130 }}>
                    <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.accent, fontWeight: 500 }}>{t.id}</span>
                  </td>
                  {/* Sender */}
                  <td style={{ padding: "12px 14px", minWidth: 110 }}>
                    <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.textSec }}>{t.sender}</span>
                  </td>
                  {/* Amount */}
                  <td style={{ padding: "12px 14px", minWidth: 120 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{fmtAmt(t.amount)}</span>
                  </td>
                  {/* Location */}
                  <td style={{ padding: "12px 14px", minWidth: 140 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <Icon name="mapPin" size={11} color={T.textTert} />
                      <span style={{ fontSize: 12, color: T.textSec }}>{t.location}</span>
                    </div>
                  </td>
                  {/* Risk */}
                  <td style={{ padding: "12px 14px", minWidth: 130 }}>
                    <RiskPill value={t.risk} T={T} />
                  </td>
                  {/* Status */}
                  <td style={{ padding: "12px 14px", minWidth: 110 }}>
                    <StatusBadge status={t.status} />
                  </td>
                  {/* Rules */}
                  <td style={{ padding: "12px 14px", minWidth: 150 }}>
                    {t.rules?.length > 0
                      ? <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                          {t.rules.map(r => (
                            <span key={r} style={{ padding: "1px 7px", borderRadius: 4, background: T.dangerDim, border: `1px solid ${T.danger}22`, color: T.danger, fontSize: 10, fontWeight: 600, fontFamily: "'IBM Plex Mono',monospace" }}>{r}</span>
                          ))}
                        </div>
                      : <span style={{ fontSize: 11, color: T.textTert }}>—</span>
                    }
                  </td>
                  {/* Time */}
                  <td style={{ padding: "12px 14px", minWidth: 90 }}>
                    <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.textTert }}>{fmtTs(t.ts)}</span>
                  </td>
                  {/* Actions */}
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => onViewDetail(t)}
                        style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: `1px solid ${T.border}`, color: T.accent, borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontWeight: 500, whiteSpace: "nowrap", transition: "all 0.15s" }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.background = T.accentDim; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = "none"; }}>
                        <Icon name="eye" size={11} color="currentColor" /> View
                      </button>
                      {isActionable && (
                        <button onClick={() => onSelect(t.id)}
                          style={{ display: "flex", alignItems: "center", gap: 5, background: isSelected ? T.accentDim : "none", border: `1px solid ${isSelected ? T.accent + "55" : T.border}`, color: isSelected ? T.accent : T.textSec, borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontWeight: 500, whiteSpace: "nowrap", transition: "all 0.15s" }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent + "44"; e.currentTarget.style.color = T.accent; }}
                          onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; } }}>
                          <Icon name={isSelected ? "check" : "squareCheck"} size={11} color="currentColor" strokeWidth={2.5} />
                          {isSelected ? "Selected" : "Select"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={{ padding: "10px 20px", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, color: T.textTert }}>Showing {transactions.length} transactions</span>
        <span style={{ fontSize: 11, color: T.textTert, display: "flex", alignItems: "center", gap: 5 }}>
          <Icon name="info" size={12} color={T.textTert} /> Use checkboxes to select multiple for bulk approval
        </span>
      </div>
    </div>
  );
}

// ─── FLOATING BULK ACTION BAR ─────────────────────────────────────────
function BulkActionBar({ selectedCount, onApprove, onClear, T }) {
  if (selectedCount === 0) return null;
  return (
    <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 1000, animation: "slideUp 0.25s ease" }}>
      <div style={{ background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 14, padding: "14px 20px", display: "flex", alignItems: "center", gap: 16, boxShadow: T.shadowXl, backdropFilter: "blur(20px)" }}>
        {/* Count badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: T.accentDim, border: `1px solid ${T.accent}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="squareCheck" size={17} color={T.accent} />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: T.text, fontFamily: "'IBM Plex Mono',monospace" }}>{selectedCount} selected</div>
            <div style={{ fontSize: 11, color: T.textSec }}>transactions queued for action</div>
          </div>
        </div>

        <div style={{ width: 1, height: 36, background: T.border }} />

        {/* Approve button */}
        <button onClick={onApprove}
          style={{ display: "flex", alignItems: "center", gap: 8, background: `linear-gradient(135deg,${T.success},#047857)`, color: "#fff", border: "none", borderRadius: 9, padding: "10px 22px", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 16px ${T.success}44`, transition: "all 0.2s", letterSpacing: "0.01em" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = `0 6px 24px ${T.success}55`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 4px 16px ${T.success}44`; }}>
          <Icon name="checkCircle" size={16} color="#fff" strokeWidth={2.5} />
          Approve All ({selectedCount})
        </button>

        {/* Clear */}
        <button onClick={onClear}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 8, padding: "9px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", transition: "all 0.15s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = T.danger + "55"; e.currentTarget.style.color = T.danger; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; }}>
          <Icon name="x" size={13} color="currentColor" strokeWidth={2.5} /> Clear
        </button>
      </div>
    </div>
  );
}

// ─── AUDIT LOG SIDEBAR ────────────────────────────────────────────────
function AuditLog({ log, T }) {
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
      <div style={{ padding: "14px 18px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 8 }}>
        <Icon name="layers" size={14} color={T.accent} />
        <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Approval Audit Log</span>
        <span style={{ marginLeft: "auto", background: T.accentDim, color: T.accent, borderRadius: 4, padding: "1px 7px", fontSize: 10, fontWeight: 700 }}>{log.length}</span>
      </div>
      <div style={{ maxHeight: 420, overflowY: "auto", padding: "8px 0" }}>
        {log.length === 0 ? (
          <div style={{ padding: "28px 18px", textAlign: "center" }}>
            <Icon name="clock" size={24} color={T.textTert} />
            <div style={{ fontSize: 12, color: T.textTert, marginTop: 8 }}>No approvals yet</div>
          </div>
        ) : (
          log.map((entry, i) => (
            <div key={i} style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 22, height: 22, borderRadius: 5, background: T.successDim, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name="checkCircle" size={11} color={T.success} strokeWidth={2.5} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: T.success }}>Approved</span>
                </div>
                <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: T.textTert }}>{fmtTs(entry.ts)}</span>
              </div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", paddingLeft: 28 }}>
                {entry.ids.map(id => (
                  <span key={id} style={{ padding: "1px 6px", borderRadius: 4, background: T.accentDim, color: T.accent, fontSize: 10, fontFamily: "'IBM Plex Mono',monospace", border: `1px solid ${T.accent}22` }}>{id}</span>
                ))}
              </div>
              <div style={{ paddingLeft: 28 }}>
                <span style={{ fontSize: 11, color: T.textSec }}>Reason: <span style={{ color: T.text }}>{entry.reason}</span></span>
              </div>
              {entry.note && <div style={{ paddingLeft: 28 }}><span style={{ fontSize: 11, color: T.textTert }}>Note: {entry.note}</span></div>}
              <div style={{ paddingLeft: 28 }}>
                <span style={{ fontSize: 10, color: T.textTert }}>By: <span style={{ color: T.accent }}>Tanishq Kathar</span> · Senior Risk Analyst</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── MAIN REVIEW PAGE ─────────────────────────────────────────────────
export default function TransactionReviewPage({ onBack, initialTransactions }) {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("ag-theme") || "dark"; } catch { return "dark"; } });
  const toggleTheme = () => { const n = theme === "dark" ? "light" : "dark"; setTheme(n); try { localStorage.setItem("ag-theme", n); } catch {} };
  const T = THEMES[theme];

  // Use passed transactions or generate mock data
  const [transactions, setTransactions] = useState(() => {
    if (initialTransactions && initialTransactions.length > 0) {
      return initialTransactions.filter(t => t.status === "flagged" || t.status === "blocked");
    }
    return generateMockTransactions(60).filter(t => t.status !== "success");
  });

  const [selected,    setSelected]    = useState(new Set());
  const [filters,     setFilters]     = useState({ status: "", risk: "", search: "" });
  const [detailTx,    setDetailTx]    = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingIds,  setPendingIds]  = useState([]);
  const [auditLog,    setAuditLog]    = useState([]);
  const [toast,       setToast]       = useState(null);

  const ctx = { T, theme, toggleTheme };

  // Filtered view
  const filtered = transactions.filter(t => {
    if (filters.status && t.status !== filters.status) return false;
    if (filters.risk   && t.risk < parseFloat(filters.risk)) return false;
    if (filters.search && !t.id.toLowerCase().includes(filters.search.toLowerCase()) && !t.sender.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  // Checkbox logic
  const toggleSelect = useCallback((id) => {
    setSelected(prev => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
  }, []);

  const selectAll = useCallback((ids, select) => {
    setSelected(prev => {
      const n = new Set(prev);
      ids.forEach(id => select ? n.add(id) : n.delete(id));
      return n;
    });
  }, []);

  // Trigger approve flow
  const initiateApprove = (ids) => { setPendingIds(ids); setShowConfirm(true); };
  const handleBulkApprove = () => initiateApprove([...selected].filter(id => transactions.find(t => t.id === id && t.status !== "success")));

  // Confirm & apply
  const confirmApprove = (reason, note) => {
    const ids = pendingIds;
    setTransactions(prev => prev.map(t => ids.includes(t.id) ? { ...t, status: "success", rules: [], risk: Math.max(0, t.risk - 0.4) } : t));
    setSelected(prev => { const n = new Set(prev); ids.forEach(id => n.delete(id)); return n; });
    setAuditLog(prev => [{ ids, reason, note, ts: new Date(), analyst: "Tanishq Kathar" }, ...prev]);
    setToast({ count: ids.length });
    setShowConfirm(false);
    setPendingIds([]);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    body{background:${T.bg};color:${T.text};font-family:'Outfit',sans-serif;overflow-x:hidden;transition:background 0.25s,color 0.25s;-webkit-font-smoothing:antialiased;}
    body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(${T.gridLine} 1px,transparent 1px),linear-gradient(90deg,${T.gridLine} 1px,transparent 1px);background-size:40px 40px;}
    ::-webkit-scrollbar{width:4px;height:4px;}
    ::-webkit-scrollbar-track{background:transparent;}
    ::-webkit-scrollbar-thumb{background:${T.borderStrong};border-radius:4px;}
    input::placeholder{color:${T.textTert};}
    select option{background:${T.card};color:${T.text};}
    textarea{font-family:'Outfit',sans-serif;color:${T.text};}
    textarea::placeholder{color:${T.textTert};}
    input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
    @keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
    @keyframes pingDot{0%{transform:scale(1);opacity:0.75}100%{transform:scale(2.2);opacity:0}}
  `;

  return (
    <AppCtx.Provider value={ctx}>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: T.bg }}>
        <Navbar onBack={onBack || (() => window.history.back())} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1720, margin: "0 auto", padding: "22px 24px" }}>
          {/* Page title */}
          <div style={{ marginBottom: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: T.warningDim, border: `1px solid ${T.warning}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="alertTriangle" size={19} color={T.warning} />
              </div>
              <div>
                <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text, fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>Transaction Review Center</h1>
                <p style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>Review flagged and blocked transactions · Select multiple to bulk approve</p>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: T.warningDim, border: `1px solid ${T.warning}33`, borderRadius: 8 }}>
                <LiveDot color={T.warning} />
                <span style={{ fontSize: 12, fontWeight: 600, color: T.warning }}>AWAITING REVIEW</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <StatsStrip transactions={[...transactions, ...auditLog.flatMap(e => e.ids.map(id => ({ id, status: "success" })))]} selected={selected.size} T={T} />

          {/* Layout: main + sidebar */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 18, alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {/* Filters */}
              <FilterBar filters={filters} onChange={(k, v) => setFilters(p => ({ ...p, [k]: v }))} onReset={() => setFilters({ status: "", risk: "", search: "" })} T={T} />
              {/* Table */}
              <ReviewTable
                transactions={filtered}
                selected={selected}
                onSelect={toggleSelect}
                onSelectAll={selectAll}
                onViewDetail={setDetailTx}
                T={T}
              />
            </div>

            {/* Audit log sidebar */}
            <div style={{ position: "sticky", top: 78 }}>
              <AuditLog log={auditLog} T={T} />
            </div>
          </div>
        </div>

        {/* Floating bulk action bar */}
        <BulkActionBar
          selectedCount={selected.size}
          onApprove={handleBulkApprove}
          onClear={() => setSelected(new Set())}
          T={T}
        />

        {/* Modals */}
        {detailTx && (
          <TxDetailModal
            tx={detailTx}
            onClose={() => setDetailTx(null)}
            onApprove={(ids) => initiateApprove(ids)}
            T={T}
          />
        )}
        {showConfirm && (
          <BulkApproveModal
            count={pendingIds.length}
            ids={pendingIds}
            onConfirm={confirmApprove}
            onCancel={() => { setShowConfirm(false); setPendingIds([]); }}
            T={T}
          />
        )}
        {toast && (
          <Toast
            count={toast.count}
            T={T}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </AppCtx.Provider>
  );
}