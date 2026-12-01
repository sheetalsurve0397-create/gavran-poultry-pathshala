import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import coverAsset from "../assets/ebook-cover-vertical.jpg.asset.json";
import logo from "../assets/gavranfarm-logo.jpg.asset.json";
import { BRAND, CHAPTERS } from "../content/ebook";
import { BuyModal, type Product } from "../components/BuyModal";
import { EBOOK, StoreSection } from "../components/StoreSection";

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

function Index() {
  const [product, setProduct] = useState<Product | null>(null);

  return (
    <main className="min-h-screen bg-background font-marathi text-foreground">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <img src={logo.url} alt="GavRan Farm" width={72} height={72} className="h-18 w-18 rounded-full" />
        <span className="text-sm text-muted-foreground">{BRAND.site}</span>
      </header>
      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-8 md:grid-cols-2 md:items-center">
        <img src={coverAsset.url} alt="Gavran Farm ई-बुक कव्हर" width={1024} height={1536} fetchPriority="high" className="aspect-[2/3] w-full max-w-sm justify-self-center rounded-xl object-contain shadow-xl" />
        <div>
          <h1 className="text-3xl font-extrabold leading-snug text-primary md:text-4xl">{BRAND.title}</h1>
          <p className="mt-2 text-lg">{BRAND.subtitle}</p>
          <p className="mt-3 text-muted-foreground">प्रकाशक: GavRan Farm ({BRAND.site})</p>
          <ul className="mt-5 space-y-1">
            <li>✅ १० अस्सल गावरान व देशी जाती (सोनाली, सातपुडा, कावेरी, कडकनाथ…)</li>
            <li>✅ संपूर्ण लसीकरण वेळापत्रक</li>
            <li>✅ १०० पिल्लांचा खर्च व नफा तक्ता</li>
            <li>✅ ऋतुमानानुसार व्यवस्थापन, हर्बल उपचार, उबवणी व शासकीय योजना</li>
          </ul>
          <button type="button" onClick={() => setProduct(EBOOK)} className="mt-6 rounded-lg bg-accent px-8 py-3 text-lg font-bold text-accent-foreground shadow-lg hover:opacity-90">
            आत्ताच खरेदी करा — ₹{BRAND.price}
          </button>
        </div>
      </section>
      <StoreSection onBuy={setProduct} />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-4 text-2xl font-bold text-primary">१५ धडे</h2>
        <ol className="grid gap-2 sm:grid-cols-2">
          {CHAPTERS.map((c, i) => <li key={c.title}><Link to="/ebook-print" hash={`dhada-${i + 1}`} className="block rounded-md bg-card p-3 shadow-sm hover:bg-secondary hover:text-primary">{i + 1}. {c.title} →</Link></li>)}
        </ol>
      </section>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © 2026 GavRan Farm • {BRAND.author} | {BRAND.site} | WhatsApp: {BRAND.whatsapp}
      </footer>

      {product && <BuyModal product={product} onClose={() => setProduct(null)} />}
    </main>
  );
}
