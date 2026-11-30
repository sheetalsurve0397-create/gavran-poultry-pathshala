import { createFileRoute, Link } from "@tanstack/react-router";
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
  return (
    <main className="min-h-screen bg-background font-marathi text-foreground">
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Link to="/" className="text-sm text-primary underline">← मुख्य पान</Link>
        <p className="mt-6 text-sm font-semibold text-accent">मोफत नमुना</p>
        <h1 className="text-3xl font-extrabold text-primary">{BRAND.title}</h1>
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
    </main>
  );
}
