import { Link } from "react-router-dom";
import PhoneMock from "./PhoneMock";

export default function Hero() {
  return (
    <section className="hero mx-auto max-w-6xl px-5">
      <div className="flex flex-col items-start justify-center gap-4 lg:gap-6">
        <h1 className="text-[clamp(2.25rem,9vw,3.4rem)] font-extrabold leading-[1.06] tracking-tight">Describe the photo.<br />Vaku finds it.</h1>
        <p className="max-w-md text-xl text-muted">Stop scrolling. Say what you remember and see it.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/#download" data-hero-cta className="btn btn-gradient">Download for Android</Link>
          <Link to="/features" className="btn btn-ghost">See features</Link>
        </div>
        <p className="max-w-md text-sm text-muted">
          Free app. Searching needs a free account. Vaku keeps no copy of your photos, only a numeric fingerprint of each one.{" "}
          <Link className="underline underline-offset-2" to="/privacy-policy">How data is handled</Link>
        </p>
      </div>
      <div className="hero-phone relative mx-auto w-full max-w-md">
        <PhoneMock />
      </div>
    </section>
  );
}
