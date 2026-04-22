"use client";

import { useState } from "react";
import Card from "./Card";
import Button from "./Button";

interface Joke { id: number; type: string; setup: string; punchline: string; }

export default function JokeCard() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPunchline, setShowPunchline] = useState(false);
  const [jokeKey, setJokeKey] = useState(0);

  async function fetchJoke() {
    setLoading(true);
    setError(null);
    setShowPunchline(false);
    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: Joke = await res.json();
      setJoke(data);
      setJokeKey((k) => k + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="Joke Generator" subtitle="official-joke-api · GET" icon="😂">

      <Button loading={loading} onClick={fetchJoke} fullWidth>
        {joke ? "Next Joke" : "Get Joke"}
      </Button>

      {error && (
        <div style={{
          background: "#fff5f5", border: "1px solid #fecaca",
          borderRadius: "10px", padding: "12px 14px",
          fontSize: "13px", color: "var(--error)", fontWeight: 500,
        }} className="animate-fadeIn">
          ⚠ {error}
        </div>
      )}

      {loading && !joke && (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div className="skeleton" style={{ height: "72px", borderRadius: "10px" }} />
          <div className="skeleton" style={{ height: "40px", borderRadius: "10px" }} />
        </div>
      )}

      {joke && !error && (
        <div key={jokeKey} className="animate-fadeIn" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* Setup */}
          <div style={{
            background: "var(--cloud)", borderRadius: "12px",
            padding: "16px 18px",
            borderLeft: "3px solid var(--hairline)",
          }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--ash)", letterSpacing: "0.8px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
              Setup
            </span>
            <p style={{ fontSize: "15px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.5 }}>
              {joke.setup}
            </p>
          </div>

          {/* Punchline */}
          {showPunchline ? (
            <div className="animate-popIn" style={{
              background: "linear-gradient(135deg, #fff0f3 0%, #fff5f0 100%)",
              borderRadius: "12px",
              padding: "16px 18px",
              borderLeft: "3px solid var(--rausch)",
            }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--rausch)", letterSpacing: "0.8px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                Punchline 🥁
              </span>
              <p style={{ fontSize: "15px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.5 }}>
                {joke.punchline}
              </p>
            </div>
          ) : (
            <Button variant="ghost" onClick={() => setShowPunchline(true)} fullWidth>
              Reveal Punchline 👀
            </Button>
          )}

          {/* Category badge */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{
              background: "var(--cloud)", color: "var(--ash)",
              borderRadius: "20px", padding: "3px 10px",
              fontSize: "12px", fontWeight: 600,
              border: "1px solid var(--hairline)",
            }}>
              #{joke.id} · {joke.type}
            </span>
          </div>
        </div>
      )}
    </Card>
  );
}
