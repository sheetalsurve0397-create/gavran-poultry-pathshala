import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Smart App PRO मोफत डेमो | GavRan Farm" },
      { name: "description", content: "GavRan Farm Smart App PRO चा ६ पायऱ्यांचा मोफत डेमो." },
      { property: "og:title", content: "Smart App PRO डेमो | GavRan Farm" },
      { property: "og:description", content: "६ सोप्या पायऱ्यांत फार्म व्यवस्थापन." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Demo,
});

const STEPS = [
  ["फार्म प्रोफाइल तयार करा", "फार्मचे नाव, ठिकाण आणि शेडची माहिती मराठीत भरा."],
  ["नवीन बॅच जोडा", "पिल्लांची जात, संख्या आणि आणल्याची तारीख नोंदवा."],
  ["रोजची नोंद", "मरतूक, खाद्य आणि अंड्यांची रोजची नोंद काही सेकंदांत."],
  ["लसीकरण रिमाइंडर", "बॅचच्या वयानुसार लसीकरणाची आठवण आपोआप मिळते."],
  ["खर्च व विक्री", "खाद्य, औषध खर्च आणि पक्षी/अंडी विक्रीची नोंद."],
  ["नफा-तोटा व FCR रिपोर्ट", "प्रत्येक बॅचचा नफा आणि FCR एका क्लिकवर पहा."],
];

function Demo() {
  return (
    <main className="min-h-screen bg-background font-marathi text-foreground">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Link to="/" className="text-sm text-primary underline">← मुख्य पान</Link>
        <span className="mt-6 inline-block rounded-full bg-emerald px-3 py-1 text-xs font-bold text-emerald-foreground">⭐ स्मार्ट फार्म ट्रॅकर PRO</span>
        <h1 className="mt-3 text-3xl font-extrabold text-primary">६-पायऱ्यांचा मोफत डेमो</h1>
        <ol className="mt-8 space-y-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald text-lg font-bold text-emerald-foreground">{i + 1}</span>
              <div className="min-w-0"><h2 className="font-bold">{t}</h2><p className="text-sm text-muted-foreground">{d}</p></div>
            </li>
          ))}
        </ol>
        <Link to="/" hash="store" className="mt-10 block rounded-xl bg-emerald px-6 py-3.5 text-center text-lg font-bold text-emerald-foreground">PRO सदस्यत्व घ्या (₹399) →</Link>
      </div>
    </main>
  );
}
