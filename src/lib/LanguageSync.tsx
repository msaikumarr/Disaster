"use client";
import { useEffect } from "react";
import { useLanguage } from "@/lib/language-context";
import { useTranslation } from "react-i18next";
import i18n, { setupI18n } from "@/lib/i18n";

export function LanguageSync() {
  const { language } = useLanguage();
  useEffect(() => {
    setupI18n(language);
    i18n.changeLanguage(language);
  }, [language]);
  return null;
}
