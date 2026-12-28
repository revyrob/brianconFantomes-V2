import { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../Language";

const CONTACT_EMAIL = "brianconfantomes@gmail.com";

// Shows the contact address. The previous form (send-contact-message function)
// is in git history; it needs the domain verified in Resend to work.
function ContactForm() {
  const { dictionary } = useContext(LanguageContext);
  const t = dictionary.contact;

  return (
    <section className="bg-gray-900 px-6 py-16 min-h-[60vh]">
      <div className="max-w-md mx-auto">
        <Link
          to="/"
          className="text-gray-400 hover:text-white text-sm mb-6 inline-block"
        >
          {t.back}
        </Link>

        <h1 className="text-white font-oswald text-2xl mb-6">{t.title}</h1>

        <p className="text-gray-300 mb-4">{t.intro}</p>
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

export default ContactForm;
