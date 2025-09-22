"use client";
import { LanguageProvider, useLanguage, LanguageNames } from "@/lib/language-context";
import { LanguageSync } from "@/lib/LanguageSync";
import { usePathname } from "next/navigation";

function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  // Hide on admin pages
  if (pathname.startsWith('/admin')) return null;
  return (
    <div className="fixed top-2 right-2 z-50 bg-white rounded shadow px-3 py-1">
      <label htmlFor="lang-select" className="mr-2 font-medium">🌐 Language:</label>
      <select
        id="lang-select"
        value={language}
        onChange={e => setLanguage(e.target.value as any)}
        className="border rounded px-2 py-1"
      >
        {Object.entries(LanguageNames).map(([code, name]) => (
          <option key={code} value={code}>{name}</option>
        ))}
      </select>
    </div>
  );
}

export default function LanguageClientProvider({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <LanguageSync />
      <LanguageSelector />
      {children}
    </LanguageProvider>
  );
}