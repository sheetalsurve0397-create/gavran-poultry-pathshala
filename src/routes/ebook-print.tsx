import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "../assets/gavranfarm-logo.jpg.asset.json";
import coverAsset from "../assets/ebook-cover-vertical.jpg.asset.json";
import chapter1 from "../assets/chapter-1-introduction.png.asset.json";
import chapter2 from "../assets/chapter-2-breeds.png.asset.json";
import chapter3 from "../assets/chapter-3-shed.png.asset.json";
import chapter4 from "../assets/chapter-4-brooding.png.asset.json";
import chapter5 from "../assets/chapter-5-feeding.png.asset.json";
import shed from "../assets/farm-shed.jpg";
import chicks from "../assets/farm-chicks.jpg";
import eggs from "../assets/farm-eggs.jpg";
import { EXTRAS } from "../content/ebook-extras";
import { CONCLUSION, CONCLUSION_TITLE, INTRO, INTRO_SIGN, INTRO_TITLE, ROI500 } from "../content/ebook-additions";
import { BRAND, BREEDS, CHAPTERS, ROI, VACCINES, type Block } from "../content/ebook";

export const Route = createFileRoute("/ebook-print")({
  head: () => ({
    meta: [
      { title: "गावरान कुक्कुटपालन ई-बुक (PDF) | GavRan Farm" },
      { name: "description", content: "१५ धड्यांची संपूर्ण गावरान कुक्कुटपालन मार्गदर्शिका — प्रिंट/PDF आवृत्ती." },
      { property: "og:title", content: "गावरान कुक्कुटपालन ई-बुक | GavRan Farm" },
      { property: "og:description", content: "शून्यापासून विक्रीपर्यंत — १५ धडे, GavRan Farm." },
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EbookPrint,
});

const PHOTOS: Record<number, [string, string]> = {
  5: [shed, "मुक्त संचार"], 9: [eggs, "गावरान अंडी"], 13: [chicks, "नवीन पिल्ले"],
};

const CHAPTER_IMAGES = [
  [chapter1.url, "गावरान कोंबड्यांची ओळख आणि जाती"],
  [chapter2.url, "अंडी निवड आणि घरगुती इन्क्युबेटर"],
  [chapter3.url, "अंडी उबवणी आणि कँडलिंग"],
  [chapter4.url, "पिल्लांचे ब्रूडिंग आणि तापमान नियंत्रण"],
  [chapter5.url, "पिल्लांची विशेष काळजी आणि खाद्य"],
] as const;

const MR = ["०","१","२","३","४","५","६","७","८","९"];
const mr = (n: number) => String(n).split("").map((d) => MR[Number(d)] ?? d).join("");

const SUPPORT_EMAIL = "support@gavranfarm.in";
const FOOTER_TEXT = `GavRan Farm — गावरान कुक्कुटपालन मार्गदर्शन | अधिकृत वेबसाइट: ${BRAND.site}`;

function Footer() {
  return <div className="ebook-footer">{FOOTER_TEXT}</div>;
}

function Table({ kind }: { kind: "breeds" | "vaccine" | "roi" | "roi500" }) {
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
  const rows = kind === "roi500" ? ROI500 : ROI;
  return (
    <table className="ebook-table">
      <thead><tr><th>तपशील ({kind === "roi500" ? "५००" : "१००"} पिल्लांची बॅच)</th><th className="text-right">अंदाजे खर्च / उत्पन्न (₹)</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]} className={r[2] ? "font-bold" : ""}><td>{r[0]}</td><td className="text-right whitespace-nowrap">{r[1]}</td></tr>)}</tbody>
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
      <img src={logoAsset.url} alt="" aria-hidden="true" className="print-watermark" />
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
        <div className="text-sm tracking-widest">{BRAND.site}</div>
        <img src={coverAsset.url} alt="Gavran Farm ई-बुक कव्हर" width={1024} height={1536} className="cover-img" />
        <h1>{BRAND.title}</h1>
        <p className="text-xl">{BRAND.subtitle}</p>
        <p className="mt-4 text-lg font-semibold">प्रकाशक: GavRan Farm ({BRAND.site})</p>
        <p>{BRAND.address}</p>
        <p>वेबसाइट: {BRAND.site} | ईमेल: {SUPPORT_EMAIL}</p>
        <img src={logoAsset.url} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>

      <section className="ebook-page has-watermark">
        <h2>{INTRO_TITLE}</h2>
        {INTRO.map((t) => <p key={t}>{t}</p>)}
        <p className="mt-6 text-right font-semibold">{INTRO_SIGN}</p>
        <img src={logoAsset.url} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>

      <section className="ebook-page has-watermark">
        <h2>अनुक्रमणिका</h2>
        <ol className="toc">{CHAPTERS.map((c, i) => <li key={c.title}><a href={`#dhada-${i + 1}`} className="hover:text-primary hover:underline">धडा {mr(i + 1)}: {c.title}</a></li>)}</ol>
        <img src={logoAsset.url} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>

      {CHAPTERS.map((c, i) => (
        <section key={c.title} id={`dhada-${i + 1}`} className="ebook-page has-watermark scroll-mt-28">
          <div className="ebook-chapter-heading">
            <div className="chapter-no">धडा {mr(i + 1)}</div>
            <h2>{c.title}</h2>
            {CHAPTER_IMAGES[i] && (
              <img src={CHAPTER_IMAGES[i][0]} alt={CHAPTER_IMAGES[i][1]} width={1365} height={768} className="ebook-chapter-image my-3 h-52 w-full rounded-xl border border-chapter-image-border/40 object-cover shadow-sm" />
            )}
          </div>
          {PHOTOS[i] && <img src={PHOTOS[i][0]} alt={PHOTOS[i][1]} width={1280} height={640} loading="lazy" className="ebook-photo" />}
          {c.blocks.map(renderBlock)}
          {EXTRAS[i] && (
            <>
              <div className="ebook-tip"><strong>💡 खास शेतकरी टीप:</strong> {EXTRAS[i].tip}</div>
              <div className="ebook-check"><strong>✅ मुख्य सारांश</strong><ul>{EXTRAS[i].checklist.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </>
          )}
          <img src={logoAsset.url} alt="" aria-hidden="true" className="page-watermark" />
          <Footer />
        </section>
      ))}

      <section className="ebook-page has-watermark">
        <h2>{CONCLUSION_TITLE}</h2>
        {CONCLUSION.map((t) => <p key={t}>{t}</p>)}
        <div className="mt-8 border-t pt-4 text-center">
          <p className="font-semibold">© २०२६ GavRan Farm ({BRAND.site})</p>
          <p>पत्ता: {BRAND.address}</p>
          <p>अधिकृत वेबसाइट: {BRAND.site} | ईमेल: {SUPPORT_EMAIL}</p>
        </div>
        <img src={logoAsset.url} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>
    </div>
  );
}
