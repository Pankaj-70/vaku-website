import { useEffect, useState } from "react";
import { Lock, MapPin } from "lucide-react";
import "./avatars.css";

const tags = [["Beach", "#6bb3ff"], ["Food", "#ffb27a"], ["Pets", "#3ddbb0"], ["People", "#ff9cc0"], ["Sky", "#b9a2ff"]];
// Copied from the app (VakuAvatar.kt), in the same order.
// Copied from the app (VakuAvatar.kt), in the same order, each with a line of its own.
const lines: Record<string, string> = {
  fox: "Feeling a bit sneaky today?",
  cat: "Time for a nap, or one more photo?",
  panda: "Snack break, anyone?",
  bear: "In the mood for a big hug?",
  bunny: "Ready to hop through your memories?",
  frog: "Ribbit. Looking for something?",
  penguin: "Is it chilly in here, or is it just you?",
  owl: "Up late scrolling again?",
  koala: "Five more minutes?",
  lion: "Feeling brave today?",
  chick: "Just hatched and curious?",
  octopus: "Need eight hands for all those photos?",
  robot: "Beep boop. Shall we search?",
  alien: "Visiting from another planet?",
  astronaut: "Feel like going to the moon?",
  mountain: "Fancy a climb this weekend?",
  sunset_wave: "Missing the beach already?",
  cactus: "Looking sharp today, aren’t we?",
};
const avatars = Object.keys(lines);
const label = (id: string) => id.charAt(0).toUpperCase() + id.slice(1).replace("_", " ");
const box = "flex flex-col gap-3 rounded-[2rem] p-8";

export default function Features() {
  const [avatar, setAvatar] = useState("astronaut");
  const [paused, setPaused] = useState(false);
  // Moves to the next avatar every few seconds; holds still under the pointer, on focus, and with reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setAvatar(avatars[(avatars.indexOf(avatar) + 1) % avatars.length]), 2800);
    return () => clearTimeout(timer);
  }, [avatar, paused]);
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
        <div onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={(e) => setPaused(e.target.matches(":focus-visible"))} onBlur={() => setPaused(false)}
          className="av">
          <img src={`/avatars/${avatar}.svg`} alt={`${label(avatar)} avatar`} width={128} height={128} className="av-big" />
          <div className="av-copy">
            <h3>Pick your avatar</h3>
            <p>{lines[avatar]}</p>
          </div>
          <ul className="av-list">
            {avatars.map((id) => (
              <li key={id}>
                <button type="button" onClick={() => setAvatar(id)} aria-label={label(id)} aria-pressed={id === avatar}>
                  <img src={`/avatars/${id}.svg`} alt="" width={44} height={44} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
