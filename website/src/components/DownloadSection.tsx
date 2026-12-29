import { useCallback, useEffect, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import BetaBadge from "./BetaBadge";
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

  const load = useCallback((signal?: AbortSignal) => {
    setState({ status: "loading" });
    fetchLatestRelease(signal)
      .then((release) => setState({ status: "ready", release }))
      .catch((e: unknown) => {
        if (!signal?.aborted) setState({ status: "error", message: e instanceof Error ? e.message : "Release information could not be loaded." });
      });
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal);
    return () => ctrl.abort();
  }, [load]);

  return (
    <section id="download" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Download Vaku for Android</h2>
      <div className="mt-8 overflow-hidden rounded-3xl bg-surface p-6 text-white shadow-[0_30px_80px_-30px_rgba(30,92,251,0.5)] md:p-10" aria-live="polite">
        {state.status === "loading" && (
          <div className="animate-pulse space-y-4" aria-label="Loading the latest release">
            <div className="h-12 w-48 rounded-xl bg-white/10" />
            <div className="h-4 w-2/3 rounded bg-white/10" />
            <div className="h-12 w-44 rounded-full bg-white/10" />
          </div>
        )}
        {state.status === "error" && (
          <div>
            <p>{state.message}</p>
            <button onClick={() => load()} className="btn mt-4 border border-white/30 hover:bg-white/10">Try again</button>
          </div>
        )}
        {state.status === "ready" && <Ready r={state.release} />}
      </div>
    </section>
  );
}

function Ready({ r }: { r: Release }) {
  const [copied, setCopied] = useState(false);
  const meta = [["Version", r.version], ["Released", r.releaseDate && formatDate(r.releaseDate)], ["File size", r.fileSize], ["Requires", r.minimumAndroidVersion]].filter(([, v]) => v);

  const copy = () => {
    navigator.clipboard?.writeText(r.sha256).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }).catch(() => undefined);
  };

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <div className="flex items-center gap-3">
          <Logo size={52} />
          <div><p className="flex flex-wrap items-center gap-2 text-xl font-semibold">{r.appName} <BetaBadge /></p><p className="text-sm text-white/70">Find photos by describing them</p></div>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-5 text-sm">
          {meta.map(([k, v]) => <div key={k}><dt className="text-white/60">{k}</dt><dd className="mt-0.5 text-base font-medium">{v}</dd></div>)}
        </dl>
        {r.isPlaceholder ? (
          <p className="mt-8 rounded-xl border border-white/20 p-4 text-sm text-white/80">The first release has not been published yet. Check back soon.</p>
        ) : (
          <a href={r.apkUrl} download className="btn mt-8 bg-[#6bb3ff] text-[#071336] shadow-[0_10px_28px_-10px_rgba(107,179,255,0.8)]">
            <Download size={18} aria-hidden /> Download APK
          </a>
        )}
        {!r.isPlaceholder && r.releaseNotes.length > 0 && (
          <div className="mt-8">
            <h3 className="font-semibold">Release notes</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-white/75">{r.releaseNotes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        )}
      </div>

      <div className="text-sm text-white/75">
        <h3 className="font-semibold text-white">Install in three steps</h3>
        <ol className="mt-3 space-y-2">
          {["Download the APK on your Android phone.", "Open it. If asked, allow your browser or file manager to install unknown apps.", "Tap Install, then open Vaku."].map((s, i) => (
            <li key={s} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-semibold text-white">{i + 1}</span>{s}</li>
          ))}
        </ol>
        {!r.isPlaceholder && (
          <>
            <h3 className="mt-8 font-semibold text-white">Verify the download</h3>
            <div className="mt-2 flex items-start gap-2 rounded-xl bg-white/10 p-3">
              <code className="min-w-0 flex-1 break-all text-xs text-white">{r.sha256}</code>
              <button onClick={copy} className="shrink-0 rounded-lg p-1.5 hover:bg-white/10" aria-label={copied ? "SHA-256 copied" : "Copy SHA-256"}>
                {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
              </button>
            </div>
            <p className="mt-3">Compare it with <code className="text-white">sha256sum file.apk</code> (Linux, macOS) or <code className="text-white">certutil -hashfile file.apk SHA256</code> (Windows).</p>
          </>
        )}
      </div>
    </div>
  );
}