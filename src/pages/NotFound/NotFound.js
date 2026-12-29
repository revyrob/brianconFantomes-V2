import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../Language";

function NotFound() {
  const { dictionary } = useContext(LanguageContext);
  const t = dictionary.notFound;

  // Netlify answers every address with a 200, so tell search engines not to
  // index this one
  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]');
    if (!robots) return;
    const previous = robots.content;
    robots.content = "noindex";
    return () => {
      robots.content = previous;
    };
  }, []);

  return (
    <section className="bg-gray-900 px-6 py-16 min-h-[60vh]">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-white font-oswald text-2xl md:text-3xl border-b-2 border-gray-600 pb-2 mb-3">
          {t.title}
        </h1>
        <p className="text-gray-300 font-oswald text-base mb-6">{t.intro}</p>
        <Link
          to="/"
          className="inline-block bg-yellow-400 text-gray-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors"
        >
          {t.home}
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
