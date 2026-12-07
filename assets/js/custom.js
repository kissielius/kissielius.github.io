const forma = document.getElementById("kontaktu-forma");
const siusti = document.getElementById("siusti");
const laukai = forma.querySelectorAll("input[required]");

function atnaujintiMygtuka() {
  for (const laukas of laukai) {
    if (laukas.value.trim() === "" || !laukas.validity.valid) {
      siusti.disabled = true;
      return;
    }
  }

  siusti.disabled = false;
}
forma.addEventListener("input", atnaujintiMygtuka);
forma.addEventListener("submit", function (ivykis) {
  ivykis.preventDefault();

  const laukai = forma.elements;

  const duomenys = {
    vardas: laukai.vardas.value.trim(),
    pavarde: laukai.pavarde.value.trim(),
    pastas: laukai.pastas.value.trim(),
    telefonas: laukai.telefonas.value.trim(),
    adresas: laukai.adresas.value.trim(),
    dizainas: laukai.dizainas.valueAsNumber,
    turinys: laukai.turinys.valueAsNumber,
    navigacija: laukai.navigacija.valueAsNumber
  };

  console.log(duomenys);

  const vidurkis = (duomenys.dizainas + duomenys.turinys + duomenys.navigacija) / 3;
  const rezultatas = document.getElementById("formos-rezultatas");

  const eilutes = [
    `Vardas: ${duomenys.vardas}`,
    `Pavardė: ${duomenys.pavarde}`,
    `El. paštas: ${duomenys.pastas}`,
    `Tel. numeris: ${duomenys.telefonas}`,
    `Adresas: ${duomenys.adresas}`,
    `Svetainės dizainas: ${duomenys.dizainas}`,
    `Turinio aiškumas: ${duomenys.turinys}`,
    `Navigacija: ${duomenys.navigacija}`
  ];

  rezultatas.replaceChildren();

  for (const eilute of eilutes) {
    const pastraipa = document.createElement("p");
    pastraipa.textContent = eilute;
    rezultatas.appendChild(pastraipa);
  }

  const suvestine = document.createElement("strong");
  suvestine.textContent = `${duomenys.vardas} ${duomenys.pavarde}: ${vidurkis.toFixed(2)}`;
  rezultatas.appendChild(suvestine);
});

atnaujintiMygtuka();