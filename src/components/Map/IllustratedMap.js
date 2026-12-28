import { useContext } from "react";
import { LanguageContext } from "../../Language";

const MAP_FULL = "/images/map/briancon-map-2246.webp";
const MAP_MEDIUM = "/images/map/briancon-map-1200.webp";

const TEXT = {
  fr: {
    alt: "Carte illustrée de la vieille ville de Briançon montrant l'itinéraire de la visite et ses neuf étapes",
    open: "Agrandir la carte",
  },
  en: {
    alt: "Illustrated map of Briançon's old town showing the tour route and its nine stops",
    open: "View full-size map",
  },
};

export default function IllustratedMap({ className = "" }) {
  const { userLanguage } = useContext(LanguageContext);
  const t = userLanguage === "fr" ? TEXT.fr : TEXT.en;

  return (
    <a
      href={MAP_FULL}
      target="_blank"
      rel="noopener noreferrer"
      className={`block px-4 py-8 text-center ${className}`}
    >
      <img
        src={MAP_MEDIUM}
        srcSet={`${MAP_MEDIUM} 1200w, ${MAP_FULL} 2246w`}
        sizes="(min-width: 768px) 736px, 100vw"
        width="2246"
        height="3174"
        alt={t.alt}
        loading="lazy"
        className="block w-full h-auto"
      />
      <span className="inline-block mt-3 underline font-oswald">{t.open}</span>
    </a>
  );
}
