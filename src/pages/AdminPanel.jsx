import React, { useState } from "react";
import { useAdminData } from "../context/AdminDataContext";
import { Download, Upload, Plus, Trash2, RotateCcw } from "lucide-react";

/* Shrinks an uploaded image before it is saved. Large photos would fill the
   browser's storage (about 5 MB) and stop all saving. */
function resizeImage(file, maxWidth, mime = "image/jpeg", quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("This is not a valid image."));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL(mime, quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const isSlidesArray = (v) =>
  Array.isArray(v) && v.length > 0 && v.every((s) => s && typeof s === "object" && "title1" in s);

export default function AdminPanel() {
  const admin = useAdminData();
  const [activeTab, setActiveTab] = useState("site");

  if (!admin) {
    return (
      <div className="min-h-screen bg-cream pt-24 px-6 text-charcoal">
        Admin data is not available. Wrap the app in &lt;AdminDataProvider&gt;.
      </div>
    );
  }

  const handleImage = async (e, maxWidth, mime, callback) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be chosen again
    if (!file) return;
    try {
      callback(await resizeImage(file, maxWidth, mime));
    } catch (err) {
      alert(err.message);
    }
  };

  /* ---------------- Site ---------------- */
  const renderSiteTab = () => {
    const entries = Object.entries(admin.site || {});
    return (
      <div className="space-y-4 max-w-2xl">
        <h2 className="text-xl font-bold text-forest">Site Settings</h2>
        {entries.map(([key, value]) => {
          if (typeof value !== "string" && typeof value !== "number") return null;
          return (
            <div key={key}>
              <label className="block text-sm font-medium text-charcoal/70 capitalize">{key}</label>
              <input
                type="text"
                value={value}
                onChange={(e) => admin.setSite({ ...admin.site, [key]: e.target.value })}
                className="mt-1 w-full border rounded-lg p-2 text-sm"
              />
              {key === "fssai" && (
                <p className="text-xs text-charcoal/60 mt-1">
                  Enter only your real FSSAI number. Leave it empty until you have it.
                </p>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  /* ---------------- Hero ---------------- */
  const renderHeroTab = () => (
    <div className="space-y-6 max-w-2xl">
      <h2 className="text-xl font-bold text-forest">Hero Section Image</h2>
      {admin.heroImage ? (
        <img src={admin.heroImage} alt="Custom hero" className="w-full max-w-md rounded-xl border" />
      ) : (
        <p className="text-sm text-charcoal/70 bg-white border rounded-lg p-3">
          Using the 3 built-in scenes (hills, harvest, morning). The headline changes with each one.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label className="cursor-pointer bg-forest text-cream px-4 py-2 rounded-lg text-sm font-medium hover:bg-forest-dark">
          Upload Custom Image
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImage(e, 1600, "image/jpeg", admin.setHeroImage)}
          />
        </label>
        {admin.heroImage && (
          <button
            onClick={() => admin.setHeroImage("")}
            className="bg-white border border-forest/20 text-forest px-4 py-2 rounded-lg text-sm font-medium"
          >
            Use the 3 built-in scenes
          </button>
        )}
      </div>
      <p className="text-xs text-charcoal/60">
        Use a wide landscape photo. It is shrunk to 1600 px wide to save space. With a custom image the
        headlines still rotate.
      </p>
    </div>
  );

  /* ---------------- Products ---------------- */
  const updateProduct = (idx, patch) =>
    admin.setProducts(admin.products.map((p, i) => (i === idx ? { ...p, ...patch } : p)));

  const renderProductsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-forest">Products</h2>
        <button
          onClick={() =>
            admin.setProducts([
              ...admin.products,
              {
                id: `new-${Date.now()}`,
                name: "New Product",
                subtitle: "Coming Soon",
                price: "",
                status: "soon",
                description: "",
                image: "",
                accent: "#E5A813",
              },
            ])
          }
          className="bg-forest text-cream px-4 py-2 rounded-lg text-sm flex items-center gap-2"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {admin.products.map((p, idx) => (
        <div key={p.id} className="bg-white p-4 rounded-xl border shadow-sm grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-charcoal/60">Name</label>
            <input type="text" value={p.name ?? ""} onChange={(e) => updateProduct(idx, { name: e.target.value })} className="w-full border rounded p-1.5 text-sm mt-1" />
          </div>
          <div>
            <label className="text-xs font-semibold text-charcoal/60">Subtitle / Pack Size</label>
            <input type="text" value={p.subtitle ?? ""} onChange={(e) => updateProduct(idx, { subtitle: e.target.value })} className="w-full border rounded p-1.5 text-sm mt-1" />
          </div>
          <div>
            <label className="text-xs font-semibold text-charcoal/60">Price (leave empty until final)</label>
            <input type="text" value={p.price ?? ""} onChange={(e) => updateProduct(idx, { price: e.target.value })} className="w-full border rounded p-1.5 text-sm mt-1" />
          </div>
          <div>
            <label className="text-xs font-semibold text-charcoal/60">Status</label>
            <select value={p.status ?? "soon"} onChange={(e) => updateProduct(idx, { status: e.target.value })} className="w-full border rounded p-1.5 text-sm mt-1">
              <option value="live">Live (In Stock)</option>
              <option value="soon">Coming Soon</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-charcoal/60">Description</label>
            <textarea value={p.description ?? ""} onChange={(e) => updateProduct(idx, { description: e.target.value })} className="w-full border rounded p-1.5 text-sm mt-1" rows={2} />
          </div>
          <div className="md:col-span-2 flex items-center gap-4">
            {p.image && <img src={p.image} alt="" className="w-16 h-16 object-cover rounded border" />}
            <label className="cursor-pointer bg-cream border border-forest/20 px-3 py-1.5 rounded-lg text-xs font-semibold text-forest">
              Upload Product Image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImage(e, 900, "image/png", (data) => updateProduct(idx, { image: data }))}
              />
            </label>
            <button
              onClick={() => {
                if (window.confirm(`Delete "${p.name}"?`)) {
                  admin.setProducts(admin.products.filter((_, i) => i !== idx));
                }
              }}
              className="text-red-500 text-xs flex items-center gap-1 ml-auto"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  /* ---------------- Lab report ---------------- */
  const renderLabTab = () => (
    <div className="space-y-4 max-w-2xl">
      <h2 className="text-xl font-bold text-forest">Lab Report Data</h2>
      {Object.entries(admin.labReport || {}).map(([key, value]) => {
        if (Array.isArray(value)) {
          // Only simple text lists can be edited here. Lists of objects are left untouched.
          if (!value.every((v) => typeof v === "string")) return null;
          return (
            <div key={key}>
              <label className="block text-sm font-medium text-charcoal/70 capitalize">{key} (comma separated)</label>
              <input
                type="text"
                value={value.join(", ")}
                onChange={(e) =>
                  admin.setLabReport({
                    ...admin.labReport,
                    [key]: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="mt-1 w-full border rounded-lg p-2 text-sm"
              />
            </div>
          );
        }
        if (typeof value !== "string" && typeof value !== "number") return null;
        return (
          <div key={key}>
            <label className="block text-sm font-medium text-charcoal/70 capitalize">{key}</label>
            <input
              type="text"
              value={value}
              onChange={(e) => admin.setLabReport({ ...admin.labReport, [key]: e.target.value })}
              className="mt-1 w-full border rounded-lg p-2 text-sm"
            />
          </div>
        );
      })}
    </div>
  );

  /* ---------------- FAQs ---------------- */
  const updateFaq = (idx, patch) =>
    admin.setFaqs(admin.faqs.map((f, i) => (i === idx ? { ...f, ...patch } : f)));

  const renderFaqTab = () => (
    <div className="space-y-4 max-w-2xl">
      <h2 className="text-xl font-bold text-forest">FAQs</h2>
      {admin.faqs.map((faq, idx) => (
        <div key={idx} className="bg-white p-3 rounded-lg border space-y-2">
          <input
            type="text"
            value={faq.q ?? ""}
            onChange={(e) => updateFaq(idx, { q: e.target.value })}
            className="w-full border rounded p-1.5 text-sm font-semibold"
            placeholder="Question"
          />
          <textarea
            value={faq.a ?? ""}
            onChange={(e) => updateFaq(idx, { a: e.target.value })}
            className="w-full border rounded p-1.5 text-sm"
            rows={2}
            placeholder="Answer"
          />
          <button
            onClick={() => admin.setFaqs(admin.faqs.filter((_, i) => i !== idx))}
            className="text-red-500 text-xs"
          >
            Delete FAQ
          </button>
        </div>
      ))}
      <button
        onClick={() => admin.setFaqs([...admin.faqs, { q: "", a: "" }])}
        className="bg-forest text-cream px-4 py-2 rounded-lg text-sm"
      >
        + Add FAQ
      </button>
    </div>
  );

  /* ---------------- Translations ---------------- */
  const setTrans = (lang, section, key, value) => {
    const next = structuredClone(admin.translations);
    next[lang] = next[lang] || {};
    next[lang][section] = next[lang][section] || {};
    next[lang][section][key] = value;
    admin.setTranslations(next);
  };

  const renderTranslationsTab = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-forest">Translations (English / Hindi / Odia)</h2>
      {["en", "hi", "or"].map((langCode) => (
        <div key={langCode} className="bg-white p-4 rounded-xl border">
          <h3 className="font-bold text-forest uppercase mb-3">
            {langCode === "en" ? "English" : langCode === "hi" ? "Hindi" : "Odia"}
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            {Object.entries(admin.translations?.[langCode] || {}).map(([sectionKey, sectionVal]) => {
              if (!sectionVal || typeof sectionVal !== "object" || Array.isArray(sectionVal)) return null;
              return Object.entries(sectionVal).map(([itemKey, itemVal]) => {
                const fieldId = `${langCode}.${sectionKey}.${itemKey}`;

                // Hero headlines: one pair of lines per background image.
                if (isSlidesArray(itemVal)) {
                  return (
                    <div key={fieldId} className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-semibold text-charcoal/60 uppercase">
                        {sectionKey} → {itemKey} (one headline per hero image, in order)
                      </label>
                      {itemVal.map((slide, i) => (
                        <div key={i} className="grid grid-cols-2 gap-2">
                          {["title1", "title2"].map((field) => (
                            <input
                              key={field}
                              type="text"
                              value={slide[field] ?? ""}
                              onChange={(e) =>
                                setTrans(
                                  langCode,
                                  sectionKey,
                                  itemKey,
                                  itemVal.map((s, j) => (j === i ? { ...s, [field]: e.target.value } : s))
                                )
                              }
                              className="w-full border rounded p-1.5 text-xs"
                              placeholder={`Image ${i + 1}, ${field === "title1" ? "line 1" : "line 2"}`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  );
                }

                // Anything that is not plain text is skipped so it cannot be damaged.
                if (typeof itemVal !== "string") return null;

                return (
                  <div key={fieldId}>
                    <label className="text-[10px] font-semibold text-charcoal/60 uppercase">
                      {sectionKey} → {itemKey}
                    </label>
                    <input
                      type="text"
                      value={itemVal}
                      onChange={(e) => setTrans(langCode, sectionKey, itemKey, e.target.value)}
                      className="w-full border rounded p-1.5 text-xs mt-0.5"
                    />
                  </div>
                );
              });
            })}
          </div>
        </div>
      ))}
    </div>
  );

  /* ---------------- Page ---------------- */
  const onImportFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        admin.importData(JSON.parse(ev.target.result));
        alert("Backup imported.");
      } catch (err) {
        alert(`Import failed: ${err.message}`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-forest">Admin Control Panel</h1>
            <p className="text-sm text-charcoal/60">Edit the website content without code.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={admin.exportData} className="bg-white border border-forest/20 text-forest px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2">
              <Download size={14} /> Export JSON Backup
            </button>
            <label className="cursor-pointer bg-forest text-cream px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2">
              <Upload size={14} /> Import JSON
              <input type="file" accept=".json" className="hidden" onChange={onImportFile} />
            </label>
            <button
              onClick={() => {
                if (window.confirm("Remove all edits saved in this browser and go back to the default content?")) {
                  admin.resetData();
                }
              }}
              className="bg-white border border-red-300 text-red-600 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
            >
              <RotateCcw size={14} /> Reset to Defaults
            </button>
          </div>
        </div>

        <div className="mb-6 rounded-lg border border-gold/50 bg-gold/10 p-3 text-sm text-charcoal">
          Changes are saved <strong>only in this browser</strong>. Visitors on other phones or computers will
          not see them. To publish a change for everyone, export the JSON backup and update the files in your
          project.
        </div>

        {admin.storageFull && (
          <div className="mb-6 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            Browser storage is full, so recent changes may not be saved. Remove large images or export a
            backup now.
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-b border-forest/10 pb-3 mb-6">
          {[
            { id: "site", label: "Site & Contact" },
            { id: "hero", label: "Hero Image" },
            { id: "products", label: "Products" },
            { id: "lab", label: "Lab Report" },
            { id: "faqs", label: "FAQs" },
            { id: "translations", label: "Translations" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                activeTab === tab.id ? "bg-forest text-cream" : "bg-white text-forest hover:bg-forest/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white/60 p-6 rounded-2xl border border-forest/10">
          {activeTab === "site" && renderSiteTab()}
          {activeTab === "hero" && renderHeroTab()}
          {activeTab === "products" && renderProductsTab()}
          {activeTab === "lab" && renderLabTab()}
          {activeTab === "faqs" && renderFaqTab()}
          {activeTab === "translations" && renderTranslationsTab()}
        </div>
      </div>
    </div>
  );
}