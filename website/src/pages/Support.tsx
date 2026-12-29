import { useEffect } from "react";
import { siteConfig } from "../config/siteConfig";

const card = "flex flex-col items-center gap-4 rounded-[2rem] bg-surface p-8 text-center";

export default function Support() {
  const { qrImage, id } = siteConfig.upi;
  useEffect(() => { document.title = "Support Vaku"; }, []);

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Help us keep Vaku growing</h1>
      <p className="mt-4 max-w-xl text-xl text-muted">Your support helps cover server costs, development and future improvements.</p>
      <p className="mt-4 max-w-xl">Vaku currently runs on free-tier servers. Please support us so we can afford the servers we need and give you a free premium experience.</p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <section className={card}>
          <h2 className="text-2xl font-semibold">In India</h2>
          {qrImage ? (
            <img src={qrImage} alt="UPI QR code to support Vaku" className="w-56 rounded-2xl bg-white p-3" />
          ) : (
            <div className="grid size-56 place-items-center rounded-2xl border-2 border-dashed border-line text-muted">UPI QR code coming soon</div>
          )}
          <p className="text-muted">{qrImage ? "Scan with any UPI app." : "UPI support is being set up."}</p>
          {id && (
            <>
              <p className="break-all font-semibold">{id}</p>
              <a className="btn btn-primary md:hidden" href={`upi://pay?pa=${encodeURIComponent(id)}&pn=Vaku&cu=INR`}>Pay with a UPI app</a>
            </>
          )}
        </section>

        <section className={`${card} justify-center`}>
          <h2 className="text-2xl font-semibold">Outside India</h2>
          <p className="rounded-full border border-line px-5 py-2 font-semibold">Coming soon</p>
          <p className="text-muted">We’re planning to add Buy Me a Coffee.</p>
        </section>
      </div>
    </div>
  );
}
