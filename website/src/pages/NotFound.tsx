import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">That address doesn’t exist. <Link className="text-accent underline" to="/">Go to the home page</Link>.</p>
    </div>
  );
}
