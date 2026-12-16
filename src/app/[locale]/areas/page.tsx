import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type Card = { title: string; text: string };

const meta = [
  { href: "/talent-management", img: "img-container2" },
  { href: "/process-innovation", img: "img-container3" },
  { href: "/finance-audit", img: "img-container4" },
  { href: "/outsourcing", img: "img-container5" },
];

export default async function AreasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("areas");
  const cards = t.raw("cards") as Card[];

  const renderCard = (i: number) => (
    <div className="col-12 col-md-6 mb-4">
      <div
        className={`d-flex justify-content-center align-items-center img-container ${meta[i].img}`}
      >
        <Link href={meta[i].href} className="link">
          <h1 className="display-4">{cards[i].title}</h1>
        </Link>
      </div>
      <div className="box-text mt-2">
        <p>{cards[i].text}</p>
      </div>
    </div>
  );

  return (
    <div className="page-areas">
      <div className="d-flex justify-content-center align-items-center img-container img-container1 position-relative">
        <h1 className="display-4 text-white fw-bold text-header">{t("title")}</h1>
        <div className="bg-black bg-opacity-25 w-100 h-100 position-absolute"></div>
      </div>
      <div className="p-4 p-lg-5 px-xl-5 text-blue">
        <p style={{ fontSize: "21px" }}>{t("intro")}</p>
      </div>
      <div className="row">
        {renderCard(0)}
        {renderCard(1)}
      </div>
      <div className="row">
        {renderCard(2)}
        {renderCard(3)}
      </div>
    </div>
  );
}
