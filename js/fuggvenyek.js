function megjelenitEgy(adat = { feladat, hatarido, kesz }, ulElem, maiDatum) {
  let jelzes = "";
  if (adat.kesz) {
    jelzes = "∟"; //pipa helyett
  } else {
    jelzes = "!";
  }
  let fontos = prioritas(adat.hatarido, adat.kesz, maiDatum);

  let kod = `
    <li class="${fontos}">
        <span>${adat.feladat}</span>
        <span>${adat.hatarido}</span>
        <span>${jelzes}</span>
        <span>${fontos}</span>
    </li>
    `;
  ulElem.innerHTML += kod;
}

export function megjelenit(TEENDOK, ulElem, maiDatum) {
  for (let index = 0; index < TEENDOK.length; index++) {
    megjelenitEgy(TEENDOK[index], ulElem, maiDatum);
  }
}

export function esemenykezelok(TEENDOK, ulElem, maiDatum) {
  const KESZ = document.getElementById("kesz");
  const NINCSKESZ = document.getElementById("nincsKesz");
  const OSSZES = document.getElementById("osszes");
  KESZ.addEventListener("click", function () {
    const SZURT = TEENDOK.filter(function (a) {
      return a.kesz == true;
    });
    ulElem.innerHTML = "";
    megjelenit(SZURT, ulElem, maiDatum);
  });
  NINCSKESZ.addEventListener("click", function () {
    const SZURT = TEENDOK.filter(function (a) {
      return a.kesz == false;
    });
    ulElem.innerHTML = "";
    megjelenit(SZURT, ulElem, maiDatum);
  });
  OSSZES.addEventListener("click", function () {
    ulElem.innerHTML = "";
    megjelenit(TEENDOK, ulElem, maiDatum);
  });
}

export function prioritas(hatarido, kesz, maiDatum) {
  const DATUMHATARIDO = new Date(hatarido);
  const DATUMMAI = new Date(maiDatum);
  let kulonbseg = (DATUMHATARIDO - DATUMMAI) / 1000 / 60 / 60 / 24;
  if (kesz) {
    return "Kész";
  } else if (kulonbseg < 0) {
    return "Lejárt";
  } else if (kulonbseg <= 2) {
    return "Sürgős";
  } else if (kulonbseg <= 4) {
    return "Közepes";
  } else {
    return "Ráér";
  }
}
