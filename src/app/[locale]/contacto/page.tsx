import { setRequestLocale, getTranslations } from "next-intl/server";
import ContactForm from "@/components/ContactForm";

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contacto");
  const intro = t.raw("intro") as string[];
  const locations = t.raw("locations") as string[];

  return (
    <div className="page-contacto">
      <div className="d-flex justify-content-center align-items-center img-container position-relative">
        <h1 className="display-4 text-white fw-bold text-header">{t("hero")}</h1>
        <div className="bg-black bg-opacity-25 w-100 h-100 position-absolute"></div>
      </div>

      <div className="container text-blue p-3 p-lg-5 pb-lg-2">
        {intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {locations.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p>{t("closing")}</p>
      </div>

      <ContactForm />
    </div>
  );
}
