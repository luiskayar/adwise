import { setRequestLocale, getTranslations } from "next-intl/server";
import Collapsible from "@/components/Collapsible";
import LogoSlider from "@/components/LogoSlider";

type Project = { title: string; items: { text: string; bold?: boolean }[] };

const clientes = [
  ["3M Logo.png", "Logo 3m"],
  ["American Logo.png", "Logo American"],
  ["Avon Logo.png", "Logo Avon"],
  ["Bac Logo.png", "Logo Bac"],
  ["Banapis Logo.png", "Logo Banapis"],
  ["Banco Nacionl Logo.png", "Logo Nacional"],
  ["Bimbo Logo.png", "Logo Bimbo"],
  ["Bn brana Logo.png", "Logo Bn brana"],
  ["Bureau Logo.png", "Logo Bureau"],
  ["Cargill Logo.png", "Logo Cargill"],
  ["CBM Logo.png", "Logo CBM"],
  ["Cemex Logo.png", "Logo Cemex"],
  ["CITI Logo.png", "Logo CITI"],
  ["Continental Logo.png", "Logo Contiental"],
  ["DHL Logo.png", "Logo DHL"],
  ["Emsula Logo.png", "Logo Emsula"],
  ["Henkel Logo.png", "Logo Henkel"],
  ["HSBC Logo.png", "Logo HSBC"],
  ["Kattan Logo.png", "Logo Kattan"],
  ["LG Logo.png", "Logo LG"],
  ["Lovable Logo.png", "Logo Lovable"],
  ["Monge Logo.png", "Logo Monge"],
  ["Pacific Logo.png", "Logo Pacific"],
  ["Protect Logo.png", "Logo Protect"],
  ["Roble Logo.png", "Logo Roble"],
  ["Sab Logo.png", "Logo Sab"],
  ["Schneider Logo.png", "Logo Schenider"],
  ["Sysde Logo.png", "Logo Sysde"],
  ["UCR Logo.png", "Logo UCR"],
  ["VF Logo.png", "Logo VF"],
  ["Walmart Logo.png", "Logo Walmart"],
].map(([file, alt]) => ({ src: `/Perfiles Images/Clientes/${file}`, alt }));

const partners = [
  ["Aulasneo.png", "Logo Aulasneo"],
  ["Deinsa.png", "Logo Deinsa"],
  ["El siglo.png", "Logo El Siglo"],
  ["Otek.png", "Logo Otek"],
  ["Terra.png", "Logo Terra"],
  ["Weknow.png", "Logo Weknow"],
].map(([file, alt]) => ({ src: `/Perfiles Images/Partners/${file}`, alt }));

export default async function PerfilesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("perfiles");
  const projects = t.raw("projects") as Project[];

  return (
    <div className="page-perfiles">
      <section className="backgroundProyecto d-flex justify-content-center align-items-center">
        <h1 className="text-white fw-bold">{t("title")}</h1>
      </section>

      <section className="d-flex flex-column justify-content-center align-items-center pb-5">
        <div className="divTextPerfil fs-4 text-blue p-5">
          <p style={{ textAlign: "justify" }}>{t("intro")}</p>
        </div>

        {projects.map((p, i) => (
          <Collapsible
            key={i}
            title={p.title}
            innerClassName="divButtonPerfil d-flex flex-column justify-content-center align-items-center w-50 p-2"
            ulClassName="ulList text-start w-100 p-1"
          >
            {p.items.map((it, idx) => (
              <li key={idx} className={it.bold ? "fw-bold" : undefined}>
                {it.text}
              </li>
            ))}
          </Collapsible>
        ))}
      </section>

      <section className="d-flex flex-column justify-content-center align-items-center sectionClients">
        <h2 className="p-5 text-blue">{t("clientsTitle")}</h2>
        <LogoSlider
          logos={clientes}
          speed={4}
          trackClassName="moveClients client-move"
          boxClassName="client-box"
          logoClassName="client-logo"
        />
      </section>

      <section className="d-flex flex-column justify-content-center align-items-center sectionPartners">
        <h2 className="p-5 text-blue">{t("partnershipTitle")}</h2>
        <LogoSlider
          logos={partners}
          speed={3}
          trackClassName="move partner-move"
          boxClassName="box"
          logoClassName="partnershipLogo"
        />
      </section>
    </div>
  );
}
