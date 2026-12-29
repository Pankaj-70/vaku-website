import { useEffect } from "react";
import { FileText } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { getDocumentPdfUrl, type LegalDocId } from "../services/documentService";
import type { LegalDoc } from "../content/legal";

function Rich({ text }: { text: string }) {
  return <>{text.split(/(\[CONFIRM:[^\]]*\])/g).map((p, i) => p.startsWith("[CONFIRM:") ? <mark key={i} className="rounded bg-yellow-200 px-1 text-black">{p}</mark> : <span key={i}>{p}</span>)}</>;
}

export default function LegalPage({ id, doc }: { id: LegalDocId; doc: LegalDoc }) {
  useEffect(() => { document.title = `${doc.title} | Vaku`; }, [doc.title]);
  const pdf = getDocumentPdfUrl(id);
  console.log(pdf, ' sdfsd');
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">{doc.title}</h1>
      <p className="mt-2 text-sm text-muted">Last updated: {siteConfig.legalUpdated}</p>
      <p className="mt-4 rounded-xl border border-line p-4 text-sm"><Rich text={doc.intro} /></p>
      {pdf && (
        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">
              Download {doc.title}
            </h2>

            <a
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent underline"
            >
              <FileText size={16} aria-hidden />
              Open / Download PDF
            </a>
          </div>

          <iframe
            src={pdf}
            title={`${doc.title} PDF`}
            className="w-full rounded-xl border border-line bg-white"
            style={{ height: "800px" }}
          />
        </section>
      )}
      {doc.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-xl font-semibold">{s.heading}</h2>
          {s.body.map((p) => <p key={p} className="mt-3 text-muted"><Rich text={p} /></p>)}
        </section>
      ))}
    </article>
  );
}
