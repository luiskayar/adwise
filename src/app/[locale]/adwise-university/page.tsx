import { setRequestLocale, getTranslations } from "next-intl/server";

export default async function AdwiseUniversityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("university");

  return (
    <div className="page-adwise">
      <div className="d-flex justify-content-center align-items-center img-container position-relative">
        <h1 className="display-4 text-white fw-bold text-header">{t("hero")}</h1>
        <div className="bg-black bg-opacity-25 w-100 h-100 position-absolute"></div>
      </div>
      <div className="bg-white py-5 my-4">
        <h2 className="text-center text-blue py-5">{t("soon")}</h2>
      </div>
    </div>
  );
}
