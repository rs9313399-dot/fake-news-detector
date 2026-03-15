import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [credibility, setCredibility] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    setCredibility(null);

    try {
      // Fake news prediction
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setResult(data);

      // Credibility check
      if (url.trim()) {
        const res2 = await fetch("http://127.0.0.1:8000/credibility", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        });
        const data2 = await res2.json();
        setCredibility(data2);
      }
    } catch (err) {
      alert("Backend se connect nahi ho pa raha!");
    }
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 75) return "#50ff96";
    if (score >= 45) return "#ffd700";
    return "#ff5050";
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      padding: "20px"
    }}>
      <div style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderRadius: "20px",
        padding: "40px",
        width: "100%",
        maxWidth: "650px",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 25px 45px rgba(0,0,0,0.3)"
      }}>
        <h1 style={{ color: "#fff", textAlign: "center", fontSize: "28px", marginBottom: "8px" }}>
          🔍 Fake News Detector
        </h1>
        <p style={{ color: "#aaa", textAlign: "center", marginBottom: "30px" }}>
          AI-powered fake news detection with source credibility scoring
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your news statement here..."
          style={{
            width: "100%", height: "140px",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "12px", padding: "15px",
            color: "#fff", fontSize: "15px",
            resize: "none", outline: "none",
            boxSizing: "border-box"
          }}
        />

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Source URL (optional) e.g. https://reuters.com/article/..."
          style={{
            width: "100%", marginTop: "12px",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "12px", padding: "14px",
            color: "#fff", fontSize: "14px",
            outline: "none", boxSizing: "border-box"
          }}
        />

        <button
          onClick={analyze}
          disabled={loading}
          style={{
            width: "100%", padding: "14px", marginTop: "16px",
            background: loading ? "#555" : "linear-gradient(90deg, #6c63ff, #48cfad)",
            border: "none", borderRadius: "12px",
            color: "#fff", fontSize: "16px",
            fontWeight: "bold", cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Analyzing..." : "🔍 Analyze News"}
        </button>

        {result && (
          <div style={{
            marginTop: "24px", padding: "24px",
            borderRadius: "16px",
            background: result.prediction === "FAKE"
              ? "rgba(255,80,80,0.15)" : "rgba(80,255,150,0.15)",
            border: `1px solid ${result.prediction === "FAKE" ? "#ff5050" : "#50ff96"}`
          }}>
            <h2 style={{
              color: result.prediction === "FAKE" ? "#ff5050" : "#50ff96",
              textAlign: "center", fontSize: "32px", margin: "0 0 16px 0"
            }}>
              {result.prediction === "FAKE" ? "❌ FAKE NEWS" : "✅ REAL NEWS"}
            </h2>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <div style={{ textAlign: "center" }}>
                <p style={{ color: "#ff5050", fontSize: "28px", fontWeight: "bold", margin: 0 }}>
                  {result.fake_probability}%
                </p>
                <p style={{ color: "#aaa", margin: "4px 0 0 0" }}>Fake</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ color: "#50ff96", fontSize: "28px", fontWeight: "bold", margin: 0 }}>
                  {result.real_probability}%
                </p>
                <p style={{ color: "#aaa", margin: "4px 0 0 0" }}>Real</p>
              </div>
            </div>
          </div>
        )}

        {credibility && (
          <div style={{
            marginTop: "16px", padding: "24px",
            borderRadius: "16px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)"
          }}>
            <h3 style={{ color: "#fff", margin: "0 0 16px 0" }}>
              🌐 Source Credibility — {credibility.domain}
            </h3>

            {/* Score bar */}
            <div style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "#aaa" }}>Credibility Score</span>
                <span style={{ color: getScoreColor(credibility.credibility_score), fontWeight: "bold" }}>
                  {credibility.credibility_score}/100 — {credibility.rating}
                </span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "10px", height: "10px" }}>
                <div style={{
                  width: `${credibility.credibility_score}%`,
                  background: getScoreColor(credibility.credibility_score),
                  height: "10px", borderRadius: "10px",
                  transition: "width 0.5s ease"
                }} />
              </div>
            </div>

            {credibility.reasons.map((r, i) => (
              <p key={i} style={{ color: "#ccc", margin: "4px 0", fontSize: "14px" }}>{r}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}