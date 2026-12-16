import type { ReactNode } from "react";

// Layout raíz obligatorio. El <html>/<body> real se renderiza en
// app/[locale]/layout.tsx, donde se conoce el idioma activo.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
