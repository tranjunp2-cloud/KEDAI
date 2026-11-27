// SignUpPage.tsx — Kedai E-Commerce Hub · React 18 + TypeScript + Tailwind CSS + lucide-react
// Tailwind tokens used: brand orange #FF5F00, navy #002D62 (extend theme or keep the arbitrary values below).
import { useId, useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Check, Eye, EyeOff, Loader2, Printer, ShieldCheck, Sparkles, Store, Truck, Wallet } from "lucide-react";

type Lang = "en" | "bm";

const COPY = {
  en: {
    title: "Start selling across Malaysia",
    subtitle: "One account for your website, Shopee, Lazada and TikTok Shop. Products, stock and orders stay in sync.",
    google: "Sign up with Google",
    divider: "Or sign up with email",
    email: "Business email",
    password: "Password",
    passHint: "At least 8 characters, with a number and a capital letter",
    show: "Show password",
    hide: "Hide password",
    cta: "Create Free Account",
    terms: "By creating an account you agree to our Terms of Service and Privacy Policy.",
    haveAccount: "Already have an account?",
    login: "Log in",
    strength: ["Too short", "Weak", "Fair", "Good", "Strong"],
    errEmail: "Enter a valid email address",
    errPass: "Use at least 8 characters",
    showcaseTitle: "Your shop, every channel, one place",
    showcaseSub: "Everything Malaysian SMEs need to sell online, ready on day one.",
  },
  bm: {
    title: "Mula berniaga di seluruh Malaysia",
    subtitle: "Satu akaun untuk laman web, Shopee, Lazada dan TikTok Shop. Produk, stok dan pesanan sentiasa selari.",
    google: "Daftar dengan Google",
    divider: "Atau daftar dengan e-mel",
    email: "E-mel perniagaan",
    password: "Kata laluan",
    passHint: "Sekurang-kurangnya 8 aksara, dengan nombor dan huruf besar",
    show: "Tunjuk kata laluan",
    hide: "Sembunyi kata laluan",
    cta: "Cipta Akaun Percuma",
    terms: "Dengan mencipta akaun, anda bersetuju dengan Terma Perkhidmatan dan Dasar Privasi kami.",
    haveAccount: "Sudah ada akaun?",
    login: "Log masuk",
    strength: ["Terlalu pendek", "Lemah", "Sederhana", "Baik", "Kuat"],
    errEmail: "Masukkan alamat e-mel yang sah",
    errPass: "Gunakan sekurang-kurangnya 8 aksara",
    showcaseTitle: "Kedai anda, setiap saluran, satu tempat",
    showcaseSub: "Semua yang PKS Malaysia perlukan untuk berniaga dalam talian, sedia dari hari pertama.",
  },
} as const;

export function passwordScore(pw: string): 0 | 1 | 2 | 3 | 4 {
  if (pw.length < 8) return 0;
  let s = 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) s++;
  return Math.min(s, 4) as 0 | 1 | 2 | 3 | 4;
}

function Logo() {
  return <img src="/assets/kedai-logo.png" alt="KEDAI E-Commerce Hub" className="h-10 w-auto" />;
}

function LanguageSwitch({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div role="group" aria-label="Language" className="inline-flex rounded-full border border-slate-200 bg-white p-1 text-sm font-medium">
      {(["en", "bm"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => onChange(l)}
          className={`rounded-full px-3 py-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5F00] ${lang === l ? "bg-[#002D62] text-white" : "text-slate-600 hover:text-[#002D62]"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function GoogleButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF5F00]/25"
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41.4 35.3 44 30 44 24c0-1.2-.1-2.4-.4-3.5z" />
      </svg>
      {label}
    </button>
  );
}

const inputCls =
  "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 transition focus:border-[#FF5F00] focus:outline-none focus:ring-4 focus:ring-[#FF5F00]/20 aria-[invalid=true]:border-red-500";

function PasswordField({ value, onChange, t, error }: { value: string; onChange: (v: string) => void; t: (typeof COPY)[Lang]; error?: string }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const score = passwordScore(value);
  const tone = ["bg-slate-200", "bg-red-500", "bg-amber-500", "bg-emerald-500", "bg-emerald-600"][score];
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">{t.password}</label>
      <div className="relative">
        <input id={id} type={visible ? "text" : "password"} autoComplete="new-password" value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={`${id}-hint`} className={`${inputCls} pr-12`} />
        <button type="button" onClick={() => setVisible((v) => !v)} aria-label={visible ? t.hide : t.show} className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:text-[#002D62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5F00]">
          {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${score >= i ? tone : "bg-slate-200"}`} />
        ))}
      </div>
      <p id={`${id}-hint`} className="mt-1.5 flex justify-between text-xs text-slate-500" aria-live="polite">
        <span>{error ?? t.passHint}</span>
        {value && <span className="font-medium text-slate-700">{t.strength[score]}</span>}
      </p>
    </div>
  );
}

function SignUpForm({ t, onLogin, onSubmit }: { t: (typeof COPY)[Lang]; onLogin: () => void; onSubmit: (email: string, password: string) => Promise<void> }) {
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next = { email: /^\S+@\S+\.\S+$/.test(email) ? undefined : t.errEmail, password: password.length >= 8 ? undefined : t.errPass };
    setErrors(next);
    if (next.email || next.password) return;
    setBusy(true);
    try { await onSubmit(email, password); } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <GoogleButton label={t.google} onClick={() => onSubmit("google", "")} />
      <div className="flex items-center gap-3 text-xs text-slate-500"><span className="h-px flex-1 bg-slate-200" />{t.divider}<span className="h-px flex-1 bg-slate-200" /></div>
      <div>
        <label htmlFor={emailId} className="mb-1.5 block text-sm font-medium text-slate-700">{t.email}</label>
        <input id={emailId} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${emailId}-err` : undefined} placeholder="you@company.com.my" className={inputCls} />
        {errors.email && <p id={`${emailId}-err`} className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
      </div>
      <PasswordField value={password} onChange={setPassword} t={t} error={errors.password} />
      <button type="submit" disabled={busy} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#FF5F00] px-6 text-base font-bold text-white shadow-lg shadow-[#FF5F00]/25 transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF5F00]/30 disabled:opacity-70">
        {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
        {t.cta}
        {!busy && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
      </button>
      <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500"><ShieldCheck className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />{t.terms}</p>
      <p className="text-center text-sm text-slate-600">
        {t.haveAccount}{" "}
        <button type="button" onClick={onLogin} className="font-semibold text-[#002D62] underline-offset-4 hover:text-[#FF5F00] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5F00]">{t.login}</button>
      </p>
    </form>
  );
}

const CHANNELS = [
  { name: "Website", dot: "bg-orange-400" },
  { name: "Shopee", dot: "bg-orange-500" },
  { name: "Lazada", dot: "bg-sky-400" },
  { name: "TikTok Shop", dot: "bg-pink-400" },
];

function OrderHubMockup() {
  const rows = [["WS-1043", "Website", "RM 43.80", "COD"], ["SP-88231", "Shopee", "RM 37.80", "Paid"], ["TT-5521", "TikTok Shop", "RM 24.90", "Paid"]];
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl" aria-hidden="true">
      <div className="flex items-center justify-between text-sm text-white"><span className="font-semibold">Orders · today</span><span className="text-white/70">23 orders</span></div>
      <ul className="mt-4 space-y-2">
        {rows.map(([id, ch, amt, st]) => (
          <li key={id} className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5 text-sm text-white">
            <span className="font-mono text-xs text-white/80">{id}</span>
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs">{ch}</span>
            <span className="ml-auto font-semibold">{amt}</span>
            <span className="w-12 text-right text-xs text-white/70">{st}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#FF5F00]/20 px-3 py-2.5 text-sm text-white"><Printer className="h-4 w-4" />5 labels ready · pickup 10:00</div>
    </div>
  );
}

const VALUES = [
  { icon: Sparkles, title: "AI Storefront", body: "Builds your website and product pages automatically." },
  { icon: Store, title: "Multi-channel Sync", body: "Stock and prices synced with Shopee, Lazada and TikTok Shop.", channels: true },
  { icon: Truck, title: "Unified Fulfillment", body: "One order inbox, bulk shipping labels." },
  { icon: Wallet, title: "Local Payments", body: "DuitNow, FPX, TNG eWallet and COD built in." },
];

function ValueShowcase({ t }: { t: (typeof COPY)[Lang] }) {
  return (
    <aside className="relative overflow-hidden bg-[#002D62] px-10 py-14 text-white lg:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,95,0,.35),transparent_65%)]" />
      <div className="relative mx-auto max-w-xl">
        <h2 className="text-3xl font-bold leading-tight tracking-tight">{t.showcaseTitle}</h2>
        <p className="mt-3 text-white/75">{t.showcaseSub}</p>
        <div className="mt-8"><OrderHubMockup /></div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {VALUES.map(({ icon: Icon, title, body, channels }) => (
            <li key={title} className="rounded-xl border border-white/10 bg-white/[.06] p-4">
              <div className="flex items-center gap-2 font-semibold"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF5F00]/20 text-[#FFB27A]"><Icon className="h-4 w-4" aria-hidden="true" /></span>{title}</div>
              <p className="mt-2 text-sm text-white/75">{body}</p>
              {channels && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {CHANNELS.slice(1).map((c) => (
                    <span key={c.name} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-xs"><span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />{c.name}</span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-center gap-2 text-sm text-white/70"><Check className="h-4 w-4 text-[#FFB27A]" aria-hidden="true" />Free 14-day trial · No card needed</p>
      </div>
    </aside>
  );
}

export default function SignUpPage({ onSignedUp, onLogin }: { onSignedUp?: (email: string) => void; onLogin?: () => void }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = useMemo(() => COPY[lang], [lang]);
  return (
    <div className="grid min-h-screen bg-[#F7F8FA] font-sans lg:grid-cols-[45fr_55fr]">
      <main className="flex flex-col px-6 py-8 sm:px-12">
        <header className="flex items-center justify-between"><Logo /><LanguageSwitch lang={lang} onChange={setLang} /></header>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl font-bold tracking-tight text-[#002D62] sm:text-4xl">{t.title}</h1>
          <p className="mt-3 text-slate-600">{t.subtitle}</p>
          <div className="mt-8">
            <SignUpForm t={t} onLogin={() => onLogin?.()} onSubmit={async (email) => { await new Promise((r) => setTimeout(r, 600)); onSignedUp?.(email); }} />
          </div>
        </div>
      </main>
      <div className="hidden lg:block"><ValueShowcase t={t} /></div>
    </div>
  );
}
