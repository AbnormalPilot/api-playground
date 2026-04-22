"use client";

import { useState } from "react";
import Card from "./Card";
import Button from "./Button";
import Image from "next/image";

interface RandomUser {
  name: { first: string; last: string };
  email: string;
  location: { country: string; city: string };
  picture: { large: string };
  dob: { age: number };
  phone: string;
  gender: string;
}

interface RandomUserResponse { results: RandomUser[]; }

export default function UserCard() {
  const [user, setUser] = useState<RandomUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userKey, setUserKey] = useState(0);

  async function fetchUser() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://randomuser.me/api/");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: RandomUserResponse = await res.json();
      setUser(data.results[0]);
      setUserKey((k) => k + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="Random User" subtitle="randomuser.me/api · GET" icon="👤">

      <Button loading={loading} onClick={fetchUser} fullWidth>
        {user ? "Get Another User" : "Get User"}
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

      {loading && !user && (
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <div className="skeleton" style={{ width: "72px", height: "72px", borderRadius: "50%", flexShrink: 0 }} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
            <div className="skeleton" style={{ height: "18px", width: "60%" }} />
            <div className="skeleton" style={{ height: "14px", width: "40%" }} />
          </div>
        </div>
      )}

      {user && !error && (
        <div key={userKey} className="animate-fadeIn" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Profile header */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <Image
                src={user.picture.large}
                alt={`${user.name.first} ${user.name.last}`}
                width={72} height={72}
                className="img-fade"
                style={{
                  borderRadius: "50%",
                  border: "3px solid var(--canvas)",
                  boxShadow: "0 0 0 2px var(--hairline)",
                  display: "block",
                }}
              />
              {/* Gender dot */}
              <span style={{
                position: "absolute", bottom: 2, right: 2,
                background: user.gender === "female" ? "#e879a0" : "#4a90d9",
                width: "14px", height: "14px", borderRadius: "50%",
                border: "2px solid white",
                display: "block",
              }} />
            </div>
            <div>
              <p style={{ fontSize: "17px", fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.2px" }}>
                {user.name.first} {user.name.last}
              </p>
              <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--ash)", marginTop: "2px" }}>
                {user.dob.age} years old · {user.gender}
              </p>
            </div>
          </div>

          {/* Details */}
          <div style={{
            background: "var(--cloud)", borderRadius: "12px",
            padding: "14px 16px",
            display: "flex", flexDirection: "column", gap: "10px",
          }}>
            {[
              { icon: "✉️", label: "Email",   value: user.email },
              { icon: "🌍", label: "Country", value: `${user.location.city}, ${user.location.country}` },
              { icon: "📞", label: "Phone",   value: user.phone },
            ].map((row) => (
              <div key={row.label} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "15px", flexShrink: 0 }}>{row.icon}</span>
                <div style={{ minWidth: 0 }}>
                  <span style={{
                    fontSize: "11px", fontWeight: 700, color: "var(--ash)",
                    textTransform: "uppercase", letterSpacing: "0.6px", display: "block",
                  }}>
                    {row.label}
                  </span>
                  <span style={{
                    fontSize: "13px", fontWeight: 500, color: "var(--ink)",
                    wordBreak: "break-all", display: "block", marginTop: "1px",
                  }}>
                    {row.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
