import { Link } from "@tanstack/react-router";
import coverAsset from "../assets/file_0000000086908211a64ccbcdb0f72060.png";
import type { Product } from "./BuyModal";

const EBOOK_POINTS = [
  "गावरान व सोनाली कोंबडीपालनाची शून्यापासून सुरुवात कशी करावी?",
  "१० अस्सल व सुधारित देशी जातींची अचूक ओळख व निवड",
  "कमी खर्चात शेड बांधणी, ब्रूडिंग व संपूर्ण लसीकरण वेळापत्रक",
  "अझोला व नैसर्गिक खाद्याद्वारे खाद्य खर्च ४०% कमी करण्याचे तंत्र",
  "अंडी उबवणी, पिल्ले निर्मिती व १००–५०० कोंबड्यांचे अचूक नफा-तोटा गणित",
  "थेट ग्राहक जोडणी, मार्केटिंग आणि शासकीय अनुदान/कर्ज माहिती",
];
const APP_POINTS = [
  "पक्षी, बॅच, मरतूक आणि रोजच्या अंड्यांची सोपी मराठी नोंद",
  "लसीकरण आणि खाद्याचे स्मार्ट रिमाइंडर्स (Alerts)",
  "१००% अचूक नफा-तोटा आणि FCR रिपोर्ट्स",
  "वार्षिक प्लॅन (₹799) सोबत ₹99 चे संपूर्ण ई-बुक मोफत!",
];

export const EBOOK: Product = { id: "ebook", name: "गावरान कुक्कुटपालन ई-बुक (मराठी PDF)", price: 99 };
export const APP_PRO_YEARLY: Product = { id: "app", name: "GavRan Farm Smart App PRO (१ वर्ष + मोफत ई-बुक)", price: 799 };
export const APP_PRO_MONTHLY: Product = { id: "app-monthly", name: "GavRan Farm Smart App PRO (मासिक प्लॅन)", price: 99 };

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-2 text-sm leading-relaxed">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-xs font-bold text-primary-foreground">✓</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Price({ old, now, suffix, prefix, pill }: { old: number; now: number; suffix?: string; prefix?: string; pill: string }) {
  return (
    <div className="mt-5 flex flex-wrap items-baseline gap-3">
      <span className="text-lg text-muted-foreground line-through">₹{old}</span>
      <span className="text-4xl font-extrabold text-foreground">{prefix && <span className="text-xl font-bold">{prefix} </span>}₹{now}{suffix && <span className="text-base font-semibold"> {suffix}</span>}</span>
      <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">{pill}</span>
    </div>
  );
}

export function StoreSection({ onBuy }: { onBuy: (p: Product) => void }) {
  return (
    <section id="store" className="bg-secondary/60 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center text-sm font-semibold tracking-widest text-accent">GAVRAN FARM STORE</p>
        <h2 className="mt-1 text-center text-3xl font-extrabold text-primary md:text-4xl">डिजिटल स्टोअर व फार्म अकॅडमी</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">शेतकऱ्यांसाठी शेतकऱ्यांनी बनवलेली — सोपी, मराठी, फायदेशीर साधने.</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <article className="bg-premium relative grid gap-6 rounded-3xl border border-border p-6 shadow-xl sm:grid-cols-[200px_minmax(0,1fr)] md:p-8">
            <div className="relative mx-auto w-44 sm:w-full">
              <span className="glow-gold absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground">🔥 सर्वोत्तम विक्री (Best Seller)</span>
              <img src={coverAsset} alt="Gavran Farm ई-बुक कव्हर — देशी कोंबड्यांचे संगोपन" width={1024} height={1536} loading="lazy" className="aspect-[2/3] w-full rounded-xl bg-card object-contain shadow-xl" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-extrabold leading-snug text-primary md:text-2xl">गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत </h3>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">प्रकाशक: GavRan Farm (gavranfarm.in)</p>
              <span className="mt-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">📘 १५ धड्यांची संपूर्ण मार्गदर्शिका (मराठी PDF)</span>
              <p className="mt-4 font-bold">या ई-बुकमध्ये काय शिकायला मिळेल?</p>
              <Checks items={EBOOK_POINTS} />
              <Price old={199} now={99} prefix="फक्त" pill="50% OFF" />
              <button type="button" onClick={() => onBuy(EBOOK)} className="mt-4 w-full rounded-xl bg-success px-6 py-3.5 text-lg font-bold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                आत्ताच ₹99 मध्ये खरेदी करा (Buy Now)
              </button>
              <Link to="/guide" className="mt-3 block text-center font-semibold text-primary underline-offset-4 hover:underline">धडा १ मोफत वाचा →</Link>
            </div>
          </article>

          <article className="flex flex-col rounded-3xl border-2 border-emerald/40 bg-card p-6 shadow-xl md:p-8">
            <span className="self-start rounded-full bg-emerald px-3 py-1 text-xs font-bold text-emerald-foreground">⭐ स्मार्ट फार्म ट्रॅकर PRO</span>
            <h3 className="mt-4 text-xl font-extrabold leading-snug text-primary md:text-2xl">GavRan Farm Smart App PRO <span className="block text-base font-semibold text-foreground">संपूर्ण फार्म व्यवस्थापन</span></h3>
            <Checks items={APP_POINTS} />
            <div className="mt-auto">
              <Price old={999} now={799} suffix="/ वर्ष" pill="मोफत ई-बुकसह" />
              <button type="button" onClick={() => onBuy(APP_PRO_YEARLY)} className="mt-4 w-full rounded-xl bg-emerald px-6 py-3.5 text-lg font-bold text-emerald-foreground shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                वार्षिक PRO घ्या (₹799 + मोफत ई-बुक)
              </button>
              <button type="button" onClick={() => onBuy(APP_PRO_MONTHLY)} className="mt-2.5 w-full rounded-xl border-2 border-emerald/60 bg-emerald/10 px-6 py-3 text-base font-bold text-emerald transition hover:bg-emerald/20">
                मासिक PRO प्लॅन (₹99 / महिना)
              </button>
              <Link to="/demo" className="mt-3 block rounded-xl border border-emerald px-6 py-3 text-center font-semibold text-emerald hover:bg-emerald/10">६-पायऱ्यांचा मोफत डेमो पहा →</Link>
            </div>
          </article>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">🔒 सुरक्षित UPI पेमेंट • 📲 WhatsApp वर त्वरित सपोर्ट</p>
      </div>
    </section>
  );
}
