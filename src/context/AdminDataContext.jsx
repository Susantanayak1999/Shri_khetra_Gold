import React, { createContext, useContext, useEffect, useState } from "react";
import {
  SITE as defaultSite,
  PRODUCTS as defaultProducts,
  LAB_REPORT as defaultLabReport,
  LAB_GALLERY as defaultLabGallery,
  FAQS as defaultFaqs,
  PROCESS_STEPS as defaultProcess,
} from "../data/siteData";
import { translations as defaultTranslations } from "../data/translations";

const AdminDataContext = createContext(null);

/* ------------------------------------------------------------------
   DATA_VERSION: change this string whenever you update siteData.js or
   translations.js. Browsers that saved an older copy will drop it and
   load your new defaults. Without this, old text (for example the old
   brand name or the old hero headline) keeps showing from localStorage.
------------------------------------------------------------------- */
const DATA_VERSION = "3";
const VERSION_KEY = "sgm_data_version";
const PREFIX = "sgm_";

function migrateStorage() {
  try {
    if (localStorage.getItem(VERSION_KEY) !== DATA_VERSION) {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => localStorage.removeItem(k));
      localStorage.setItem(VERSION_KEY, DATA_VERSION);
    }
  } catch (e) {
    /* storage blocked: defaults will be used */
  }
}
migrateStorage(); // runs once per page load, before any state is created

const loadData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : fallback;
  } catch (e) {
    return fallback;
  }
};

// Returns false when the browser refuses (for example storage is full).
const saveData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn(`Could not save "${key}":`, e);
    return false;
  }
};

function usePersist(key, value, setStorageFull) {
  useEffect(() => {
    if (!saveData(key, value)) setStorageFull(true);
  }, [key, value, setStorageFull]);
}

export function AdminDataProvider({ children }) {
  const [site, setSite] = useState(() => loadData("sgm_site", defaultSite));
  const [products, setProducts] = useState(() => loadData("sgm_products", defaultProducts));
  const [labReport, setLabReport] = useState(() => loadData("sgm_labReport", defaultLabReport));
  const [labGallery, setLabGallery] = useState(() => loadData("sgm_labGallery", defaultLabGallery));
  const [faqs, setFaqs] = useState(() => loadData("sgm_faqs", defaultFaqs));
  const [processSteps, setProcessSteps] = useState(() => loadData("sgm_process", defaultProcess));
  const [translations, setTranslations] = useState(() => loadData("sgm_translations", defaultTranslations));
  // Empty string = use the 3 built-in hero scenes. A value = custom uploaded image.
  const [heroImage, setHeroImage] = useState(() => {
    const saved = loadData("sgm_heroImage", "");
    return saved === "/images/Haldi_Image.png" ? "" : saved || "";
  });
  const [storageFull, setStorageFull] = useState(false);

  usePersist("sgm_site", site, setStorageFull);
  usePersist("sgm_products", products, setStorageFull);
  usePersist("sgm_labReport", labReport, setStorageFull);
  usePersist("sgm_labGallery", labGallery, setStorageFull);
  usePersist("sgm_faqs", faqs, setStorageFull);
  usePersist("sgm_process", processSteps, setStorageFull);
  usePersist("sgm_translations", translations, setStorageFull);
  usePersist("sgm_heroImage", heroImage, setStorageFull);

  const exportData = () => {
    const data = { site, products, labReport, labGallery, faqs, processSteps, translations, heroImage };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "site_backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (json) => {
    if (!json || typeof json !== "object" || Array.isArray(json)) {
      throw new Error("This file is not a valid backup.");
    }
    if (json.site) setSite(json.site);
    if (json.products) setProducts(json.products);
    if (json.labReport) setLabReport(json.labReport);
    if (json.labGallery) setLabGallery(json.labGallery);
    if (json.faqs) setFaqs(json.faqs);
    if (json.processSteps) setProcessSteps(json.processSteps);
    if (json.translations) setTranslations(json.translations);
    if (typeof json.heroImage === "string") setHeroImage(json.heroImage);
  };

  // Remove everything saved in this browser and go back to the files in /data.
  const resetData = () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => localStorage.removeItem(k));
    } catch (e) {
      /* ignore */
    }
    window.location.reload();
  };

  return (
    <AdminDataContext.Provider
      value={{
        site, setSite,
        products, setProducts,
        labReport, setLabReport,
        labGallery, setLabGallery,
        faqs, setFaqs,
        processSteps, setProcessSteps,
        translations, setTranslations,
        heroImage, setHeroImage,
        storageFull,
        exportData, importData, resetData,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  return useContext(AdminDataContext);
}