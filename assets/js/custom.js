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
    navigacija: laukai.navigacija.valueAsNumber,
  };

  console.log(duomenys);

  const vidurkis =
    (duomenys.dizainas + duomenys.turinys + duomenys.navigacija) / 3;
  const rezultatas = document.getElementById("formos-rezultatas");

  const eilutes = [
    `Vardas: ${duomenys.vardas}`,
    `Pavardė: ${duomenys.pavarde}`,
    `El. paštas: ${duomenys.pastas}`,
    `Tel. numeris: ${duomenys.telefonas}`,
    `Adresas: ${duomenys.adresas}`,
    `Svetainės dizainas: ${duomenys.dizainas}`,
    `Turinio aiškumas: ${duomenys.turinys}`,
    `Navigacija: ${duomenys.navigacija}`,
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
/* LD12 – įgūdžių pažangos lenta */

const igudziai = [
  { pavadinimas: "Neuroniniai tinklai", busena: "Planuojama", xp: 80 },
  { pavadinimas: "Vaizdų atpažinimas", busena: "Planuojama", xp: 70 },
  { pavadinimas: "Duomenų analizė su MATLAB", busena: "Mokomasi", xp: 50 },
  { pavadinimas: "SQL užklausos", busena: "Mokomasi", xp: 40 },
  { pavadinimas: "Programavimas su Python", busena: "Atlikta", xp: 60 },
  { pavadinimas: "HTML ir CSS pagrindai", busena: "Atlikta", xp: 40 },
];

const busenos = ["Planuojama", "Mokomasi", "Atlikta"];

const saugyklosRaktas = "ld12-igudziu-busenos";

function issaugotiBusenas() {
  const irasas = {};

  for (const igudis of igudziai) {
    irasas[igudis.pavadinimas] = igudis.busena;
  }

  localStorage.setItem(saugyklosRaktas, JSON.stringify(irasas));
}

function atkurtiBusenas() {
  const tekstas = localStorage.getItem(saugyklosRaktas);
  if (tekstas === null) return;

  let irasas;
  try {
    irasas = JSON.parse(tekstas);
  } catch {
    return;
  }

  if (irasas === null || typeof irasas !== "object") return;

  for (const igudis of igudziai) {
    const busena = irasas[igudis.pavadinimas];
    if (busenos.includes(busena)) {
      igudis.busena = busena;
    }
  }
}

function sukurtiIgudzioKortele(igudis) {
  const kortele = document.createElement("article");
  kortele.className = "border rounded bg-white p-3 mb-2";

  const pavadinimas = document.createElement("h4");
  pavadinimas.textContent = igudis.pavadinimas;

  const taskai = document.createElement("p");
  taskai.className = "mb-0";
  taskai.textContent = `${igudis.xp} XP`;

  const pasirinkimas = document.createElement("select");
  pasirinkimas.className = "form-select mt-2";
  pasirinkimas.setAttribute("aria-label", `${igudis.pavadinimas}: būsena`);

  for (const busena of busenos) {
    const variantas = document.createElement("option");
    variantas.value = busena;
    variantas.textContent = busena;
    pasirinkimas.appendChild(variantas);
  }

  pasirinkimas.value = igudis.busena;

  pasirinkimas.addEventListener("change", function () {
    igudis.busena = pasirinkimas.value;
    issaugotiBusenas();
    rodytiIgudziuLenta();
  });

  kortele.append(pavadinimas, taskai, pasirinkimas);
  return kortele;
}
function rodytiPasiekimus(atlikta, lygis) {
  const pasiekimai = [
    {
      pavadinimas: "Įgūdžių atradėjas",
      salyga: "Atlik bent 1 įgūdį.",
      atrakintas: atlikta >= 1,
    },
    {
      pavadinimas: "Įgūdžių meistras",
      salyga: "Atlik bent 4 įgūdžius.",
      atrakintas: atlikta >= 4,
    },
    {
      pavadinimas: "Įgūdžių ekspertas",
      salyga: "Pasiek 4 lygį.",
      atrakintas: lygis >= 4,
    },
  ];

  const vieta = document.getElementById("pasiekimai");
  vieta.replaceChildren();

  for (const pasiekimas of pasiekimai) {
    const stulpelis = document.createElement("div");
    stulpelis.className = "col-md-4";

    const kortele = document.createElement("article");
    kortele.className = "pasiekimo-kortele";
    kortele.classList.toggle("atrakintas", pasiekimas.atrakintas);

    const antraste = document.createElement("h4");
    antraste.textContent = pasiekimas.pavadinimas;

    const aprasymas = document.createElement("p");
    aprasymas.textContent = pasiekimas.salyga;

    const busena = document.createElement("strong");
    busena.textContent = pasiekimas.atrakintas ? "Atrakinta" : "Neatrakinta";

    kortele.append(antraste, aprasymas, busena);
    stulpelis.appendChild(kortele);
    vieta.appendChild(stulpelis);
  }
}
function atnaujintiPazanga() {
  let bendrasXP = 0;
  let atlikta = 0;

  for (const igudis of igudziai) {
    if (igudis.busena === "Atlikta") {
      bendrasXP += igudis.xp;
      atlikta++;
    }
  }

  let lygis = 1;
  let rangas = "Pradedantysis";

  if (bendrasXP >= 300) {
    lygis = 4;
    rangas = "Profesionalas";
  } else if (bendrasXP >= 150) {
    lygis = 3;
    rangas = "Specialistas";
  } else if (bendrasXP >= 50) {
    lygis = 2;
    rangas = "Praktikantas";
  }

  const suvestine = document.getElementById("xp-suvestine");
  suvestine.textContent = `${bendrasXP} XP · ${lygis} lygis · ${rangas}`;
  atnaujintiIkona(lygis);
  rodytiPasiekimus(atlikta, lygis);
  const lygiuPradzios = [0, 50, 150, 300];
  let procentai = 100;

  if (lygis < 4) {
    const pradzia = lygiuPradzios[lygis - 1];
    const kitaRiba = lygiuPradzios[lygis];
    procentai = ((bendrasXP - pradzia) / (kitaRiba - pradzia)) * 100;
  }

  document.getElementById("xp-juosta").value = procentai;
  document.getElementById("xp-procentai").textContent =
    `${Math.round(procentai)} %`;
  const isViso = igudziai.length;
  const atliktaProcentais = Math.round((atlikta / isViso) * 100);

  document.getElementById("igudziu-statistika").textContent =
    `Iš viso įgūdžių: ${isViso} · Atlikta: ${atlikta} (${atliktaProcentais} %)`;
}
function rodytiIgudziuLenta() {
  const lenta = document.getElementById("igudziu-lenta");
  lenta.className = "row g-3";
  lenta.replaceChildren();

  for (const busena of busenos) {
    const stulpelis = document.createElement("div");
    stulpelis.className = "col-md-4";

    const antraste = document.createElement("h3");
    antraste.textContent = busena;
    stulpelis.appendChild(antraste);

    for (const igudis of igudziai) {
      if (igudis.busena === busena) {
        stulpelis.appendChild(sukurtiIgudzioKortele(igudis));
      }
    }

    lenta.appendChild(stulpelis);
  }

  atnaujintiPazanga();
}

function atnaujintiIkona(lygis) {
  const ikona = document.getElementById("lygio-ikona");

  if (lygis === 1) {
    ikona.src = "assets/img/pradedantysis.svg";
    ikona.alt = "Pradedantysis";
  } else if (lygis === 2) {
    ikona.src = "assets/img/praktikantas.svg";
    ikona.alt = "Praktikantas";
  } else if (lygis === 3) {
    ikona.src = "assets/img/specialistas.svg";
    ikona.alt = "Specialistas";
  } else {
    ikona.src = "assets/img/profesionalas.svg";
    ikona.alt = "Profesionalas";
  }
}
atkurtiBusenas();
rodytiIgudziuLenta();
