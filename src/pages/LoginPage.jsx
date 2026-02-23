import { useState, useEffect, useRef } from "react";

// ─── ANIMATED GRID BACKGROUND ─────────────────────────────────────────
function GridBackground() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
      {/* Deep base */}
      <div style={{ position: "absolute", inset: 0, background: "#030508" }} />

      {/* Dot grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(rgba(59,130,246,0.18) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }} />

      {/* Radial glow — center */}
      <div style={{
        position: "absolute", left: "50%", top: "40%",
        transform: "translate(-50%,-50%)",
        width: 700, height: 700,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
        animation: "pulse 6s ease-in-out infinite",
      }} />

      {/* Accent glow — bottom right */}
      <div style={{
        position: "absolute", right: "-100px", bottom: "-100px",
        width: 500, height: 500,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
      }} />

      {/* Top left glow */}
      <div style={{
        position: "absolute", left: "-80px", top: "-80px",
        width: 400, height: 400,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)",
      }} />

      {/* Scanning line */}
      <div style={{
        position: "absolute", left: 0, right: 0, height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)",
        animation: "scan 8s linear infinite",
        top: 0,
      }} />

      {/* Corner accents */}
      {[
        { top: 24, left: 24 },
        { top: 24, right: 24 },
        { bottom: 24, left: 24 },
        { bottom: 24, right: 24 },
      ].map((pos, i) => (
        <div key={i} style={{
          position: "absolute", ...pos,
          width: 40, height: 40,
          borderTop: i < 2 ? "1px solid rgba(59,130,246,0.3)" : "none",
          borderBottom: i >= 2 ? "1px solid rgba(59,130,246,0.3)" : "none",
          borderLeft: i % 2 === 0 ? "1px solid rgba(59,130,246,0.3)" : "none",
          borderRight: i % 2 !== 0 ? "1px solid rgba(59,130,246,0.3)" : "none",
        }} />
      ))}
    </div>
  );
}

// ─── LIVE TICKER ──────────────────────────────────────────────────────
function LiveTicker() {
  const items = [
    "⬡ THREAT LEVEL: ELEVATED",
    "⬡ ENGINE v4.2.1 ACTIVE",
    "⬡ ML ACCURACY: 98.74%",
    "⬡ SECURE CHANNEL ESTABLISHED",
    "⬡ 12 DATA SOURCES ONLINE",
    "⬡ XGBoost MODEL RUNNING",
    "⬡ AUTHORIZED PERSONNEL ONLY",
  ];
  const repeated = [...items, ...items];

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 10,
      borderTop: "1px solid rgba(59,130,246,0.15)",
      background: "rgba(3,5,8,0.9)",
      backdropFilter: "blur(10px)",
      overflow: "hidden", height: 32,
      display: "flex", alignItems: "center",
    }}>
      <div style={{
        display: "flex", gap: 48, whiteSpace: "nowrap",
        animation: "ticker 30s linear infinite",
        paddingLeft: "100%",
      }}>
        {repeated.map((item, i) => (
          <span key={i} style={{
            fontSize: 10, fontFamily: "'IBM Plex Mono', monospace",
            color: "rgba(59,130,246,0.6)", letterSpacing: "0.12em", fontWeight: 500,
          }}>{item}</span>
        ))}
      </div>
    </div>
  );
}

// ─── FLOATING STATS ───────────────────────────────────────────────────
function FloatingStat({ style, label, value, color }) {
  return (
    <div style={{
      position: "absolute", ...style,
      background: "rgba(13,20,33,0.85)",
      border: `1px solid rgba(255,255,255,0.06)`,
      borderRadius: 10, padding: "10px 14px",
      backdropFilter: "blur(12px)",
      animation: "float 6s ease-in-out infinite",
      animationDelay: style.animationDelay || "0s",
    }}>
      <div style={{ fontSize: 9, color: "rgba(148,163,184,0.7)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3, fontFamily: "'IBM Plex Mono', monospace" }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 700, color, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "-0.02em" }}>{value}</div>
    </div>
  );
}

// ─── MAIN LOGIN PAGE ──────────────────────────────────────────────────
export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (username === "admin" && password === "adminpass") {
        window.location.href = "/dashboard";
      } else {
        setLoading(false);
        setShake(true);
        setTimeout(() => setShake(false), 600);
        setError(
          username !== "admin"
            ? "Unrecognized operator ID. Access denied."
            : "Invalid credentials. This attempt has been logged."
        );
      }
    }, 1200);
  };

  const inputStyle = (field) => ({
    width: "100%",
    background: focusedField === field
      ? "rgba(59,130,246,0.06)"
      : "rgba(255,255,255,0.03)",
    border: `1px solid ${focusedField === field
      ? "rgba(59,130,246,0.5)"
      : "rgba(255,255,255,0.08)"}`,
    borderRadius: 10,
    padding: "14px 16px 14px 44px",
    color: "#f1f5f9",
    fontSize: 14,
    outline: "none",
    fontFamily: "'IBM Plex Mono', monospace",
    letterSpacing: "0.02em",
    transition: "all 0.2s",
    boxShadow: focusedField === field
      ? "0 0 0 3px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.04)"
      : "inset 0 1px 0 rgba(255,255,255,0.02)",
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600;700&family=Syne:wght@500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #030508; color: #f1f5f9; font-family: 'IBM Plex Mono', monospace; overflow: hidden; }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: translate(-50%,-50%) scale(1); }
          50% { opacity: 0.6; transform: translate(-50%,-50%) scale(1.08); }
        }
        @keyframes scan {
          0% { top: -2px; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { top: 100vh; opacity: 0; }
        }
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15% { transform: translateX(-8px); }
          30% { transform: translateX(8px); }
          45% { transform: translateX(-6px); }
          60% { transform: translateX(6px); }
          75% { transform: translateX(-3px); }
          90% { transform: translateX(3px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 20px rgba(59,130,246,0.3), 0 0 40px rgba(59,130,246,0.1); }
          50% { box-shadow: 0 0 30px rgba(59,130,246,0.5), 0 0 60px rgba(59,130,246,0.2); }
        }
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(2deg); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        ::-webkit-scrollbar { display: none; }
        input::placeholder { color: rgba(71,85,105,0.8); }
        input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 30px #0d1421 inset !important;
          -webkit-text-fill-color: #f1f5f9 !important;
        }
        button { cursor: pointer; }
      `}</style>

      <GridBackground />
      <LiveTicker />

      {/* Floating ambient stats */}
      <FloatingStat
        style={{ top: "22%", left: "8%", animationDelay: "0s" }}
        label="Threats Blocked"
        value="1,247"
        color="#ef4444"
      />
      <FloatingStat
        style={{ top: "60%", left: "6%", animationDelay: "2s" }}
        label="Accuracy"
        value="98.74%"
        color="#10b981"
      />
      <FloatingStat
        style={{ top: "18%", right: "8%", animationDelay: "1s" }}
        label="Live Events"
        value="10,482"
        color="#3b82f6"
      />
      <FloatingStat
        style={{ top: "62%", right: "6%", animationDelay: "3s" }}
        label="Avg Latency"
        value="23ms"
        color="#8b5cf6"
      />

      {/* Main centered card */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 5,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20,
      }}>
        <div style={{
          width: "100%", maxWidth: 420,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(32px)",
          transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          animation: shake ? "shake 0.6s ease" : "none",
        }}>

          {/* Logo block */}
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            marginBottom: 36,
            opacity: mounted ? 1 : 0,
            animation: mounted ? "fadeSlideUp 0.6s ease 0.1s both" : "none",
          }}>
            {/* Shield icon */}
            <div style={{
              width: 64, height: 64, borderRadius: 18,
              background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 16,
              animation: "logoFloat 4s ease-in-out infinite, glowPulse 3s ease-in-out infinite",
              border: "1px solid rgba(59,130,246,0.4)",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>

            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 28, fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#f1f5f9",
              lineHeight: 1,
              marginBottom: 6,
            }}>
              Astra<span style={{ color: "#3b82f6" }}>Guard</span>
            </div>

            <div style={{
              fontSize: 10, color: "rgba(148,163,184,0.6)",
              letterSpacing: "0.22em", textTransform: "uppercase",
              fontWeight: 500,
            }}>
              Risk Intelligence Platform
            </div>

            {/* Status strip */}
            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              marginTop: 12, padding: "5px 14px",
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: 20,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#10b981",
                display: "inline-block",
                animation: "blink 2s ease-in-out infinite",
              }} />
              <span style={{ fontSize: 10, color: "#10b981", fontWeight: 600, letterSpacing: "0.1em" }}>
                SECURE CHANNEL ACTIVE
              </span>
            </div>
          </div>

          {/* Card */}
          <div style={{
            background: "rgba(13,20,33,0.75)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20,
            padding: "32px 32px 28px",
            backdropFilter: "blur(24px)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
            animation: mounted ? "fadeSlideUp 0.6s ease 0.2s both" : "none",
            opacity: mounted ? 1 : 0,
          }}>
            {/* Card header */}
            <div style={{ marginBottom: 28 }}>
              <div style={{
                fontSize: 16, fontWeight: 700,
                fontFamily: "'Syne', sans-serif",
                color: "#f1f5f9", marginBottom: 6, letterSpacing: "-0.01em",
              }}>
                Operator Authentication
              </div>
              <div style={{ fontSize: 11, color: "rgba(100,116,139,0.9)", lineHeight: 1.5 }}>
                Restricted access · Law enforcement & authorized analysts only
              </div>
            </div>

            <form onSubmit={handleLogin}>
              {/* Username field */}
              <div style={{ marginBottom: 16, position: "relative" }}>
                <label style={{
                  display: "block", fontSize: 10,
                  color: focusedField === "username" ? "#3b82f6" : "rgba(148,163,184,0.7)",
                  letterSpacing: "0.12em", textTransform: "uppercase",
                  marginBottom: 8, fontWeight: 600, transition: "color 0.2s",
                }}>
                  Operator ID
                </label>
                <div style={{ position: "relative" }}>
                  <div style={{
                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                    color: focusedField === "username" ? "#3b82f6" : "rgba(71,85,105,0.7)",
                    transition: "color 0.2s", zIndex: 1,
                  }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="Enter operator ID"
                    onFocus={() => setFocusedField("username")}
                    onBlur={() => setFocusedField(null)}
                    style={inputStyle("username")}
                    autoComplete="off"
                    spellCheck="false"
                  />
                </div>
              </div>

              {/* Password field */}
              <div style={{ marginBottom: 24, position: "relative" }}>
                <label style={{
                  display: "block", fontSize: 10,
                  color: focusedField === "password" ? "#3b82f6" : "rgba(148,163,184,0.7)",
                  letterSpacing: "0.12em", textTransform: "uppercase",
                  marginBottom: 8, fontWeight: 600, transition: "color 0.2s",
                }}>
                  Access Code
                </label>
                <div style={{ position: "relative" }}>
                  <div style={{
                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                    color: focusedField === "password" ? "#3b82f6" : "rgba(71,85,105,0.7)",
                    transition: "color 0.2s", zIndex: 1,
                  }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                  </div>
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter access code"
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    style={{ ...inputStyle("password"), paddingRight: 44 }}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    style={{
                      position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                      background: "none", border: "none",
                      color: "rgba(71,85,105,0.7)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      padding: 4, borderRadius: 4,
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#94a3b8"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(71,85,105,0.7)"}
                  >
                    {showPass ? (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div style={{
                  marginBottom: 20,
                  display: "flex", alignItems: "flex-start", gap: 8,
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  borderRadius: 9, padding: "10px 12px",
                  animation: "fadeSlideUp 0.2s ease",
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
                    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  <span style={{ fontSize: 12, color: "#ef4444", lineHeight: 1.5, letterSpacing: "0.01em" }}>{error}</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading || !username || !password}
                style={{
                  width: "100%",
                  padding: "15px 0",
                  borderRadius: 10, border: "none",
                  background: loading
                    ? "rgba(59,130,246,0.4)"
                    : (!username || !password)
                      ? "rgba(59,130,246,0.25)"
                      : "linear-gradient(135deg, #2563eb, #3b82f6)",
                  color: (!username || !password) ? "rgba(255,255,255,0.4)" : "#fff",
                  fontSize: 13, fontWeight: 700,
                  fontFamily: "'IBM Plex Mono', monospace",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  cursor: (loading || !username || !password) ? "not-allowed" : "pointer",
                  transition: "all 0.2s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  boxShadow: (!loading && username && password)
                    ? "0 4px 20px rgba(59,130,246,0.35)"
                    : "none",
                  position: "relative", overflow: "hidden",
                }}
                onMouseEnter={e => {
                  if (!loading && username && password) {
                    e.currentTarget.style.background = "linear-gradient(135deg, #1d4ed8, #2563eb)";
                    e.currentTarget.style.boxShadow = "0 6px 28px rgba(59,130,246,0.5)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }
                }}
                onMouseLeave={e => {
                  if (!loading && username && password) {
                    e.currentTarget.style.background = "linear-gradient(135deg, #2563eb, #3b82f6)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(59,130,246,0.35)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }
                }}
              >
                {loading ? (
                  <>
                    <div style={{
                      width: 14, height: 14, borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff",
                      animation: "spin 0.8s linear infinite",
                    }} />
                    Authenticating...
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                    Authenticate &amp; Enter
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Footer note */}
          <div style={{
            marginTop: 20, textAlign: "center",
            opacity: mounted ? 1 : 0,
            animation: mounted ? "fadeSlideUp 0.6s ease 0.4s both" : "none",
          }}>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              marginBottom: 10,
            }}>
              {[
                { icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", label: "E2E Encrypted" },
                { icon: "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4", label: "Access Logged" },
              ].map(({ icon, label }) => (
                <div key={label} style={{
                  display: "flex", alignItems: "center", gap: 5,
                  padding: "4px 10px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 6,
                }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(148,163,184,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon} />
                  </svg>
                  <span style={{ fontSize: 10, color: "rgba(100,116,139,0.8)", letterSpacing: "0.06em" }}>{label}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 10, color: "rgba(71,85,105,0.6)", letterSpacing: "0.06em" }}>
              Unauthorized access attempts are recorded and prosecuted · AstraGuard v4.2.1
            </div>
          </div>

        </div>
      </div>
    </>
  );
}