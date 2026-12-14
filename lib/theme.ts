// Site theme settings. Admin can customize colours, gradient, radius
// and sizes from /admin. Settings persist in browser localStorage for
// now; when a database is connected later, save/load can move there.

export interface ThemeSettings {
  primary: string;
  accent: string;
  background: string;
  surface: string;
  foreground: string;
  muted: string;
  soft: string;
  border: string;
  headerBg: string;
  footerBg: string;
  footerText: string;
  buttonBg: string;
  buttonText: string;
  price: string;
  gradientStart: string;
  gradientEnd: string;
  gradientAngle: number;
  heroGradient: boolean;
  buttonGradient: boolean;
  radius: number;
  buttonRadius: number;
  fontScale: number;
  logoSize: number;
}

export const THEME_STORAGE_KEY = "toitoi-theme";

export const DEFAULT_THEME: ThemeSettings = {
  primary: "#fa3518",
  accent: "#d92a10",
  background: "#fffaf7",
  surface: "#ffffff",
  foreground: "#221a17",
  muted: "#6f625c",
  soft: "#fff1ea",
  border: "#f0e2da",
  headerBg: "#ffffff",
  footerBg: "#2a1c16",
  footerText: "#f3e7df",
  buttonBg: "#fa3518",
  buttonText: "#ffffff",
  price: "#fa3518",
  gradientStart: "#fff4ec",
  gradientEnd: "#ffd9c7",
  gradientAngle: 135,
  heroGradient: true,
  buttonGradient: false,
  radius: 14,
  buttonRadius: 999,
  fontScale: 100,
  logoSize: 46,
};

export interface ThemePreset {
  id: string;
  name: string;
  theme: ThemeSettings;
}

export const THEME_PRESETS: ThemePreset[] = [
  { id: "orange", name: "কমলা হালকা (বর্তমান)", theme: { ...DEFAULT_THEME } },
  {
    id: "green",
    name: "সবুজ",
    theme: {
      ...DEFAULT_THEME,
      primary: "#12805c",
      accent: "#0b5c42",
      background: "#f6fbf8",
      foreground: "#16241d",
      muted: "#5d7166",
      soft: "#e6f4ec",
      border: "#d8eadf",
      footerBg: "#123528",
      footerText: "#e2f2e9",
      buttonBg: "#12805c",
      price: "#12805c",
      gradientStart: "#ecf8f1",
      gradientEnd: "#cdeeda",
    },
  },
  {
    id: "blue",
    name: "নীল",
    theme: {
      ...DEFAULT_THEME,
      primary: "#1d5fd6",
      accent: "#154aab",
      background: "#f7faff",
      foreground: "#17233a",
      muted: "#5f6f8c",
      soft: "#e9f1fe",
      border: "#d9e6fa",
      footerBg: "#14294d",
      footerText: "#e3edfd",
      buttonBg: "#1d5fd6",
      price: "#1d5fd6",
      gradientStart: "#eef5ff",
      gradientEnd: "#d3e4fd",
    },
  },
  {
    id: "purple",
    name: "বেগুনি",
    theme: {
      ...DEFAULT_THEME,
      primary: "#7c3aed",
      accent: "#5f27c4",
      background: "#fbf8ff",
      foreground: "#241737",
      muted: "#71638c",
      soft: "#f1eafd",
      border: "#e4d9fa",
      footerBg: "#2a174d",
      footerText: "#ece4fd",
      buttonBg: "#7c3aed",
      price: "#7c3aed",
      gradientStart: "#f5efff",
      gradientEnd: "#e2d4fd",
      buttonGradient: true,
    },
  },
  {
    id: "dark",
    name: "ডার্ক",
    theme: {
      ...DEFAULT_THEME,
      primary: "#ff6a4d",
      accent: "#ff8a70",
      background: "#171210",
      surface: "#241c18",
      foreground: "#f5ece6",
      muted: "#b8a79c",
      soft: "#33241c",
      border: "#3d2d24",
      headerBg: "#201713",
      footerBg: "#100c0a",
      footerText: "#e8dcd2",
      buttonBg: "#fa3518",
      buttonText: "#ffffff",
      price: "#ff7a5c",
      gradientStart: "#2a1a12",
      gradientEnd: "#171210",
    },
  },
  {
    id: "maroon",
    name: "মেরুন সোনালি",
    theme: {
      ...DEFAULT_THEME,
      primary: "#8c1d2f",
      accent: "#c9971c",
      background: "#fdf9f2",
      foreground: "#2b1a14",
      muted: "#7d6a5e",
      soft: "#f7ecdd",
      border: "#ecdcc8",
      footerBg: "#38141b",
      footerText: "#f6e8d8",
      buttonBg: "#8c1d2f",
      price: "#8c1d2f",
      gradientStart: "#fbf1de",
      gradientEnd: "#f3ddba",
      buttonGradient: true,
    },
  },
];

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export function isValidTheme(value: unknown): value is Partial<ThemeSettings> {
  return typeof value === "object" && value !== null;
}

/** Merge unknown saved/imported data over defaults, dropping bad values. */
export function sanitizeTheme(value: unknown): ThemeSettings {
  const out: ThemeSettings = { ...DEFAULT_THEME };
  if (!isValidTheme(value)) return out;
  const src = value as Record<string, unknown>;
  (Object.keys(DEFAULT_THEME) as (keyof ThemeSettings)[]).forEach((key) => {
    const v = src[key];
    const def = DEFAULT_THEME[key];
    if (typeof def === "string" && typeof v === "string" && HEX_RE.test(v)) {
      (out[key] as string) = v.toLowerCase();
    } else if (typeof def === "number" && typeof v === "number" && Number.isFinite(v)) {
      (out[key] as number) = v;
    } else if (typeof def === "boolean" && typeof v === "boolean") {
      (out[key] as boolean) = v;
    }
  });
  out.gradientAngle = Math.min(360, Math.max(0, out.gradientAngle));
  out.radius = Math.min(40, Math.max(0, out.radius));
  out.buttonRadius = Math.min(999, Math.max(0, out.buttonRadius));
  out.fontScale = Math.min(125, Math.max(85, out.fontScale));
  out.logoSize = Math.min(90, Math.max(28, out.logoSize));
  return out;
}

export function loadTheme(): ThemeSettings {
  if (typeof window === "undefined") return { ...DEFAULT_THEME };
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return raw ? sanitizeTheme(JSON.parse(raw)) : { ...DEFAULT_THEME };
  } catch {
    return { ...DEFAULT_THEME };
  }
}

export function saveTheme(theme: ThemeSettings) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // storage full or blocked, theme still applies for this visit
  }
}

/** CSS variable map for a theme. */
export function themeCssVars(t: ThemeSettings): Record<string, string> {
  const gradient = `linear-gradient(${t.gradientAngle}deg, ${t.gradientStart} 0%, ${t.gradientEnd} 100%)`;
  const buttonGradient = `linear-gradient(${t.gradientAngle}deg, ${t.buttonBg} 0%, ${t.accent} 100%)`;
  return {
    "--brand": t.primary,
    "--brand-dark": t.accent,
    "--accent": t.accent,
    "--bg": t.background,
    "--surface": t.surface,
    "--text": t.foreground,
    "--muted": t.muted,
    "--border": t.border,
    "--soft": t.soft,
    "--header-bg": t.headerBg,
    "--footer-bg": t.footerBg,
    "--footer-text": t.footerText,
    "--button-bg": t.buttonBg,
    "--button-text": t.buttonText,
    "--price": t.price,
    "--gradient-start": t.gradientStart,
    "--gradient-end": t.gradientEnd,
    "--hero-background": t.heroGradient ? gradient : t.soft,
    "--button-background": t.buttonGradient ? buttonGradient : t.buttonBg,
    "--radius": `${t.radius}px`,
    "--btn-radius": `${t.buttonRadius}px`,
    "--font-scale": `${t.fontScale / 100}`,
    "--logo-size": `${t.logoSize}px`,
  };
}

export function applyTheme(theme: ThemeSettings) {
  if (typeof document === "undefined") return;
  const vars = themeCssVars(theme);
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
}

/**
 * Inline script run before first paint so a saved theme does not flash
 * the default colours. Kept in sync with themeCssVars above.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var raw=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});if(!raw)return;var t=JSON.parse(raw);var d=${JSON.stringify(DEFAULT_THEME)};
function c(k){return typeof t[k]==="string"&&/^#[0-9a-fA-F]{6}$/.test(t[k])?t[k]:d[k];}
function n(k){return typeof t[k]==="number"&&isFinite(t[k])?t[k]:d[k];}
function b(k){return typeof t[k]==="boolean"?t[k]:d[k];}
var angle=n("gradientAngle");
var grad="linear-gradient("+angle+"deg, "+c("gradientStart")+" 0%, "+c("gradientEnd")+" 100%)";
var bgrad="linear-gradient("+angle+"deg, "+c("buttonBg")+" 0%, "+c("accent")+" 100%)";
var vars={"--brand":c("primary"),"--brand-dark":c("accent"),"--accent":c("accent"),
"--bg":c("background"),"--surface":c("surface"),"--text":c("foreground"),"--muted":c("muted"),
"--border":c("border"),"--soft":c("soft"),"--header-bg":c("headerBg"),"--footer-bg":c("footerBg"),
"--footer-text":c("footerText"),"--button-bg":c("buttonBg"),"--button-text":c("buttonText"),
"--price":c("price"),"--gradient-start":c("gradientStart"),"--gradient-end":c("gradientEnd"),
"--hero-background":b("heroGradient")?grad:c("soft"),
"--button-background":b("buttonGradient")?bgrad:c("buttonBg"),
"--radius":n("radius")+"px","--btn-radius":n("buttonRadius")+"px",
"--font-scale":String(n("fontScale")/100),"--logo-size":n("logoSize")+"px"};
var root=document.documentElement;
for(var k in vars){root.style.setProperty(k,vars[k]);}
}catch(e){}})();`;
