import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BRAND } from "../content/ebook";

export type Product = { id: "ebook" | "app"; name: string; price: number };

const wa = (text: string) => `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(text)}`;

export function BuyModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [paid, setPaid] = useState(false);
  const [name, setName] = useState("");
  const upi = `upi://pay?pa=${BRAND.upiId}&pn=${encodeURIComponent(BRAND.authorEn)}&am=${product.price}&cu=INR&tn=${encodeURIComponent(product.name)}`;
  const receipt = wa(`नमस्कार शितल सुर्वे (Shital Surve) जी,\nमी "${product.name}" साठी ₹${product.price} UPI पेमेंट केले आहे${name ? ` (नाव: ${name})` : ""}. पावती (screenshot) सोबत पाठवत आहे. कृपया पुढील ॲक्सेस द्या.`);

  return (
    <div role="dialog" aria-modal="true" aria-label="UPI पेमेंट" className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">सुरक्षित UPI पेमेंट</p>
        <h2 className="mt-1 text-xl font-bold text-primary">{product.name}</h2>
        <p className="mt-1 text-3xl font-extrabold">₹{product.price}</p>
        {!paid ? (
          <>
            <div className="mt-4 rounded-xl border border-dashed border-primary/40 bg-secondary p-4 text-sm">
              {BRAND.upiId && <p>UPI ID: <span className="font-bold select-all">{BRAND.upiId}</span></p>}
              <p>मोबाईल: <span className="font-bold">9185266472</span></p>
              <p>नाव: {BRAND.author} ({BRAND.authorEn})</p>
            </div>
            {BRAND.upiId ? <a href={upi} className="mt-3 block rounded-lg bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">
              UPI ॲपने ₹{product.price} भरा (GPay / PhonePe / Paytm)
            </a> : <a href={wa(`नमस्कार शितल सुर्वे जी, मला "${product.name}" (₹${product.price}) खरेदी करायचे आहे. कृपया UPI पेमेंट तपशील पाठवा.`)} target="_blank" rel="noreferrer" className="mt-3 block rounded-lg bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">WhatsApp वर UPI पेमेंट तपशील मागवा</a>}
            <label className="mt-4 block text-sm">तुमचे नाव
              <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2" />
            </label>
            <a href={receipt} target="_blank" rel="noreferrer" onClick={() => setPaid(true)} className="mt-4 block rounded-lg bg-success px-4 py-3 text-center font-bold text-primary-foreground">
              पेमेंट पूर्ण झाले • WhatsApp वर पावती पाठवा
            </a>
          </>
        ) : (
          <>
            <p className="mt-3">धन्यवाद{name ? `, ${name}` : ""}! पावती मिळाल्यावर शितल सुर्वे तुम्हाला WhatsApp वर संपर्क करतील.</p>
            {product.id === "ebook" && (
              <Link to="/ebook-print" className="mt-4 block rounded-lg bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">📖 ई-बुक उघडा / PDF सेव्ह करा</Link>
            )}
            <a href={receipt} target="_blank" rel="noreferrer" className="mt-3 block rounded-lg border border-primary px-4 py-2 text-center font-semibold text-primary">पावती पुन्हा पाठवा</a>
          </>
        )}
        <button type="button" onClick={onClose} className="mt-4 w-full text-sm text-muted-foreground underline">बंद करा</button>
      </div>
    </div>
  );
}
