
// import { useState, useEffect, useRef, useContext, createContext } from "react";
// import {
//   LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
//   XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
//   Area, AreaChart, ScatterChart, Scatter, ZAxis,
// } from "recharts";
// import { connectWebSocket, disconnectWebSocket } from "../services/websocket";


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
// const useTheme = () => { const a = useApp(); return { T:a.T, theme:a.theme, toggleTheme:a.toggleTheme }; };

// // ─── DATA SERVICE ─────────────────────────────────────────────────────
// const API = "http://localhost:8083";
// const LOCS = [
//   "New York, US","London, UK","Pune, In","Nashik, In",
//   "Mumbai, IN","Akola, In","Sambhajinagar, In","Nagpur, In",
//   "Frankfurt, DE","Sydney, AU","Ayodya, In","Amsterdam, NL",
// ];
// const rand    = (a,b) => Math.random()*(b-a)+a;
// const randInt = (a,b) => Math.floor(rand(a,b));

// const DS = {
//   async get(path)  { try { const r=await fetch(`${API}${path}`); return r.json(); } catch { return null; } },
//   getTransactions: () => DS.get("/transactions/dashboard?limit=150").then(d=>(d||[]).map(r=>({...r,ts:new Date(r.ts)}))),
//   getKPIs:         () => DS.get("/transactions/dashboard/kpis").then(d=>d||{}),
//   getTimeSeries:   () => DS.get("/transactions/dashboard/timeseries").then(d=>d||[]),
//   getHourlyStats:  () => DS.get("/transactions/dashboard/hourly").then(d=>d||[]),
//   getSenderVelocity: () => DS.get("/transactions/dashboard/sender-velocity").then(d=>d||[]),
// };

// // ─── HELPERS ──────────────────────────────────────────────────────────
// const fmtAmt  = v => "₹"+Number(v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
// const fmtTs   = d => new Date(d).toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
// const fmtDate = d => new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});
// const ttStyle = T => ({ backgroundColor:T.card, border:`1px solid ${T.borderStrong}`, borderRadius:8, fontSize:12, color:T.text, boxShadow:T.shadowLg, padding:"8px 12px" });
// function useRiskColor() { const {T}=useTheme(); return r=>r>=0.8?T.danger:r>=0.5?T.warning:T.success; }

// // ─── SVG ICON LIB ─────────────────────────────────────────────────────
// const PATHS = {
//   shield:        <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
//   creditCard:    <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
//   alertTriangle: <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
//   ban:           <><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></>,
//   percent:       <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
//   target:        <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
//   zap:           <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
//   activity:      <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>,
//   trendingUp:    <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
//   trendingDown:  <><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></>,
//   globe:         <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></>,
//   barChart2:     <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
//   filter:        <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
//   search:        <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
//   bell:          <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
//   sun:           <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
//   moon:          <><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></>,
//   checkCircle:   <><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
//   clock:         <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
//   eye:           <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
//   layers:        <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
//   cpu:           <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
//   wifi:          <><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></>,
//   mapPin:        <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
//   user:          <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
//   logOut:        <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
//   settings:      <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
//   refresh:       <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></>,
//   x:             <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
//   info:          <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
//   users:         <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
//   send:          <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
//   externalLink:  <><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
// };
// const Icon = ({name,size=16,color="currentColor",strokeWidth=1.5}) => (
//   <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
//     stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
//     style={{display:"inline-block",flexShrink:0}}>
//     {PATHS[name]||null}
//   </svg>
// );

// // ─── ATOMS ────────────────────────────────────────────────────────────
// function LiveDot({color}) {
//   const {T}=useTheme(); const c=color||T.success;
//   return (
//     <span style={{position:"relative",display:"inline-flex",width:8,height:8}}>
//       <span style={{position:"absolute",inset:0,borderRadius:"50%",background:c,opacity:0.4,animation:"pingDot 1.5s ease-out infinite"}}/>
//       <span style={{position:"relative",borderRadius:"50%",width:8,height:8,background:c}}/>
//     </span>
//   );
// }

// function SectionLabel({children,action}) {
//   const {T}=useTheme();
//   return (
//     <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
//       <div style={{fontSize:11,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:T.textTert,display:"flex",alignItems:"center",gap:8}}>{children}</div>
//       {action}
//     </div>
//   );
// }

// function StatusBadge({status}) {
//   const {T}=useTheme();
//   const C={success:{color:T.success,bg:T.successDim,label:"Approved",icon:"checkCircle"},flagged:{color:T.warning,bg:T.warningDim,label:"Flagged",icon:"alertTriangle"},blocked:{color:T.danger,bg:T.dangerDim,label:"Blocked",icon:"ban"}};
//   const c=C[status]||C.success;
//   return (
//     <span style={{display:"inline-flex",alignItems:"center",gap:5,padding:"3px 10px",borderRadius:6,fontSize:11,fontWeight:600,letterSpacing:"0.02em",background:c.bg,color:c.color,border:`1px solid ${c.color}22`}}>
//       <Icon name={c.icon} size={11} color={c.color} strokeWidth={2.5}/>{c.label}
//     </span>
//   );
// }

// function RiskPill({value}) {
//   const {T}=useTheme(); const rc=useRiskColor(); const c=rc(value);
//   return (
//     <div style={{display:"flex",alignItems:"center",gap:8}}>
//       <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:13,fontWeight:600,color:c,minWidth:40}}>{value?.toFixed(3)}</span>
//       <div style={{width:48,height:4,borderRadius:2,background:T.border,overflow:"hidden"}}>
//         <div style={{width:`${Math.round(value*100)}%`,height:"100%",borderRadius:2,background:c,transition:"width 0.3s"}}/>
//       </div>
//     </div>
//   );
// }

// // ─── TX DETAIL MODAL ──────────────────────────────────────────────────
// function TxDetailModal({tx,onClose}) {
//   const {T}=useTheme(); const rc=useRiskColor();
//   if (!tx) return null;
//   const c=rc(tx.risk); const isB=tx.status==="blocked"; const isF=tx.status==="flagged";
//   const rows=[
//     {l:"Transaction ID",v:tx.id,                              icon:"creditCard",  color:T.accent},
//     {l:"Sender",        v:tx.sender,                          icon:"send",        color:T.text},
//     {l:"Amount",        v:fmtAmt(tx.amount),                  icon:"trendingUp",  color:T.text},
//     {l:"Location",      v:tx.location,                        icon:"mapPin",      color:T.text},
//     {l:"Risk Score",    v:tx.risk?.toFixed(4),                icon:"target",      color:c},
//     {l:"Status",        v:tx.status?.toUpperCase(),           icon:"checkCircle", color:isB?T.danger:isF?T.warning:T.success},
//     {l:"Timestamp",     v:fmtDate(tx.ts),                     icon:"clock",       color:T.text},
//     {l:"Fraud Model",   v:"XGBoost v4.2.1",                   icon:"cpu",         color:T.textSec},
//     {l:"Latency",       v:`${randInt(12,55)}ms`,              icon:"zap",         color:T.textSec},
//     {l:"Rule Triggers", v:tx.risk>0.8?"VEL-01, LOC-03, AMT-07":tx.risk>0.5?"LOC-03":"None", icon:"info", color:c},
//     {l:"Network Flag",  v:tx.risk>0.8?"Tor Exit Node Detected":"Clean", icon:"wifi", color:tx.risk>0.8?T.danger:T.success},
//   ];
//   return (
//     <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,0.72)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
//       <div onClick={e=>e.stopPropagation()} style={{background:T.card,border:`1px solid ${T.borderStrong}`,borderRadius:16,width:520,maxWidth:"100%",boxShadow:T.shadowXl,animation:"slideUp 0.2s ease",overflow:"hidden",maxHeight:"90vh",display:"flex",flexDirection:"column"}}>
//         {/* Header */}
//         <div style={{padding:"20px 24px",borderBottom:`1px solid ${T.border}`,background:`linear-gradient(135deg,${T.accentDim},transparent)`,flexShrink:0}}>
//           <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
//             <div style={{display:"flex",alignItems:"center",gap:12}}>
//               <div style={{width:40,height:40,borderRadius:10,background:isB?T.dangerDim:isF?T.warningDim:T.accentDim,border:`1px solid ${isB?T.danger:isF?T.warning:T.accent}33`,display:"flex",alignItems:"center",justifyContent:"center"}}>
//                 <Icon name={isB?"ban":isF?"alertTriangle":"checkCircle"} size={19} color={isB?T.danger:isF?T.warning:T.accent}/>
//               </div>
//               <div>
//                 <div style={{fontSize:16,fontWeight:700,color:T.text}}>Transaction Details</div>
//                 <div style={{fontSize:11,color:T.textSec,fontFamily:"'IBM Plex Mono',monospace",marginTop:2}}>{tx.id}</div>
//               </div>
//             </div>
//             <button onClick={onClose} style={{background:"none",border:`1px solid ${T.border}`,color:T.textSec,borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
//               <Icon name="x" size={14} color="currentColor"/>
//             </button>
//           </div>
//           {/* Risk bar */}
//           <div style={{marginTop:16}}>
//             <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
//               <span style={{fontSize:11,color:T.textTert,letterSpacing:"0.06em",textTransform:"uppercase"}}>Risk Score</span>
//               <span style={{fontSize:13,fontWeight:700,color:c,fontFamily:"'IBM Plex Mono',monospace"}}>{tx.risk?.toFixed(4)}</span>
//             </div>
//             <div style={{height:6,borderRadius:3,background:T.border}}>
//               <div style={{width:`${tx.risk*100}%`,height:"100%",borderRadius:3,background:`linear-gradient(90deg,${T.success},${T.warning} 50%,${T.danger})`,transition:"width 0.6s ease"}}/>
//             </div>
//           </div>
//         </div>
//         {/* Scrollable rows */}
//         <div style={{overflowY:"auto",flex:1,padding:"4px 0"}}>
//           {rows.map(({l,v,icon,color})=>(
//             <div key={l} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 24px",borderBottom:`1px solid ${T.border}`}}>
//               <div style={{display:"flex",alignItems:"center",gap:8}}>
//                 <Icon name={icon} size={13} color={T.textTert}/>
//                 <span style={{fontSize:13,color:T.textSec}}>{l}</span>
//               </div>
//               <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,fontWeight:600,color,textAlign:"right",maxWidth:240,wordBreak:"break-all"}}>{v}</span>
//             </div>
//           ))}
//         </div>
//         {/* Footer actions */}
//         <div style={{padding:"16px 24px",borderTop:`1px solid ${T.border}`,display:"flex",gap:10,flexShrink:0}}>
//           <button style={{flex:1,padding:"9px 0",borderRadius:8,fontSize:13,fontWeight:600,background:T.dangerDim,color:T.danger,border:`1px solid ${T.danger}33`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6,transition:"all 0.15s"}}
//             onMouseEnter={e=>{e.currentTarget.style.background=T.danger;e.currentTarget.style.color="#fff";}}
//             onMouseLeave={e=>{e.currentTarget.style.background=T.dangerDim;e.currentTarget.style.color=T.danger;}}>
//             <Icon name="ban" size={14} color="currentColor"/> Escalate Block
//           </button>
//           <button style={{flex:1,padding:"9px 0",borderRadius:8,fontSize:13,fontWeight:600,background:T.accentDim,color:T.accent,border:`1px solid ${T.accent}33`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6,transition:"all 0.15s"}}
//             onMouseEnter={e=>{e.currentTarget.style.background=T.accent;e.currentTarget.style.color="#fff";}}
//             onMouseLeave={e=>{e.currentTarget.style.background=T.accentDim;e.currentTarget.style.color=T.accent;}}>
//             <Icon name="checkCircle" size={14} color="currentColor"/> Mark Safe
//           </button>
//           <button onClick={onClose} style={{padding:"9px 18px",borderRadius:8,fontSize:13,fontWeight:600,background:"none",color:T.textSec,border:`1px solid ${T.border}`,cursor:"pointer"}}>Close</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── PROFILE DROPDOWN ─────────────────────────────────────────────────
// function ProfileDropdown({onClose}) {
//   const {T}=useTheme(); const ref=useRef(null);
//   useEffect(()=>{
//     const h=e=>{if(ref.current&&!ref.current.contains(e.target))onClose();};
//     document.addEventListener("mousedown",h);
//     return()=>document.removeEventListener("mousedown",h);
//   },[onClose]);
//   const menuItems=[{icon:"user",label:"View Profile"},{icon:"settings",label:"Preferences"},{icon:"activity",label:"Activity Log"}];
//   return (
//     <div ref={ref} style={{position:"absolute",top:"calc(100% + 8px)",right:0,background:T.card,border:`1px solid ${T.borderStrong}`,borderRadius:12,width:242,boxShadow:T.shadowXl,zIndex:999,overflow:"hidden",animation:"slideUp 0.15s ease"}}>
//       {/* Profile card */}
//       <div style={{padding:"16px 16px 14px",borderBottom:`1px solid ${T.border}`,background:T.accentDim}}>
//         <div style={{display:"flex",alignItems:"center",gap:10}}>
//           <div style={{width:44,height:44,borderRadius:11,background:"linear-gradient(135deg,#6366f1,#3b82f6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:800,color:"#fff",flexShrink:0,boxShadow:"0 2px 10px rgba(99,102,241,0.45)"}}>TK</div>
//           <div>
//             <div style={{fontSize:14,fontWeight:700,color:T.text}}>Tanishq Kathar</div>
//             <div style={{fontSize:11,color:T.textSec,marginTop:1}}>Senior Risk Analyst</div>
//             <div style={{display:"flex",alignItems:"center",gap:4,marginTop:4}}>
//               <div style={{width:6,height:6,borderRadius:"50%",background:T.success,flexShrink:0}}/>
//               <span style={{fontSize:10,color:T.success,fontWeight:600}}>Online</span>
//             </div>
//           </div>
//         </div>
//       </div>
//       {menuItems.map(({icon,label})=>(
//         <button key={label} style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"10px 16px",background:"none",border:"none",color:T.textSec,fontSize:13,cursor:"pointer",textAlign:"left",transition:"background 0.1s"}}
//           onMouseEnter={e=>e.currentTarget.style.background=T.surface}
//           onMouseLeave={e=>e.currentTarget.style.background="none"}>
//           <Icon name={icon} size={14} color="currentColor"/>{label}
//         </button>
//       ))}
//       <div style={{height:1,background:T.border,margin:"4px 0"}}/>
//       <button onClick={()=>{window.location.href="/";}} style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"10px 16px",background:"none",border:"none",color:T.danger,fontSize:13,cursor:"pointer",textAlign:"left",transition:"background 0.1s"}}
//         onMouseEnter={e=>e.currentTarget.style.background=T.dangerDim}
//         onMouseLeave={e=>e.currentTarget.style.background="none"}>
//         <Icon name="logOut" size={14} color="currentColor"/> Sign Out
//       </button>
//     </div>
//   );
// }

// // ─── NAVBAR ───────────────────────────────────────────────────────────
// function Navbar({eventsToday,sidebarOpen,setSidebarOpen,alertCount}) {
//   const {T,theme,toggleTheme}=useTheme();
//   const [profileOpen,setProfileOpen]=useState(false);
//   return (
//     <nav style={{position:"sticky",top:0,zIndex:200,background:T.navBg,backdropFilter:"blur(20px) saturate(180%)",WebkitBackdropFilter:"blur(20px) saturate(180%)",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",padding:"0 24px",height:58,boxShadow:T.shadow}}>
//       {/* Logo */}
//       <div style={{display:"flex",alignItems:"center",gap:10,marginRight:32,flexShrink:0}}>
//         <div style={{width:34,height:34,borderRadius:9,background:"linear-gradient(135deg,#3b82f6,#1d4ed8)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(59,130,246,0.4)"}}>
//           <Icon name="shield" size={17} color="#fff" strokeWidth={2}/>
//         </div>
//         <div>
//           <div style={{fontSize:15,fontWeight:700,color:T.text,fontFamily:"'Syne',sans-serif",letterSpacing:"-0.02em",lineHeight:1}}>Astra<span style={{color:T.accent}}>Guard</span></div>
//           <div style={{fontSize:9,color:T.textTert,letterSpacing:"0.15em",textTransform:"uppercase",marginTop:1}}>Risk Intelligence</div>
//         </div>
//       </div>
//       <div style={{width:1,height:28,background:T.border,marginRight:24,flexShrink:0}}/>
//       {/* Live badge */}
//       <div style={{display:"flex",alignItems:"center",gap:7,padding:"5px 12px",borderRadius:6,background:T.successDim,border:`1px solid ${T.success}22`,flexShrink:0}}>
//         <LiveDot color={T.success}/>
//         <span style={{fontSize:11,fontWeight:600,color:T.success,letterSpacing:"0.06em"}}>LIVE</span>
//       </div>
//       {/* Stats strip */}
//       <div style={{display:"flex",alignItems:"center",marginLeft:20}}>
//         {[{label:"Events Today",value:eventsToday?.toLocaleString()||"10+ transactions",color:T.text},{label:"Threat Level",value:"ELEVATED",color:T.warning},{label:"Engine",value:"v4.2.1",color:T.textSec}].map(({label,value,color},i)=>(
//           <div key={label} style={{padding:"0 20px",borderLeft:`1px solid ${T.border}`,borderRight:i===2?`1px solid ${T.border}`:"none"}}>
//             <div style={{fontSize:10,color:T.textTert,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:2}}>{label}</div>
//             <div style={{fontSize:13,fontWeight:700,color,fontFamily:"'IBM Plex Mono',monospace"}}>{value}</div>
//           </div>
//         ))}
//       </div>
//       {/* Right actions */}
//       <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:10}}>
//         {/* Theme */}
//         <button onClick={toggleTheme} style={{display:"flex",alignItems:"center",gap:7,background:T.card,border:`1px solid ${T.border}`,color:T.textSec,borderRadius:7,padding:"6px 12px",cursor:"pointer",fontSize:12,fontWeight:500,transition:"all 0.15s"}}
//           onMouseEnter={e=>{e.currentTarget.style.borderColor=T.accent;e.currentTarget.style.color=T.text;}}
//           onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.textSec;}}>
//           <Icon name={theme==="dark"?"sun":"moon"} size={14} color="currentColor" strokeWidth={2}/>
//           {theme==="dark"?"Light":"Dark"}
//         </button>
//         {/* Bell — toggles sidebar */}
//         <button onClick={()=>setSidebarOpen(v=>!v)} title={sidebarOpen?"Hide alerts panel":"Show alerts panel"} style={{position:"relative",width:34,height:34,borderRadius:7,background:sidebarOpen?T.accentDim:T.card,border:`1px solid ${sidebarOpen?T.accent+"55":T.border}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:sidebarOpen?T.accent:T.textSec,transition:"all 0.15s"}}
//           onMouseEnter={e=>{if(!sidebarOpen){e.currentTarget.style.borderColor=T.accent+"44";e.currentTarget.style.color=T.accent;}}}
//           onMouseLeave={e=>{if(!sidebarOpen){e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.textSec;}}}>
//           <Icon name="bell" size={15} color="currentColor"/>
//           {alertCount>0&&<span style={{position:"absolute",top:5,right:5,width:7,height:7,borderRadius:"50%",background:T.danger,border:`2px solid ${T.navBg}`}}/>}
//         </button>
//         {/* Profile */}
//         <div style={{position:"relative"}}>
//           <button onClick={()=>setProfileOpen(v=>!v)} title="Tanishq Kathar" style={{width:34,height:34,borderRadius:7,background:"linear-gradient(135deg,#6366f1,#3b82f6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:"#fff",cursor:"pointer",border:`2px solid ${profileOpen?T.accent:T.border}`,transition:"border-color 0.15s",letterSpacing:"0.02em"}}>TK</button>
//           {profileOpen&&<ProfileDropdown onClose={()=>setProfileOpen(false)}/>}
//         </div>
//       </div>
//     </nav>
//   );
// }

// // ─── KPI GRID ─────────────────────────────────────────────────────────
// function KpiCard({iconName,label,value,delta,deltaUp,deltaGood,accentColor,sparkline}) {
//   const {T}=useTheme(); const [hov,setHov]=useState(false);
//   const dc=deltaGood?T.success:T.danger;
//   return (
//     <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{background:T.card,border:`1px solid ${hov?accentColor+"44":T.border}`,borderRadius:12,padding:"18px 20px",position:"relative",overflow:"hidden",transition:"all 0.2s",boxShadow:hov?`0 4px 24px ${accentColor}22`:T.shadow,cursor:"default"}}>
//       <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${accentColor},${accentColor}00)`}}/>
//       <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:14}}>
//         <div style={{width:38,height:38,borderRadius:9,background:`${accentColor}15`,border:`1px solid ${accentColor}22`,display:"flex",alignItems:"center",justifyContent:"center"}}>
//           <Icon name={iconName} size={18} color={accentColor} strokeWidth={1.8}/>
//         </div>
//         {sparkline&&<div style={{width:60,height:28,opacity:0.7}}><ResponsiveContainer width="100%" height="100%"><LineChart data={sparkline}><Line type="monotone" dataKey="v" stroke={accentColor} strokeWidth={1.5} dot={false}/></LineChart></ResponsiveContainer></div>}
//       </div>
//       <div style={{fontSize:11,color:T.textTert,letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:6}}>{label}</div>
//       <div style={{fontSize:28,fontWeight:700,color:T.text,fontFamily:"'IBM Plex Mono',monospace",lineHeight:1,letterSpacing:"-0.02em",marginBottom:10}}>{value??"—"}</div>
//       <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:dc,fontWeight:500}}>
//         <Icon name={deltaUp?"trendingUp":"trendingDown"} size={12} color={dc} strokeWidth={2.5}/>{delta}
//       </div>
//     </div>
//   );
// }
// function KpiGrid({kpis}) {
//   const {T}=useTheme();
//   const sp=Array.from({length:8},()=>({v:randInt(20,80)}));
//   return (
//     <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12}}>
//       <KpiCard iconName="creditCard"    label="Total Transactions" value={kpis.total?.toLocaleString()}            delta="12.4% vs yesterday" deltaUp deltaGood    accentColor={T.accent}  sparkline={sp}/>
//       <KpiCard iconName="alertTriangle" label="Flagged"            value={kpis.flagged}                             delta="3.1% vs yesterday"  deltaUp deltaGood={false} accentColor={T.warning}/>
//       <KpiCard iconName="ban"           label="Blocked"            value={kpis.blocked}                             delta="8.7% vs yesterday"  deltaUp deltaGood={false} accentColor={T.danger}/>
//       <KpiCard iconName="percent"       label="Fraud Rate"         value={kpis.fraudRate?kpis.fraudRate+"%":"—"}   delta="Stable ±0.1%"        deltaUp={false} deltaGood  accentColor={T.purple}/>
//       <KpiCard iconName="target"        label="Avg Risk Score"     value={kpis.avgRisk}                             delta="0.03 improved"       deltaUp={false} deltaGood  accentColor={T.accent}/>
//       <KpiCard iconName="zap"           label="High Risk / 1h"     value={kpis.highRisk1h}                          delta="23 from last hour"  deltaUp deltaGood={false} accentColor={T.danger}/>
//     </div>
//   );
// }

// // ─── CHARTS ───────────────────────────────────────────────────────────
// function FraudAreaChart({data}) {
//   const {T}=useTheme(); const d=data.slice(-48);
//   return (
//     <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:20}}>
//       <div style={{fontSize:14,fontWeight:600,color:T.text,display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
//         <Icon name="activity" size={15} color={T.accent}/>Fraud Event Timeline
//       </div>
//       <div style={{fontSize:12,color:T.textSec,marginBottom:20}}>15-minute intervals · Last 24 hours</div>
//       <ResponsiveContainer width="100%" height={200}>
//         <AreaChart data={d}>
//           <defs>
//             <linearGradient id="gF" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.danger} stopOpacity={0.2}/><stop offset="95%" stopColor={T.danger} stopOpacity={0}/></linearGradient>
//             <linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.warning} stopOpacity={0.15}/><stop offset="95%" stopColor={T.warning} stopOpacity={0}/></linearGradient>
//           </defs>
//           <XAxis dataKey="label" tick={{fontSize:10,fill:T.textTert}} tickLine={false} axisLine={{stroke:T.border}} interval={Math.floor(d.length/7)}/>
//           <YAxis tick={{fontSize:10,fill:T.textTert}} tickLine={false} axisLine={false} width={28}/>
//           <Tooltip contentStyle={ttStyle(T)}/>
//           <Legend wrapperStyle={{fontSize:11,color:T.textSec}}/>
//           <Area type="monotone" dataKey="flagged" stroke={T.warning} strokeWidth={1.5} fill="url(#gW)" name="Flagged" dot={false}/>
//           <Area type="monotone" dataKey="fraud"   stroke={T.danger}  strokeWidth={2}   fill="url(#gF)" name="Fraud"   dot={false}/>
//         </AreaChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

// function DecisionDonut({transactions}) {
//   const {T}=useTheme();
//   const s=transactions.filter(t=>t.status==="success").length;
//   const f=transactions.filter(t=>t.status==="flagged").length;
//   const b=transactions.filter(t=>t.status==="blocked").length;
//   const tot=s+f+b||1;
//   const data=[{name:"Approved",value:s,color:T.success},{name:"Flagged",value:f,color:T.warning},{name:"Blocked",value:b,color:T.danger}];
//   return (
//     <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:20}}>
//       <div style={{fontSize:14,fontWeight:600,color:T.text,display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
//         <Icon name="layers" size={15} color={T.accent}/>Decision Distribution
//       </div>
//       <div style={{fontSize:12,color:T.textSec,marginBottom:16}}>Last 150 Transactions</div>
//       <ResponsiveContainer width="100%" height={160}>
//         <PieChart><Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={70} dataKey="value" paddingAngle={2} strokeWidth={0}>{data.map((e,i)=><Cell key={i} fill={e.color} opacity={0.9}/>)}</Pie><Tooltip contentStyle={ttStyle(T)}/></PieChart>
//       </ResponsiveContainer>
//       <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:4}}>
//         {data.map(d=>(
//           <div key={d.name} style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
//             <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:8,height:8,borderRadius:2,background:d.color}}/><span style={{fontSize:12,color:T.textSec}}>{d.name}</span></div>
//             <div style={{display:"flex",alignItems:"center",gap:10}}>
//               <span style={{fontSize:12,fontWeight:600,color:T.text,fontFamily:"'IBM Plex Mono',monospace"}}>{d.value.toLocaleString()}</span>
//               <span style={{fontSize:11,color:T.textTert,fontFamily:"'IBM Plex Mono',monospace",minWidth:36,textAlign:"right"}}>{((d.value/tot)*100).toFixed(1)}%</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function RiskHistogram({transactions}) {
//   const {T}=useTheme();
//   const bins=Array(10).fill(0);
//   transactions.forEach(t=>{bins[Math.min(9,Math.floor(t.risk*10))]++;});
//   const data=bins.map((count,i)=>({range:`${(i*0.1).toFixed(1)}`,count,fill:i>=8?T.danger:i>=5?T.warning:T.accent}));
//   return (
//     <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:20}}>
//       <div style={{fontSize:14,fontWeight:600,color:T.text,display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
//         <Icon name="barChart2" size={15} color={T.accent}/>Risk Score Distribution
//       </div>
//       <div style={{fontSize:12,color:T.textSec,marginBottom:16}}>Decile buckets · all transactions</div>
//       <ResponsiveContainer width="100%" height={150}>
//         <BarChart data={data} barCategoryGap="20%">
//           <XAxis dataKey="range" tick={{fontSize:9,fill:T.textTert}} tickLine={false} axisLine={{stroke:T.border}}/>
//           <YAxis tick={{fontSize:9,fill:T.textTert}} tickLine={false} axisLine={false} width={24}/>
//           <Tooltip contentStyle={ttStyle(T)}/>
//           <Bar dataKey="count" radius={[3,3,0,0]}>{data.map((d,i)=><Cell key={i} fill={d.fill} fillOpacity={0.85}/>)}</Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

// // ─── LOCATION GEOCODE TABLE ───────────────────────────────────────────
// // Maps backend location strings → lat/lng + Google Maps search query.
// // Extend this table to match any locations your MongoDB returns.
// const LOCATION_COORDS = {
//   // International
//   "New York": { lat: 40.7128, lng: -74.0060, zoom: 11 },
//   "London": { lat: 51.5074, lng: -0.1278, zoom: 11 },
//   "Lagos": { lat: 6.5244, lng: 3.3792, zoom: 11 },
//   "São Paulo": { lat: -23.5505, lng: -46.6333, zoom: 11 },
//   "Singapore": { lat: 1.3521, lng: 103.8198, zoom: 12 },
//   "Dubai": { lat: 25.2048, lng: 55.2708, zoom: 11 },
//   "Tokyo": { lat: 35.6762, lng: 139.6503, zoom: 11 },
//   "Frankfurt": { lat: 50.1109, lng: 8.6821, zoom: 11 },
//   "Sydney": { lat: -33.8688, lng: 151.2093, zoom: 11 },
//   "Toronto": { lat: 43.6532, lng: -79.3832, zoom: 11 },
//   "Amsterdam": { lat: 52.3676, lng: 4.9041, zoom: 12 },

//   // Maharashtra Cities
//   "Mumbai": { lat: 19.0760, lng: 72.8777, zoom: 11 },
//   "Pune": { lat: 18.5204, lng: 73.8567, zoom: 12 },
//   "Nagpur": { lat: 21.1458, lng: 79.0882, zoom: 12 },
//   "Nashik": { lat: 19.9975, lng: 73.7898, zoom: 12 },
//   "Aurangabad": { lat: 19.8762, lng: 75.3433, zoom: 12 },
//   "Thane": { lat: 19.2183, lng: 72.9781, zoom: 12 },
//   "Solapur": { lat: 17.6599, lng: 75.9064, zoom: 12 },
//   "Kolhapur": { lat: 16.7050, lng: 74.2433, zoom: 12 },
//   "Amravati": { lat: 20.9374, lng: 77.7796, zoom: 12 },
//   "Jalgaon": { lat: 21.0077, lng: 75.5626, zoom: 12 },
// };

// // Build OpenStreetMap embed URL for a given location
// function buildOSMUrl(lat, lng, zoom = 11) {
//   const delta = zoom >= 12 ? 0.05 : zoom >= 11 ? 0.1 : 0.2;
//   const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
//   // Uses OSM's standard embed with a marker
//   return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
// }

// // Opens Google Maps for the location when clicked
// function openGoogleMaps(locationStr, lat, lng) {
//   const query = encodeURIComponent(locationStr);
//   window.open(`https://www.google.com/maps/search/?api=1&query=${query}&center=${lat},${lng}`, "_blank");
// }

// // ─── REAL TRANSACTION LOCATION MAP ───────────────────────────────────
// function GeoRiskMap({ transactions }) {
//   const { T } = useTheme();
//   const [activeIdx, setActiveIdx] = useState(0);

//   // Build unique top locations from current transactions, ranked by count + risk
//   const locationStats = (() => {
//     const map = {};
//     transactions.forEach(t => {
//       if (!t.location) return;
//       if (!map[t.location]) map[t.location] = { location: t.location, count: 0, riskSum: 0, blocked: 0 };
//       map[t.location].count++;
//       map[t.location].riskSum += t.risk || 0;
//       if (t.status === "blocked") map[t.location].blocked++;
//     });
//     return Object.values(map)
//       .map(s => ({ ...s, avgRisk: s.riskSum / s.count, coords: LOCATION_COORDS[s.location] }))
//       .filter(s => s.coords)                           // only known locations
//       .sort((a, b) => b.count - a.count)
//       .slice(0, 6);
//   })();

//   const active = locationStats[activeIdx] || null;
//   const coords = active?.coords;

//   const riskColor = (r) => r >= 0.8 ? T.danger : r >= 0.5 ? T.warning : T.success;
//   const riskLabel = (r) => r >= 0.8 ? "HIGH" : r >= 0.5 ? "MED" : "LOW";

//   // Fallback: if no transactions loaded yet, show world overview
//   const mapSrc = coords
//     ? buildOSMUrl(coords.lat, coords.lng, coords.zoom)
//     : "https://www.openstreetmap.org/export/embed.html?bbox=-180,-85,180,85&layer=mapnik";

//   return (
//     <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
//       {/* Header */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
//         <div>
//           <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
//             <Icon name="mapPin" size={15} color={T.accent} />
//             Transaction Locations
//           </div>
//           <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>
//             Top fraud hotspots · click map to open in Google Maps
//           </div>
//         </div>
//         {active && (
//           <div style={{
//             display: "flex", alignItems: "center", gap: 6,
//             background: `${riskColor(active.avgRisk)}18`,
//             border: `1px solid ${riskColor(active.avgRisk)}33`,
//             borderRadius: 6, padding: "4px 10px",
//           }}>
//             <LiveDot color={riskColor(active.avgRisk)} />
//             <span style={{ fontSize: 11, fontWeight: 700, color: riskColor(active.avgRisk), letterSpacing: "0.06em" }}>
//               {riskLabel(active.avgRisk)} RISK
//             </span>
//           </div>
//         )}
//       </div>

//       {/* Location pill selector */}
//       {locationStats.length > 0 && (
//         <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
//           {locationStats.map((loc, i) => {
//             const rc = riskColor(loc.avgRisk);
//             const isActive = i === activeIdx;
//             return (
//               <button
//                 key={loc.location}
//                 onClick={() => setActiveIdx(i)}
//                 style={{
//                   display: "flex", alignItems: "center", gap: 5,
//                   padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
//                   cursor: "pointer", transition: "all 0.15s",
//                   background: isActive ? `${rc}20` : T.surface,
//                   border: `1px solid ${isActive ? rc + "55" : T.border}`,
//                   color: isActive ? rc : T.textSec,
//                 }}
//                 onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = rc + "44"; e.currentTarget.style.color = T.text; } }}
//                 onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; } }}
//               >
//                 <span style={{ width: 6, height: 6, borderRadius: "50%", background: rc, flexShrink: 0, display: "inline-block" }} />
//                 {loc.location.split(",")[0]}
//                 <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, opacity: 0.7 }}>{loc.count}</span>
//               </button>
//             );
//           })}
//         </div>
//       )}

//       {/* Map iframe — real OpenStreetMap */}
//       <div
//         onClick={() => coords && openGoogleMaps(active.location, coords.lat, coords.lng)}
//         title={active ? `Click to open ${active.location} in Google Maps` : ""}
//         style={{
//           width: "100%", height: 215, borderRadius: 9,
//           overflow: "hidden", position: "relative",
//           border: `1px solid ${T.border}`,
//           cursor: coords ? "pointer" : "default",
//         }}
//       >
//         <iframe
//           key={mapSrc}                          // re-mount on location change
//           src={mapSrc}
//           width="100%"
//           height="100%"
//           frameBorder="0"
//           scrolling="no"
//           marginHeight="0"
//           marginWidth="0"
//           title="Transaction Location Map"
//           style={{
//             display: "block", width: "100%", height: "100%",
//             filter: T.bg === "#080c14"
//               ? "invert(0.88) hue-rotate(180deg) saturate(0.7) brightness(0.85)"
//               : "none",
//             pointerEvents: "none",             // we handle click on the wrapper
//           }}
//           loading="lazy"
//         />

//         {/* "Open in Google Maps" overlay badge — visible on hover */}
//         {coords && (
//           <div style={{
//             position: "absolute", bottom: 10, right: 10,
//             background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)",
//             borderRadius: 7, padding: "5px 10px",
//             display: "flex", alignItems: "center", gap: 5,
//             fontSize: 11, color: "#fff", fontWeight: 600,
//             boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
//             pointerEvents: "none",
//           }}>
//             <Icon name="externalLink" size={11} color="#fff" strokeWidth={2} />
//             Open in Google Maps
//           </div>
//         )}

//         {/* Active location info overlay — top left */}
//         {active && (
//           <div style={{
//             position: "absolute", top: 10, left: 10,
//             background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)",
//             borderRadius: 7, padding: "6px 10px",
//             fontSize: 11, color: "#fff", fontWeight: 600,
//             display: "flex", flexDirection: "column", gap: 2,
//             boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
//             pointerEvents: "none",
//           }}>
//             <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
//               <Icon name="mapPin" size={11} color={riskColor(active.avgRisk)} strokeWidth={2.5} />
//               <span>{active.location}</span>
//             </div>
//             <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
//               <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 10 }}>
//                 {active.count} transactions
//               </span>
//               <span style={{ color: riskColor(active.avgRisk), fontFamily: "'IBM Plex Mono',monospace", fontSize: 10 }}>
//                 avg {active.avgRisk.toFixed(3)}
//               </span>
//               {active.blocked > 0 && (
//                 <span style={{ color: T.danger, fontSize: 10 }}>
//                   {active.blocked}× blocked
//                 </span>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Empty state */}
//         {locationStats.length === 0 && (
//           <div style={{
//             position: "absolute", inset: 0, display: "flex", flexDirection: "column",
//             alignItems: "center", justifyContent: "center", gap: 8,
//             background: T.surface, color: T.textTert, fontSize: 12,
//           }}>
//             <Icon name="globe" size={24} color={T.textTert} />
//             <span>Waiting for transaction data…</span>
//           </div>
//         )}
//       </div>

//       {/* Coords footer */}
//       {coords && (
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
//           <span style={{ fontSize: 10, color: T.textTert, fontFamily: "'IBM Plex Mono',monospace" }}>
//             {coords.lat.toFixed(4)}°, {coords.lng.toFixed(4)}°
//           </span>
//           <button
//             onClick={() => openGoogleMaps(active.location, coords.lat, coords.lng)}
//             style={{
//               display: "flex", alignItems: "center", gap: 4,
//               background: "none", border: `1px solid ${T.border}`,
//               color: T.accent, borderRadius: 5, padding: "3px 8px",
//               fontSize: 10, cursor: "pointer", fontWeight: 600,
//               transition: "all 0.15s",
//             }}
//             onMouseEnter={e => { e.currentTarget.style.background = T.accentDim; e.currentTarget.style.borderColor = T.accent + "55"; }}
//             onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.borderColor = T.border; }}
//           >
//             <Icon name="externalLink" size={10} color="currentColor" strokeWidth={2.5} />
//             Google Maps
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// function HourlyBarChart({data}) {
//   const {T}=useTheme();
//   const c=data.map(d=>({...d,fill:d.count>60?T.danger:d.count>35?T.warning:T.accent}));
//   return (
//     <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:20}}>
//       <div style={{fontSize:14,fontWeight:600,color:T.text,display:"flex",alignItems:"center",gap:8,marginBottom:4}}><Icon name="zap" size={15} color={T.warning}/>High-Risk / Hour</div>
//       <div style={{fontSize:12,color:T.textSec,marginBottom:16}}>Last 12 hours</div>
//       <ResponsiveContainer width="100%" height={110}>
//         <BarChart data={c}>
//           <XAxis dataKey="hour" tick={{fontSize:9,fill:T.textTert}} tickLine={false} axisLine={{stroke:T.border}}/>
//           <Tooltip contentStyle={ttStyle(T)}/>
//           <Bar dataKey="count" radius={[3,3,0,0]}>{c.map((d,i)=><Cell key={i} fill={d.fill} fillOpacity={0.85}/>)}</Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

// // ─── SENDER RISK VELOCITY (NEW CHART) ────────────────────────────────
// function SenderRiskVelocity({transactions,velocityData}) {
//   const {T}=useTheme(); const rc=useRiskColor();

//   const data=(()=>{
//     if (velocityData&&velocityData.length>0) {
//       return velocityData.slice(0,8).map(d=>({...d,shortId:(d.sender||d.id||"").slice(-7),avgRisk:parseFloat((d.avgRisk||d.avg_risk||0).toFixed(3))}));
//     }
//     const map={};
//     transactions.forEach(t=>{
//       if(!map[t.sender]) map[t.sender]={sender:t.sender,count:0,riskSum:0,blocked:0};
//       map[t.sender].count++;
//       map[t.sender].riskSum+=t.risk;
//       if(t.status==="blocked") map[t.sender].blocked++;
//     });
//     return Object.values(map)
//       .map(s=>({...s,avgRisk:parseFloat((s.riskSum/s.count).toFixed(3)),shortId:s.sender.slice(-7)}))
//       .sort((a,b)=>b.count-a.count).slice(0,8);
//   })();

//   const max=Math.max(...data.map(d=>d.count),1);

//   return (
//     <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:20}}>
//       <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
//         <div style={{fontSize:14,fontWeight:600,color:T.text,display:"flex",alignItems:"center",gap:8}}>
//           <Icon name="users" size={15} color={T.purple}/>Sender Risk Velocity
//         </div>
//         <div style={{display:"flex",gap:12}}>
//           {[{l:"Low",c:T.success},{l:"Med",c:T.warning},{l:"High",c:T.danger}].map(({l,c})=>(
//             <span key={l} style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:T.textTert}}>
//               <span style={{width:8,height:8,borderRadius:2,background:c,display:"inline-block"}}/>{l}
//             </span>
//           ))}
//         </div>
//       </div>
//       <div style={{fontSize:12,color:T.textSec,marginBottom:18}}>Top 8 senders by volume — avg risk score overlay</div>

//       {/* Ranked bar rows */}
//       <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:20}}>
//         {data.map((d,i)=>{
//           const col=rc(d.avgRisk); const pct=(d.count/max)*100;
//           return (
//             <div key={d.sender||i} style={{display:"flex",alignItems:"center",gap:10}}>
//               <span style={{width:20,fontSize:10,color:T.textTert,fontFamily:"'IBM Plex Mono',monospace",textAlign:"center",flexShrink:0}}>#{i+1}</span>
//               <span style={{width:76,fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:T.accent,flexShrink:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.shortId}</span>
//               <div style={{flex:1,height:24,borderRadius:5,background:T.surface,position:"relative",overflow:"hidden"}}>
//                 <div style={{position:"absolute",left:0,top:0,bottom:0,width:`${pct}%`,borderRadius:5,background:`linear-gradient(90deg,${col}25,${col}55)`,transition:"width 0.6s ease"}}/>
//                 <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",paddingLeft:10}}>
//                   <span style={{fontSize:11,color:T.text,fontWeight:600}}>{d.count} txns</span>
//                 </div>
//               </div>
//               <span style={{width:50,textAlign:"right",fontFamily:"'IBM Plex Mono',monospace",fontSize:12,fontWeight:700,color:col,flexShrink:0}}>{d.avgRisk?.toFixed(3)}</span>
//               {d.blocked>0&&<span style={{flexShrink:0,background:T.dangerDim,color:T.danger,border:`1px solid ${T.danger}22`,borderRadius:4,fontSize:10,padding:"1px 6px",fontWeight:700}}>{d.blocked}×</span>}
//             </div>
//           );
//         })}
//       </div>

//       {/* Scatter: txn volume vs avg risk */}
//       <div style={{borderTop:`1px solid ${T.border}`,paddingTop:16}}>
//         <div style={{fontSize:11,color:T.textTert,marginBottom:10,letterSpacing:"0.06em",textTransform:"uppercase"}}>Volume vs Avg Risk — Scatter</div>
//         <ResponsiveContainer width="100%" height={140}>
//           <ScatterChart margin={{top:4,right:8,bottom:0,left:-20}}>
//             <XAxis dataKey="count" name="Txn Volume" tick={{fontSize:9,fill:T.textTert}} tickLine={false} axisLine={{stroke:T.border}}/>
//             <YAxis dataKey="avgRisk" name="Avg Risk" domain={[0,1]} tick={{fontSize:9,fill:T.textTert}} tickLine={false} axisLine={false} width={28}/>
//             <ZAxis range={[36,130]}/>
//             <Tooltip contentStyle={ttStyle(T)} cursor={{strokeDasharray:"3 3",stroke:T.border}} formatter={(v,n)=>[typeof v==="number"?v.toFixed(3):v,n]}/>
//             <Scatter data={data} fillOpacity={0.75}>
//               {data.map((d,i)=><Cell key={i} fill={rc(d.avgRisk)}/>)}
//             </Scatter>
//           </ScatterChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// // ─── FILTERS BAR ──────────────────────────────────────────────────────
// function FiltersBar({filters,onChange,onReset}) {
//   const {T}=useTheme();
//   const is={background:T.surface,border:`1px solid ${T.border}`,borderRadius:7,padding:"7px 11px",color:T.text,fontSize:12,outline:"none"};
//   return (
//     <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"14px 18px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
//       <div style={{display:"flex",alignItems:"center",gap:6}}><Icon name="filter" size={13} color={T.textTert}/><span style={{fontSize:12,color:T.textTert,fontWeight:500}}>Filters</span></div>
//       <select value={filters.status} onChange={e=>onChange("status",e.target.value)} style={{...is,cursor:"pointer"}}
//         onFocus={e=>e.target.style.borderColor=T.accent} onBlur={e=>e.target.style.borderColor=T.border}>
//         {["","success","flagged","blocked"].map(o=><option key={o} value={o}>{o?"Status: "+o[0].toUpperCase()+o.slice(1):"All Statuses"}</option>)}
//       </select>
//       <select value={filters.location} onChange={e=>onChange("location",e.target.value)} style={{...is,cursor:"pointer",maxWidth:180}}
//         onFocus={e=>e.target.style.borderColor=T.accent} onBlur={e=>e.target.style.borderColor=T.border}>
//         <option value="">All Locations</option>
//         {LOCS.map(o=><option key={o} value={o}>{o}</option>)}
//       </select>
//       <div style={{display:"flex",alignItems:"center",gap:6}}>
//         <span style={{fontSize:12,color:T.textTert}}>Risk ≥</span>
//         <input type="number" value={filters.risk} onChange={e=>onChange("risk",e.target.value)} placeholder="0.0" min="0" max="1" step="0.1" style={{...is,width:68}}
//           onFocus={e=>e.target.style.borderColor=T.accent} onBlur={e=>e.target.style.borderColor=T.border}/>
//       </div>
//       <div style={{display:"flex",alignItems:"center",gap:7,background:T.surface,border:`1px solid ${T.border}`,borderRadius:7,padding:"7px 11px",flex:1,minWidth:200}}
//         onFocusCapture={e=>e.currentTarget.style.borderColor=T.accent}
//         onBlurCapture={e=>e.currentTarget.style.borderColor=T.border}>
//         <Icon name="search" size={13} color={T.textTert}/>
//         <input type="text" value={filters.search} onChange={e=>onChange("search",e.target.value)} placeholder="Search by TX ID..."
//           style={{background:"none",border:"none",color:T.text,fontSize:12,outline:"none",flex:1,minWidth:0}}/>
//       </div>
//       <button onClick={onReset} style={{background:T.accentDim,border:`1px solid ${T.accent}33`,color:T.accent,borderRadius:7,padding:"7px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}
//         onMouseEnter={e=>{e.currentTarget.style.background=T.accent;e.currentTarget.style.color="#fff";}}
//         onMouseLeave={e=>{e.currentTarget.style.background=T.accentDim;e.currentTarget.style.color=T.accent;}}>Reset</button>
//     </div>
//   );
// }

// // ─── TRANSACTION TABLE (10 rows visible → scroll) ─────────────────────
// function TransactionTable({transactions}) {
//   const {T}=useTheme(); const [sel,setSel]=useState(null);
//   const VISIBLE=10; const ROW_H=49;
//   return (
//     <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,overflow:"hidden"}}>
//       {/* Header */}
//       <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px",borderBottom:`1px solid ${T.border}`}}>
//         <div style={{fontSize:14,fontWeight:600,color:T.text,display:"flex",alignItems:"center",gap:8}}>
//           <Icon name="activity" size={15} color={T.accent}/>
//           Real-time Transaction Feed
//           <span style={{display:"inline-flex",alignItems:"center",gap:4,background:T.dangerDim,border:`1px solid ${T.danger}33`,color:T.danger,borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:700,letterSpacing:"0.04em"}}>
//             <LiveDot color={T.danger}/> LIVE
//           </span>
//         </div>
//         <span style={{fontSize:11,color:T.textTert}}>{transactions.length} transactions</span>
//       </div>
//       {/* Sticky thead */}
//       <div style={{overflowX:"auto"}}>
//         <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
//           <thead>
//             <tr>{["TX ID","Sender","Amount","Location","Risk","Status","Time","Action"].map(h=>(
//               <th key={h} style={{padding:"10px 16px",textAlign:"left",background:T.surface,color:T.textTert,fontSize:10,textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,whiteSpace:"nowrap",borderBottom:`1px solid ${T.border}`,position:"sticky",top:0,zIndex:1}}>{h}</th>
//             ))}</tr>
//           </thead>
//         </table>
//       </div>
//       {/* Scrollable body — exactly 10 rows shown */}
//       <div style={{overflowY:"auto",maxHeight:`${ROW_H*VISIBLE}px`,overflowX:"auto"}}>
//         <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
//           <tbody>
//             {transactions.map(t=>(
//               <tr key={t.id} style={{borderBottom:`1px solid ${T.border}`,transition:"background 0.1s",cursor:"default"}}
//                 onMouseEnter={e=>e.currentTarget.style.background=T.cardHover}
//                 onMouseLeave={e=>e.currentTarget.style.background=""}>
//                 <td style={{padding:"12px 16px",whiteSpace:"nowrap",minWidth:130}}><span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:T.accent,fontWeight:500}}>{t.id}</span></td>
//                 <td style={{padding:"12px 16px",minWidth:110}}><span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:T.textSec}}>{t.sender}</span></td>
//                 <td style={{padding:"12px 16px",minWidth:110}}><span style={{fontSize:13,fontWeight:600,color:T.text}}>{fmtAmt(t.amount)}</span></td>
//                 <td style={{padding:"12px 16px",minWidth:140}}><div style={{display:"flex",alignItems:"center",gap:5}}><Icon name="mapPin" size={11} color={T.textTert}/><span style={{fontSize:12,color:T.textSec}}>{t.location}</span></div></td>
//                 <td style={{padding:"12px 16px",minWidth:120}}><RiskPill value={t.risk}/></td>
//                 <td style={{padding:"12px 16px",minWidth:100}}><StatusBadge status={t.status}/></td>
//                 <td style={{padding:"12px 16px",minWidth:90}}><span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:T.textTert}}>{fmtTs(t.ts)}</span></td>
//                 <td style={{padding:"12px 16px"}}>
//                   <button onClick={()=>setSel(t)} style={{display:"flex",alignItems:"center",gap:5,background:"none",border:`1px solid ${T.border}`,color:T.accent,borderRadius:6,padding:"5px 10px",fontSize:11,cursor:"pointer",fontWeight:500,whiteSpace:"nowrap"}}
//                     onMouseEnter={e=>{e.currentTarget.style.borderColor=T.accent;e.currentTarget.style.background=T.accentDim;}}
//                     onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.background="none";}}>
//                     <Icon name="eye" size={11} color="currentColor"/> View
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {/* Footer */}
//       <div style={{padding:"10px 20px",borderTop:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
//         <span style={{fontSize:11,color:T.textTert}}>Showing {Math.min(transactions.length, VISIBLE)} of {transactions.length} — scroll for more</span>
//         <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:T.textTert}}>
//           <Icon name="info" size={12} color={T.textTert}/> Live updates every 3.5s
//         </div>
//       </div>
//       <TxDetailModal tx={sel} onClose={()=>setSel(null)}/>
//     </div>
//   );
// }

// // ─── ALERTS PANEL ─────────────────────────────────────────────────────
// function AlertsPanel({transactions,onReview}) {
//   const {T}=useTheme();
//   const high=transactions.filter(t=>t.risk>0.8).slice(0,6);
//   const cfgs=[
//     {icon:"zap",      color:T.danger,  label:"HIGH RISK TX",     msg:t=>`${t.id} scored ${t.risk?.toFixed(3)} — immediate review.`},
//     {icon:"mapPin",   color:T.warning, label:"LOCATION ANOMALY", msg:t=>`${t.sender} from ${t.location}. Differs from past 3 sessions.`},
//     {icon:"activity", color:T.accent,  label:"VELOCITY ALERT",   msg:t=>`${t.sender} — 7 transactions in under 4 minutes.`},
//   ];
//   return (
//     <div>
//       <SectionLabel action={<span style={{background:T.dangerDim,color:T.danger,border:`1px solid ${T.danger}33`,borderRadius:5,padding:"1px 7px",fontSize:11,fontWeight:700}}>{high.length}</span>}>
//         <Icon name="bell" size={11} color="currentColor"/> Live Alerts
//       </SectionLabel>
//       <div style={{display:"flex",flexDirection:"column",gap:8}}>
//         {high.length===0&&(
//           <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"22px 16px",textAlign:"center"}}>
//             <Icon name="checkCircle" size={24} color={T.success}/>
//             <div style={{fontSize:13,color:T.textSec,marginTop:8}}>No active high-risk alerts</div>
//           </div>
//         )}
//         {high.map((t,i)=>{
//           const cfg=cfgs[i%cfgs.length];
//           return (
//             <div key={t.id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"13px 14px",position:"relative",overflow:"hidden",transition:"border-color 0.15s"}}
//               onMouseEnter={e=>e.currentTarget.style.borderColor=cfg.color+"55"}
//               onMouseLeave={e=>e.currentTarget.style.borderColor=T.border}>
//               <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:cfg.color,borderRadius:"3px 0 0 3px"}}/>
//               <div style={{paddingLeft:8}}>
//                 <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
//                   <div style={{display:"flex",alignItems:"center",gap:6}}>
//                     <div style={{width:22,height:22,borderRadius:5,background:`${cfg.color}18`,display:"flex",alignItems:"center",justifyContent:"center"}}>
//                       <Icon name={cfg.icon} size={11} color={cfg.color} strokeWidth={2.5}/>
//                     </div>
//                     <span style={{fontSize:10,fontWeight:700,color:cfg.color,letterSpacing:"0.08em"}}>{cfg.label}</span>
//                   </div>
//                   <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,fontWeight:700,color:cfg.color}}>{t.risk?.toFixed(3)}</span>
//                 </div>
//                 <div style={{fontSize:12,color:T.textSec,lineHeight:1.5,marginBottom:8}}>{cfg.msg(t)}</div>
//                 <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
//                   <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:T.textTert}}>{fmtTs(t.ts)}</span>
//                   {/* ✅ FUNCTIONAL Review button */}
//                   <button onClick={()=>onReview(t)} style={{fontSize:11,color:cfg.color,background:`${cfg.color}12`,border:`1px solid ${cfg.color}33`,borderRadius:5,padding:"3px 10px",cursor:"pointer",fontWeight:600,display:"flex",alignItems:"center",gap:4,transition:"all 0.15s"}}
//                     onMouseEnter={e=>{e.currentTarget.style.background=cfg.color;e.currentTarget.style.color="#fff";}}
//                     onMouseLeave={e=>{e.currentTarget.style.background=`${cfg.color}12`;e.currentTarget.style.color=cfg.color;}}>
//                     <Icon name="eye" size={10} color="currentColor" strokeWidth={2.5}/> Review
//                   </button>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// // ─── SYSTEM STATUS ────────────────────────────────────────────────────
// function SystemStatus({queueDepth}) {
//   const {T}=useTheme();
//   const rows=[
//     {l:"Model Accuracy",      v:"98.74%",  c:T.success, icon:"target",   s:"good"},
//     {l:"Avg Decision Time",   v:"23ms",    c:T.accent,  icon:"zap",      s:"good"},
//     {l:"False Positive Rate", v:"1.26%",   c:T.warning, icon:"percent",  s:"warn"},
//     {l:"Rules Engine",        v:"Online",  c:T.success, icon:"cpu",      s:"good"},
//     {l:"API Latency (p99)",   v:"87ms",    c:T.accent,  icon:"wifi",     s:"good"},
//     {l:"Queue Depth",         v:queueDepth,c:T.text,    icon:"layers",   s:"neutral"},
//     {l:"Data Sources",        v:"12 / 12", c:T.success, icon:"globe",    s:"good"},
//     {l:"ML Model",            v:"Active",  c:T.success, icon:"activity", s:"good"},
//   ];
//   return (
//     <div>
//       <SectionLabel><Icon name="cpu" size={11} color="currentColor"/> System Health</SectionLabel>
//       <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,overflow:"hidden"}}>
//         {rows.map(({l,v,c,icon,s},i)=>(
//           <div key={l} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 16px",borderBottom:i<rows.length-1?`1px solid ${T.border}`:"none"}}>
//             <div style={{display:"flex",alignItems:"center",gap:8}}><Icon name={icon} size={13} color={T.textTert}/><span style={{fontSize:12,color:T.textSec}}>{l}</span></div>
//             <div style={{display:"flex",alignItems:"center",gap:8}}>
//               <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,fontWeight:700,color:c}}>{v}</span>
//               <div style={{width:6,height:6,borderRadius:"50%",background:s==="good"?T.success:s==="warn"?T.warning:T.textTert}}/>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── MAIN APP ─────────────────────────────────────────────────────────
// export default function AstraGuardDashboard() {
//   const [transactions,  setTransactions]  = useState([]);
//   const [timeSeries,    setTimeSeries]    = useState([]);
//   const [hourlyData,    setHourlyData]    = useState([]);
//   const [velocityData,  setVelocityData]  = useState([]);
//   const [kpis,          setKpis]          = useState({});
//   const [queueDepth,    setQueueDepth]    = useState(0);
//   const [filters,       setFilters]       = useState({status:"",location:"",risk:"",search:""});
//   const [loading,       setLoading]       = useState(true);
//   const [sidebarOpen,   setSidebarOpen]   = useState(true);
//   const [reviewTx,      setReviewTx]      = useState(null);

//   const [theme, setTheme] = useState(()=>{ try{return localStorage.getItem("ag-theme")||"dark";}catch{return"dark";} });
//   const toggleTheme=()=>{ const n=theme==="dark"?"light":"dark"; setTheme(n); try{localStorage.setItem("ag-theme",n);}catch{} };
//   const T=THEMES[theme];

//   useEffect(()=>{
//     (async()=>{
//       try {
//         const [txs,ts,hourly,kpiData,vel]=await Promise.all([
//           DS.getTransactions(), DS.getTimeSeries(), DS.getHourlyStats(), DS.getKPIs(), DS.getSenderVelocity(),
//         ]);
//         setTransactions(txs); setTimeSeries(ts); setHourlyData(hourly); setKpis(kpiData); setVelocityData(vel);
//       } catch(e){console.error(e);}
//       setLoading(false);
//     })();
//   },[]);


//   useEffect(() => {

//   connectWebSocket((event) => {


//     console.log("📡 RAW EVENT FROM WS:", event);
//     console.log("📡 EVENT JSON:", JSON.stringify(event, null, 2));


//     const newTx = {
//       id: event.transactionId,
//       sender: event.senderId|| "N/A",
//       amount: event.amount,
//       location: event.location || "Unknown",
//       risk: event.riskScore,
//       status: event.status?.toLowerCase(),
//       ts: new Date()
//     };

//     setTransactions(prev => {
//       if (prev.find(t => t.id === newTx.id)) return prev;
//       return [newTx, ...prev.slice(0, 149)];
//     });

//   });

//   return () => {
//     disconnectWebSocket();
//   };

// }, []);

//   const filtered=transactions.filter(t=>{
//     if(filters.status   &&t.status!==filters.status)   return false;
//     if(filters.location &&t.location!==filters.location)return false;
//     if(filters.risk     &&t.risk<parseFloat(filters.risk)) return false;
//     if(filters.search   &&!t.id.toLowerCase().includes(filters.search.toLowerCase())) return false;
//     return true;
//   });

//   const alertCount=transactions.filter(t=>t.risk>0.8).length;
//   const ctx={T,theme,toggleTheme};

//   const css=`
//     @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
//     *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
//     body{background:${T.bg};color:${T.text};font-family:'Outfit',sans-serif;overflow-x:hidden;transition:background 0.25s,color 0.25s;-webkit-font-smoothing:antialiased;}
//     body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(${T.gridLine} 1px,transparent 1px),linear-gradient(90deg,${T.gridLine} 1px,transparent 1px);background-size:40px 40px;}
//     ::-webkit-scrollbar{width:4px;height:4px;}
//     ::-webkit-scrollbar-track{background:transparent;}
//     ::-webkit-scrollbar-thumb{background:${T.borderStrong};border-radius:4px;}
//     input::placeholder{color:${T.textTert};}
//     select option{background:${T.card};color:${T.text};}
//     input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
//     @keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
//     @keyframes pingDot{0%{transform:scale(1);opacity:0.75}100%{transform:scale(2.2);opacity:0}}
//     @keyframes pulseBlob{0%,100%{opacity:0.7;transform:translate(-50%,-50%) scale(1)}50%{opacity:0.4;transform:translate(-50%,-50%) scale(1.12)}}
//   `;

//   if (loading) return (
//     <AppCtx.Provider value={ctx}>
//       <style>{css}</style>
//       <div style={{minHeight:"100vh",background:T.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:14}}>
//         <div style={{width:44,height:44,borderRadius:11,background:"linear-gradient(135deg,#3b82f6,#1d4ed8)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 16px rgba(59,130,246,0.4)"}}><Icon name="shield" size={22} color="#fff" strokeWidth={2}/></div>
//         <div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700,color:T.text,letterSpacing:"-0.02em"}}>Astra<span style={{color:T.accent}}>Guard</span></div>
//         <div style={{display:"flex",alignItems:"center",gap:8,color:T.textSec,fontSize:13}}><Icon name="refresh" size={14} color={T.accent} strokeWidth={2}/>Loading risk intelligence...</div>
//       </div>
//     </AppCtx.Provider>
//   );

//   return (
//     <AppCtx.Provider value={ctx}>
//       <style>{css}</style>

//       <Navbar eventsToday={kpis.eventsToday} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} alertCount={alertCount}/>

//       <div style={{position:"relative",zIndex:1,maxWidth:1720,margin:"0 auto",padding:"22px 24px"}}>
//         <div style={{display:"grid",gridTemplateColumns:sidebarOpen?"1fr 320px":"1fr",gap:18,transition:"grid-template-columns 0.3s ease"}}>

//           {/* ── LEFT COLUMN ── */}
//           <div style={{display:"flex",flexDirection:"column",gap:18,minWidth:0}}>
//             <div>
//               <SectionLabel><Icon name="layers" size={11} color="currentColor"/> Key Performance Indicators</SectionLabel>
//               <KpiGrid kpis={kpis}/>
//             </div>
//             <div>
//               <SectionLabel><Icon name="activity" size={11} color="currentColor"/> Analytics</SectionLabel>
//               <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:12}}>
//                 <FraudAreaChart data={timeSeries}/>
//                 <DecisionDonut transactions={transactions}/>
//               </div>
//             </div>
//             <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
//               <RiskHistogram transactions={transactions}/>
//               <GeoRiskMap transactions={transactions}/>
//             </div>
//             {/* ✅ NEW: Sender Risk Velocity */}
//             <div>
//               <SectionLabel><Icon name="users" size={11} color="currentColor"/> Sender Intelligence</SectionLabel>
//               <SenderRiskVelocity transactions={transactions} velocityData={velocityData}/>
//             </div>
//             <div>
//               <SectionLabel><Icon name="filter" size={11} color="currentColor"/> Transaction Filters</SectionLabel>
//               <FiltersBar filters={filters} onChange={(k,v)=>setFilters(p=>({...p,[k]:v}))} onReset={()=>setFilters({status:"",location:"",risk:"",search:""})}/>
//             </div>
//             {/* ✅ 10 rows visible then scroll */}
//             <TransactionTable transactions={filtered}/>
//           </div>

//           {/* ── RIGHT SIDEBAR (bell toggles) ── */}
//           {sidebarOpen&&(
//             <div style={{display:"flex",flexDirection:"column",gap:18,animation:"slideUp 0.25s ease"}}>
//               {/* ✅ Review button opens TxDetailModal via onReview */}
//               <AlertsPanel transactions={transactions} onReview={t=>setReviewTx(t)}/>
//               <SystemStatus queueDepth={queueDepth}/>
//               <HourlyBarChart data={hourlyData}/>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ✅ Global review modal triggered from AlertsPanel "Review" button */}
//       <TxDetailModal tx={reviewTx} onClose={()=>setReviewTx(null)}/>
//     </AppCtx.Provider>
//   );
// }






// ─────────────────────────────────────────────────────────────────────────────
// AstraGuardDashboard.jsx  — MODIFIED VERSION
//
// Changes from original:
//   1. Navbar gains a "Review Transactions" button that shows count of
//      flagged + blocked items and navigates to the Review page.
//   2. TransactionTable gains a "View Transaction Review →" button in its header.
//   3. AlertsPanel "Review" buttons now also open the review page for that TX.
//   4. App-level routing: when reviewPageOpen===true the ReviewPage is shown.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef, useContext, createContext } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  Area, AreaChart, ScatterChart, Scatter, ZAxis,
} from "recharts";
import { connectWebSocket, disconnectWebSocket } from "../services/websocket";

// ── import the review page ────────────────────────────────────────────
import TransactionReviewPage from "./TransactionReviewPage";

// ─── THEMES ───────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    bg: "#080c14", surface: "#0d1421", card: "#111827", cardHover: "#141e2e",
    border: "rgba(255,255,255,0.06)", borderStrong: "rgba(255,255,255,0.12)",
    accent: "#3b82f6", accentGlow: "rgba(59,130,246,0.15)", accentDim: "rgba(59,130,246,0.1)",
    success: "#10b981", successDim: "rgba(16,185,129,0.1)",
    warning: "#f59e0b", warningDim: "rgba(245,158,11,0.1)",
    danger: "#ef4444", dangerDim: "rgba(239,68,68,0.1)",
    purple: "#8b5cf6", purpleDim: "rgba(139,92,246,0.1)",
    text: "#f1f5f9", textSec: "#94a3b8", textTert: "#475569",
    navBg: "rgba(8,12,20,0.95)",
    shadow: "0 1px 3px rgba(0,0,0,0.4)", shadowLg: "0 8px 32px rgba(0,0,0,0.5)", shadowXl: "0 20px 60px rgba(0,0,0,0.7)",
    gridLine: "rgba(255,255,255,0.02)",
  },
  light: {
    bg: "#f0f4f8", surface: "#e8edf3", card: "#ffffff", cardHover: "#f8fafc",
    border: "rgba(0,0,0,0.07)", borderStrong: "rgba(0,0,0,0.13)",
    accent: "#2563eb", accentGlow: "rgba(37,99,235,0.12)", accentDim: "rgba(37,99,235,0.08)",
    success: "#059669", successDim: "rgba(5,150,105,0.1)",
    warning: "#d97706", warningDim: "rgba(217,119,6,0.1)",
    danger: "#dc2626", dangerDim: "rgba(220,38,38,0.1)",
    purple: "#7c3aed", purpleDim: "rgba(124,58,237,0.1)",
    text: "#0f172a", textSec: "#475569", textTert: "#94a3b8",
    navBg: "rgba(255,255,255,0.95)",
    shadow: "0 1px 3px rgba(0,0,0,0.08)", shadowLg: "0 8px 32px rgba(0,0,0,0.12)", shadowXl: "0 20px 60px rgba(0,0,0,0.2)",
    gridLine: "rgba(0,0,0,0.015)",
  }
};

// ─── CONTEXT ──────────────────────────────────────────────────────────
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);
const useTheme = () => { const a = useApp(); return { T: a.T, theme: a.theme, toggleTheme: a.toggleTheme }; };

// ─── DATA SERVICE ─────────────────────────────────────────────────────
const API = "http://localhost:8083";
const LOCS = [
  "New York, US", "London, UK", "Pune, In", "Nashik, In",
  "Mumbai, IN", "Akola, In", "Sambhajinagar, In", "Nagpur, In",
  "Frankfurt, DE", "Sydney, AU", "Ayodya, In", "Amsterdam, NL",
];
const rand = (a, b) => Math.random() * (b - a) + a;
const randInt = (a, b) => Math.floor(rand(a, b));

const DS = {
  async get(path) { try { const r = await fetch(`${API}${path}`); return r.json(); } catch { return null; } },
  getTransactions: () => DS.get("/transactions/dashboard?limit=150").then(d => (d || []).map(r => ({ ...r, ts: new Date(r.ts) }))),
  getKPIs: () => DS.get("/transactions/dashboard/kpis").then(d => d || {}),
  getTimeSeries: () => DS.get("/transactions/dashboard/timeseries").then(d => d || []),
  getHourlyStats: () => DS.get("/transactions/dashboard/hourly").then(d => d || []),
  getSenderVelocity: () => DS.get("/transactions/dashboard/sender-velocity").then(d => d || []),
};

// ─── HELPERS ──────────────────────────────────────────────────────────
const fmtAmt = v => "₹" + Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtTs = d => new Date(d).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const fmtDate = d => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
const ttStyle = T => ({ backgroundColor: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 8, fontSize: 12, color: T.text, boxShadow: T.shadowLg, padding: "8px 12px" });
function useRiskColor() { const { T } = useTheme(); return r => r >= 0.8 ? T.danger : r >= 0.5 ? T.warning : T.success; }

// ─── SVG ICON LIB ─────────────────────────────────────────────────────
const PATHS = {
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
  creditCard: <><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></>,
  alertTriangle: <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  ban: <><circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" /></>,
  percent: <><line x1="19" y1="5" x2="5" y2="19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></>,
  target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
  zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>,
  activity: <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></>,
  trendingUp: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>,
  trendingDown: <><polyline points="23 18 13.5 8.5 8.5 13.5 1 6" /><polyline points="17 18 23 18 23 12" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></>,
  barChart2: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>,
  filter: <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></>,
  search: <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
  bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" /></>,
  sun: <><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></>,
  moon: <><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></>,
  checkCircle: <><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
  layers: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  cpu: <><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" /></>,
  wifi: <><path d="M5 12.55a11 11 0 0114.08 0" /><path d="M1.42 9a16 16 0 0121.16 0" /><path d="M8.53 16.11a6 6 0 016.95 0" /><line x1="12" y1="20" x2="12.01" y2="20" /></>,
  mapPin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></>,
  user: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  logOut: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></>,
  refresh: <><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" /></>,
  x: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
  info: <><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></>,
  users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></>,
  send: <><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>,
  externalLink: <><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>,
  arrowRight: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
};
const Icon = ({ name, size = 16, color = "currentColor", strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
    style={{ display: "inline-block", flexShrink: 0 }}>
    {PATHS[name] || null}
  </svg>
);

// ─── ATOMS ────────────────────────────────────────────────────────────
function LiveDot({ color }) {
  const { T } = useTheme(); const c = color || T.success;
  return (
    <span style={{ position: "relative", display: "inline-flex", width: 8, height: 8 }}>
      <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: c, opacity: 0.4, animation: "pingDot 1.5s ease-out infinite" }} />
      <span style={{ position: "relative", borderRadius: "50%", width: 8, height: 8, background: c }} />
    </span>
  );
}

function SectionLabel({ children, action }) {
  const { T } = useTheme();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: T.textTert, display: "flex", alignItems: "center", gap: 8 }}>{children}</div>
      {action}
    </div>
  );
}

function StatusBadge({ status }) {
  const { T } = useTheme();
  const C = { success: { color: T.success, bg: T.successDim, label: "Approved", icon: "checkCircle" }, flagged: { color: T.warning, bg: T.warningDim, label: "Flagged", icon: "alertTriangle" }, blocked: { color: T.danger, bg: T.dangerDim, label: "Blocked", icon: "ban" } };
  const c = C[status] || C.success;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.02em", background: c.bg, color: c.color, border: `1px solid ${c.color}22` }}>
      <Icon name={c.icon} size={11} color={c.color} strokeWidth={2.5} />{c.label}
    </span>
  );
}

function RiskPill({ value }) {
  const { T } = useTheme(); const rc = useRiskColor(); const c = rc(value);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, fontWeight: 600, color: c, minWidth: 40 }}>{value?.toFixed(3)}</span>
      <div style={{ width: 48, height: 4, borderRadius: 2, background: T.border, overflow: "hidden" }}>
        <div style={{ width: `${Math.round(value * 100)}%`, height: "100%", borderRadius: 2, background: c, transition: "width 0.3s" }} />
      </div>
    </div>
  );
}

// ─── TX DETAIL MODAL ──────────────────────────────────────────────────
function TxDetailModal({ tx, onClose }) {
  const { T } = useTheme(); const rc = useRiskColor();
  if (!tx) return null;
  const c = rc(tx.risk); const isB = tx.status === "blocked"; const isF = tx.status === "flagged";
  const rows = [
    { l: "Transaction ID", v: tx.id, icon: "creditCard", color: T.accent },
    { l: "Sender", v: tx.sender, icon: "send", color: T.text },
    { l: "Amount", v: fmtAmt(tx.amount), icon: "trendingUp", color: T.text },
    { l: "Location", v: tx.location, icon: "mapPin", color: T.text },
    { l: "Risk Score", v: tx.risk?.toFixed(4), icon: "target", color: c },
    { l: "Status", v: tx.status?.toUpperCase(), icon: "checkCircle", color: isB ? T.danger : isF ? T.warning : T.success },
    { l: "Timestamp", v: fmtDate(tx.ts), icon: "clock", color: T.text },
    { l: "Fraud Model", v: "XGBoost v4.2.1", icon: "cpu", color: T.textSec },
    { l: "Latency", v: `${randInt(12, 55)}ms`, icon: "zap", color: T.textSec },
    { l: "Rule Triggers", v: tx.risk > 0.8 ? "VEL-01, LOC-03, AMT-07" : tx.risk > 0.5 ? "LOC-03" : "None", icon: "info", color: c },
    { l: "Network Flag", v: tx.risk > 0.8 ? "Tor Exit Node Detected" : "Clean", icon: "wifi", color: tx.risk > 0.8 ? T.danger : T.success },
  ];
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.72)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 16, width: 520, maxWidth: "100%", boxShadow: T.shadowXl, animation: "slideUp 0.2s ease", overflow: "hidden", maxHeight: "90vh", display: "flex", flexDirection: "column" }}>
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
          <div style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.06em", textTransform: "uppercase" }}>Risk Score</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: c, fontFamily: "'IBM Plex Mono',monospace" }}>{tx.risk?.toFixed(4)}</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: T.border }}>
              <div style={{ width: `${tx.risk * 100}%`, height: "100%", borderRadius: 3, background: `linear-gradient(90deg,${T.success},${T.warning} 50%,${T.danger})`, transition: "width 0.6s ease" }} />
            </div>
          </div>
        </div>
        <div style={{ overflowY: "auto", flex: 1, padding: "4px 0" }}>
          {rows.map(({ l, v, icon, color }) => (
            <div key={l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 24px", borderBottom: `1px solid ${T.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Icon name={icon} size={13} color={T.textTert} />
                <span style={{ fontSize: 13, color: T.textSec }}>{l}</span>
              </div>
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, fontWeight: 600, color, textAlign: "right", maxWidth: 240, wordBreak: "break-all" }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 10, flexShrink: 0 }}>
          <button style={{ flex: 1, padding: "9px 0", borderRadius: 8, fontSize: 13, fontWeight: 600, background: T.dangerDim, color: T.danger, border: `1px solid ${T.danger}33`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = T.danger; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.dangerDim; e.currentTarget.style.color = T.danger; }}>
            <Icon name="ban" size={14} color="currentColor" /> Escalate Block
          </button>
          <button style={{ flex: 1, padding: "9px 0", borderRadius: 8, fontSize: 13, fontWeight: 600, background: T.accentDim, color: T.accent, border: `1px solid ${T.accent}33`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = T.accent; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.accentDim; e.currentTarget.style.color = T.accent; }}>
            <Icon name="checkCircle" size={14} color="currentColor" /> Mark Safe
          </button>
          <button onClick={onClose} style={{ padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: "none", color: T.textSec, border: `1px solid ${T.border}`, cursor: "pointer" }}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE DROPDOWN ─────────────────────────────────────────────────
function ProfileDropdown({ onClose }) {
  const { T } = useTheme(); const ref = useRef(null);
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onClose]);
  const menuItems = [{ icon: "user", label: "View Profile" }, { icon: "settings", label: "Preferences" }, { icon: "activity", label: "Activity Log" }];
  return (
    <div ref={ref} style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: T.card, border: `1px solid ${T.borderStrong}`, borderRadius: 12, width: 242, boxShadow: T.shadowXl, zIndex: 999, overflow: "hidden", animation: "slideUp 0.15s ease" }}>
      <div style={{ padding: "16px 16px 14px", borderBottom: `1px solid ${T.border}`, background: T.accentDim }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: 11, background: "linear-gradient(135deg,#6366f1,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: "#fff", flexShrink: 0, boxShadow: "0 2px 10px rgba(99,102,241,0.45)" }}>TK</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>Tanishq Kathar</div>
            <div style={{ fontSize: 11, color: T.textSec, marginTop: 1 }}>Senior Risk Analyst</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.success, flexShrink: 0 }} />
              <span style={{ fontSize: 10, color: T.success, fontWeight: 600 }}>Online</span>
            </div>
          </div>
        </div>
      </div>
      {menuItems.map(({ icon, label }) => (
        <button key={label} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 16px", background: "none", border: "none", color: T.textSec, fontSize: 13, cursor: "pointer", textAlign: "left", transition: "background 0.1s" }}
          onMouseEnter={e => e.currentTarget.style.background = T.surface}
          onMouseLeave={e => e.currentTarget.style.background = "none"}>
          <Icon name={icon} size={14} color="currentColor" />{label}
        </button>
      ))}
      <div style={{ height: 1, background: T.border, margin: "4px 0" }} />
      <button onClick={() => { window.location.href = "/"; }} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 16px", background: "none", border: "none", color: T.danger, fontSize: 13, cursor: "pointer", textAlign: "left", transition: "background 0.1s" }}
        onMouseEnter={e => e.currentTarget.style.background = T.dangerDim}
        onMouseLeave={e => e.currentTarget.style.background = "none"}>
        <Icon name="logOut" size={14} color="currentColor" /> Sign Out
      </button>
    </div>
  );
}

// ─── NAVBAR (MODIFIED — added Review Transactions button) ──────────────
function Navbar({ eventsToday, sidebarOpen, setSidebarOpen, alertCount, pendingReviewCount, onOpenReview }) {
  const { T, theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 200, background: T.navBg, backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", padding: "0 24px", height: 58, boxShadow: T.shadow }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 32, flexShrink: 0 }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(59,130,246,0.4)" }}>
          <Icon name="shield" size={17} color="#fff" strokeWidth={2} />
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: T.text, fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em", lineHeight: 1 }}>Astra<span style={{ color: T.accent }}>Guard</span></div>
          <div style={{ fontSize: 9, color: T.textTert, letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 1 }}>Risk Intelligence</div>
        </div>
      </div>
      <div style={{ width: 1, height: 28, background: T.border, marginRight: 24, flexShrink: 0 }} />
      {/* Live badge */}
      <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "5px 12px", borderRadius: 6, background: T.successDim, border: `1px solid ${T.success}22`, flexShrink: 0 }}>
        <LiveDot color={T.success} />
        <span style={{ fontSize: 11, fontWeight: 600, color: T.success, letterSpacing: "0.06em" }}>LIVE</span>
      </div>
      {/* Stats strip */}
      <div style={{ display: "flex", alignItems: "center", marginLeft: 20 }}>
        {[{ label: "Events Today", value: eventsToday?.toLocaleString() || "10+ transactions", color: T.text }, { label: "Threat Level", value: "ELEVATED", color: T.warning }, { label: "Engine", value: "v4.2.1", color: T.textSec }].map(({ label, value, color }, i) => (
          <div key={label} style={{ padding: "0 20px", borderLeft: `1px solid ${T.border}`, borderRight: i === 2 ? `1px solid ${T.border}` : "none" }}>
            <div style={{ fontSize: 10, color: T.textTert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>{label}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color, fontFamily: "'IBM Plex Mono',monospace" }}>{value}</div>
          </div>
        ))}
      </div>

      {/* ── NEW: Review Transactions button ──────────────────────────── */}
      <button onClick={onOpenReview}
        style={{ marginLeft: 16, display: "flex", alignItems: "center", gap: 7, background: pendingReviewCount > 0 ? T.warningDim : T.card, border: `1px solid ${pendingReviewCount > 0 ? T.warning + "55" : T.border}`, color: pendingReviewCount > 0 ? T.warning : T.textSec, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s", flexShrink: 0, position: "relative" }}
        onMouseEnter={e => { e.currentTarget.style.background = T.warning; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = T.warning; }}
        onMouseLeave={e => { e.currentTarget.style.background = pendingReviewCount > 0 ? T.warningDim : T.card; e.currentTarget.style.color = pendingReviewCount > 0 ? T.warning : T.textSec; e.currentTarget.style.borderColor = pendingReviewCount > 0 ? T.warning + "55" : T.border; }}>
        <Icon name="alertTriangle" size={13} color="currentColor" strokeWidth={2} />
        Review Transactions
        {pendingReviewCount > 0 && (
          <span style={{ background: T.danger, color: "#fff", borderRadius: 10, padding: "1px 6px", fontSize: 10, fontWeight: 700, marginLeft: 2 }}>
            {pendingReviewCount}
          </span>
        )}
      </button>
      {/* ──────────────────────────────────────────────────────────────── */}

      {/* Right actions */}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={toggleTheme} style={{ display: "flex", alignItems: "center", gap: 7, background: T.card, border: `1px solid ${T.border}`, color: T.textSec, borderRadius: 7, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 500, transition: "all 0.15s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.text; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; }}>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={14} color="currentColor" strokeWidth={2} />
          {theme === "dark" ? "Light" : "Dark"}
        </button>
        <button onClick={() => setSidebarOpen(v => !v)} title={sidebarOpen ? "Hide alerts panel" : "Show alerts panel"} style={{ position: "relative", width: 34, height: 34, borderRadius: 7, background: sidebarOpen ? T.accentDim : T.card, border: `1px solid ${sidebarOpen ? T.accent + "55" : T.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: sidebarOpen ? T.accent : T.textSec, transition: "all 0.15s" }}
          onMouseEnter={e => { if (!sidebarOpen) { e.currentTarget.style.borderColor = T.accent + "44"; e.currentTarget.style.color = T.accent; } }}
          onMouseLeave={e => { if (!sidebarOpen) { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSec; } }}>
          <Icon name="bell" size={15} color="currentColor" />
          {alertCount > 0 && <span style={{ position: "absolute", top: 5, right: 5, width: 7, height: 7, borderRadius: "50%", background: T.danger, border: `2px solid ${T.navBg}` }} />}
        </button>
        <div style={{ position: "relative" }}>
          <button onClick={() => setProfileOpen(v => !v)} title="Tanishq Kathar" style={{ width: 34, height: 34, borderRadius: 7, background: "linear-gradient(135deg,#6366f1,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff", cursor: "pointer", border: `2px solid ${profileOpen ? T.accent : T.border}`, transition: "border-color 0.15s", letterSpacing: "0.02em" }}>TK</button>
          {profileOpen && <ProfileDropdown onClose={() => setProfileOpen(false)} />}
        </div>
      </div>
    </nav>
  );
}

// ─── KPI GRID ─────────────────────────────────────────────────────────
function KpiCard({ iconName, label, value, delta, deltaUp, deltaGood, accentColor, sparkline }) {
  const { T } = useTheme(); const [hov, setHov] = useState(false);
  const dc = deltaGood ? T.success : T.danger;
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: T.card, border: `1px solid ${hov ? accentColor + "44" : T.border}`, borderRadius: 12, padding: "18px 20px", position: "relative", overflow: "hidden", transition: "all 0.2s", boxShadow: hov ? `0 4px 24px ${accentColor}22` : T.shadow, cursor: "default" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${accentColor},${accentColor}00)` }} />
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ width: 38, height: 38, borderRadius: 9, background: `${accentColor}15`, border: `1px solid ${accentColor}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name={iconName} size={18} color={accentColor} strokeWidth={1.8} />
        </div>
        {sparkline && <div style={{ width: 60, height: 28, opacity: 0.7 }}><ResponsiveContainer width="100%" height="100%"><LineChart data={sparkline}><Line type="monotone" dataKey="v" stroke={accentColor} strokeWidth={1.5} dot={false} /></LineChart></ResponsiveContainer></div>}
      </div>
      <div style={{ fontSize: 11, color: T.textTert, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: T.text, fontFamily: "'IBM Plex Mono',monospace", lineHeight: 1, letterSpacing: "-0.02em", marginBottom: 10 }}>{value ?? "—"}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: dc, fontWeight: 500 }}>
        <Icon name={deltaUp ? "trendingUp" : "trendingDown"} size={12} color={dc} strokeWidth={2.5} />{delta}
      </div>
    </div>
  );
}
function KpiGrid({ kpis }) {
  const { T } = useTheme();
  const sp = Array.from({ length: 8 }, () => ({ v: randInt(20, 80) }));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 12 }}>
      <KpiCard iconName="creditCard" label="Total Transactions" value={kpis.total?.toLocaleString()} delta="12.4% vs yesterday" deltaUp deltaGood accentColor={T.accent} sparkline={sp} />
      <KpiCard iconName="alertTriangle" label="Flagged" value={kpis.flagged} delta="3.1% vs yesterday" deltaUp deltaGood={false} accentColor={T.warning} />
      <KpiCard iconName="ban" label="Blocked" value={kpis.blocked} delta="8.7% vs yesterday" deltaUp deltaGood={false} accentColor={T.danger} />
      <KpiCard iconName="percent" label="Fraud Rate" value={kpis.fraudRate ? kpis.fraudRate + "%" : "—"} delta="Stable ±0.1%" deltaUp={false} deltaGood accentColor={T.purple} />
      <KpiCard iconName="target" label="Avg Risk Score" value={kpis.avgRisk} delta="0.03 improved" deltaUp={false} deltaGood accentColor={T.accent} />
      <KpiCard iconName="zap" label="High Risk / 1h" value={kpis.highRisk1h} delta="23 from last hour" deltaUp deltaGood={false} accentColor={T.danger} />
    </div>
  );
}

// ─── CHARTS (unchanged) ───────────────────────────────────────────────
function FraudAreaChart({ data }) {
  const { T } = useTheme(); const d = data.slice(-48);
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}><Icon name="activity" size={15} color={T.accent} />Fraud Event Timeline</div>
      <div style={{ fontSize: 12, color: T.textSec, marginBottom: 20 }}>15-minute intervals · Last 24 hours</div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={d}>
          <defs>
            <linearGradient id="gF" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.danger} stopOpacity={0.2} /><stop offset="95%" stopColor={T.danger} stopOpacity={0} /></linearGradient>
            <linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.warning} stopOpacity={0.15} /><stop offset="95%" stopColor={T.warning} stopOpacity={0} /></linearGradient>
          </defs>
          <XAxis dataKey="label" tick={{ fontSize: 10, fill: T.textTert }} tickLine={false} axisLine={{ stroke: T.border }} interval={Math.floor(d.length / 7)} />
          <YAxis tick={{ fontSize: 10, fill: T.textTert }} tickLine={false} axisLine={false} width={28} />
          <Tooltip contentStyle={ttStyle(T)} />
          <Legend wrapperStyle={{ fontSize: 11, color: T.textSec }} />
          <Area type="monotone" dataKey="flagged" stroke={T.warning} strokeWidth={1.5} fill="url(#gW)" name="Flagged" dot={false} />
          <Area type="monotone" dataKey="fraud" stroke={T.danger} strokeWidth={2} fill="url(#gF)" name="Fraud" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function DecisionDonut({ transactions }) {
  const { T } = useTheme();
  const s = transactions.filter(t => t.status === "success").length;
  const f = transactions.filter(t => t.status === "flagged").length;
  const b = transactions.filter(t => t.status === "blocked").length;
  const tot = s + f + b || 1;
  const data = [{ name: "Approved", value: s, color: T.success }, { name: "Flagged", value: f, color: T.warning }, { name: "Blocked", value: b, color: T.danger }];
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}><Icon name="layers" size={15} color={T.accent} />Decision Distribution</div>
      <div style={{ fontSize: 12, color: T.textSec, marginBottom: 16 }}>Last 150 Transactions</div>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart><Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={70} dataKey="value" paddingAngle={2} strokeWidth={0}>{data.map((e, i) => <Cell key={i} fill={e.color} opacity={0.9} />)}</Pie><Tooltip contentStyle={ttStyle(T)} /></PieChart>
      </ResponsiveContainer>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
        {data.map(d => (
          <div key={d.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} /><span style={{ fontSize: 12, color: T.textSec }}>{d.name}</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: T.text, fontFamily: "'IBM Plex Mono',monospace" }}>{d.value.toLocaleString()}</span>
              <span style={{ fontSize: 11, color: T.textTert, fontFamily: "'IBM Plex Mono',monospace", minWidth: 36, textAlign: "right" }}>{((d.value / tot) * 100).toFixed(1)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskHistogram({ transactions }) {
  const { T } = useTheme();
  const bins = Array(10).fill(0);
  transactions.forEach(t => { bins[Math.min(9, Math.floor(t.risk * 10))]++; });
  const data = bins.map((count, i) => ({ range: `${(i * 0.1).toFixed(1)}`, count, fill: i >= 8 ? T.danger : i >= 5 ? T.warning : T.accent }));
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}><Icon name="barChart2" size={15} color={T.accent} />Risk Score Distribution</div>
      <div style={{ fontSize: 12, color: T.textSec, marginBottom: 16 }}>Decile buckets · all transactions</div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} barCategoryGap="20%">
          <XAxis dataKey="range" tick={{ fontSize: 9, fill: T.textTert }} tickLine={false} axisLine={{ stroke: T.border }} />
          <YAxis tick={{ fontSize: 9, fill: T.textTert }} tickLine={false} axisLine={false} width={24} />
          <Tooltip contentStyle={ttStyle(T)} />
          <Bar dataKey="count" radius={[3, 3, 0, 0]}>{data.map((d, i) => <Cell key={i} fill={d.fill} fillOpacity={0.85} />)}</Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── GEO RISK MAP (unchanged) ─────────────────────────────────────────
const LOCATION_COORDS = {
  "New York": { lat: 40.7128, lng: -74.0060, zoom: 11 },
  "London": { lat: 51.5074, lng: -0.1278, zoom: 11 },
  "Lagos": { lat: 6.5244, lng: 3.3792, zoom: 11 },
  "São Paulo": { lat: -23.5505, lng: -46.6333, zoom: 11 },
  "Singapore": { lat: 1.3521, lng: 103.8198, zoom: 12 },
  "Dubai": { lat: 25.2048, lng: 55.2708, zoom: 11 },
  "Tokyo": { lat: 35.6762, lng: 139.6503, zoom: 11 },
  "Frankfurt": { lat: 50.1109, lng: 8.6821, zoom: 11 },
  "Sydney": { lat: -33.8688, lng: 151.2093, zoom: 11 },
  "Toronto": { lat: 43.6532, lng: -79.3832, zoom: 11 },
  "Amsterdam": { lat: 52.3676, lng: 4.9041, zoom: 12 },
  "Mumbai": { lat: 19.0760, lng: 72.8777, zoom: 11 },
  "Pune": { lat: 18.5204, lng: 73.8567, zoom: 12 },
  "Nagpur": { lat: 21.1458, lng: 79.0882, zoom: 12 },
  "Nashik": { lat: 19.9975, lng: 73.7898, zoom: 12 },
  "Aurangabad": { lat: 19.8762, lng: 75.3433, zoom: 12 },
  "Thane": { lat: 19.2183, lng: 72.9781, zoom: 12 },
  "Solapur": { lat: 17.6599, lng: 75.9064, zoom: 12 },
  "Kolhapur": { lat: 16.7050, lng: 74.2433, zoom: 12 },
  "Amravati": { lat: 20.9374, lng: 77.7796, zoom: 12 },
  "Jalgaon": { lat: 21.0077, lng: 75.5626, zoom: 12 },
};
function buildOSMUrl(lat, lng, zoom = 11) {
  const delta = zoom >= 12 ? 0.05 : zoom >= 11 ? 0.1 : 0.2;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
}
function openGoogleMaps(locationStr, lat, lng) {
  const query = encodeURIComponent(locationStr);
  window.open(`https://www.google.com/maps/search/?api=1&query=${query}&center=${lat},${lng}`, "_blank");
}
function GeoRiskMap({ transactions }) {
  const { T } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const locationStats = (() => {
    const map = {};
    transactions.forEach(t => {
      if (!t.location) return;
      if (!map[t.location]) map[t.location] = { location: t.location, count: 0, riskSum: 0, blocked: 0 };
      map[t.location].count++;
      map[t.location].riskSum += t.risk || 0;
      if (t.status === "blocked") map[t.location].blocked++;
    });
    return Object.values(map)
      .map(s => ({ ...s, avgRisk: s.riskSum / s.count, coords: LOCATION_COORDS[s.location] }))
      .filter(s => s.coords)
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  })();
  const active = locationStats[activeIdx] || null;
  const coords = active?.coords;
  const riskColor = (r) => r >= 0.8 ? T.danger : r >= 0.5 ? T.warning : T.success;
  const riskLabel = (r) => r >= 0.8 ? "HIGH" : r >= 0.5 ? "MED" : "LOW";
  const mapSrc = coords
    ? buildOSMUrl(coords.lat, coords.lng, coords.zoom)
    : "https://www.openstreetmap.org/export/embed.html?bbox=-180,-85,180,85&layer=mapnik";
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8 }}><Icon name="mapPin" size={15} color={T.accent} />Transaction Locations</div>
          <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>Top fraud hotspots · click map to open in Google Maps</div>
        </div>
        {active && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, background: `${riskColor(active.avgRisk)}18`, border: `1px solid ${riskColor(active.avgRisk)}33`, borderRadius: 6, padding: "4px 10px" }}>
            <LiveDot color={riskColor(active.avgRisk)} />
            <span style={{ fontSize: 11, fontWeight: 700, color: riskColor(active.avgRisk), letterSpacing: "0.06em" }}>{riskLabel(active.avgRisk)} RISK</span>
          </div>
        )}
      </div>
      {locationStats.length > 0 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {locationStats.map((loc, i) => {
            const rc = riskColor(loc.avgRisk);
            const isActive = i === activeIdx;
            return (
              <button key={loc.location} onClick={() => setActiveIdx(i)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", background: isActive ? `${rc}20` : T.surface, border: `1px solid ${isActive ? rc + "55" : T.border}`, color: isActive ? rc : T.textSec }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: rc, flexShrink: 0, display: "inline-block" }} />
                {loc.location.split(",")[0]}
                <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, opacity: 0.7 }}>{loc.count}</span>
              </button>
            );
          })}
        </div>
      )}
      <div onClick={() => coords && openGoogleMaps(active.location, coords.lat, coords.lng)} style={{ width: "100%", height: 215, borderRadius: 9, overflow: "hidden", position: "relative", border: `1px solid ${T.border}`, cursor: coords ? "pointer" : "default" }}>
        <iframe key={mapSrc} src={mapSrc} width="100%" height="100%" frameBorder="0" scrolling="no" marginHeight="0" marginWidth="0" title="Transaction Location Map" style={{ display: "block", width: "100%", height: "100%", filter: T.bg === "#080c14" ? "invert(0.88) hue-rotate(180deg) saturate(0.7) brightness(0.85)" : "none", pointerEvents: "none" }} loading="lazy" />
        {coords && (<div style={{ position: "absolute", bottom: 10, right: 10, background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)", borderRadius: 7, padding: "5px 10px", display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#fff", fontWeight: 600, boxShadow: "0 2px 8px rgba(0,0,0,0.4)", pointerEvents: "none" }}><Icon name="externalLink" size={11} color="#fff" strokeWidth={2} />Open in Google Maps</div>)}
        {active && (<div style={{ position: "absolute", top: 10, left: 10, background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)", borderRadius: 7, padding: "6px 10px", fontSize: 11, color: "#fff", fontWeight: 600, display: "flex", flexDirection: "column", gap: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.4)", pointerEvents: "none" }}><div style={{ display: "flex", alignItems: "center", gap: 5 }}><Icon name="mapPin" size={11} color={riskColor(active.avgRisk)} strokeWidth={2.5} /><span>{active.location}</span></div><div style={{ display: "flex", gap: 8, marginTop: 2 }}><span style={{ color: "rgba(255,255,255,0.65)", fontSize: 10 }}>{active.count} transactions</span><span style={{ color: riskColor(active.avgRisk), fontFamily: "'IBM Plex Mono',monospace", fontSize: 10 }}>avg {active.avgRisk.toFixed(3)}</span>{active.blocked > 0 && (<span style={{ color: T.danger, fontSize: 10 }}>{active.blocked}× blocked</span>)}</div></div>)}
        {locationStats.length === 0 && (<div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, background: T.surface, color: T.textTert, fontSize: 12 }}><Icon name="globe" size={24} color={T.textTert} /><span>Waiting for transaction data…</span></div>)}
      </div>
      {coords && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          <span style={{ fontSize: 10, color: T.textTert, fontFamily: "'IBM Plex Mono',monospace" }}>{coords.lat.toFixed(4)}°, {coords.lng.toFixed(4)}°</span>
          <button onClick={() => openGoogleMaps(active.location, coords.lat, coords.lng)} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: `1px solid ${T.border}`, color: T.accent, borderRadius: 5, padding: "3px 8px", fontSize: 10, cursor: "pointer", fontWeight: 600 }}
            onMouseEnter={e => { e.currentTarget.style.background = T.accentDim; e.currentTarget.style.borderColor = T.accent + "55"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.borderColor = T.border; }}>
            <Icon name="externalLink" size={10} color="currentColor" strokeWidth={2.5} />Google Maps
          </button>
        </div>
      )}
    </div>
  );
}

function HourlyBarChart({ data }) {
  const { T } = useTheme();
  const c = data.map(d => ({ ...d, fill: d.count > 60 ? T.danger : d.count > 35 ? T.warning : T.accent }));
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}><Icon name="zap" size={15} color={T.warning} />High-Risk / Hour</div>
      <div style={{ fontSize: 12, color: T.textSec, marginBottom: 16 }}>Last 12 hours</div>
      <ResponsiveContainer width="100%" height={110}>
        <BarChart data={c}>
          <XAxis dataKey="hour" tick={{ fontSize: 9, fill: T.textTert }} tickLine={false} axisLine={{ stroke: T.border }} />
          <Tooltip contentStyle={ttStyle(T)} />
          <Bar dataKey="count" radius={[3, 3, 0, 0]}>{c.map((d, i) => <Cell key={i} fill={d.fill} fillOpacity={0.85} />)}</Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function SenderRiskVelocity({ transactions, velocityData }) {
  const { T } = useTheme(); const rc = useRiskColor();
  const data = (() => {
    if (velocityData && velocityData.length > 0) {
      return velocityData.slice(0, 8).map(d => ({ ...d, shortId: (d.sender || d.id || "").slice(-7), avgRisk: parseFloat((d.avgRisk || d.avg_risk || 0).toFixed(3)) }));
    }
    const map = {};
    transactions.forEach(t => {
      if (!map[t.sender]) map[t.sender] = { sender: t.sender, count: 0, riskSum: 0, blocked: 0 };
      map[t.sender].count++;
      map[t.sender].riskSum += t.risk;
      if (t.status === "blocked") map[t.sender].blocked++;
    });
    return Object.values(map)
      .map(s => ({ ...s, avgRisk: parseFloat((s.riskSum / s.count).toFixed(3)), shortId: s.sender.slice(-7) }))
      .sort((a, b) => b.count - a.count).slice(0, 8);
  })();
  const max = Math.max(...data.map(d => d.count), 1);
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8 }}><Icon name="users" size={15} color={T.purple} />Sender Risk Velocity</div>
        <div style={{ display: "flex", gap: 12 }}>{[{ l: "Low", c: T.success }, { l: "Med", c: T.warning }, { l: "High", c: T.danger }].map(({ l, c }) => (
          <span key={l} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: T.textTert }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: c, display: "inline-block" }} />{l}
          </span>
        ))}</div>
      </div>
      <div style={{ fontSize: 12, color: T.textSec, marginBottom: 18 }}>Top 8 senders by volume — avg risk score overlay</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {data.map((d, i) => {
          const col = rc(d.avgRisk); const pct = (d.count / max) * 100;
          return (
            <div key={d.sender || i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 20, fontSize: 10, color: T.textTert, fontFamily: "'IBM Plex Mono',monospace", textAlign: "center", flexShrink: 0 }}>#{i + 1}</span>
              <span style={{ width: 76, fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.accent, flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.shortId}</span>
              <div style={{ flex: 1, height: 24, borderRadius: 5, background: T.surface, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pct}%`, borderRadius: 5, background: `linear-gradient(90deg,${col}25,${col}55)`, transition: "width 0.6s ease" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", paddingLeft: 10 }}>
                  <span style={{ fontSize: 11, color: T.text, fontWeight: 600 }}>{d.count} txns</span>
                </div>
              </div>
              <span style={{ width: 50, textAlign: "right", fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, fontWeight: 700, color: col, flexShrink: 0 }}>{d.avgRisk?.toFixed(3)}</span>
              {d.blocked > 0 && <span style={{ flexShrink: 0, background: T.dangerDim, color: T.danger, border: `1px solid ${T.danger}22`, borderRadius: 4, fontSize: 10, padding: "1px 6px", fontWeight: 700 }}>{d.blocked}×</span>}
            </div>
          );
        })}
      </div>
      <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 16 }}>
        <div style={{ fontSize: 11, color: T.textTert, marginBottom: 10, letterSpacing: "0.06em", textTransform: "uppercase" }}>Volume vs Avg Risk — Scatter</div>
        <ResponsiveContainer width="100%" height={140}>
          <ScatterChart margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
            <XAxis dataKey="count" name="Txn Volume" tick={{ fontSize: 9, fill: T.textTert }} tickLine={false} axisLine={{ stroke: T.border }} />
            <YAxis dataKey="avgRisk" name="Avg Risk" domain={[0, 1]} tick={{ fontSize: 9, fill: T.textTert }} tickLine={false} axisLine={false} width={28} />
            <ZAxis range={[36, 130]} />
            <Tooltip contentStyle={ttStyle(T)} cursor={{ strokeDasharray: "3 3", stroke: T.border }} formatter={(v, n) => [typeof v === "number" ? v.toFixed(3) : v, n]} />
            <Scatter data={data} fillOpacity={0.75}>{data.map((d, i) => <Cell key={i} fill={rc(d.avgRisk)} />)}</Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── FILTERS BAR ──────────────────────────────────────────────────────
function FiltersBar({ filters, onChange, onReset }) {
  const { T } = useTheme();
  const is = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 7, padding: "7px 11px", color: T.text, fontSize: 12, outline: "none" };
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="filter" size={13} color={T.textTert} /><span style={{ fontSize: 12, color: T.textTert, fontWeight: 500 }}>Filters</span></div>
      <select value={filters.status} onChange={e => onChange("status", e.target.value)} style={{ ...is, cursor: "pointer" }}
        onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border}>
        {["", "success", "flagged", "blocked"].map(o => <option key={o} value={o}>{o ? "Status: " + o[0].toUpperCase() + o.slice(1) : "All Statuses"}</option>)}
      </select>
      <select value={filters.location} onChange={e => onChange("location", e.target.value)} style={{ ...is, cursor: "pointer", maxWidth: 180 }}
        onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border}>
        <option value="">All Locations</option>
        {LOCS.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 12, color: T.textTert }}>Risk ≥</span>
        <input type="number" value={filters.risk} onChange={e => onChange("risk", e.target.value)} placeholder="0.0" min="0" max="1" step="0.1" style={{ ...is, width: 68 }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 7, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 7, padding: "7px 11px", flex: 1, minWidth: 200 }}>
        <Icon name="search" size={13} color={T.textTert} />
        <input type="text" value={filters.search} onChange={e => onChange("search", e.target.value)} placeholder="Search by TX ID..."
          style={{ background: "none", border: "none", color: T.text, fontSize: 12, outline: "none", flex: 1, minWidth: 0 }} />
      </div>
      <button onClick={onReset} style={{ background: T.accentDim, border: `1px solid ${T.accent}33`, color: T.accent, borderRadius: 7, padding: "7px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
        onMouseEnter={e => { e.currentTarget.style.background = T.accent; e.currentTarget.style.color = "#fff"; }}
        onMouseLeave={e => { e.currentTarget.style.background = T.accentDim; e.currentTarget.style.color = T.accent; }}>Reset</button>
    </div>
  );
}

// ─── TRANSACTION TABLE (MODIFIED — added "View Transaction Review" btn) ─
function TransactionTable({ transactions, onOpenReview }) {
  const { T } = useTheme(); const [sel, setSel] = useState(null);
  const VISIBLE = 10; const ROW_H = 49;
  const pendingCount = transactions.filter(t => t.status === "flagged" || t.status === "blocked").length;
  return (
    <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="activity" size={15} color={T.accent} />
          Real-time Transaction Feed
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: T.dangerDim, border: `1px solid ${T.danger}33`, color: T.danger, borderRadius: 4, padding: "2px 7px", fontSize: 10, fontWeight: 700, letterSpacing: "0.04em" }}>
            <LiveDot color={T.danger} /> LIVE
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 11, color: T.textTert }}>{transactions.length} transactions</span>
          {/* ── NEW: View Transaction Review button ── */}
          <button onClick={onOpenReview}
            style={{ display: "flex", alignItems: "center", gap: 7, background: `linear-gradient(135deg,${T.warning}22,${T.danger}18)`, border: `1px solid ${T.warning}44`, color: T.warning, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 12, fontWeight: 700, transition: "all 0.2s", letterSpacing: "0.01em" }}
            onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg,${T.warning},${T.danger})`; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.boxShadow = `0 4px 16px ${T.warning}44`; }}
            onMouseLeave={e => { e.currentTarget.style.background = `linear-gradient(135deg,${T.warning}22,${T.danger}18)`; e.currentTarget.style.color = T.warning; e.currentTarget.style.borderColor = `${T.warning}44`; e.currentTarget.style.boxShadow = "none"; }}>
            <Icon name="alertTriangle" size={13} color="currentColor" strokeWidth={2.5} />
            View Transaction Review
            {pendingCount > 0 && <span style={{ background: T.danger, color: "#fff", borderRadius: 10, padding: "1px 6px", fontSize: 10, fontWeight: 700 }}>{pendingCount}</span>}
            <Icon name="arrowRight" size={13} color="currentColor" strokeWidth={2.5} />
          </button>
        </div>
      </div>
      {/* Sticky thead */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>{["TX ID", "Sender", "Amount", "Location", "Risk", "Status", "Time", "Action"].map(h => (
              <th key={h} style={{ padding: "10px 16px", textAlign: "left", background: T.surface, color: T.textTert, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, whiteSpace: "nowrap", borderBottom: `1px solid ${T.border}`, position: "sticky", top: 0, zIndex: 1 }}>{h}</th>
            ))}</tr>
          </thead>
        </table>
      </div>
      {/* Scrollable body */}
      <div style={{ overflowY: "auto", maxHeight: `${ROW_H * VISIBLE}px`, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id} style={{ borderBottom: `1px solid ${T.border}`, transition: "background 0.1s", cursor: "default" }}
                onMouseEnter={e => e.currentTarget.style.background = T.cardHover}
                onMouseLeave={e => e.currentTarget.style.background = ""}>
                <td style={{ padding: "12px 16px", whiteSpace: "nowrap", minWidth: 130 }}><span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.accent, fontWeight: 500 }}>{t.id}</span></td>
                <td style={{ padding: "12px 16px", minWidth: 110 }}><span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.textSec }}>{t.sender}</span></td>
                <td style={{ padding: "12px 16px", minWidth: 110 }}><span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{fmtAmt(t.amount)}</span></td>
                <td style={{ padding: "12px 16px", minWidth: 140 }}><div style={{ display: "flex", alignItems: "center", gap: 5 }}><Icon name="mapPin" size={11} color={T.textTert} /><span style={{ fontSize: 12, color: T.textSec }}>{t.location}</span></div></td>
                <td style={{ padding: "12px 16px", minWidth: 120 }}><RiskPill value={t.risk} /></td>
                <td style={{ padding: "12px 16px", minWidth: 100 }}><StatusBadge status={t.status} /></td>
                <td style={{ padding: "12px 16px", minWidth: 90 }}><span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: T.textTert }}>{fmtTs(t.ts)}</span></td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{
                    display: "flex", gap: 6,alignItems:"center"}}>
                      <button onClick = { ()=> setSel(t) } style = {{ display: "flex", alignItems:"center",gap:5,background:"none",border:`1px solid ${T.border}`,color:T.accent,borderRadius:6,padding:"5px 10px",fontSize:11,cursor:"pointer",fontWeight:500,whiteSpace:"nowrap"}}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.background = T.accentDim; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = "none"; }}>
                  <Icon name="eye" size={11} color="currentColor" /> View
                </button>
                {(t.status === "flagged" || t.status === "blocked") && (
                  <button onClick={onOpenReview} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: `1px solid ${T.warning}44`, color: T.warning, borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontWeight: 500, whiteSpace: "nowrap", transition: "all 0.15s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = T.warningDim; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "none"; }}>
                    <Icon name="alertTriangle" size={10} color="currentColor" strokeWidth={2.5} /> Review
                  </button>
                )}
              </div>
                </td>
        </tr>
            ))}
      </tbody>
    </table>
      </div >
    {/* Footer */ }
    < div style = {{ padding: "10px 20px", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }
}>
        <span style={{fontSize:11,color:T.textTert}}>Showing {Math.min(transactions.length, VISIBLE)} of {transactions.length} — scroll for more</span>
        <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:T.textTert}}>
          <Icon name="info" size={12} color={T.textTert}/> Live updates every 3.5s
        </div>
      </div >
  <TxDetailModal tx={sel} onClose={() => setSel(null)} />
    </div >
  );
}

// ─── ALERTS PANEL (MODIFIED — Review now opens review page) ────────────
function AlertsPanel({ transactions, onOpenReview }) {
  const { T } = useTheme();
  const high = transactions.filter(t => t.risk > 0.8).slice(0, 6);
  const cfgs = [
    { icon: "zap", color: T.danger, label: "HIGH RISK TX", msg: t => `${t.id} scored ${t.risk?.toFixed(3)} — immediate review.` },
    { icon: "mapPin", color: T.warning, label: "LOCATION ANOMALY", msg: t => `${t.sender} from ${t.location}. Differs from past 3 sessions.` },
    { icon: "activity", color: T.accent, label: "VELOCITY ALERT", msg: t => `${t.sender} — 7 transactions in under 4 minutes.` },
  ];
  return (
    <div>
      <SectionLabel action={<span style={{ background: T.dangerDim, color: T.danger, border: `1px solid ${T.danger}33`, borderRadius: 5, padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>{high.length}</span>}>
        <Icon name="bell" size={11} color="currentColor" /> Live Alerts
      </SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {high.length === 0 && (
          <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "22px 16px", textAlign: "center" }}>
            <Icon name="checkCircle" size={24} color={T.success} />
            <div style={{ fontSize: 13, color: T.textSec, marginTop: 8 }}>No active high-risk alerts</div>
          </div>
        )}
        {high.map((t, i) => {
          const cfg = cfgs[i % cfgs.length];
          return (
            <div key={t.id} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "13px 14px", position: "relative", overflow: "hidden", transition: "border-color 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = cfg.color + "55"}
              onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: cfg.color, borderRadius: "3px 0 0 3px" }} />
              <div style={{ paddingLeft: 8 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 5, background: `${cfg.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name={cfg.icon} size={11} color={cfg.color} strokeWidth={2.5} />
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: cfg.color, letterSpacing: "0.08em" }}>{cfg.label}</span>
                  </div>
                  <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, fontWeight: 700, color: cfg.color }}>{t.risk?.toFixed(3)}</span>
                </div>
                <div style={{ fontSize: 12, color: T.textSec, lineHeight: 1.5, marginBottom: 8 }}>{cfg.msg(t)}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: T.textTert }}>{fmtTs(t.ts)}</span>
                  {/* ── MODIFIED: opens review page ── */}
                  <button onClick={onOpenReview}
                    style={{ fontSize: 11, color: cfg.color, background: `${cfg.color}12`, border: `1px solid ${cfg.color}33`, borderRadius: 5, padding: "3px 10px", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 4, transition: "all 0.15s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = cfg.color; e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `${cfg.color}12`; e.currentTarget.style.color = cfg.color; }}>
                    <Icon name="eye" size={10} color="currentColor" strokeWidth={2.5} /> Review
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── SYSTEM STATUS ────────────────────────────────────────────────────
function SystemStatus({ queueDepth }) {
  const { T } = useTheme();
  const rows = [
    { l: "Model Accuracy", v: "98.74%", c: T.success, icon: "target", s: "good" },
    { l: "Avg Decision Time", v: "23ms", c: T.accent, icon: "zap", s: "good" },
    { l: "False Positive Rate", v: "1.26%", c: T.warning, icon: "percent", s: "warn" },
    { l: "Rules Engine", v: "Online", c: T.success, icon: "cpu", s: "good" },
    { l: "API Latency (p99)", v: "87ms", c: T.accent, icon: "wifi", s: "good" },
    { l: "Queue Depth", v: queueDepth, c: T.text, icon: "layers", s: "neutral" },
    { l: "Data Sources", v: "12 / 12", c: T.success, icon: "globe", s: "good" },
    { l: "ML Model", v: "Active", c: T.success, icon: "activity", s: "good" },
  ];
  return (
    <div>
      <SectionLabel><Icon name="cpu" size={11} color="currentColor" /> System Health</SectionLabel>
      <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
        {rows.map(({ l, v, c, icon, s }, i) => (
          <div key={l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 16px", borderBottom: i < rows.length - 1 ? `1px solid ${T.border}` : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Icon name={icon} size={13} color={T.textTert} /><span style={{ fontSize: 12, color: T.textSec }}>{l}</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, fontWeight: 700, color: c }}>{v}</span>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: s === "good" ? T.success : s === "warn" ? T.warning : T.textTert }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────
export default function AstraGuardDashboard() {
  const [transactions, setTransactions] = useState([]);
  const [timeSeries, setTimeSeries] = useState([]);
  const [hourlyData, setHourlyData] = useState([]);
  const [velocityData, setVelocityData] = useState([]);
  const [kpis, setKpis] = useState({});
  const [queueDepth, setQueueDepth] = useState(0);
  const [filters, setFilters] = useState({ status: "", location: "", risk: "", search: "" });
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [reviewTx, setReviewTx] = useState(null);

  // ── NEW: route state ──
  const [showReviewPage, setShowReviewPage] = useState(false);

  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("ag-theme") || "dark"; } catch { return "dark"; } });
  const toggleTheme = () => { const n = theme === "dark" ? "light" : "dark"; setTheme(n); try { localStorage.setItem("ag-theme", n); } catch { } };
  const T = THEMES[theme];

  useEffect(() => {
    (async () => {
      try {
        const [txs, ts, hourly, kpiData, vel] = await Promise.all([
          DS.getTransactions(), DS.getTimeSeries(), DS.getHourlyStats(), DS.getKPIs(), DS.getSenderVelocity(),
        ]);
        setTransactions(txs); setTimeSeries(ts); setHourlyData(hourly); setKpis(kpiData); setVelocityData(vel);
      } catch (e) { console.error(e); }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    connectWebSocket((event) => {
      console.log("📡 RAW EVENT FROM WS:", event);
      const newTx = {
        id: event.transactionId,
        sender: event.senderId || "N/A",
        amount: event.amount,
        location: event.location || "Unknown",
        risk: event.riskScore,
        status: event.status?.toLowerCase(),
        ts: new Date()
      };
      setTransactions(prev => {
        if (prev.find(t => t.id === newTx.id)) return prev;
        return [newTx, ...prev.slice(0, 149)];
      });
    });
    return () => { disconnectWebSocket(); };
  }, []);

  const filtered = transactions.filter(t => {
    if (filters.status && t.status !== filters.status) return false;
    if (filters.location && t.location !== filters.location) return false;
    if (filters.risk && t.risk < parseFloat(filters.risk)) return false;
    if (filters.search && !t.id.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const alertCount = transactions.filter(t => t.risk > 0.8).length;
  const pendingReviewCount = transactions.filter(t => t.status === "flagged" || t.status === "blocked").length;
  const ctx = { T, theme, toggleTheme };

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
    input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
    @keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
    @keyframes pingDot{0%{transform:scale(1);opacity:0.75}100%{transform:scale(2.2);opacity:0}}
    @keyframes pulseBlob{0%,100%{opacity:0.7;transform:translate(-50%,-50%) scale(1)}50%{opacity:0.4;transform:translate(-50%,-50%) scale(1.12)}}
  `;

  // ── Show Review Page ──
  if (showReviewPage) {
    return (
      <TransactionReviewPage
        onBack={() => setShowReviewPage(false)}
        initialTransactions={transactions}
      />
    );
  }

  if (loading) return (
    <AppCtx.Provider value={ctx}>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: T.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 11, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px rgba(59,130,246,0.4)" }}><Icon name="shield" size={22} color="#fff" strokeWidth={2} /></div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: T.text, letterSpacing: "-0.02em" }}>Astra<span style={{ color: T.accent }}>Guard</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: T.textSec, fontSize: 13 }}><Icon name="refresh" size={14} color={T.accent} strokeWidth={2} />Loading risk intelligence...</div>
      </div>
    </AppCtx.Provider>
  );

  return (
    <AppCtx.Provider value={ctx}>
      <style>{css}</style>

      {/* ── MODIFIED Navbar: passes pendingReviewCount + onOpenReview ── */}
      <Navbar
        eventsToday={kpis.eventsToday}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        alertCount={alertCount}
        pendingReviewCount={pendingReviewCount}
        onOpenReview={() => setShowReviewPage(true)}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1720, margin: "0 auto", padding: "22px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: sidebarOpen ? "1fr 320px" : "1fr", gap: 18, transition: "grid-template-columns 0.3s ease" }}>

          {/* ── LEFT COLUMN ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
            <div>
              <SectionLabel><Icon name="layers" size={11} color="currentColor" /> Key Performance Indicators</SectionLabel>
              <KpiGrid kpis={kpis} />
            </div>
            <div>
              <SectionLabel><Icon name="activity" size={11} color="currentColor" /> Analytics</SectionLabel>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
                <FraudAreaChart data={timeSeries} />
                <DecisionDonut transactions={transactions} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <RiskHistogram transactions={transactions} />
              <GeoRiskMap transactions={transactions} />
            </div>
            <div>
              <SectionLabel><Icon name="users" size={11} color="currentColor" /> Sender Intelligence</SectionLabel>
              <SenderRiskVelocity transactions={transactions} velocityData={velocityData} />
            </div>
            <div>
              <SectionLabel><Icon name="filter" size={11} color="currentColor" /> Transaction Filters</SectionLabel>
              <FiltersBar filters={filters} onChange={(k, v) => setFilters(p => ({ ...p, [k]: v }))} onReset={() => setFilters({ status: "", location: "", risk: "", search: "" })} />
            </div>
            {/* ── MODIFIED: passes onOpenReview ── */}
            <TransactionTable
              transactions={filtered}
              onOpenReview={() => setShowReviewPage(true)}
            />
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          {sidebarOpen && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18, animation: "slideUp 0.25s ease" }}>
              {/* ── MODIFIED: Review button now opens review page ── */}
              <AlertsPanel transactions={transactions} onOpenReview={() => setShowReviewPage(true)} />
              <SystemStatus queueDepth={queueDepth} />
              <HourlyBarChart data={hourlyData} />
            </div>
          )}
        </div>
      </div>

      <TxDetailModal tx={reviewTx} onClose={() => setReviewTx(null)} />
    </AppCtx.Provider>
  );
}
