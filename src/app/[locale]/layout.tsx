import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import "bootstrap/dist/css/bootstrap.min.css";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsappButton from "@/components/WhatsappButton";
import ScrollRevealInit from "@/components/ScrollRevealInit";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    title: "AdwiseUS",
    description: t("heroText"),
    icons: { icon: [{ url: "/favicon.png", type: "image/png", sizes: "32x32" }] },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body className="d-flex flex-column min-vh-100">
        <NextIntlClientProvider>
          <ScrollRevealInit />
          <Navbar />
          <div className="container-fluid">
            <main role="main" className="w-100 bg-primary">
              {children}
            </main>
          </div>
          <WhatsappButton />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
