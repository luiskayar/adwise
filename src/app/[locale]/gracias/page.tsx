import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function GraciasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gracias");

  return (
    <div className="page-contacto">
      <div className="d-flex justify-content-center align-items-center img-container position-relative">
        <h1 className="display-4 text-white fw-bold text-header">{t("title")}</h1>
        <div className="bg-black bg-opacity-25 w-100 h-100 position-absolute"></div>
      </div>
      <div className="container text-blue text-center p-5">
        <p className="fs-4">{t("text")}</p>
        <Link href="/" className="btn btn-primary button-adwise mt-3">
          {t("back")}
        </Link>
      </div>
    </div>
  );
}
