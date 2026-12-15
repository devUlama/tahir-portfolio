"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/content/profile";

export function CopyEmail() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (message) {
      const id = window.setTimeout(() => setMessage(""), 3000);
      return () => window.clearTimeout(id);
    }
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Copied");
    } catch {
      setMessage("Select the email address to copy it.");
    }
  }
  return (
    <div className="relative">
      <button type="button" aria-label="Copy email address" className="icon-button" onClick={copy}>
        {message === "Copied" ? <Check size={20} aria-hidden /> : <Copy size={20} aria-hidden />}
      </button>
      <span role="status" className="copy-status">{message}</span>
    </div>
  );
}
