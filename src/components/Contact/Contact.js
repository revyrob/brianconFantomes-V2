import { useContext } from "react";
import { LanguageContext } from "../../Language";
import { CONTACT_EMAIL } from "../../lib/contactEmail";

// Shows the contact address. The previous form (send-contact-message function)
// is in git history.
function Contact() {
  const { dictionary } = useContext(LanguageContext);
  const t = dictionary.contact;

  return (
    <section id="contact" className="bg-gray-900 px-6 py-12">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-white font-oswald text-2xl md:text-3xl border-b-2 border-gray-600 pb-2 mb-3">
          {t.title}
        </h1>
        <p className="text-gray-300 font-oswald text-base mb-6">{t.intro}</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-block bg-yellow-400 text-gray-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors break-all"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
    </section>
  );
}

export default Contact;
