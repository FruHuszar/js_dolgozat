function megjelenitEgy(adat = { feladat, hatarido, kesz }, ulElem) {
  let kod = `
    <li>
        <span>${adat.feladat}</span>
        <span>${adat.hatarido}</span>
        <span>${adat.kesz}</span>
    </li>
    `;
  ulElem.innerHTML += kod;
}

export function megjelenit(TEENDOK, ulElem) {
  for (let index = 0; index < TEENDOK.length; index++) {
    megjelenitEgy(TEENDOK[index], ulElem);
  }
}
