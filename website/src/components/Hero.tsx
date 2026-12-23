import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Search, ShieldCheck } from "lucide-react";

const items = [
  { query: "Sunset at the beach", src: "/images/beach-sunset.svg" },
  { query: "Birthday cake with candles", src: "/images/birthday-cake.svg" },
  { query: "Dog playing in the snow", src: "/images/dog-snow.svg" },
  { query: "Trip to the mountains", src: "/images/mountains.svg" },
];

function Tile({ src, className }: { src: string; className: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 ${className}`}>
      {!failed && (
        <img src={src} alt="" width={600} height={400} loading="lazy" decoding="async" onError={() => setFailed(true)} className="size-full object-cover" />
      )}
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const q = items[i].query;
  const done = Boolean(reduced) || n >= q.length;

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => {
      if (n < q.length) setN(n + 1);
      else { setI((i + 1) % items.length); setN(0); }
    }, n < q.length ? 70 : 2000);
    return () => clearTimeout(t);
  }, [n, q, i, reduced]);

  const others = items.filter((_, k) => k !== i);

  return (
    <div className="hero-glow">
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
            <ShieldCheck size={15} className="text-mint" aria-hidden /> Free Android app
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">Your Photos. Your Memories. Instantly Found.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Find the photos you’re looking for using natural language. Vaku makes discovering, organizing and exploring your personal photo gallery smarter and easier.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#download" className="btn btn-primary">Download for Android</Link>
            <Link to="/#features" className="btn btn-ghost">Explore features</Link>
          </div>
          <p className="mt-5 max-w-md text-sm text-muted">
            Searching needs a free account. Vaku keeps no copy of your photos, only a numeric fingerprint of each one.{" "}
            <Link className="underline underline-offset-2" to="/privacy-policy">How data is handled</Link>
          </p>
        </div>

        <motion.figure initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mx-auto w-full max-w-[17rem]">
          <div className="rounded-[2.75rem] border-4 border-[#1d2f6b] bg-[#071336] p-4 shadow-[0_30px_80px_-20px_rgba(30,92,251,0.45)]">
            <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/15" aria-hidden />
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white" role="img" aria-label="Example search: sunset at the beach">
              <Search size={16} className="shrink-0 text-[#6bb3ff]" aria-hidden />
              <span aria-hidden className="truncate">{reduced ? items[0].query : q.slice(0, n)}<span className="animate-pulse text-[#6bb3ff]">|</span></span>
            </div>
            <div className={`mt-4 grid grid-cols-3 gap-2 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-25"}`} aria-hidden>
              <Tile key={items[i].src} src={items[i].src} className="col-span-3 aspect-[3/2]" />
              {others.map((o) => <Tile key={o.src} src={o.src} className="aspect-square" />)}
            </div>
          </div>
          <figcaption className="mt-4 text-center text-xs text-muted">Illustrative mockup, not a screenshot</figcaption>
        </motion.figure>
      </section>
    </div>
  );
}