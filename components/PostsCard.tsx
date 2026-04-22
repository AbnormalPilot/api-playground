"use client";

import { useState } from "react";
import Card from "./Card";

type ResourceType = "posts" | "comments" | "albums" | "photos";

interface Post    { id: number; title: string; body?: string; userId?: number; }
interface Comment { id: number; name: string; email: string; body: string; }
interface Album   { id: number; title: string; userId: number; }
interface Photo   { id: number; title: string; url: string; thumbnailUrl: string; }
type Resource = Post | Comment | Album | Photo;

const TABS: { key: ResourceType; emoji: string }[] = [
  { key: "posts",    emoji: "📝" },
  { key: "comments", emoji: "💬" },
  { key: "albums",   emoji: "🗂" },
  { key: "photos",   emoji: "🖼" },
];

export default function PostsCard() {
  const [active, setActive] = useState<ResourceType | null>(null);
  const [items, setItems] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listKey, setListKey] = useState(0);

  async function fetchResource(type: ResourceType) {
    setLoading(true);
    setError(null);
    setActive(type);
    setItems([]);
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/${type}?_limit=5`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: Resource[] = await res.json();
      setItems(data);
      setListKey((k) => k + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="JSONPlaceholder" subtitle="jsonplaceholder.typicode.com · GET" icon="📦">

      {/* Tab row */}
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
        {TABS.map(({ key, emoji }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => fetchResource(key)}
              style={{
                padding: "7px 14px",
                borderRadius: "20px",
                fontSize: "13px", fontWeight: 600,
                cursor: "pointer",
                border: "1px solid",
                borderColor: isActive ? "var(--rausch)" : "var(--hairline)",
                background: isActive ? "#fff0f3" : "var(--canvas)",
                color: isActive ? "var(--rausch)" : "var(--ash)",
                transition: "all 0.18s cubic-bezier(0.22,1,0.36,1)",
                transform: isActive ? "scale(1.04)" : "scale(1)",
              }}
            >
              {emoji} {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          );
        })}
      </div>

      {error && (
        <div style={{
          background: "#fff5f5", border: "1px solid #fecaca",
          borderRadius: "10px", padding: "12px 14px",
          fontSize: "13px", color: "var(--error)", fontWeight: 500,
        }} className="animate-fadeIn">
          ⚠ {error}
        </div>
      )}

      {/* Skeleton */}
      {loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[1,2,3].map((i) => (
            <div key={i} className="skeleton" style={{ height: "64px", borderRadius: "10px" }} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && !active && (
        <div style={{
          textAlign: "center", padding: "24px 0",
          color: "var(--mute)", fontSize: "14px", fontWeight: 500,
        }}>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>👆</div>
          Select a resource type above
        </div>
      )}

      {/* Results */}
      {!loading && items.length > 0 && (
        <div
          key={listKey}
          style={{
            display: "flex", flexDirection: "column", gap: "8px",
            maxHeight: "340px", overflowY: "auto",
            paddingRight: "2px",
          }}
        >
          {items.map((item, i) => (
            <div
              key={item.id}
              className="animate-fadeIn"
              style={{
                animationDelay: `${i * 0.06}s`,
                background: "var(--cloud)",
                borderRadius: "10px", padding: "12px 14px",
                borderLeft: "3px solid var(--hairline)",
                transition: "border-color 0.15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderLeftColor = "var(--rausch)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderLeftColor = "var(--hairline)"; }}
            >
              <span style={{
                fontSize: "11px", fontWeight: 700, color: "var(--mute)",
                letterSpacing: "0.6px", textTransform: "uppercase",
              }}>
                #{item.id}
              </span>
              <ResourceContent item={item} type={active!} />
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

function ResourceContent({ item, type }: { item: Resource; type: ResourceType }) {
  if (type === "posts") {
    const p = item as Post;
    return (
      <>
        <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--ink)", marginTop: "3px", lineHeight: 1.4 }}>
          {p.title}
        </p>
        {p.body && (
          <p style={{
            fontSize: "12px", color: "var(--ash)", marginTop: "3px", lineHeight: 1.4,
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {p.body}
          </p>
        )}
      </>
    );
  }
  if (type === "comments") {
    const c = item as Comment;
    return (
      <>
        <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--ink)", marginTop: "3px" }}>{c.name}</p>
        <p style={{ fontSize: "12px", color: "var(--rausch)", fontWeight: 500, marginTop: "2px" }}>{c.email}</p>
        <p style={{
          fontSize: "12px", color: "var(--ash)", marginTop: "3px", lineHeight: 1.4,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>{c.body}</p>
      </>
    );
  }
  if (type === "albums") {
    const a = item as Album;
    return (
      <>
        <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--ink)", marginTop: "3px", lineHeight: 1.4 }}>{a.title}</p>
        <p style={{ fontSize: "12px", color: "var(--ash)", marginTop: "2px", fontWeight: 500 }}>User #{a.userId}</p>
      </>
    );
  }
  if (type === "photos") {
    const ph = item as Photo;
    // Extract hex color from via.placeholder.com URL (e.g. .../150/92c952)
    const colorMatch = ph.thumbnailUrl.match(/\/([0-9a-fA-F]{6})(?:\/|$)/);
    const swatchColor = colorMatch ? `#${colorMatch[1]}` : "#dddddd";
    return (
      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "4px" }}>
        <div style={{
          width: "40px", height: "40px", borderRadius: "6px",
          background: swatchColor, flexShrink: 0,
          border: "1px solid rgba(0,0,0,0.08)",
        }} />
        <p style={{
          fontSize: "12px", fontWeight: 500, color: "var(--ink)", lineHeight: 1.4,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>{ph.title}</p>
      </div>
    );
  }
  return null;
}
