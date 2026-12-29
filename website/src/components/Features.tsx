import { Lock, MapPin } from "lucide-react";

const tags = [["Beach", "#6bb3ff"], ["Food", "#ffb27a"], ["Pets", "#3ddbb0"], ["People", "#ff9cc0"], ["Sky", "#b9a2ff"]];
const box = "flex flex-col gap-3 rounded-[2rem] p-8";

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl">More than a gallery</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-5">
        <div className={`${box} bg-surface md:col-span-3`}>
          <ul className="flex flex-wrap gap-2">{tags.map(([t, c]) => <li key={t} style={{ background: c }} className="rounded-full px-4 py-1.5 font-semibold text-[#121212]">{t}</li>)}</ul>
          <h3 className="text-2xl font-semibold">Labels and tags</h3>
          <p>Browse by what is in your photos, and add your own tags.</p>
        </div>
        <div className={`${box} bg-[#4b33b8] text-white md:col-span-2`}>
          <Lock size={64} aria-hidden />
          <h3 className="text-2xl font-semibold">A Hidden space</h3>
          <p>Locked with fingerprint, face or screen lock. Never searched.</p>
        </div>
        <div className={`${box} bg-surface md:col-span-2`}>
          <h3 className="text-2xl font-semibold">You choose the albums</h3>
          <p>Switch albums on or off at any time. You can limit uploads to Wi-Fi.</p>
        </div>
        <div className={`${box} bg-mint text-[#07102f] md:col-span-3`}>
          <MapPin size={56} aria-hidden />
          <h3 className="text-2xl font-semibold">Your photos on a map</h3>
          <p>Pictures with a location appear where you took them.</p>
        </div>
      </div>
    </section>
  );
}
