/**
 * Actualiza SOLO la foto (ImagenUrl) de Enrique en Firestore, sin tocar su
 * biografía ni su cargo (usa merge: true).
 *
 * Requisitos (ver add-member.mjs para el detalle):
 *   1) npm install --save-dev firebase-admin
 *   2) scripts/serviceAccount.json  (clave privada desde la consola de Firebase)
 *
 * Ejecutar:
 *   node scripts/set-enrique-photo.mjs
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const __dirname = dirname(fileURLToPath(import.meta.url));

const DOC_ID = "bEnriqueBertoglia";
const NUEVA_FOTO =
  "https://raw.githubusercontent.com/DeinsaGlobal/imagenes_deinsa/main/enrique.jpg";

let serviceAccount;
try {
  serviceAccount = JSON.parse(
    readFileSync(resolve(__dirname, "serviceAccount.json"), "utf8")
  );
} catch {
  console.error(
    "\n❌ Falta scripts/serviceAccount.json (clave privada de Firebase).\n"
  );
  process.exit(1);
}

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

try {
  await db
    .collection("aboutUs")
    .doc(DOC_ID)
    .set({ ImagenUrl: NUEVA_FOTO }, { merge: true });
  console.log(`\n✅ Foto de Enrique actualizada.\n   ${NUEVA_FOTO}\n`);
} catch (e) {
  console.error("\n❌ Error escribiendo en Firestore:", e.message, "\n");
  process.exit(1);
}

process.exit(0);
