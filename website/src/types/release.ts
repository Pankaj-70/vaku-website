export interface Release {
  appName: string;
  version: string;
  versionCode: number;
  releaseDate: string;
  apkUrl: string;
  fileSize: string;
  minimumAndroidVersion: string;
  releaseNotes: string[];
  sha256: string;
  /** True while the manifest still holds example values (example.com URL or no real SHA-256). */
  isPlaceholder: boolean;
}
