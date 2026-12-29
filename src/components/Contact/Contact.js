import { useContext } from "react";
import { LanguageContext } from "../../Language";

const CONTACT_EMAIL = "brianconfantomes@gmail.com";

// Shows the contact address. The previous form (send-contact-message function)
// is in git history; it needs the domain verified in Resend to work.
function Contact() {
  const { dictionary } = useContext(LanguageContext);
  const t = dictionary.contact;

  return (
    <section className="p-4 text-center" id="contact">
      <div className="mx-auto w-full border-b-2 justify-center">
        <h1 className="text-2xl p-2 border-gray-500 font-creepster">
          {t.title}
        </h1>
      </div>
      <p className="mt-6 mb-2">{t.intro}</p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="text-red-700 hover:text-red-800 text-lg underline break-all"
      >
        {CONTACT_EMAIL}
      </a>
    </section>
  );
}

export default Contact;
