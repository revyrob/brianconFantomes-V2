import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../../Language";
import { useAuth } from "../../hooks/useAuth";
import PurchaseModal from "../Purchase/PurchaseModal";
import Flags from "../Flags/Flags";

const PRODUCTS = [
  {
    id: "fr",
    labelFr: "Version Française",
    labelEn: "French Version",
    price: "5",
  },
  {
    id: "en",
    labelFr: "Version Anglaise",
    labelEn: "English Version",
    price: "5",
  },
  {
    id: "both",
    labelFr: "Les Deux",
    labelEn: "Both Languages",
    price: "8",
    saveFr: "Économisez €2 !",
    saveEn: "Save €2!",
  },
];

function AudioBookLink() {
  const { dictionary, userLanguage } = useContext(LanguageContext);
  const { session, loading, isPaid, isExpired, profile, refreshProfile } =
    useAuth();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const isFrench = userLanguage === "fr";
  const navigate = useNavigate();
  const t = dictionary.dashboard;

  // After OAuth redirect: restore the product the user was purchasing
  useEffect(() => {
    if (!loading && session) {
      const pending = sessionStorage.getItem("pendingProduct");
      if (pending) {
        sessionStorage.removeItem("pendingProduct");
        setSelectedProduct(pending);
      }
    }
  }, [loading, session]);

  const expiryLabel = profile?.end_date
    ? new Date(profile.end_date).toLocaleDateString(
        isFrench ? "fr-FR" : "en-GB",
        { day: "numeric", month: "long", year: "numeric" },
      )
    : "";

  //toggle function for drop down
  function toggle() {
    //if selected the question drop down, compare previous state
    setIsShown((prevCheck) => !prevCheck);
  }
  return (
    <section id="tour" className="bg-gray-900 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Book cover + description — always visible */}
        <div className="grid grid-cols-[auto_1fr] md:grid-rows-[auto_1fr] gap-8 items-start mb-10">
          <img
            className="w-40 md:w-48 md:row-span-2 rounded-lg shadow-lg"
            src={dictionary.book.img}
            alt={isFrench ? "Couverture du livre audio" : "Audio book cover"}
          />
          <div>
            <h1 className="text-white font-oswald text-2xl md:text-3xl border-b-2 border-gray-600 pb-2 mb-3">
              {dictionary.book.title}
            </h1>
            <p className="text-gray-300 font-oswald text-base">
              {dictionary.book.descrip}
            </p>
          </div>
          {/* Full width below the cover on mobile, under the text on desktop */}
          {!loading && !isPaid && !session && (
            <button
              onClick={() => setSelectedProduct(true)}
              className="col-span-2 w-full md:col-span-1 md:col-start-2 md:w-auto md:justify-self-start bg-yellow-400 text-gray-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors"
            >
              {isFrench
                ? "Se connecter à mon compte payant"
                : "Login to Paid Account"}
            </button>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400" />
          </div>
        )}

        {/* Paid + active — direct them to the dashboard */}
        {!loading && isPaid && (
          <div className="text-center py-6">
            <p className="text-white font-oswald text-xl mb-1">{t.tourReady}</p>
            <p className="text-gray-300 text-xs mb-5">
              {isFrench ? `Accès jusqu'au ` : "Access until "}
              <span className="text-yellow-400">{expiryLabel}</span>
            </p>
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-yellow-400 text-gray-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors"
            >
              {t.openButton}
            </button>
          </div>
        )}

        {/* Expired — show message + renewal */}
        {!loading && isExpired && (
          <div className="bg-gray-800 rounded-xl p-6 mb-6 text-center">
            <p className="text-red-400 font-semibold mb-1">
              {isFrench ? "Votre accès a expiré." : "Your access has expired."}
            </p>
            <p className="text-gray-400 text-sm mb-4">
              {isFrench
                ? `Il a expiré le ${expiryLabel}. Achetez à nouveau pour 7 jours d'accès.`
                : `It expired on ${expiryLabel}. Purchase again for 7 days of access.`}
            </p>
          </div>
        )}

        {/* Guest or expired — show buy cards */}

        {!loading && !isPaid && (
          <>
            <h2 className="text-gray-300 text-center text-sm uppercase tracking-widest mb-5">
              {isFrench ? "Achetez directement" : "Buy directly"}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProduct(p.id)}
                  className="bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-yellow-400 rounded-xl p-6 text-center transition-all cursor-pointer"
                >
                  <div className="mb-3">
                    <Flags product={p.id} />
                  </div>
                  <div className="text-white font-semibold text-sm mb-2">
                    {isFrench ? p.labelFr : p.labelEn}
                  </div>
                  <div className="text-yellow-300 text-3xl font-bold mb-1">
                    €{p.price}
                  </div>
                  {(isFrench ? p.saveFr : p.saveEn) && (
                    <div className="text-green-400 text-xs font-medium">
                      {isFrench ? p.saveFr : p.saveEn}
                    </div>
                  )}
                </button>
              ))}
            </div>

            <p className="text-gray-300 text-xs text-center mt-5">
              {isFrench
                ? "Paiement sécurisé via Stripe. Accès 7 jours, écoute hors ligne."
                : "Secure payment via Stripe. 7-day access, offline playback."}
            </p>
          </>
        )}

        {selectedProduct && (
          <PurchaseModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onSuccess={() => {
              refreshProfile();
              setSelectedProduct(null);
            }}
          />
        )}
      </div>
    </section>
  );
}

export default AudioBookLink;
