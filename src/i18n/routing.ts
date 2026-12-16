import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Idiomas disponibles
  locales: ["es", "en"],
  // Idioma por defecto (español, sin prefijo en la URL)
  defaultLocale: "es",
  // "as-needed": el idioma por defecto no lleva prefijo (/nosotros),
  // el inglés sí (/en/nosotros). Mantiene las URLs ES existentes.
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
