import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import cover from "../assets/ebook-cover.jpg";
import logo from "../assets/gavranfarm-logo.jpg.asset.json";
import { BRAND, CHAPTERS } from "../content/ebook";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "गावरान कुक्कुटपालन ई-बुक ₹75 | GavRan Farm" },
      { name: "description", content: "शून्यापासून विक्रीपर्यंत — १५ धड्यांची मराठी मार्गदर्शिका, फक्त ₹75." },
      { property: "og:title", content: "गावरान कुक्कुटपालन ई-बुक | GavRan Farm" },
      { property: "og:description", content: "१५ धडे, लसीकरण तक्ता, १०० पिल्लांचा नफा हिशोब — फक्त ₹75." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const wa = (text: string) => `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(text)}`;

function Index() {
  const [open, setOpen] = useState(false);
  const [paid, setPaid] = useState(false);
  const [name, setName] = useState("");

  return (
    <main className="min-h-screen bg-background font-marathi text-foreground">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <img src={logo.url} alt="GavRan Farm" width={72} height={72} className="h-18 w-18 rounded-full" />
        <span className="text-sm text-muted-foreground">{BRAND.site}</span>
      </header>
      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-8 md:grid-cols-2 md:items-center">
        <img src={cover} alt="गावरान कोंबड्या — ई-बुक कव्हर" width={768} height={1024} fetchPriority="high" className="w-full max-w-sm justify-self-center rounded-xl border-4 border-accent shadow-xl" />
        <div>
          <h1 className="text-3xl font-extrabold leading-snug text-primary md:text-4xl">{BRAND.title}</h1>
          <p className="mt-2 text-lg">{BRAND.subtitle}</p>
          <p className="mt-3 text-muted-foreground">लेखक / मार्गदर्शक: {BRAND.author} ({BRAND.authorEn})</p>
          <ul className="mt-5 space-y-1">
            <li>✅ १० अस्सल गावरान व देशी जाती (सोनाली, सातपुडा, कावेरी, कडकनाथ…)</li>
            <li>✅ संपूर्ण लसीकरण वेळापत्रक</li>
            <li>✅ १०० पिल्लांचा खर्च व नफा तक्ता</li>
            <li>✅ ऋतुमानानुसार व्यवस्थापन, हर्बल उपचार, उबवणी व शासकीय योजना</li>
          </ul>
          <button type="button" onClick={() => setOpen(true)} className="mt-6 rounded-lg bg-accent px-8 py-3 text-lg font-bold text-accent-foreground shadow-lg hover:opacity-90">
            आत्ताच खरेदी करा — ₹{BRAND.price}
          </button>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-4 text-2xl font-bold text-primary">१५ धडे</h2>
        <ol className="grid gap-2 sm:grid-cols-2">
          {CHAPTERS.map((c, i) => <li key={c.title}><Link to="/ebook-print" hash={`dhada-${i + 1}`} className="block rounded-md bg-card p-3 shadow-sm hover:bg-secondary hover:text-primary">{i + 1}. {c.title} →</Link></li>)}
        </ol>
      </section>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © 2026 GavRan Farm • {BRAND.author} | {BRAND.site} | WhatsApp: {BRAND.whatsapp}
      </footer>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="ई-बुक खरेदी" className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-primary">ई-बुक खरेदी — ₹{BRAND.price}</h2>
            {!paid ? (
              <>
                <p className="mt-3 text-sm">१. खालील बटणाने WhatsApp वर ₹{BRAND.price} पेमेंटचे तपशील मागवा व पेमेंट करा.</p>
                <a href={wa(`नमस्कार, मला गावरान कुक्कुटपालन ई-बुक (₹${BRAND.price}) खरेदी करायचे आहे.`)} target="_blank" rel="noreferrer" className="mt-3 block rounded-md bg-primary px-4 py-2 text-center font-semibold text-primary-foreground">
                  WhatsApp वर पेमेंट तपशील
                </a>
                <label className="mt-4 block text-sm">तुमचे नाव
                  <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2" />
                </label>
                <p className="mt-4 text-sm">२. पेमेंट झाल्यावर पुष्टी करा:</p>
                <button type="button" onClick={() => setPaid(true)} className="mt-2 w-full rounded-md bg-accent px-4 py-2 font-bold text-accent-foreground">
                  मी ₹{BRAND.price} पेमेंट केले आहे ✅
                </button>
              </>
            ) : (
              <>
                <p className="mt-3">धन्यवाद{name ? `, ${name}` : ""}! तुमचे ई-बुक तयार आहे:</p>
                <Link to="/ebook-print" className="mt-4 block rounded-md bg-primary px-4 py-2 text-center font-semibold text-primary-foreground">
                  📖 ई-बुक उघडा / PDF सेव्ह करा
                </Link>
                <a href={wa(`नमस्कार, मी गावरान कुक्कुटपालन ई-बुकसाठी ₹${BRAND.price} पेमेंट केले आहे${name ? ` (नाव: ${name})` : ""}. कृपया PDF WhatsApp वर पाठवा.`)} target="_blank" rel="noreferrer" className="mt-3 block rounded-md border border-primary px-4 py-2 text-center font-semibold text-primary">
                  WhatsApp वर PDF मागवा
                </a>
              </>
            )}
            <button type="button" onClick={() => setOpen(false)} className="mt-4 w-full text-sm text-muted-foreground underline">बंद करा</button>
          </div>
        </div>
      )}
    </main>
  );
}
