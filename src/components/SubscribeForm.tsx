"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error" | "duplicate";

export default function SubscribeForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
      } else if (res.status === 409) {
        setStatus("duplicate");
        setMessage(data.error);
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-8 animate-fade-in-up">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: "linear-gradient(135deg, #fef3c7, #fed7aa)" }}
        >
          <span className="text-4xl">🎉</span>
        </div>
        <h3
          className="text-2xl font-bold mb-2"
          style={{ color: "#92400e" }}
        >
          You&apos;re in!
        </h3>
        <p style={{ color: "#78716c" }}>
          Welcome aboard! Check your inbox for a warm hello from us.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          placeholder="Your first name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-6 py-4 rounded-full outline-none transition-all duration-200"
          style={{
            background: "rgba(255, 252, 247, 0.9)",
            border: "1.5px solid rgba(251, 191, 36, 0.3)",
            color: "#292524",
            fontSize: "1rem",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#f59e0b";
            e.target.style.boxShadow = "0 0 0 3px rgba(245, 158, 11, 0.15)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(251, 191, 36, 0.3)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      <div>
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-6 py-4 rounded-full outline-none transition-all duration-200"
          style={{
            background: "rgba(255, 252, 247, 0.9)",
            border: "1.5px solid rgba(251, 191, 36, 0.3)",
            color: "#292524",
            fontSize: "1rem",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#f59e0b";
            e.target.style.boxShadow = "0 0 0 3px rgba(245, 158, 11, 0.15)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(251, 191, 36, 0.3)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      {(status === "error" || status === "duplicate") && (
        <p
          className="text-sm text-center px-4 py-2 rounded-full"
          style={{
            background: status === "duplicate" ? "#fef3c7" : "#fee2e2",
            color: status === "duplicate" ? "#92400e" : "#991b1b",
          }}
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-4 rounded-full font-semibold text-white transition-all duration-200"
        style={{
          background:
            status === "loading"
              ? "#d1d5db"
              : "linear-gradient(135deg, #f59e0b, #f97316)",
          boxShadow:
            status === "loading"
              ? "none"
              : "0 4px 20px rgba(245, 158, 11, 0.4)",
          cursor: status === "loading" ? "not-allowed" : "pointer",
          fontSize: "1rem",
          letterSpacing: "0.025em",
        }}
        onMouseEnter={(e) => {
          if (status !== "loading") {
            (e.target as HTMLButtonElement).style.transform = "translateY(-2px)";
            (e.target as HTMLButtonElement).style.boxShadow =
              "0 8px 28px rgba(245, 158, 11, 0.5)";
          }
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLButtonElement).style.transform = "translateY(0)";
          (e.target as HTMLButtonElement).style.boxShadow =
            status === "loading"
              ? "none"
              : "0 4px 20px rgba(245, 158, 11, 0.4)";
        }}
      >
        {status === "loading" ? "Subscribing..." : "Subscribe — It's Free ✨"}
      </button>

      <p className="text-xs text-center" style={{ color: "#a8a29e" }}>
        No spam, ever. Unsubscribe anytime with one click.
      </p>
    </form>
  );
}
