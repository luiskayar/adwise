import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import NosotrosTimeline from "@/components/NosotrosTimeline";
import Collapsible from "@/components/Collapsible";
import { getTeamProfiles } from "@/lib/profiles";

type Valor = { title: string; items: string[] };

export default async function NosotrosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nosotros");
  const ceoParagraphs = t.raw("ceoParagraphs") as string[];
  const valores = t.raw("valores") as Valor[];
  // Perfiles adicionales del equipo desde Firestore (si está configurado).
  const team = await getTeamProfiles(locale);

  return (
    <div className="page-nosotros">
      {/* CEO MAX */}
      <section>
        <div className="text-center p-5">
          <h1 className="text-blue display-3">{t("title")}</h1>
        </div>
        <div className="divContainer text-blue">
          <div className="divPhoto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Images/Max Photo.png" alt="Max Santamaría Gutiérrez" />
          </div>
          <div className="divContaienrText">
            <h2 className="display-4 fw-bold">{t("ceoHeading")}</h2>
            {ceoParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* OTROS PERFILES DEL EQUIPO (desde Firestore, si existen) */}
      {team.map((p, idx) => (
        <section key={p.id}>
          <div
            className={`divContainer text-blue${
              idx % 2 === 1 ? " flex-row-reverse" : ""
            }`}
          >
            {p.image && (
              <div className="divPhoto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.name} />
              </div>
            )}
            <div className="divContaienrText">
              {p.name && <h2 className="display-4 fw-bold">{p.name}</h2>}
              {p.role && <h3 className="fw-bold mb-3 text-blue">{p.role}</h3>}
              {p.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* IMAGE INFORMATION */}
      <section className="backgroundInfo d-flex justify-content-center align-items-center">
        <h2 className="textAppear text-white display-3">{t("infoHeading")}</h2>
      </section>

      {/* PROYECTOS / TIMELINE */}
      <section className="d-flex flex-column justify-content-center align-items-center">
        <NosotrosTimeline />

        <div className="divProyectosText d-flex flex-column justify-content-center align-items-center w-100 p-5 text-center">
          <h2 className="w-25 pb-5">{t("timelineQuote")}</h2>
          <Link
            className="w-25 backgroundBlue fw-bold text-white d-flex justify-content-between align-items-center ps-5 pe-3 text-decoration-none"
            href="/perfiles"
          >
            {t("seeMoreLink")}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Images/right arrow white.png" alt="" />
          </Link>
        </div>
      </section>

      {/* MISIÓN */}
      <section className="p-2 mb-5">
        <div className="divCointainerMision bg-white d-flex">
          <div className="divMisionText w-50 d-flex flex-column justify-content-center align-items-start p-5">
            <h2 className="display-4 fw-bold">{t("mision.title")}</h2>
            <p className="display-6">{t("mision.text")}</p>
          </div>
          <div className="divImageMision p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="imageMisiones"
              src="/Images/ImageMisionesNosotros.png"
              alt={t("mision.title")}
            />
          </div>
        </div>
      </section>

      {/* VISIÓN */}
      <section className="p-2">
        <div className="backgroundBlue divCointainerVision d-flex">
          <div className="divVisionImage w-50 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="imageVision"
              src="/Images/Image Vision Nosotros.png"
              alt={t("vision.title")}
            />
          </div>
          <div className="divVisionText d-flex flex-column justify-content-center align-items-start text-white p-5">
            <h2 className="display-4 fw-bold">{t("vision.title")}</h2>
            <p className="display-6">{t("vision.text")}</p>
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className="d-flex flex-column justify-content-center align-items-center py-5">
        <h2 className="colorBlue fw-bold display-4">{t("valoresTitle")}</h2>
        {valores.map((val) => (
          <Collapsible key={val.title} title={val.title}>
            {val.items.map((it, idx) => (
              <li className="mt-2" key={idx}>
                {it}
              </li>
            ))}
          </Collapsible>
        ))}
      </section>

      {/* RESPONSABILIDAD SOCIAL */}
      <section className="d-flex flex-column justify-content-center align-items-center w-auto">
        <h2 className="colorBlue p-1 display-4 fw-bold">{t("rscTitle")}</h2>
        <div className="p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="img-fluid"
            src="/Images/responsabilidad Image Nosotros.png"
            alt={t("rscTitle")}
          />
        </div>
      </section>
    </div>
  );
}
