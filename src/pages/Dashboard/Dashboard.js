import { useContext, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { LanguageContext } from "../../Language";
import { useAuth } from "../../hooks/useAuth";
import AudioPlayer from "../../components/AudioPlayer/AudioPlayer";
import PurchaseModal from "../../components/Purchase/PurchaseModal";
import Flags from "../../components/Flags/Flags";
import IllustratedMap from "../../components/Map/IllustratedMap";

function Dashboard() {
  const { dictionary, userLanguage } = useContext(LanguageContext);
  const { session, loading, isPaid, profile, refreshProfile } = useAuth();
  const [buyingLang, setBuyingLang] = useState(null);
  const [addedLang, setAddedLang] = useState(null);
  const isFrench = userLanguage === "fr";
  const t = dictionary.dashboard;

  // The language not yet owned, if only one was purchased
  const otherLang = { fr: "en", en: "fr" }[profile?.product];

  // Back from a 3D Secure redirect: reopen the modal so it confirms the payment
  useEffect(() => {
    if (loading || !isPaid) return;
    if (!new URLSearchParams(window.location.search).has("payment_intent")) {
      return;
    }
    const pending = sessionStorage.getItem("pendingProduct");
    if (pending === "fr" || pending === "en") {
      sessionStorage.removeItem("pendingProduct");
      setBuyingLang(pending);
    }
  }, [loading, isPaid]);

  if (loading) {
    return (
      <div className="flex justify-center py-16 bg-gray-900 min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400" />
      </div>
    );
  }

  if (!session || !isPaid) {
    // Keep the query string: it may hold a payment still to be confirmed
    return (
      <Navigate
        to={{ pathname: "/", search: window.location.search }}
        replace
      />
    );
  }

  const expiryLabel = profile?.end_date
    ? new Date(profile.end_date).toLocaleDateString(
        isFrench ? "fr-FR" : "en-GB",
        { day: "numeric", month: "long", year: "numeric" },
      )
    : "";

  return (
    <section className="bg-gray-900 px-6 py-12 min-h-[60vh]">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="text-gray-400 hover:text-white text-sm mb-6 inline-block"
        >
          {t.back}
        </Link>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white font-oswald text-xl">{t.title}</h2>
          <span className="text-gray-300 text-xs">
            {isFrench ? `Accès jusqu'au ` : "Access until "}
            <span className="text-yellow-400">{expiryLabel}</span>
          </span>
        </div>

        {addedLang && (
          <p role="status" className="text-green-400 text-sm text-center mb-4">
            {addedLang === "fr" ? t.addedFr : t.addedEn}
          </p>
        )}

        <AudioPlayer product={profile.product} />

        {otherLang && (
          <div className="max-w-2xl mx-auto bg-gray-800 border border-gray-700 rounded-xl p-5 my-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-white font-semibold flex items-center justify-center sm:justify-start gap-3 mb-1">
                <Flags product={otherLang} className="h-4 w-6" />
                {otherLang === "fr" ? t.addFr : t.addEn}
              </p>
              <p className="text-gray-300 text-xs">{t.addDescrip}</p>
            </div>
            <button
              type="button"
              onClick={() => setBuyingLang(otherLang)}
              className="w-full sm:w-auto flex-shrink-0 bg-yellow-400 text-gray-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors"
            >
              {t.addButton} — €5
            </button>
          </div>
        )}

        <IllustratedMap className="text-white" />

        {buyingLang && (
          <PurchaseModal
            product={buyingLang}
            onClose={() => setBuyingLang(null)}
            onSuccess={() => {
              refreshProfile();
              setAddedLang(buyingLang);
              setBuyingLang(null);
            }}
          />
        )}
      </div>
    </section>
  );
}

export default Dashboard;
