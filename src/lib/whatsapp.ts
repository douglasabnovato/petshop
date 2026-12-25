/* Monta o link do WhatsApp com a mensagem codificada (antes o texto ia sem codificar e com erro de digitação) */
import { site } from "../config/site";

/* Link wa.me com a mensagem informada. Na demonstração vai sem número: a pessoa escolhe a conversa, e ninguém de fora recebe */
export function whatsappLink(message = "Olá, vim pelo site e gostaria de mais informações.", demo: boolean = site.isDemo): string {
  return `https://wa.me/${demo ? "" : site.whatsapp}?text=${encodeURIComponent(message)}`;
}
/* Fim de whatsapp.ts */
