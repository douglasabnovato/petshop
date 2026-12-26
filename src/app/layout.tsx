/* Layout raiz: idioma pt-BR, metadados de SEO/redes sociais, dados estruturados PetStore, fonte Geist local (sem depender do Google Fonts no build) */
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { AosInit } from "./_components/aos-init";
import { Header } from "./_components/header";
import { site } from "../config/site";
import { jsonLdScript, petStoreJsonLd } from "../lib/jsonld";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — cuidado, carinho e atenção para o seu pet`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, locale: "pt_BR", type: "website", url: site.url, images: [{ url: "/cartao.jpg", width: 1200, height: 630, alt: "Pet Shop Dev: banho e tosa, veterinário, táxi pet e hotel. Site de demonstração." }] },
  twitter: { card: "summary_large_image" },
};

/* Roda antes do primeiro desenho: liga o estado inicial do AOS e desliga de novo se os scripts do app não chegarem em 2,5 s */
const aosAntesDaPintura = `document.documentElement.classList.add("aos-ativo");setTimeout(function(){if(!window.__aosPronto)document.documentElement.classList.remove("aos-ativo")},2500);`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: aosAntesDaPintura }} />
      </head>
      <body className={`${GeistSans.variable} font-sans antialiased`}>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-black focus:px-3 focus:py-2 focus:rounded">
          Pular para o conteúdo
        </a>
        {site.isDemo && (
          <aside aria-label="Aviso" className="bg-[#FFD449] text-black text-center text-sm px-4 py-2">
            <strong>Site de demonstração.</strong> A loja não existe, e o WhatsApp abre sem número.
          </aside>
        )}
        <Header />
        {children}
        <AosInit />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(petStoreJsonLd()) }} />
      </body>
    </html>
  );
}
/* Fim de layout.tsx */
