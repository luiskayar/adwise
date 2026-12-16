import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Aplica el middleware a todas las rutas excepto API, archivos internos de
  // Next y archivos estáticos (que contienen un punto, p. ej. .png, .jpg).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
