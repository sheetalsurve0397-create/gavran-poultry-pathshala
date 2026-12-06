import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "../assets/gavranfarm-logo.jpg.asset.json";
import coverAsset from "../assets/ebook-cover-vertical.jpg.asset.json";
import shed from "../assets/farm-shed.jpg";
import chicks from "../assets/farm-chicks.jpg";
import eggs from "../assets/farm-eggs.jpg";
import feeding from "../assets/farm-feeding.jpg";
import { EXTRAS } from "../content/ebook-extras";
import { CONCLUSION, CONCLUSION_TITLE, INTRO, INTRO_SIGN, INTRO_TITLE, ROI500 } from "../content/ebook-additions";
import { FAQ_TITLE, FAQS } from "../content/ebook-expansion";
import { BRAND, BREEDS, CHAPTERS, ROI, VACCINES, type Block } from "../content/ebook";
import { useState } from "react";
import { BuyModal, type Product } from "../components/BuyModal";
import { EBOOK, APP_PRO_YEARLY } from "../components/StoreSection";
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
  0: [shed, "गावरान कोंबड्यांचा फार्म"], 2: [shed, "कमी खर्चातील शेड"], 3: [chicks, "ब्रूडरखाली पिल्ले"],
  4: [feeding, "कोंबड्यांना अझोला खाद्य"], 5: [shed, "मुक्त संचार"], 9: [eggs, "गावरान अंडी"], 13: [chicks, "नवीन पिल्ले"],
};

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

function CustomTable({ table }: { table: Extract<Block, { customTable: unknown }>["customTable"] }) {
  return (
    <div className="ebook-table-wrap">
      <table className="ebook-table">
        <thead><tr>{table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={`${rowIndex}-${row[0]}`} className={table.boldLastRow && rowIndex === table.rows.length - 1 ? "font-bold" : ""}>
              {row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ShedDiagram() {
  return (
    <svg className="shed-diagram" viewBox="0 0 1000 700" role="img" aria-labelledby="shed-title shed-desc">
      <title id="shed-title">१०० ते २०० कोंबड्यांसाठी आदर्श शेड व मुक्त संचार क्षेत्राचा नकाशा</title>
      <desc id="shed-desc">पूर्व-पश्चिम दिशेतील रात्रीचा शेड, ड्रिंकर्स, फिडर्स, घरटी, दोन फिरती चरण क्षेत्रे, सावलीची झाडे आणि धूळ स्नान कोपरा.</desc>
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
        </marker>
        <pattern id="fence" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 0L18 18M18 0L0 18" stroke="var(--muted-foreground)" strokeWidth="1" opacity="0.45" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1000" height="700" rx="18" fill="var(--card)" />
      <text x="500" y="42" textAnchor="middle" fontSize="25" fontWeight="700" fill="var(--primary)">१०० ते २०० कोंबड्यांसाठी आदर्श नकाशा</text>
      <g stroke="var(--primary)" strokeWidth="3" markerStart="url(#arrow)" markerEnd="url(#arrow)">
        <line x1="185" y1="90" x2="815" y2="90" />
      </g>
      <text x="145" y="98" textAnchor="end" fontSize="22" fontWeight="700" fill="var(--primary)">पश्चिम</text>
      <text x="855" y="98" fontSize="22" fontWeight="700" fill="var(--primary)">पूर्व</text>
      <text x="500" y="122" textAnchor="middle" fontSize="17" fill="var(--muted-foreground)">शेडची लांबी पूर्व–पश्चिम दिशेने</text>

      <rect x="100" y="155" width="800" height="180" rx="8" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="4" />
      <path d="M80 165L500 125L920 165" fill="none" stroke="var(--gold)" strokeWidth="14" strokeLinecap="round" />
      <text x="500" y="178" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--primary)">छप्पर असलेला रात्रीचा शेड — २०० ते ४०० चौ. फूट</text>
      <text x="500" y="202" textAnchor="middle" fontSize="15" fill="var(--muted-foreground)">३ ते ४ इंच कोरडे तूस • वरच्या बाजूने हवा खेळती</text>

      <g>
        <rect x="125" y="225" width="190" height="82" rx="8" fill="var(--card)" stroke="var(--gold)" strokeWidth="2" />
        <text x="220" y="250" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--foreground)">घरटी / खुराडे</text>
        <text x="220" y="277" textAnchor="middle" fontSize="15" fill="var(--muted-foreground)">अंधारी एका बाजूला</text>
        <text x="220" y="298" textAnchor="middle" fontSize="14" fill="var(--muted-foreground)">मऊ गवत व कडा</text>
      </g>
      <g>
        <circle cx="450" cy="258" r="35" fill="var(--card)" stroke="var(--primary)" strokeWidth="3" />
        <path d="M425 258H475" stroke="var(--primary)" strokeWidth="4" />
        <text x="450" y="316" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--foreground)">पाणी / ड्रिंकर्स</text>
      </g>
      <g>
        <path d="M605 226L645 226L636 275H614Z" fill="var(--card)" stroke="var(--accent)" strokeWidth="3" />
        <ellipse cx="625" cy="280" rx="42" ry="12" fill="var(--card)" stroke="var(--accent)" strokeWidth="3" />
        <text x="625" y="316" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--foreground)">खाद्य / फिडर्स</text>
      </g>
      <rect x="785" y="325" width="90" height="25" fill="var(--card)" stroke="var(--primary)" strokeWidth="3" />
      <text x="830" y="375" textAnchor="middle" fontSize="16" fill="var(--primary)">पक्षींसाठी दार</text>

      <rect x="100" y="350" width="800" height="260" fill="url(#fence)" stroke="var(--primary)" strokeWidth="4" />
      <line x1="500" y1="350" x2="500" y2="610" stroke="var(--primary)" strokeWidth="3" strokeDasharray="10 8" />
      <rect x="125" y="375" width="350" height="46" rx="8" fill="var(--card)" opacity="0.94" />
      <text x="300" y="405" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--primary)">चरण क्षेत्र A — पहिले १५ दिवस</text>
      <rect x="525" y="375" width="350" height="46" rx="8" fill="var(--card)" opacity="0.94" />
      <text x="700" y="405" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--primary)">चरण क्षेत्र B — पुढील १५ दिवस</text>
      <text x="300" y="448" textAnchor="middle" fontSize="15" fill="var(--foreground)">मेथी घास / बरसीम • ६ फूट जाळी</text>
      <text x="700" y="448" textAnchor="middle" fontSize="15" fill="var(--foreground)">विश्रांती व नवीन पेरणी • वरची जाळी</text>

      <g stroke="var(--primary)" strokeWidth="5" fill="var(--secondary)">
        <path d="M190 555V490" fill="none" /><circle cx="190" cy="482" r="45" />
        <path d="M405 555V495" fill="none" /><circle cx="405" cy="486" r="42" />
        <path d="M610 555V490" fill="none" /><circle cx="610" cy="482" r="45" />
        <path d="M820 555V495" fill="none" /><circle cx="820" cy="486" r="42" />
      </g>
      <text x="190" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">शेवगा</text>
      <text x="405" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">तुती</text>
      <text x="610" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">हादगा</text>
      <text x="820" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">कडुलिंब</text>

      <rect x="675" y="520" width="105" height="64" rx="12" fill="var(--secondary)" stroke="var(--gold)" strokeWidth="3" />
      <text x="727" y="545" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--foreground)">धूळ स्नान</text>
      <text x="727" y="566" textAnchor="middle" fontSize="12" fill="var(--foreground)">वाळू + राख</text>
      <text x="500" y="650" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--primary)">दोन्ही क्षेत्रे दर १५ दिवसांनी बदला • सुरक्षित कुंपण • मोकळी हवा व सावली</text>
      <text x="500" y="678" textAnchor="middle" fontSize="14" fill="var(--muted-foreground)">नकाशा प्रमाणात नाही; पक्षीसंख्या व जागेनुसार मापे बदलावीत.</text>
    </svg>
  );
}

function renderBlock(b: Block, i: number) {
  if ("p" in b) return <p key={i}>{b.p}</p>;
  if ("h" in b) return <h3 key={i}>{b.h}</h3>;
  if ("note" in b) return <p key={i} className="italic text-muted-foreground">({b.note})</p>;
  if ("ul" in b) return <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  if ("customTable" in b) return <CustomTable key={i} table={b.customTable} />;
  if ("diagram" in b) return <ShedDiagram key={i} />;
  return <Table key={i} kind={b.table} />;
}

function EbookPrint() {
  const [buyProduct, setBuyProduct] = useState<Product | null>(null);

  return (
    <div className="ebook bg-muted min-h-screen font-marathi">
      <img src={logoAsset.url} alt="" aria-hidden="true" className="print-watermark" />
      <div className="no-print sticky top-0 z-10 bg-primary text-primary-foreground shadow-md">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="text-sm underline">← मुख्य पान</Link>
          <button
            type="button"
            onClick={() => setBuyProduct(EBOOK)}
            className="rounded-md bg-accent px-5 py-2.5 font-bold text-accent-foreground shadow hover:opacity-90"
          >
            🔒 संपूर्ण १५ धड्यांची PDF खरेदी करा (₹99)
          </button>
          <span className="w-full text-xs opacity-80">सध्या धडा १ मोफत उपलब्ध आहे. संपूर्ण १५ धडे व प्रिंट/PDF साठी ई-बुक खरेदी करा.</span>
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
        <ol className="toc">
          {CHAPTERS.map((c, i) => (
            <li key={c.title}>
              <a href={`#dhada-${i + 1}`} className="hover:text-primary hover:underline">
                धडा {mr(i + 1)}: {c.title} {i === 0 ? "(मोफत)" : "🔒"}
              </a>
            </li>
          ))}
        </ol>
        <img src={logoAsset.url} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>

      {CHAPTERS.slice(0, 1).map((c, i) => (
        <section key={c.title} id={`dhada-${i + 1}`} className="ebook-page has-watermark scroll-mt-28">
          <div className="chapter-no">धडा {mr(i + 1)} (मोफत नमुना)</div>
          <h2>{c.title}</h2>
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

      <section id="dhada-2" className="ebook-page no-print border-2 border-dashed border-primary/40 bg-card text-center">
        <div className="mx-auto max-w-xl py-8">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-3xl">🔒</div>
          <h2 className="text-2xl font-extrabold text-primary">धडा २ ते १५ आणि संपूर्ण PDF लॉक आहे</h2>
          <p className="mt-3 text-base text-muted-foreground">
            पुढील सर्व १४ धडे (देशी जाती, कमी खर्चात शेड, ब्रूडिंग, लसीकरण वेळापत्रक, १००–५०० कोंबड्यांचे नफा गणित, अझोला व हर्बल उपचार) वाचण्यासाठी आणि PDF डाउनलोड करण्यासाठी ई-बुक खरेदी करा.
          </p>

          <div className="mt-6 rounded-2xl bg-secondary/70 p-5 text-left">
            <p className="mb-2 font-bold text-primary">लॉक केलेले धडे:</p>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              {CHAPTERS.slice(1).map((c, idx) => (
                <li key={c.title} id={`dhada-${idx + 2}`}>
                  🔒 धडा {mr(idx + 2)}: {c.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setBuyProduct(EBOOK)}
              className="rounded-xl bg-success px-6 py-3.5 text-lg font-bold text-primary-foreground shadow-lg hover:opacity-90"
            >
              📘 ई-बुक खरेदी करा (फक्त ₹99)
            </button>
            <button
              type="button"
              onClick={() => setBuyProduct(APP_PRO_YEARLY)}
              className="rounded-xl bg-emerald px-6 py-3.5 text-base font-bold text-emerald-foreground shadow-lg hover:opacity-90"
            >
              ⭐ वार्षिक PRO घ्या (₹799 + ई-बुक मोफत)
            </button>
          </div>
        </div>
      </section>

      {buyProduct && <BuyModal product={buyProduct} onClose={() => setBuyProduct(null)} />}
    </div>
  );
}
