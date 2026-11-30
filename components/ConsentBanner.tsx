import { useEffect, useState } from "react";

import { getConsent, loadAnalytics, setConsent } from "@/lib/analytics";

/** Asks before loading Google Analytics; remembers the answer. */
export default function ConsentBanner() {
  const [open, setOpen] = useState(() => getConsent() === null);

  useEffect(() => {
    if (getConsent() === "granted") loadAnalytics();
  }, []);

  if (!open) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 border-2 border-primary bg-black p-4 font-mono text-sm text-primary sm:left-auto sm:max-w-md"
    >
      <p className="mb-3">
        {">"} This site uses Google Analytics cookies to count visits. Allow them?
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="border-2 border-primary bg-primary px-4 py-1 font-bold text-black hover:bg-transparent hover:text-primary transition-colors"
        >
          [ACCEPT]
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="border-2 border-primary px-4 py-1 font-bold hover:bg-primary hover:text-black transition-colors"
        >
          [DECLINE]
        </button>
      </div>
    </div>
  );
}
