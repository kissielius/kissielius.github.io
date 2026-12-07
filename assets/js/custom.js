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
function formatuotiTelefona(laukas) {
  let skaitmenys = laukas.value.replace(/\D/g, "");

  if (skaitmenys.startsWith("370")) {
    skaitmenys = skaitmenys.slice(3);
  }

  skaitmenys = skaitmenys.slice(0, 8);

  if (skaitmenys.length === 0) {
    laukas.value = "";
  } else if (skaitmenys.length <= 3) {
    laukas.value = "+370 " + skaitmenys;
  } else {
    laukas.value = "+370 " + skaitmenys.slice(0, 3) + " " + skaitmenys.slice(3);
  }
}
function patikrintiLauka(laukas) {
  const reiksme = laukas.value.trim();
  let klaida = "";

  if (reiksme === "") {
    klaida = "Užpildyk šį lauką.";
  } else if (laukas.id === "vardas" || laukas.id === "pavarde") {
    if (!/^\p{L}+$/u.test(reiksme)) {
      klaida = "Galima įvesti tik raides.";
    }
  } else if (laukas.type === "email" && laukas.validity.typeMismatch) {
    klaida = "Įvesk el. paštą, pavyzdžiui, vardas@example.com.";
 } else if (laukas.id === "telefonas") {
  if (!/^\+370 6\d{2} \d{5}$/.test(reiksme)) {
    klaida = "Įvesk 8 skaitmenis. Pirmasis turi būti 6.";
  }
} else if (laukas.type === "number") {
    const balas = laukas.valueAsNumber;

    if (!Number.isInteger(balas) || balas < 1 || balas > 10) {
      klaida = "Įvesk sveikąjį skaičių nuo 1 iki 10.";
    }
  }

  laukas.setCustomValidity(klaida);
  laukas.classList.toggle("is-invalid", klaida !== "");

  let pranesimas = document.getElementById(laukas.id + "-klaida");

  if (!pranesimas) {
    pranesimas = document.createElement("div");
    pranesimas.id = laukas.id + "-klaida";
    pranesimas.className = "invalid-feedback";
    laukas.after(pranesimas);
    laukas.setAttribute("aria-describedby", pranesimas.id);
  }

  pranesimas.textContent = klaida;
}

function tikrintiPakeitima(ivykis) {
  const laukas = ivykis.target;

  if (laukas.matches("input[required]")) {
    patikrintiLauka(laukas);
    if (laukas.id === "telefonas" && ivykis.type === "input") {
  formatuotiTelefona(laukas);
}
    atnaujintiMygtuka();
  }
}

forma.addEventListener("input", tikrintiPakeitima);
forma.addEventListener("focusout", tikrintiPakeitima);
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
forma.addEventListener("reset", function () {
  for (const laukas of laukai) {
    laukas.setCustomValidity("");
    laukas.classList.remove("is-invalid");

    const pranesimas = document.getElementById(laukas.id + "-klaida");
    if (pranesimas) {
      pranesimas.textContent = "";
    }
  }

  document.getElementById("formos-rezultatas").replaceChildren();
  siusti.disabled = true;
});