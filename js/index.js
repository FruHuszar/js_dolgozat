import { TEENDOK } from "./adat.js";
import { megjelenit, esemenykezelok, prioritas } from "./fuggvenyek.js";

let ulElem = document.querySelector("ul");
const MAIDATUM = "2026.03.19";
megjelenit(TEENDOK, ulElem, MAIDATUM);
esemenykezelok(TEENDOK, ulElem);
