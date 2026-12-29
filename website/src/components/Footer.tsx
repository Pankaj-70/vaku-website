import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="flex items-center gap-2 font-semibold"><Logo size={26} /> Vaku</p>
          <p className="mt-2 max-w-sm text-sm text-muted">An Android photo app that finds your photos from a description.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <Link to="/#download">Download</Link>
          <Link to="/versions">Versions</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          <Link to="/support">Support us</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-xs text-muted">© {new Date().getFullYear()} Vaku. All rights reserved.</p>
    </footer>
  );
}
