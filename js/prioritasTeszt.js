import { prioritas } from "./fuggvenyek.js";

export function tesztesetek() {
  console.assert(
    prioritas("2026-01-19", true, "2026-03-19") != "Kész",
    "Hibaaa",
  );
}
