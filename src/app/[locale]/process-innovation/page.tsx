import { setRequestLocale, getTranslations } from "next-intl/server";

type Item = { title: string; text: string };

export default async function ProcessInnovationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("process");
  const items = t.raw("items") as Item[];

  return (
    <div className="page-process">
      <div className="d-flex justify-content-center align-items-center img-container position-relative">
        <h1 className="display-4 text-white fw-bold text-header">{t("hero")}</h1>
        <div className="bg-black bg-opacity-25 w-100 h-100 position-absolute"></div>
      </div>
      <div className="container mt-5">
        <p className="text-blue fs-5">{t("intro")}</p>
        <div className="row text-blue text-center">
          <div className="col-12 col-lg-4 p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="img-fluid rounded-circle"
              src="/Area de Especialidad/Process/process1.png"
              alt={items[0].title}
            />
            <h2>{items[0].title}</h2>
            <p>{items[0].text}</p>
          </div>
          <div className="col-12 col-lg-4 p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="img-fluid rounded-circle"
              src="/Area de Especialidad/Process/process2.png"
              alt={items[1].title}
            />
            <h2>{items[1].title}</h2>
            <p>{items[1].text}</p>
          </div>
          <div className="col-12 col-lg-4 p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="img-fluid rounded-circle"
              src="/Area de Especialidad/Process/process3.png"
              alt={items[2].title}
            />
            <h2>{items[2].title}</h2>
            <p>{items[2].text}</p>
          </div>
        </div>
        <div className="row text-blue text-center">
          <div className="col-12 col-lg-4 p-5 pt-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="img-fluid rounded-circle"
              src="/Area de Especialidad/Process/process4.png"
              alt={items[3].title}
            />
            <h2>{items[3].title}</h2>
            <p>{items[3].text}</p>
          </div>
          <div className="col-12 col-lg-4"></div>
          <div className="col-12 col-lg-4 p-5 pt-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="img-fluid rounded-circle"
              src="/Images/Max Photo.png"
              alt={items[4].title}
            />
            <h2>{items[4].title}</h2>
            <p>{items[4].text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
