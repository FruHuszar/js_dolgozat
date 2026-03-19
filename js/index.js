import { TEENDOK } from "./adat.js";
import { megjelenit, esemenykezelok, prioritas } from "./fuggvenyek.js";
import { tesztesetek } from "./prioritasTeszt.js";

let ulElem = document.querySelector("ul");
let ma = "2026-03-19";
let maiDatum = new Date(ma);
megjelenit(TEENDOK, ulElem, maiDatum);
esemenykezelok(TEENDOK, ulElem, maiDatum);

tesztesetek();
