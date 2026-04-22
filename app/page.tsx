"use client";

import DogCard from "@/components/DogCard";
import JokeCard from "@/components/JokeCard";
import UserCard from "@/components/UserCard";
import PostsCard from "@/components/PostsCard";

const APIS = [
  { emoji: "🐶", name: "Dog API",    desc: "dog.ceo" },
  { emoji: "😂", name: "Jokes API",  desc: "official-joke-api" },
  { emoji: "👤", name: "Users API",  desc: "randomuser.me" },
  { emoji: "📦", name: "JSON API",   desc: "jsonplaceholder" },
];

export default function Home() {
  return (
    <div style={{ background: "var(--cloud)", minHeight: "100vh" }}>

      {/* ── Sticky nav ─────────────────────────────────────── */}
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--hairline)",
        height: "72px",
        display: "flex",
        alignItems: "center",
        padding: "0 32px",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "36px", height: "36px",
            background: "linear-gradient(135deg, #ff385c, #e00b41)",
            borderRadius: "10px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "18px",
            boxShadow: "0 2px 8px rgba(255,56,92,0.35)",
            animation: "pulse 2.5s ease-in-out infinite",
          }}>
            🔌
          </div>
          <span style={{
            fontWeight: 700, fontSize: "18px",
            color: "var(--ink)", letterSpacing: "-0.3px",
          }}>
            API <span className="gradient-text">Playground</span>
          </span>
        </div>

        <nav style={{ display: "flex", gap: "6px" }}>
          {APIS.map((a) => (
            <span key={a.name} style={{
              fontSize: "13px", fontWeight: 500,
              color: "var(--ash)", padding: "4px 10px",
              borderRadius: "20px", border: "1px solid var(--hairline)",
              background: "var(--canvas)",
            }}>
              {a.emoji} {a.name}
            </span>
          ))}
        </nav>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section style={{
        background: "var(--canvas)",
        borderBottom: "1px solid var(--hairline)",
        padding: "64px 32px 56px",
        textAlign: "center",
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "#fff0f3", borderRadius: "20px",
          padding: "6px 16px", marginBottom: "20px",
          border: "1px solid rgba(255,56,92,0.18)",
        }}>
          <span style={{
            width: "8px", height: "8px", borderRadius: "50%",
            background: "var(--rausch)",
            display: "inline-block",
            animation: "pulse 1.8s ease-in-out infinite",
          }} />
          <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--rausch)" }}>
            4 live APIs · No keys required
          </span>
        </div>

        <h1 style={{
          fontSize: "clamp(32px, 5vw, 52px)",
          fontWeight: 700,
          color: "var(--ink)",
          letterSpacing: "-0.8px",
          lineHeight: 1.15,
          marginBottom: "16px",
        }}>
          Public API{" "}
          <span className="gradient-text">Playground</span>
        </h1>

        <p style={{
          fontSize: "18px", color: "var(--ash)", fontWeight: 500,
          maxWidth: "480px", margin: "0 auto 40px",
          lineHeight: 1.6,
        }}>
          Fetch real data from four public APIs. Click any card to explore.
        </p>

      </section>

      {/* ── Cards grid ─────────────────────────────────────── */}
      <main style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "56px 32px 80px",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "24px",
          alignItems: "start",
        }}>
          <div className="animate-fadeSlideUp delay-1"><DogCard /></div>
          <div className="animate-fadeSlideUp delay-2"><JokeCard /></div>
          <div className="animate-fadeSlideUp delay-3"><UserCard /></div>
          <div className="animate-fadeSlideUp delay-4"><PostsCard /></div>
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer style={{
        borderTop: "1px solid var(--hairline)",
        background: "var(--canvas)",
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <span style={{ fontSize: "13px", color: "var(--mute)", fontWeight: 500 }}>
          Public API Playground · Built with Next.js
        </span>
        <span style={{ fontSize: "13px", color: "var(--mute)", fontWeight: 500 }}>
          Deploy with{" "}
          <span style={{ color: "var(--rausch)", fontWeight: 600 }}>Vercel</span>
        </span>
      </footer>
    </div>
  );
}
