// Lectura de perfiles del equipo desde Firestore vía su API REST (fetch),
// del lado servidor. No usa el SDK de Firebase (evita inflar el bundle).
//
// Estructura real de la colección "aboutUs" (un documento por persona):
//   - doc id:    prefijo de orden + nombre, ej. "aMaxSantamaria", "bEnriqueBertoglia"
//   - ImagenUrl: string (URL de la foto)
//   - titulo:    array de { en, es }  -> cargo/título (normalmente 1 elemento)
//   - info:      array de { en, es }  -> párrafos de la biografía
//   - nombre:    (opcional) string o { en, es } -> nombre a mostrar; si falta,
//                se deriva del doc id.

export type TeamProfile = {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string[];
};

// Valor tipado de Firestore REST (stringValue, arrayValue, mapValue, ...)
type FsValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  arrayValue?: { values?: FsValue[] };
  mapValue?: { fields?: Record<string, FsValue> };
};
type FsDocument = { name: string; fields?: Record<string, FsValue> };

function valToString(v?: FsValue): string {
  if (!v) return "";
  if (typeof v.stringValue === "string") return v.stringValue;
  if (v.integerValue != null) return String(v.integerValue);
  if (v.doubleValue != null) return String(v.doubleValue);
  return "";
}

// De un valor { en, es } (mapValue) o un string plano, devuelve el idioma pedido.
function localized(v: FsValue | undefined, locale: string): string {
  if (!v) return "";
  const map = v.mapValue?.fields;
  if (map) {
    const wanted = valToString(map[locale]);
    if (wanted.trim()) return wanted;
    // fallback al otro idioma disponible
    const other = valToString(map.es) || valToString(map.en);
    return other;
  }
  return valToString(v);
}

// Aplana un array de { en, es } al idioma pedido.
function localizedList(v: FsValue | undefined, locale: string): string[] {
  const values = v?.arrayValue?.values;
  if (!values) {
    const single = localized(v, locale);
    return single ? [single] : [];
  }
  return values.map((item) => localized(item, locale)).filter(Boolean);
}

// Nombre de respaldo a partir del doc id: quita el prefijo de orden (1 letra
// minúscula) y separa camelCase.  "aMaxSantamaria" -> "Max Santamaria".
function nameFromId(id: string): string {
  const stripped = /^[a-z][A-Z]/.test(id) ? id.slice(1) : id;
  return stripped
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
}

function profileName(
  fields: Record<string, FsValue>,
  id: string,
  locale: string
): string {
  const n = localized(fields.nombre ?? fields.name, locale);
  return n.trim() ? n : nameFromId(id);
}

/**
 * Devuelve los perfiles del equipo (excepto el CEO, que es fijo en la página)
 * desde Firestore, en el idioma pedido. Ordenados por doc id (prefijo a/b/c...).
 * [] si falta configuración o ante cualquier error (nunca rompe el render).
 */
export async function getTeamProfiles(locale: string): Promise<TeamProfile[]> {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const apiKey = process.env.FIREBASE_API_KEY;
  const collection = process.env.FIREBASE_PROFILES_COLLECTION;
  if (!projectId || !apiKey || !collection) return [];

  const url =
    `https://firestore.googleapis.com/v1/projects/${projectId}` +
    `/databases/(default)/documents/${encodeURIComponent(collection)}?key=${apiKey}`;

  try {
    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) {
      console.error("Firestore REST error:", res.status, await res.text());
      return [];
    }
    const data = (await res.json()) as { documents?: FsDocument[] };
    const docs = data.documents ?? [];

    const profiles = docs
      .map((doc) => {
        const fields = doc.fields ?? {};
        const id = doc.name.split("/").pop() ?? "";
        const role = localizedList(fields.titulo, locale).join(" · ");
        return {
          id,
          name: profileName(fields, id, locale),
          role,
          image: valToString(fields.ImagenUrl ?? fields.imagenUrl ?? fields.imagen),
          bio: localizedList(fields.info, locale),
        } as TeamProfile;
      })
      // El CEO (Max) es fijo en la página: lo excluimos para no duplicarlo.
      .filter(
        (p) =>
          p.role.toUpperCase() !== "CEO" &&
          !/maxsantamaria/i.test(p.id)
      )
      // Orden por doc id (los prefijos a/b/c... definen el orden deseado).
      .sort((a, b) => a.id.localeCompare(b.id));

    return profiles;
  } catch (err) {
    console.error("Error leyendo perfiles de Firestore (REST):", err);
    return [];
  }
}
