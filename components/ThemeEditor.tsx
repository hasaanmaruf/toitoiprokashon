"use client";

// Admin theme customization: colours, gradient, background, foreground,
// header, footer, buttons, price, radius, font size, logo size.
// Changes preview live on the whole site, Save persists to localStorage.

import { ChangeEvent, useEffect, useRef, useState } from "react";
import {
  applyTheme,
  DEFAULT_THEME,
  loadTheme,
  sanitizeTheme,
  saveTheme,
  THEME_PRESETS,
  ThemeSettings,
} from "@/lib/theme";

type ColorKey = {
  [K in keyof ThemeSettings]: ThemeSettings[K] extends string ? K : never;
}[keyof ThemeSettings];

const COLOR_GROUPS: { title: string; fields: { key: ColorKey; label: string }[] }[] = [
  {
    title: "মূল রঙ",
    fields: [
      { key: "primary", label: "প্রধান রঙ (Primary)" },
      { key: "accent", label: "দ্বিতীয় রঙ (Accent)" },
      { key: "price", label: "দামের রঙ" },
    ],
  },
  {
    title: "ব্যাকগ্রাউন্ড ও লেখা",
    fields: [
      { key: "background", label: "পেজের ব্যাকগ্রাউন্ড" },
      { key: "surface", label: "কার্ডের ব্যাকগ্রাউন্ড" },
      { key: "foreground", label: "লেখার রঙ (Foreground)" },
      { key: "muted", label: "হালকা লেখার রঙ" },
      { key: "soft", label: "নরম হাইলাইট রঙ" },
      { key: "border", label: "বর্ডারের রঙ" },
    ],
  },
  {
    title: "হেডার, ফুটার ও বাটন",
    fields: [
      { key: "headerBg", label: "হেডারের ব্যাকগ্রাউন্ড" },
      { key: "footerBg", label: "ফুটারের ব্যাকগ্রাউন্ড" },
      { key: "footerText", label: "ফুটারের লেখা" },
      { key: "buttonBg", label: "বাটনের রঙ" },
      { key: "buttonText", label: "বাটনের লেখা" },
    ],
  },
  {
    title: "গ্রেডিয়েন্ট রঙ",
    fields: [
      { key: "gradientStart", label: "গ্রেডিয়েন্ট শুরু" },
      { key: "gradientEnd", label: "গ্রেডিয়েন্ট শেষ" },
    ],
  },
];

export default function ThemeEditor() {
  const [theme, setTheme] = useState<ThemeSettings>(DEFAULT_THEME);
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = loadTheme();
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const flash = (text: string) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 2500);
  };

  const update = (patch: Partial<ThemeSettings>) => {
    setTheme((prev) => {
      const next = { ...prev, ...patch };
      applyTheme(next);
      return next;
    });
  };

  const onSave = () => {
    saveTheme(theme);
    applyTheme(theme);
    flash("থিম সেভ হয়েছে ✓");
  };

  const onReset = () => {
    setTheme(DEFAULT_THEME);
    applyTheme(DEFAULT_THEME);
    saveTheme(DEFAULT_THEME);
    flash("আগের ডিফল্ট থিম ফিরে এসেছে ✓");
  };

  const onPreset = (presetTheme: ThemeSettings, name: string) => {
    setTheme(presetTheme);
    applyTheme(presetTheme);
    flash(name + " থিম দেখানো হচ্ছে, পছন্দ হলে সেভ করুন");
  };

  const onExport = () => {
    const blob = new Blob([JSON.stringify(theme, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "toitoi-theme.json";
    a.click();
    URL.revokeObjectURL(url);
    flash("থিম ফাইল ডাউনলোড হয়েছে ✓");
  };

  const onImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    file
      .text()
      .then((text) => {
        const imported = sanitizeTheme(JSON.parse(text));
        setTheme(imported);
        applyTheme(imported);
        flash("থিম আনা হয়েছে, পছন্দ হলে সেভ করুন");
      })
      .catch(() => flash("ফাইলটি ঠিক নয়, থিম আনা যায়নি"));
  };

  return (
    <div>
      <p className="lead" style={{ marginBottom: 18 }}>
        এখান থেকে সাইটের সব রঙ, গ্রেডিয়েন্ট, ব্যাকগ্রাউন্ড, লেখা, হেডার,
        ফুটার, বাটন আর কার্ডের আকার বদলানো যাবে। বদলালেই পুরো সাইটে সাথে
        সাথে দেখা যাবে। পছন্দ হলে সেভ বাটনে ক্লিক করুন। থিম এখন এই
        ব্রাউজারেই সেভ থাকে, ডাটাবেস যুক্ত হলে সবার জন্য সেভ হবে।
      </p>

      <div className="theme-group">
        <h3>রেডি থিম বেছে নিন</h3>
        <div className="theme-presets">
          {THEME_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="preset-btn"
              onClick={() => onPreset({ ...p.theme }, p.name)}
            >
              <span className="preset-dots">
                <i style={{ background: p.theme.primary }} />
                <i style={{ background: p.theme.accent }} />
                <i style={{ background: p.theme.background }} />
                <i style={{ background: p.theme.footerBg }} />
              </span>
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="theme-layout">
        <div>
          {COLOR_GROUPS.map((group) => (
            <div className="theme-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="color-grid">
                {group.fields.map(({ key, label }) => (
                  <div className="color-field" key={key}>
                    <input
                      type="color"
                      aria-label={label}
                      value={theme[key]}
                      onChange={(e) => update({ [key]: e.target.value })}
                    />
                    <div>
                      <label>{label}</label>
                      <input
                        type="text"
                        aria-label={label + " কোড"}
                        value={theme[key]}
                        onChange={(e) => {
                          const v = e.target.value.trim();
                          if (/^#[0-9a-fA-F]{6}$/.test(v))
                            update({ [key]: v.toLowerCase() });
                          else
                            setTheme((prev) => ({ ...prev, [key]: v }));
                        }}
                        onBlur={() => {
                          const clean = sanitizeTheme(theme);
                          setTheme(clean);
                          applyTheme(clean);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="theme-group">
            <h3>গ্রেডিয়েন্ট</h3>
            <label className="theme-check">
              <input
                type="checkbox"
                checked={theme.heroGradient}
                onChange={(e) => update({ heroGradient: e.target.checked })}
              />
              হোমের উপরের অংশে গ্রেডিয়েন্ট
            </label>
            <label className="theme-check">
              <input
                type="checkbox"
                checked={theme.buttonGradient}
                onChange={(e) => update({ buttonGradient: e.target.checked })}
              />
              বাটনে গ্রেডিয়েন্ট
            </label>
            <div className="theme-controls" style={{ marginTop: 10 }}>
              <div className="field">
                <label>গ্রেডিয়েন্টের দিক ({theme.gradientAngle} ডিগ্রি)</label>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={theme.gradientAngle}
                  onChange={(e) =>
                    update({ gradientAngle: Number(e.target.value) })
                  }
                />
              </div>
              <div className="field">
                <label>গ্রেডিয়েন্টের দিক বেছে নিন</label>
                <select
                  value={theme.gradientAngle}
                  onChange={(e) =>
                    update({ gradientAngle: Number(e.target.value) })
                  }
                >
                  <option value={0}>নিচ থেকে উপরে</option>
                  <option value={45}>কোণাকুণি উপরে</option>
                  <option value={90}>বাম থেকে ডানে</option>
                  <option value={135}>কোণাকুণি নিচে</option>
                  <option value={180}>উপর থেকে নিচে</option>
                  <option value={270}>ডান থেকে বামে</option>
                </select>
              </div>
            </div>
          </div>

          <div className="theme-group">
            <h3>আকার ও এলিমেন্ট</h3>
            <div className="theme-controls">
              <div className="field">
                <label>কার্ডের কোণা গোল ({theme.radius}px)</label>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={theme.radius}
                  onChange={(e) => update({ radius: Number(e.target.value) })}
                />
              </div>
              <div className="field">
                <label>
                  বাটনের কোণা গোল (
                  {theme.buttonRadius >= 999 ? "পুরো গোল" : theme.buttonRadius + "px"})
                </label>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={Math.min(40, theme.buttonRadius)}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    update({ buttonRadius: v >= 40 ? 999 : v });
                  }}
                />
              </div>
              <div className="field">
                <label>লেখার আকার ({theme.fontScale}%)</label>
                <input
                  type="range"
                  min={85}
                  max={125}
                  step={5}
                  value={theme.fontScale}
                  onChange={(e) =>
                    update({ fontScale: Number(e.target.value) })
                  }
                />
              </div>
              <div className="field">
                <label>লোগোর আকার ({theme.logoSize}px)</label>
                <input
                  type="range"
                  min={28}
                  max={90}
                  value={theme.logoSize}
                  onChange={(e) =>
                    update({ logoSize: Number(e.target.value) })
                  }
                />
              </div>
            </div>
          </div>

          <div className="theme-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onSave}>
              থিম সেভ করুন
            </button>
            <button type="button" className="btn btn-outline" onClick={onReset}>
              ডিফল্ট থিমে ফিরুন
            </button>
            <button type="button" className="btn btn-outline" onClick={onExport}>
              থিম ডাউনলোড (JSON)
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => fileRef.current?.click()}
            >
              থিম আপলোড (JSON)
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={onImport}
            />
            {msg && (
              <span className="badge green" style={{ alignSelf: "center" }}>
                {msg}
              </span>
            )}
          </div>
        </div>

        <div className="theme-preview">
          <h3 style={{ marginBottom: 12 }}>লাইভ প্রিভিউ</h3>
          <div className="preview-box">
            <div className="preview-header">
              <strong>টইটই প্রকাশন</strong>
              <span>হোম · বই · কার্ট</span>
            </div>
            <div className="preview-hero">
              <h4>নতুন বই এখন অনলাইনে</h4>
              <p>নতুন পাঠক সৃষ্টির অবিরাম প্রয়াসে</p>
              <button type="button" className="btn btn-primary">
                সকল বই দেখুন
              </button>
            </div>
            <div className="preview-body">
              <div className="preview-card">
                <strong>এই প্রেম সেই প্রেম</strong>
                <div style={{ color: "var(--muted)", fontSize: 14 }}>
                  সাহেদ বিপ্লব
                </div>
                <div className="price-line">
                  <span className="price">৳300</span>
                  <span className="old-price">৳400</span>
                  <span className="off-badge">25% ছাড়</span>
                </div>
                <button type="button" className="btn btn-primary btn-block">
                  কার্টে যোগ করুন
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  style={{ marginTop: 8 }}
                >
                  বিস্তারিত দেখুন
                </button>
              </div>
            </div>
            <div className="preview-footer">
              টইটই প্রকাশন · সায়েদাবাদ, ঢাকা-1236
            </div>
          </div>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 12 }}>
            রঙ বদলালে এই প্রিভিউয়ের সাথে পুরো সাইটও বদলে যাবে। সেভ না
            করলে পেজ রিলোড দিলে আগের সেভ করা থিম ফিরে আসবে।
          </p>
        </div>
      </div>
    </div>
  );
}
