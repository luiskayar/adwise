import { setRequestLocale, getTranslations } from "next-intl/server";

type Item = { title: string; text: string };

export default async function FinanceAuditPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("finance");
  const items = t.raw("items") as Item[];

  const card = (i: number, img: string) => (
    <div className="col-12 p-5 col-lg-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="rounded-circle imgFinance"
        src={`/Area de Especialidad/Finance/${img}`}
        alt={items[i].title}
      />
      <h2>{items[i].title}</h2>
      <p>{items[i].text}</p>
    </div>
  );

  return (
    <div className="page-finance">
      <div className="d-flex justify-content-center align-items-center img-container position-relative">
        <h1 className="display-4 text-white fw-bold text-header">{t("hero")}</h1>
        <div className="bg-black bg-opacity-25 w-100 h-100 position-absolute"></div>
      </div>
      <div className="container mt-5">
        <p className="text-blue fs-5 mb-2">{t("intro")}</p>
        <div className="row text-blue text-center flex justify-content-center align-items-center">
          {card(0, "finance1.jpeg")}
          {card(1, "finance3.jpeg")}
          {card(2, "finance4.jpeg")}
        </div>
        <div className="row text-blue text-center">
          {card(3, "finance2.jpeg")}
          <div className="col-12 p-5 col-lg-4"></div>
          {card(4, "finance5.jpeg")}
        </div>
      </div>
    </div>
  );
}
