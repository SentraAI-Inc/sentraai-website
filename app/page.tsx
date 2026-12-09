"use client";

import { useEffect } from "react";
import { pageContent } from "./page-content";

export default function HomePage() {
  useEffect(() => {
    const languageButton = document.querySelector<HTMLButtonElement>(".lang-switch");
    if (!languageButton) return;

    let language: "tr" | "en" = "en";

    const applyLanguage = () => {
      document.documentElement.lang = language;

      document.querySelectorAll<HTMLElement>("[data-tr][data-en]").forEach((element) => {
        const translation = element.dataset[language];
        if (translation) element.innerHTML = translation;
      });

      languageButton.querySelectorAll<HTMLElement>("span:not(.lang-divider)").forEach((option) => {
        option.classList.toggle("lang-active", option.textContent?.toLowerCase() === language);
      });

      document.title = language === "tr"
        ? "SentraAI | Akıllı Mağaza Güvenliği ve Watchlist"
        : "SentraAI | Smart Retail Security and Features";
    };

    const switchLanguage = () => {
      language = language === "tr" ? "en" : "tr";
      applyLanguage();
    };

    applyLanguage();
    languageButton.addEventListener("click", switchLanguage);
    return () => languageButton.removeEventListener("click", switchLanguage);
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: pageContent }} />;
}
