import { contact } from "./content.ts";

export type LinkItem = { label: string; detail: string; href: string; external: boolean };

const phoneDigits = `55${contact.phone.replace(/\D/g, "")}`;

export const primaryLinks: LinkItem[] = [
  { label: "WhatsApp", detail: "Mande uma mensagem", href: `https://wa.me/${phoneDigits}`, external: true },
  { label: "Site", detail: "posteroconsultoria.com.br", href: "/", external: false },
  { label: "E-mail", detail: contact.email, href: `mailto:${contact.email}`, external: false },
  { label: "LinkedIn", detail: contact.name, href: contact.linkedin, external: true },
];

export const phoneLink = { label: contact.phone, href: `tel:+${phoneDigits}` };
