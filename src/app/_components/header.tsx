/* Topo de todas as páginas: marca em texto (não há logo) e atalhos para Sobre, Serviços e Contato */
import { PawPrint } from "lucide-react";
import Link from "next/link";
import { site } from "../../config/site";

const atalhos = [
  { nome: "Sobre", href: "/#sobre" },
  { nome: "Serviços", href: "/#servicos" },
  { nome: "Contato", href: "/contatos" },
];

export function Header() {
  return (
    <header className="bg-white text-gray-900 border-b border-gray-200">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-x-2">
        <Link href="/" className="inline-flex items-center gap-2 min-h-[44px] text-lg font-bold">
          <PawPrint className="w-6 h-6 text-[#C0392B]" aria-hidden="true" />
          {site.name}
        </Link>
        <nav aria-label="Principal">
          <ul className="flex sm:gap-1 -mx-1.5 sm:mx-0">
            {atalhos.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="inline-flex items-center min-h-[44px] px-1.5 sm:px-3 hover:underline underline-offset-4">{a.nome}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
/* Fim de header.tsx */
