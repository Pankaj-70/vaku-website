import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BetaBadge from "../components/BetaBadge";
import { earlierVersions } from "../content/versions";
import { fetchLatestRelease } from "../services/releaseService";
import type { Release } from "../types/release";

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
};

function Entry({ version, releaseDate, releaseNotes, latest }: { version: string; releaseDate: string; releaseNotes: string[]; latest?: Release }) {
  const details = latest && [["Build", String(latest.versionCode)], ["File size", latest.fileSize], ["Requires", latest.minimumAndroidVersion]].filter(([, v]) => v);
  return (
    <article className="rounded-3xl bg-surface p-7">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-semibold">Version {version}</h2>
        {latest && <BetaBadge />}
      </div>
      {releaseDate && <p className="mt-1 text-sm text-muted">Released {formatDate(releaseDate)}</p>}
      {details && (
        <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3 text-sm">
          {details.map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
      )}
      <h3 className="mt-6 font-semibold">What changed</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">{releaseNotes.map((n) => <li key={n}>{n}</li>)}</ul>
      {latest && !latest.isPlaceholder && <Link to="/#download" className="btn btn-gradient mt-6">Go to download</Link>}
    </article>
  );
}

export default function Versions() {
  const [latest, setLatest] = useState<Release>();
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Versions | Vaku";
    const ctrl = new AbortController();
    fetchLatestRelease(ctrl.signal)
      .then(setLatest)
      .catch(() => { if (!ctrl.signal.aborted) setError("Version details could not be loaded. Refresh the page to try again."); });
    return () => ctrl.abort();
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight">Versions</h1>
      <p className="mt-3 text-muted">What’s in each release of Vaku.</p>
      <div className="mt-10 space-y-4" aria-live="polite">
        {latest ? <Entry {...latest} latest={latest} /> : <p>{error || "Loading version details…"}</p>}
        {earlierVersions.map((v) => <Entry key={v.version} {...v} />)}
      </div>
    </section>
  );
}
