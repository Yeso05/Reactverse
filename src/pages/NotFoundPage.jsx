import { ArrowLeft, CircleHelp } from "lucide-react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="page-container narrow-page empty-page">
      <span className="eyebrow not-found-eyebrow">
        <CircleHelp size={16} aria-hidden="true" />
        404 — Page not found
      </span>
      <h1>We could not find that page.</h1>
      <p>Use the navigation above or return to the home page.</p>
      <Link className="button button-primary" to="/">
        <ArrowLeft size={17} aria-hidden="true" />
        Go home
      </Link>
    </main>
  );
}

export default NotFoundPage;
