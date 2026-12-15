import { test } from "node:test";
import assert from "node:assert/strict";
import { primaryLinks, phoneLink } from "../src/data/links.ts";

test("botões principais na ordem WhatsApp, Site, E-mail, LinkedIn", () => {
  assert.deepEqual(
    primaryLinks.map((link) => link.label),
    ["WhatsApp", "Site", "E-mail", "LinkedIn"],
  );
});

test("cada botão aponta para o destino certo", () => {
  assert.deepEqual(
    primaryLinks.map((link) => link.href),
    [
      "https://wa.me/5527999600899",
      "/",
      "mailto:humberto@posteroconsultoria.com.br",
      "https://www.linkedin.com/in/humberto-gomes-ferreira/",
    ],
  );
});

test("links externos abrem em nova aba; internos não", () => {
  assert.deepEqual(
    primaryLinks.map((link) => link.external),
    [true, false, false, true],
  );
});

test("telefone secundário liga para o número com DDI", () => {
  assert.equal(phoneLink.href, "tel:+5527999600899");
  assert.equal(phoneLink.label, "(27) 99960-0899");
});
