import React, { useState } from "react";

/**
 * Simple Forgot Password component
 * - Enter email -> Send code (simulated)
 * - Enter code -> Verify
 *
 * Replace `sendCodeToServer` with real API call when you have backend.
 */

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [stage, setStage] = useState("enterEmail"); // enterEmail | enterCode | done
  const [sending, setSending] = useState(false);
  const [sentCodePreview, setSentCodePreview] = useState(null); // for demo only
  const [codeInput, setCodeInput] = useState("");
  const [generatedCode, setGeneratedCode] = useState(null);
  const [error, setError] = useState(null);

  // Simple email format check
  const isValidEmail = (e) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

  // Replace this with actual API call to your backend (fetch/axios)
  const sendCodeToServer = async (emailToSend) => {
    // Demo: generate 7-digit numeric code
    const code = Math.floor(1000000 + Math.random() * 9000000).toString();
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 900));
    // In a real app you would POST to your backend here:
    // await fetch("/api/send-reset-code", { method: "POST", body: JSON.stringify({ email: emailToSend, code }) })
    return code;
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError("Խնդրում եմ մուտքագրեք վավեր էլ․ փոստ։");
      return;
    }

    try {
      setSending(true);
      const code = await sendCodeToServer(email);
      setGeneratedCode(code);
      // For demo purposes we show the code in UI so you can test (remove in production)
      setSentCodePreview(code);
      setStage("enterCode");
    } catch (err) {
      setError("Չհաջողվեց ուղարկել կոդը։ Փորձեք կրկին։");
    } finally {
      setSending(false);
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    setError(null);

    if (!codeInput.trim()) {
      setError("Մուտքագրեք ստացած կոդը։");
      return;
    }

    if (codeInput.trim() === generatedCode) {
      setStage("done");
    } else {
      setError("Կոդը սխալ է։");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "24px auto", padding: 20, border: "1px solid #ddd", borderRadius: 8 }}>
      {stage === "enterEmail" && (
        <>
          <h2>Մոռացե՞լ եք գաղտնաբառը</h2>
          <p>Մուտքագրեք ձեր էլ․ հասցեն՝ ստանալու համար վավերացման կոդը:</p>

          <form onSubmit={handleSend}>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", marginBottom: 6 }}>Էլ. փոստ</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
                required
              />
            </div>

            {error && <div style={{ color: "crimson", marginBottom: 8 }}>{error}</div>}

            <button type="submit" disabled={sending} style={{ padding: "8px 14px", borderRadius: 6 }}>
              {sending ? "Ուղարկվում..." : "Send code"}
            </button>
          </form>
        </>
      )}

      {stage === "enterCode" && (
        <>
          <h2>Գրեք ստացած կոդը</h2>
          <p>Ստուգեք ձեր էլ․ նամակը և մուտքագրեք ձեւակերպված կոդը:</p>

          <form onSubmit={handleVerify}>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", marginBottom: 6 }}>Կոդ</label>
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Օրինակ: 3231312"
                style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
                required
              />
            </div>

            {error && <div style={{ color: "crimson", marginBottom: 8 }}>{error}</div>}

            <button type="submit" style={{ padding: "8px 14px", borderRadius: 6 }}>Verify code</button>

            <div style={{ marginTop: 12 }}>
              <button
                onClick={async () => {
                  // allow resending
                  setSending(true);
                  setError(null);
                  try {
                    const code = await sendCodeToServer(email);
                    setGeneratedCode(code);
                    setSentCodePreview(code);
                    alert("Կոդը վերաբերվեց ուղարկվեց։ (demo)");
                  } catch {
                    setError("Չհաջողվեց ուղարկել։");
                  } finally {
                    setSending(false);
                  }
                }}
                disabled={sending}
                style={{ marginLeft: 8, padding: "6px 10px", borderRadius: 6 }}
              >
                {sending ? "Resending..." : "Resend code"}
              </button>
            </div>
          </form>

          {/* Demo-only: show code so you can test. REMOVE in production. */}
          {sentCodePreview && (
            <div style={{ marginTop: 12, background: "#f5f5f5", padding: 8, borderRadius: 6 }}>
              <small>DEMO: ուղարկված կոդ — <strong>{sentCodePreview}</strong></small>
            </div>
          )}
        </>
      )}

      {stage === "done" && (
        <>
          <h2>OK — Վավերացվեց</h2>
          <p>Կոդը ճիշտ է։ Այժմ թույլ տվեք ստեղծել նոր գաղտնաբառ (օրինակ՝ ուղարկեք user-ին վերականգնման տող կամ ցույց տվեք ֆորմա փոփոխելու համար):</p>

          <button onClick={() => {
            // օրինակ՝ redirect դեպի reset password route
            // window.location.href = `/reset-password?email=${encodeURIComponent(email)}`;
            alert("Redirect to reset password page (demo).");
          }}>
            Reset password
          </button>
        </>
      )}
    </div>
  );
}

export default ForgotPassword;
