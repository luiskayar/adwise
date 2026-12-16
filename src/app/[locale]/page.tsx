import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <div className="page-index">
      <div className="d-flex align-items-center img-container banner-index load-hidden">
        <div className="text-blue p-5">
          <h1 className="mb-4">{t("heroTitle")}</h1>
          <p className="w">{t("heroText")}</p>
          <Link href="/areas">
            <input
              className="btn btn-primary button-adwise"
              type="button"
              value={t("moreInfo")}
            />
          </Link>
        </div>
      </div>
      <div className="container mt-5 card-index load-hidden">
        <div className="row text-blue">
          <div className="col-12 col-lg-6 p-3 p-lg-5">
            <h2 className="mb-2">{t("projectsTitle")}</h2>
            <p>{t("projectsText")}</p>
            <Link href="/perfiles">
              <input
                className="btn btn-primary button-adwise"
                type="button"
                value={t("seeMore")}
              />
            </Link>
          </div>
          <div className="col-12 col-lg-6 p-3 p-lg-5">
            <h2 className="mb-2">{t("universityTitle")}</h2>
            <p>{t("universityText")}</p>
            <Link href="/adwise-university">
              <input
                className="btn btn-primary button-adwise"
                type="button"
                value={t("seeMore")}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
