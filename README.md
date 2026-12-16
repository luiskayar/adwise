# Adwise Corporate Advisory — Next.js

Migración del sitio corporativo **Adwise US** (originalmente ASP.NET MVC) a **Next.js 15** (App Router, TypeScript).

## Requisitos

- Node.js 18.18+ (probado con Node 20)

## Puesta en marcha

```bash
npm install          # instalar dependencias
npm run dev          # desarrollo en http://localhost:3000
# o bien:
npm run build        # compilar para producción
npm start            # servir la build en http://localhost:3000
```

## Estructura

```
src/
  app/
    layout.tsx              # Layout raíz: navbar, footer, botón WhatsApp
    page.tsx                # Inicio (Home)
    nosotros/               # Nosotros (CEO, timeline, misión/visión/valores, RSC)
    areas/                  # Áreas de Especialidad
    talent-management/      # Talent Management
    process-innovation/     # Process Innovation
    finance-audit/          # Finance & Audit
    outsourcing/            # Outsourcing
    perfiles/               # Perfiles (proyectos + carruseles de clientes/partners)
    adwise-university/      # Adwise University
    contacto/               # Contacto (formulario)
    api/contact/route.ts    # Envío de correo del formulario (nodemailer)
    globals.css             # Estilos migrados (Bootstrap + CSS propio)
  components/               # Navbar, Footer, WhatsappButton, ScrollRevealInit,
                            # Collapsible, NosotrosTimeline, LogoSlider, ContactForm
public/                     # Imágenes (Images, Area de Especialidad, Perfiles Images)
```

## Idiomas (ES / EN)

El sitio es bilingüe con **next-intl**. El español es el idioma por defecto y va
sin prefijo (`/nosotros`); el inglés lleva prefijo (`/en/nosotros`). El selector
de idioma (banderas 🇪🇸/🇺🇸) está en la barra de navegación.

Los textos viven en `messages/es.json` y `messages/en.json`. Para editar una
traducción, cambia la clave correspondiente en ambos archivos. La configuración
de idiomas está en `src/i18n/routing.ts`.

Estilos: **Bootstrap 5** + CSS propio migrado 1:1 desde el proyecto original. Las
rutas de imágenes se normalizaron a `/Images/...` (mayúscula inicial) para que
funcionen también en servidores con sistema de archivos sensible a mayúsculas
(Linux / Vercel).

## Correo del formulario de contacto

El endpoint `POST /api/contact` envía el correo por SMTP (Gmail) usando
`nodemailer`. Se configura con variables de entorno (ver `.env.example`):

| Variable             | Descripción                                             |
| -------------------- | ------------------------------------------------------- |
| `SMTP_HOST`          | Servidor SMTP (por defecto `smtp.gmail.com`)            |
| `SMTP_PORT`          | Puerto (por defecto `587`)                              |
| `EMAIL_FROM_ADDRESS` | Cuenta Gmail remitente (`adwiseusclientes@gmail.com`)   |
| `SMTP_PASSWORD`      | Contraseña de aplicación de Gmail (16 caracteres)       |
| `EMAIL_TO_ADDRESS`   | Destinatario (`sales@adwise.us`)                        |
| `EMAIL_SUBJECT`      | Asunto del correo                                       |

> La contraseña SMTP **solo vive en el servidor**; nunca se expone al cliente.
> Copia `.env.example` a `.env.local` y rellena `SMTP_PASSWORD`. Si ya existe la
> variable de entorno `SMTP_PASSWORD` en el sistema, Next.js la usa
> automáticamente (igual que hacía la app .NET original).
