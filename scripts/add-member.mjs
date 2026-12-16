/**
 * Inserta (o actualiza) un miembro del equipo en la colección "aboutUs" de
 * Firestore, respetando la estructura bilingüe existente.
 *
 * ── CÓMO USARLO ───────────────────────────────────────────────────────────
 * 1) Instala la dependencia (una sola vez):
 *        npm install --save-dev firebase-admin
 *
 * 2) Consigue la clave de servicio (service account):
 *        Consola de Firebase  ->  ⚙ Configuración del proyecto
 *        ->  pestaña "Cuentas de servicio"
 *        ->  "Generar nueva clave privada"  ->  descarga un .json
 *    Guárdalo como:   scripts/serviceAccount.json
 *    (ya está en .gitignore, no se sube al repo).
 *
 * 3) Edita el objeto MIEMBRO de abajo con los datos reales.
 *
 * 4) Ejecútalo desde la carpeta del proyecto:
 *        node scripts/add-member.mjs
 *
 *    Vuelve a ejecutarlo cuando quieras: .set() CREA el documento si no existe
 *    y lo SOBRESCRIBE si ya existe (no duplica).
 * ──────────────────────────────────────────────────────────────────────────
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── 1. DOC ID ───────────────────────────────────────────────────────────────
// El prefijo de letra define el ORDEN en que aparecen (a = primero, b, c, d...).
// Ya existen: "aMaxSantamaria" (CEO, fijo) y "bEnriqueBertoglia" (Enrique, ya
// completo en la base de datos).  Para un socio NUEVO usa la siguiente letra
// libre, p. ej. "dNombreApellido".
//
// ⚠️ OJO: .set() SOBRESCRIBE el documento.  No uses aquí "bEnriqueBertoglia"
//    con datos de ejemplo o borrarías su biografía real.
const DOC_ID = "dNombreApellido"; // <-- CAMBIAR por el id del nuevo socio

// ── 2. DATOS DEL MIEMBRO ──────────────────────────────────────────────────────
// titulo e info son arrays de objetos { en, es }.
//   - titulo: el cargo (normalmente 1 elemento).
//   - info:   un elemento por cada PÁRRAFO de la biografía.
// nombre: campo extra para mostrar el nombre con acentos correctos.
// ImagenUrl: pon aquí el link de la foto (p. ej. tu GitHub Pages / raw.githubusercontent).
const MIEMBRO = {
  nombre: "Nombre Apellido", // <-- CAMBIAR

  // Link de GitHub (raw). Patrón: raw.githubusercontent.com/DeinsaGlobal/imagenes_deinsa/main/<ruta>
  // Los espacios en carpetas van como %20, p. ej. .../main/Imagenes%20Adwise/foto.jpg
  ImagenUrl: "https://raw.githubusercontent.com/DeinsaGlobal/imagenes_deinsa/main/foto.jpg", // <-- CAMBIAR

  titulo: [
    {
      es: "Cargo en español",
      en: "Role in English",
    },
  ],

  info: [
    {
      es: "PÁRRAFO 1 en español…",
      en: "Paragraph 1 in English…",
    },
    {
      es: "PÁRRAFO 2 en español…",
      en: "Paragraph 2 in English…",
    },
    // Agrega o quita objetos { es, en } según la cantidad de párrafos.
  ],
};
// ──────────────────────────────────────────────────────────────────────────────

// Freno de seguridad: evita guardar la plantilla sin rellenar.
const sinRellenar =
  DOC_ID === "dNombreApellido" ||
  MIEMBRO.nombre === "Nombre Apellido" ||
  MIEMBRO.ImagenUrl.includes("TU-USUARIO") ||
  JSON.stringify(MIEMBRO.info).includes("PÁRRAFO 1");
if (sinRellenar) {
  console.error(
    "\n⚠️  El script aún tiene datos de ejemplo. Edita DOC_ID y MIEMBRO con\n" +
      "   los datos reales del nuevo socio antes de ejecutarlo.\n"
  );
  process.exit(1);
}

const serviceAccountPath = resolve(__dirname, "serviceAccount.json");

let serviceAccount;
try {
  serviceAccount = JSON.parse(readFileSync(serviceAccountPath, "utf8"));
} catch {
  console.error(
    "\n❌ No encontré scripts/serviceAccount.json.\n" +
      "   Descárgalo desde la consola de Firebase (Configuración del proyecto →\n" +
      "   Cuentas de servicio → Generar nueva clave privada) y guárdalo ahí.\n"
  );
  process.exit(1);
}

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

try {
  await db.collection("aboutUs").doc(DOC_ID).set(MIEMBRO);
  console.log(`\n✅ Guardado: aboutUs/${DOC_ID}  (${MIEMBRO.nombre})`);
  console.log("   Recarga el sitio para verlo en la página Nosotros.\n");
} catch (e) {
  console.error("\n❌ Error escribiendo en Firestore:", e.message, "\n");
  process.exit(1);
}

process.exit(0);
