import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Redirecciones 301 desde las rutas antiguas de ASP.NET MVC (/Home/...)
    // hacia las nuevas rutas de Next.js, para no perder enlaces ni SEO.
    const map = {
      "/Home/Index": "/",
      "/Home/Nosotros": "/nosotros",
      "/Home/IndexArea": "/areas",
      "/Home/TalentManagement": "/talent-management",
      "/Home/ProcessInnovation": "/process-innovation",
      "/Home/FinanceAudit": "/finance-audit",
      "/Home/Outsourcing": "/outsourcing",
      "/Home/Perfiles": "/perfiles",
      "/Home/IndexAdwise": "/adwise-university",
      "/Home/Contacto": "/contacto",
    };
    const rules = Object.entries(map).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
    rules.push({ source: "/Home", destination: "/", permanent: true });
    return rules;
  },
};

export default withNextIntl(nextConfig);
