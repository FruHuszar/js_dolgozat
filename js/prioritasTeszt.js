import { prioritas } from "./fuggvenyek.js";

export function tesztesetek() {
  console.assert(
    prioritas("2026-01-19", true, "2026-03-19") == "Kész",
    "Hiba: Az elvégzett feladatot rossz kategóriába sorolja",
  );
  console.assert(
    prioritas("2026-01-19", false, "2026-01-19") == "Sürgős",
    "Hiba: Az aznapi feladatot nem érzi sürgősnek",
  );
  console.assert(
    prioritas("2026-03-18", false, "2026-03-19") == "Lejárt",
    "Hiba: A múltbéli nem kész feladatot hibásan jeleníti meg.",
  );
  console.assert(
    prioritas("1750-03-18", false, "2026-03-19") == "Hiba",
    "Hiba: Az irreálisan régi feladatot nem jelzi hibásnak: 1750-03-18.",
  );
  console.assert(
    prioritas("2026-05-19", false, "2026-03-19") == "Ráér",
    "Hiba: A messzi feladatot nem érzi ráérősnek",
  );
  console.assert(
    prioritas("2026-03-19", false, "2026-03-16") == "Közepes",
    "Hiba: A közepeset rosszul számolja",
  );
  console.assert(
    prioritas("2026-03-16", false, "2026-12-19") == "Hiba",
    "Hiba: Jövőbeli dátumot meg tudunk adni a mai dátumnak",
  );
  console.assert(
    prioritas("0226-03-16", false, "2026-13-19") == "Hiba",
    "Hiba: Hibás dátumformátum elfogadott: 0226-03-16",
  );
  console.assert(
    prioritas("16-03-2026", false, "17-03-2026") == "Sürgős",
    "Hiba: Fordított dátumformátum nem elfogadott: 16-03-2026",
  );
}
