"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="mt-8 text-lg font-semibold text-[#e4ecbf]">
        Thanks — your first scoop is on the way. 🍦
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="mx-auto mt-8 flex h-14 w-full max-w-md items-center rounded-full bg-white/10 p-1.5 backdrop-blur-md"
    >
      <input
        type="email"
        required
        placeholder="Your email"
        className="h-full flex-1 bg-transparent px-5 text-white placeholder:text-white/40 outline-none"
      />
      <button
        type="submit"
        className="h-full shrink-0 cursor-pointer rounded-full bg-[#e4ecbf] px-6 text-sm font-semibold text-[#1a1410] transition-transform hover:scale-[1.03] active:scale-95"
      >
        Subscribe
      </button>
    </form>
  );
}
