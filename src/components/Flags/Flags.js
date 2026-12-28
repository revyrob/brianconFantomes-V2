const FLAGS = {
  fr: "/images/french_flag.svg",
  en: "/images/english_flag.svg",
};

// Flag emojis show up as plain letters ("FR", "GB") on Windows, so use images.
// Decorative: always shown next to a text label.
export default function Flags({ product, className = "h-7 w-11" }) {
  const codes = product === "both" ? ["fr", "en"] : [product];

  return (
    <span className="inline-flex items-center gap-2 align-middle">
      {codes.map((code) => (
        <img
          key={code}
          src={FLAGS[code]}
          alt=""
          className={`${className} object-cover rounded-sm`}
        />
      ))}
    </span>
  );
}
