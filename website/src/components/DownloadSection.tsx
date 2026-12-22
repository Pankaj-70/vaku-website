import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import Logo from "./Logo";
import { fetchLatestRelease } from "../services/releaseService";
import type { Release } from "../types/release";

type State = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; release: Release };

function formatDate(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

export default function DownloadSection() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const ctrl = new AbortController();
    fetchLatestRelease(ctrl.signal)
      .then((release) => setState({ status: "ready", release }))
      .catch((e: unknown) => {
        if (!ctrl.signal.aborted) setState({ status: "error", message: e instanceof Error ? e.message : "Release information could not be loaded." });
      });
    return () => ctrl.abort();
  }, []);

  return (
    <section id="download" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Download Vaku for Android</h2>
      <div className="mt-8 rounded-3xl border border-line bg-surface p-6 md:p-8" aria-live="polite">
        {state.status === "loading" && <p className="text-muted">Loading the latest release…</p>}
        {state.status === "error" && <p>{state.message} Please try again later or <a className="underline" href="#contact">contact us</a>.</p>}
        {state.status === "ready" && <Ready r={state.release} />}
      </div>
    </section>
  );
}

function Ready({ r }: { r: Release }) {
  const meta = [["Version", r.version], ["Released", r.releaseDate && formatDate(r.releaseDate)], ["File size", r.fileSize], ["Requires", r.minimumAndroidVersion]].filter(([, v]) => v);
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <div className="flex items-center gap-3"><Logo size={48} /><div><p className="text-xl font-semibold">{r.appName}</p><p className="text-sm text-muted">Find photos by describing them</p></div></div>
        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          {meta.map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}
        </dl>
        {r.isPlaceholder ? (
          <p className="mt-6 rounded-xl border border-line p-4 text-sm">The first release has not been published yet. Check back soon.</p>
        ) : (
          <a href={r.apkUrl} download className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-on-accent"><Download size={18} aria-hidden /> Download APK</a>
        )}
        {r.releaseNotes.length > 0 && !r.isPlaceholder && (
          <div className="mt-6"><h3 className="font-semibold">Release notes</h3><ul className="mt-2 list-disc pl-5 text-muted">{r.releaseNotes.map((n) => <li key={n}>{n}</li>)}</ul></div>
        )}
      </div>
      <div className="text-sm text-muted">
        <h3 className="font-semibold text-fg">Install</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Download the APK on your Android phone.</li>
          <li>Open it. If asked, allow your browser or file manager to install unknown apps.</li>
          <li>Tap Install, then open Vaku.</li>
        </ol>
        {!r.isPlaceholder && (
          <>
            <h3 className="mt-6 font-semibold text-fg">Verify the download</h3>
            <p className="mt-2">Expected SHA-256:</p>
            <code className="mt-1 block break-all rounded-lg bg-bg p-3 text-xs text-fg">{r.sha256}</code>
            <p className="mt-2">Compare it with the result of <code>sha256sum file.apk</code> (Linux, macOS) or <code>certutil -hashfile file.apk SHA256</code> (Windows).</p>
          </>
        )}
      </div>
    </div>
  );
}
