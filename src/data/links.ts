// Extensão .ts explícita: o node --test importa este arquivo sem bundler.
import { contact, phoneIntl } from "./content.ts";

export type LinkItem = { label: string; detail: string; href: string; external: boolean };

export const primaryLinks: LinkItem[] = [
  { label: "WhatsApp", detail: "Mande uma mensagem", href: `https://wa.me/${phoneIntl}`, external: true },
  { label: "Site", detail: contact.site, href: "/", external: false },
  { label: "E-mail", detail: contact.email, href: `mailto:${contact.email}`, external: false },
  { label: "LinkedIn", detail: contact.name, href: contact.linkedin, external: true },
];

export const phoneLink = { label: contact.phone, href: `tel:+${phoneIntl}` };
