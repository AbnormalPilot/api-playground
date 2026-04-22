"use client";

import { useState } from "react";
import Card from "./Card";
import Button from "./Button";
import Image from "next/image";

interface DogResponse { message: string; status: string; }

function parseBreed(url: string): string {
  const match = url.match(/\/breeds\/([^/]+)\//);
  if (!match) return "Unknown";
  return match[1].split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export default function DogCard() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [breed, setBreed] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [imgKey, setImgKey] = useState(0);

  async function fetchDog() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://dog.ceo/api/breeds/image/random");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: DogResponse = await res.json();
      setImageUrl(data.message);
      setBreed(parseBreed(data.message));
      setImgKey((k) => k + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  async function copyUrl() {
    if (!imageUrl) return;
    await navigator.clipboard.writeText(imageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card title="Dog Finder" subtitle="dog.ceo/api · GET" icon="🐶">

      <Button loading={loading} onClick={fetchDog} fullWidth>
        {imageUrl ? "Get Another Dog" : "Get Dog"}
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

      {/* Skeleton while loading */}
      {loading && !imageUrl && (
        <div>
          <div className="skeleton" style={{ width: "100%", paddingBottom: "75%", borderRadius: "14px" }} />
          <div className="skeleton" style={{ height: "20px", width: "140px", marginTop: "12px" }} />
        </div>
      )}

      {imageUrl && !error && (
        <div className="animate-fadeIn" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* 4:3 image */}
          <div style={{
            position: "relative", width: "100%", paddingBottom: "75%",
            borderRadius: "14px", overflow: "hidden",
            background: "var(--cloud)",
          }}>
            <Image
              key={imgKey}
              src={imageUrl}
              alt={`A ${breed} dog`}
              fill
              className="img-fade"
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>

          {/* Breed badge */}
          {breed && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{
                background: "#fff0f3", color: "var(--rausch)",
                borderRadius: "20px", padding: "4px 12px",
                fontSize: "13px", fontWeight: 600,
                border: "1px solid rgba(255,56,92,0.18)",
              }}>
                {breed}
              </span>
              <span style={{ fontSize: "12px", color: "var(--ash)", fontWeight: 500 }}>breed</span>
            </div>
          )}

          <Button variant="secondary" onClick={copyUrl} fullWidth>
            {copied ? "✓ Copied!" : "Copy Image URL"}
          </Button>
        </div>
      )}
    </Card>
  );
}
