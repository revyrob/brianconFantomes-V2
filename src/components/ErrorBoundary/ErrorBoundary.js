import { Component } from "react";
import { dictionaryList } from "../../language/index";
import { CONTACT_EMAIL } from "../../lib/contactEmail";

// Reads the language directly: the language provider may be what crashed
function getText() {
  let language;
  try {
    language = window.localStorage.getItem("rcml-lang");
  } catch {
    // Storage is blocked, so use the default language
  }
  return (dictionaryList[language] || dictionaryList.en).crash;
}

// Shows an error page instead of a blank screen when a component crashes.
// React only supports this in class components.
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    const t = getText();

    return (
      <section
        role="alert"
        className={`bg-gray-900 px-6 py-16 ${
          this.props.fullScreen ? "min-h-screen" : "min-h-[60vh]"
        }`}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-white font-oswald text-2xl md:text-3xl border-b-2 border-gray-600 pb-2 mb-3">
            {t.title}
          </h1>
          <p className="text-gray-300 font-oswald text-base mb-6">{t.intro}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-yellow-400 text-gray-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors"
            >
              {t.reload}
            </button>
            {/* A plain link, so the app restarts from scratch */}
            <a href="/" className="text-gray-300 hover:text-white underline p-3">
              {t.home}
            </a>
          </div>
          <p className="text-gray-300 text-base mb-1">{t.help}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-yellow-400 hover:text-yellow-300 text-lg underline break-all"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </section>
    );
  }
}

export default ErrorBoundary;
