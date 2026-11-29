"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
      className="btn btn-ghost btn-lg rounded-full border border-base-content/15 px-8"
      aria-live="polite"
    >
      {done ? "Copied ✓" : "Copy email"}
    </button>
  );
}
