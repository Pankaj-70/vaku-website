import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const tiles = ["from-sky-400 to-indigo-600", "from-pink-400 to-purple-700", "from-teal-300 to-blue-700", "from-indigo-500 to-violet-800", "from-cyan-300 to-blue-600", "from-rose-400 to-fuchsia-700"];

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Your Photos. Your Memories. Instantly Found.</h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Find the photos you’re looking for using natural language. Vaku makes discovering, organizing and exploring your personal photo gallery smarter and easier.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#download" className="rounded-full bg-accent px-6 py-3 font-medium text-on-accent">Download for Android</Link>
          <Link to="/#features" className="rounded-full border border-line px-6 py-3 font-medium">Explore features</Link>
        </div>
        <p className="mt-4 max-w-md text-sm text-muted">Searching needs a free account. Vaku keeps no copy of your photos, only a numeric fingerprint of each one. <Link className="underline" to="/privacy-policy">How data is handled</Link></p>
      </div>
      <motion.figure initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mx-auto w-64">
        <div className="rounded-[2.5rem] border-4 border-[#1d2f6b] bg-[#071336] p-4 shadow-2xl">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm text-white/90"><Search size={16} aria-hidden /> Sunset at the beach</div>
          <div className="mt-4 grid grid-cols-2 gap-2" aria-hidden>
            {tiles.map((t) => <div key={t} className={`aspect-square rounded-xl bg-gradient-to-br ${t}`} />)}
          </div>
        </div>
        <figcaption className="mt-3 text-center text-xs text-muted">Illustrative mockup, not a screenshot</figcaption>
      </motion.figure>
    </section>
  );
}
