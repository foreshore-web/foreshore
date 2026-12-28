/* Run with: node --test src/lib/format.test.mjs */
import assert from "node:assert/strict";
import test from "node:test";
import { matchesSearch } from "./format.ts";

test("matchesSearch", () => {
  const fields = ["Belfast Disc Golf", "E-commerce", "Web app"];
  for (const q of ["", "  ", "disc", "GOLF bel", "ecommerce", "e-commerce", "webapp", "web app"]) assert.ok(matchesSearch(q, fields), q);
  for (const q of ["olf", "disc dental"]) assert.ok(!matchesSearch(q, fields), q);
});
