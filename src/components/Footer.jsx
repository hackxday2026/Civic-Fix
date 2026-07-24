import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="w-full py-xl px-gutter max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-md">
        <div className="flex flex-col items-center md:items-start gap-sm">
          <span className="text-title-lg font-title-lg font-bold text-on-surface">
            CivicFix
          </span>
          <p className="text-caption text-on-surface-variant">
            © 2024 CivicFix. All rights reserved.
          </p>
        </div>
        <div className="flex gap-md flex-wrap justify-center">
          <Link
            className="text-on-surface-variant hover:text-primary transition-colors text-body-md"
            to="/about"
          >
            About
          </Link>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-body-md"
            href="#"
          >
            Contact
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-body-md"
            href="#"
          >
            Privacy
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-body-md"
            href="#"
          >
            Terms
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors text-body-md"
            href="#"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
