/**
 * Agrega / actualiza al señor Enrique Margery en la colección "aboutUs".
 *
 * Pensado para GOOGLE CLOUD SHELL (ya autenticado como dueño del proyecto,
 * no requiere clave de servicio). También funciona en local si defines
 * GOOGLE_APPLICATION_CREDENTIALS apuntando a un serviceAccount.json.
 *
 * Uso en Cloud Shell:
 *   npm install firebase-admin
 *   node add-enrique.mjs
 */

import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

initializeApp({
  credential: applicationDefault(),
  projectId: "adwise-27dda",
});
const db = getFirestore();

const ENRIQUE = {
  nombre: "Enrique Margery Bertoglia",

  // Foto desde GitHub (la de Firebase Storage daba 402 por el plan gratuito).
  ImagenUrl:
    "https://raw.githubusercontent.com/DeinsaGlobal/imagenes_deinsa/main/enrique.jpg",

  titulo: [
    {
      es: "Conferencista & Director del Programa",
      en: "Lecturer & Program Director",
    },
  ],

  info: [
    {
      es: "Enrique Margery Bertoglia, PhD Director Asociado de la Práctica de Innovación en Capital Humano en Adwise Corporate Advisory.",
      en: "Enrique Margery Bertoglia, PhD Associate Director of the Human Capital Innovation Practice at Adwise Corporate Advisory.",
    },
    {
      es: "Enrique Margery aporta una gran experiencia en innovación educativa y desarrollo organizacional a Adwise. Con un doctorado en Educación y una licenciatura en Ingeniería, Enrique es un experto en metacognición, aprendizaje colaborativo y pedagogía de la compasión. Su experiencia como asesor pedagógico en el Tecnológico de Monterrey y su liderazgo en The Training Lab subrayan su profundo conocimiento en el diseño e implementación de programas de formación de vanguardia.",
      en: "Enrique Margery brings extensive experience in educational innovation and organizational development to Adwise. With a PhD in Education and a bachelor's degree in Engineering, Enrique is an expert in metacognition, collaborative learning, and compassion pedagogy. His experience as a pedagogical advisor at Tecnológico de Monterrey and his leadership at The Training Lab underline his deep knowledge in the design and implementation of cutting-edge training programs.",
    },
    {
      es: 'Como autor de "Coaching Tools" y "Act to Think", Enrique ofrece herramientas prácticas para el desarrollo profesional y la gestión del talento. Su enfoque innovador se refleja en su trabajo con el modelo de conceptos umbral (TC), aplicado tanto a la enseñanza universitaria como a la formación corporativa. Su experiencia en procesos ágiles, evaluación de competencias y coaching apreciativo lo convierten en un valioso activo para impulsar la transformación y el crecimiento dentro de las organizaciones.',
      en: 'As the author of "Coaching Tools" and "Act to Think", Enrique offers practical tools for professional development and talent management. His innovative approach is reflected in his work with the threshold concepts (TC) model, applied to both university teaching and corporate training. His experience in agile processes, competency assessment and appreciative coaching make him a valuable asset in driving transformation and growth within organizations.',
    },
    {
      es: "Conferencista TEDx y colaborador con instituciones académicas de renombre, Enrique aporta una visión global y una pasión por la innovación educativa que enriquece la práctica de capital humano de Adwise. Su capacidad para diseñar programas de desarrollo a medida, basados en la detección de alto potencial y el desarrollo de conocimiento situado, garantiza soluciones efectivas adaptadas a las necesidades de cada cliente.",
      en: "A TEDx speaker and collaborator with renowned academic institutions, Enrique brings a global vision and a passion for educational innovation that enriches Adwise's human capital practice. Its ability to design tailored development programs, based on the detection of high potential and the development of situated knowledge, guarantees effective solutions adapted to the needs of each client.",
    },
  ],
};

try {
  await db.collection("aboutUs").doc("bEnriqueBertoglia").set(ENRIQUE);
  console.log("\n✅ Enrique guardado en aboutUs/bEnriqueBertoglia (con foto nueva).\n");
} catch (e) {
  console.error("\n❌ Error escribiendo en Firestore:", e.message, "\n");
  process.exit(1);
}

process.exit(0);
