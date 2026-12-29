import { Link } from "react-router-dom";
import BetaBadge from "./BetaBadge";
import PhoneMock from "./PhoneMock";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-2 lg:py-20">
      <div className="flex flex-col items-start gap-6">
        <BetaBadge />
        <h1 className="text-[clamp(2.25rem,9vw,3.4rem)] font-extrabold leading-[1.06] tracking-tight">Describe the photo.<br />Vaku finds it.</h1>
        <p className="max-w-md text-xl text-muted">Stop scrolling. Say what you remember and see it.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/#download" className="btn btn-primary">Download for Android</Link>
          <Link to="/#how-it-works" className="btn btn-ghost">See how it works</Link>
        </div>
        <p className="max-w-md text-sm text-muted">
          Free app. Searching needs a free account. Vaku keeps no copy of your photos, only a numeric fingerprint of each one.{" "}
          <Link className="underline underline-offset-2" to="/privacy-policy">How data is handled</Link>
        </p>
      </div>
      <div className="relative mx-auto w-full max-w-md py-4">
        <PhoneMock />
      </div>
    </section>
  );
}
