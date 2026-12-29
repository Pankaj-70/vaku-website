import { useEffect, useState } from "react";

const searches = [
  ["birthday party", "birthday-cake", "Birthday cake"],
  ["dog in the snow", "dog-snow", "Dog in the snow"],
  ["sunset at the beach", "beach-sunset", "Beach at sunset"],
  ["mountains on our trip", "mountains", "Mountains"],
];

export default function SearchDemo() {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [active, setActive] = useState(0);
  const [length, setLength] = useState(still ? searches[0][0].length : 0);
  const [paused, setPaused] = useState(still);
  const query = searches[active][0];
  const found = length >= query.length;

  // Type one letter at a time, hold on the match, then move to the next search.
  useEffect(() => {
    if (found && paused) return;
    const timer = setTimeout(() => {
      if (found) { setActive((active + 1) % searches.length); setLength(0); }
      else setLength(length + 1);
    }, found ? 2200 : 80);
    return () => clearTimeout(timer);
  }, [active, length, found, paused]);

  const pick = (i: number) => { setActive(i); setLength(still ? searches[i][0].length : 0); setPaused(true); };

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <div className="rounded-[2.5rem] bg-[#181818] p-6 text-center text-white md:p-10">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Type what you remember</h2>
        <div className="mx-auto mt-6 flex max-w-xl items-center justify-between gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-left text-[#121212]">
          <span aria-hidden className="min-w-0 truncate">{query.slice(0, length)}<span className="ml-0.5 inline-block h-5 w-0.5 bg-[#121212] align-middle motion-safe:animate-pulse" /></span>
          <span className={`shrink-0 rounded-full bg-mint px-5 py-2.5 text-sm font-semibold transition-transform ${found ? "scale-105" : ""}`}>Vaku Search</span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {searches.map(([text, image, alt], i) => {
            const match = found && i === active;
            return (
              <button key={image} type="button" onClick={() => pick(i)} aria-label={`Search for ${text}`} aria-pressed={i === active}
                className={`overflow-hidden rounded-2xl outline-4 transition duration-500 ${match ? "scale-105 outline outline-mint" : found ? "opacity-35" : "opacity-80"}`}>
                <img src={`/images/${image}.svg`} alt={alt} className="aspect-square w-full object-cover" />
              </button>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-white/60">Tap a picture to try its search. These are illustrations, not real results.</p>
      </div>
    </section>
  );
}
