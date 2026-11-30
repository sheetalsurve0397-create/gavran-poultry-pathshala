import { createFileRoute, Link } from "@tanstack/react-router";
import cover from "../assets/ebook-cover.jpg";
import logo from "../assets/gavranfarm-logo.jpg.asset.json";
import { BRAND, BREEDS, CHAPTERS, ROI, VACCINES, type Block } from "../content/ebook";

export const Route = createFileRoute("/ebook-print")({
  head: () => ({
    meta: [
      { title: "गावरान कुक्कुटपालन ई-बुक (PDF) | GavRan Farm" },
      { name: "description", content: "१५ धड्यांची संपूर्ण गावरान कुक्कुटपालन मार्गदर्शिका — प्रिंट/PDF आवृत्ती." },
      { property: "og:title", content: "गावरान कुक्कुटपालन ई-बुक | GavRan Farm" },
      { property: "og:description", content: "शून्यापासून विक्रीपर्यंत — १५ धडे, शितल सुर्वे." },
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EbookPrint,
});

const MR = ["०","१","२","३","४","५","६","७","८","९"];
const mr = (n: number) => String(n).split("").map((d) => MR[Number(d)] ?? d).join("");

function Footer() {
  return (
    <div className="ebook-footer">
      © 2026 GavRan Farm • {BRAND.author} | {BRAND.site} | WhatsApp: {BRAND.whatsapp}
    </div>
  );
}

function Table({ kind }: { kind: "breeds" | "vaccine" | "roi" }) {
  if (kind === "breeds")
    return (
      <table className="ebook-table">
        <thead><tr><th>#</th><th>जात</th><th>वैशिष्ट्ये</th></tr></thead>
        <tbody>{BREEDS.map((r, i) => <tr key={r[0]}><td>{mr(i + 1)}</td><td className="font-semibold">{r[0]}</td><td>{r[1]}</td></tr>)}</tbody>
      </table>
    );
  if (kind === "vaccine")
    return (
      <table className="ebook-table">
        <thead><tr><th>पिल्लाचे वय (दिवस)</th><th>लसीचे नाव (Vaccine)</th><th>देण्याची पद्धत</th></tr></thead>
        <tbody>{VACCINES.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    );
  return (
    <table className="ebook-table">
      <thead><tr><th>तपशील (१०० पिल्लांची बॅच)</th><th className="text-right">अंदाजे खर्च / उत्पन्न (₹)</th></tr></thead>
      <tbody>{ROI.map((r) => <tr key={r[0]} className={r[2] ? "font-bold" : ""}><td>{r[0]}</td><td className="text-right whitespace-nowrap">{r[1]}</td></tr>)}</tbody>
    </table>
  );
}

function renderBlock(b: Block, i: number) {
  if ("p" in b) return <p key={i}>{b.p}</p>;
  if ("h" in b) return <h3 key={i}>{b.h}</h3>;
  if ("note" in b) return <p key={i} className="italic text-muted-foreground">({b.note})</p>;
  if ("ul" in b) return <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  return <Table key={i} kind={b.table} />;
}

function EbookPrint() {
  return (
    <div className="ebook bg-muted min-h-screen font-marathi">
      <div className="print-footer">© 2026 GavRan Farm • {BRAND.author} | {BRAND.site} | WhatsApp: {BRAND.whatsapp}</div>
      <div className="no-print sticky top-0 z-10 bg-primary text-primary-foreground shadow-md">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="text-sm underline">← मुख्य पान</Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-md bg-accent px-5 py-2.5 font-bold text-accent-foreground shadow hover:opacity-90"
          >
            📥 संपूर्ण १५ धड्यांची PDF सेव्ह करा (Download PDF)
          </button>
          <span className="w-full text-xs opacity-80">प्रिंट विंडोमध्ये "Save as PDF" निवडा, पेपर A4, आणि "Background graphics" चालू ठेवा.</span>
        </div>
      </div>

      <section className="ebook-page ebook-cover">
        <img src={logo.url} alt="GavRan Farm" width={110} height={110} className="rounded-full" />
        <div className="text-sm tracking-widest">{BRAND.site}</div>
        <img src={cover} alt="गावरान कोंबड्या — ई-बुक कव्हर" width={768} height={1024} className="cover-img" />
        <h1>{BRAND.title}</h1>
        <p className="text-xl">{BRAND.subtitle}</p>
        <p className="mt-4 text-lg font-semibold">लेखक / मार्गदर्शक: {BRAND.author} ({BRAND.authorEn}) — GavRan Farm</p>
        <p>{BRAND.address}</p>
        <p>WhatsApp: {BRAND.whatsapp}</p>
        <Footer />
      </section>

      <section className="ebook-page">
        <h2>अनुक्रमणिका</h2>
        <ol className="toc">{CHAPTERS.map((c, i) => <li key={c.title}><a href={`#dhada-${i + 1}`} className="hover:text-primary hover:underline">धडा {mr(i + 1)}: {c.title}</a></li>)}</ol>
        <Footer />
      </section>

      {CHAPTERS.map((c, i) => (
        <section key={c.title} id={`dhada-${i + 1}`} className="ebook-page scroll-mt-28">
          <div className="chapter-no">धडा {mr(i + 1)}</div>
          <h2>{c.title}</h2>
          {c.blocks.map(renderBlock)}
          {i === CHAPTERS.length - 1 && (
            <div className="mt-8 border-t pt-4 text-center">
              <p className="font-semibold">© २०२६ GavRan Farm • {BRAND.author} ({BRAND.authorEn})</p>
              <p>पत्ता: {BRAND.address}</p>
              <p>संपर्क / WhatsApp: {BRAND.whatsapp} | वेबसाइट: {BRAND.site}</p>
            </div>
          )}
          <Footer />
        </section>
      ))}
    </div>
  );
}
