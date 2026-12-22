import { siteConfig } from "../config/siteConfig";
import type { Release } from "../types/release";

const SHA256 = /^[a-f0-9]{64}$/i;

export function parseRelease(data: unknown): Release {
  const r = (data ?? {}) as Record<string, unknown>;
  if (typeof r.version !== "string" || typeof r.apkUrl !== "string") {
    throw new Error("The release manifest is missing the version or APK link.");
  }
  const url = new URL(r.apkUrl, window.location.origin);
  const local = url.hostname === "localhost";
  if (url.protocol !== "https:" && !local) throw new Error("The APK link must use HTTPS.");
  if (!url.pathname.toLowerCase().endsWith(".apk")) throw new Error("The APK link does not point to an .apk file.");
  const sha = typeof r.sha256 === "string" ? r.sha256.trim() : "";
  return {
    appName: typeof r.appName === "string" ? r.appName : "Vaku",
    version: r.version,
    versionCode: Number(r.versionCode) || 0,
    releaseDate: typeof r.releaseDate === "string" ? r.releaseDate : "",
    apkUrl: url.toString(),
    fileSize: typeof r.fileSize === "string" ? r.fileSize : "",
    minimumAndroidVersion: typeof r.minimumAndroidVersion === "string" ? r.minimumAndroidVersion : "",
    releaseNotes: Array.isArray(r.releaseNotes) ? r.releaseNotes.filter((n): n is string => typeof n === "string") : [],
    sha256: sha,
    isPlaceholder: /(^|\.)example\.com$/.test(url.hostname) || !SHA256.test(sha),
  };
}

export async function fetchLatestRelease(signal?: AbortSignal): Promise<Release> {
  const res = await fetch(siteConfig.releaseManifestUrl, { cache: "no-cache", signal });
  if (!res.ok) throw new Error(`Release information is unavailable (HTTP ${res.status}).`);
  return parseRelease(await res.json());
}
