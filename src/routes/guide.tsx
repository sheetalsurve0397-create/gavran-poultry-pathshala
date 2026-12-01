import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import coverAsset from "../assets/ebook-cover-vertical.jpg.asset.json";
import { BuyModal } from "../components/BuyModal";
import { EBOOK } from "../components/StoreSection";
import { BRAND, CHAPTERS, type Block } from "../content/ebook";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "धडा १ व २ मोफत वाचा | GavRan Farm ई-बुक" },
      { name: "description", content: "गावरान कुक्कुटपालन ई-बुकचे पहिले दोन धडे मोफत वाचा." },
      { property: "og:title", content: "धडा १ व २ मोफत | GavRan Farm" },
      { property: "og:description", content: "शून्यापासून विक्रीपर्यंत — पहिले दोन धडे मोफत." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guide,
});

function renderBlock(b: Block, i: number) {
  if ("p" in b) return <p key={i} className="my-3 leading-relaxed">{b.p}</p>;
  if ("h" in b) return <h3 key={i} className="mt-6 text-lg font-bold text-primary">{b.h}</h3>;
  if ("note" in b) return <p key={i} className="italic text-muted-foreground">({b.note})</p>;
  if ("ul" in b) return <ul key={i} className="my-3 list-disc space-y-1 pl-6">{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  return null;
}

function Guide() {
  const [open, setOpen] = useState(false);
  return (
    <main className="min-h-screen bg-background font-marathi text-foreground">
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Link to="/" className="text-sm text-primary underline">← मुख्य पान</Link>
        <p className="mt-6 text-sm font-semibold text-accent">मोफत नमुना</p>
        <div className="mt-2 grid gap-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center">
          <img src={coverAsset.url} alt="Gavran Farm ई-बुक कव्हर" width={1024} height={1536} fetchPriority="high" className="mx-auto aspect-[2/3] w-52 rounded-xl object-contain shadow-xl sm:w-full" />
          <div className="min-w-0">
            <h1 className="text-3xl font-extrabold text-primary">{BRAND.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">प्रकाशक: GavRan Farm ({BRAND.site})</p>
            <span className="mt-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">📘 १५ धड्यांची संपूर्ण मार्गदर्शिका</span>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span className="text-muted-foreground line-through">₹199</span>
              <span className="text-3xl font-extrabold">फक्त ₹75</span>
              <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">62% OFF</span>
            </div>
            <button type="button" onClick={() => setOpen(true)} className="mt-4 w-full rounded-xl bg-success px-6 py-3 text-lg font-bold text-primary-foreground shadow-lg hover:opacity-90">आत्ताच ₹75 मध्ये खरेदी करा (Buy Now)</button>
          </div>
        </div>
        {CHAPTERS.slice(0, 2).map((c, i) => (
          <section key={c.title} className="mt-10">
            <p className="font-bold text-accent">धडा {i === 0 ? "१" : "२"}</p>
            <h2 className="text-2xl font-extrabold text-primary">{c.title}</h2>
            {c.blocks.map(renderBlock)}
          </section>
        ))}
        <div className="mt-12 rounded-2xl bg-secondary p-6 text-center">
          <p className="text-lg font-bold">उर्वरित १३ धडे, तक्ते व नफा गणित वाचायचे आहे?</p>
          <Link to="/" hash="store" className="mt-4 inline-block rounded-xl bg-accent px-6 py-3 font-bold text-accent-foreground">संपूर्ण ई-बुक फक्त ₹75 →</Link>
        </div>
      </article>
      {open && <BuyModal product={EBOOK} onClose={() => setOpen(false)} />}
    </main>
  );
}
