import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="py-5 mt-auto">
      <p className="text-center text-blue">
        {t("copyright", { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
