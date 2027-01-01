"use client";

import { openMetaConsentPreferences } from "@/lib/consent";

export function ConsentPreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => openMetaConsentPreferences()}
      className="text-sm text-[#CBD5E1] hover:text-white"
    >
      Cookies
    </button>
  );
}
