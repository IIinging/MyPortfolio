import { useEffect, useState } from "react";
import BackToShelf from "../components/BackToShelf";

const PDF = "/resume.pdf";

// Shows public/resume.pdf with a download link. Until that file exists, a note instead.
export default function Resume() {
  // "checking" → "ready" or "missing". A missing file still answers (with the site's
  // own index.html), so check that what comes back is really a PDF.
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let cancelled = false;
    fetch(PDF, { method: "HEAD" })
      .then((res) => {
        const isPdf = res.ok && (res.headers.get("content-type") ?? "").includes("pdf");
        if (!cancelled) setStatus(isPdf ? "ready" : "missing");
      })
      .catch(() => !cancelled && setStatus("missing"));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="page page--narrow">
      <BackToShelf />
      <h1 className="page__title">Résumé</h1>

      {status === "ready" && (
        <>
          <p className="link-row">
            <a href={PDF} download>
              Download PDF
            </a>
            <a href={PDF} target="_blank" rel="noopener">
              Open in a new tab
            </a>
          </p>
          <object className="resume-frame" data={PDF} type="application/pdf" aria-label="Résumé (PDF)">
            <p>
              Your browser can’t show the PDF here — <a href={PDF}>download it instead</a>.
            </p>
          </object>
        </>
      )}

      {status === "missing" && (
        <p className="lead">[Add your résumé as public/resume.pdf and it will show up here.]</p>
      )}
    </main>
  );
}
