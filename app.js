
const coefficienti = [
  [4.973, 3.552, 2.964, 2.549],
  [4.970, 3.458, 2.637, 2.194],
  [4.925, 3.389, 2.607, 2.157],
  [4.917, 3.365, 2.574, 2.126],
  [4.839, 3.327, 2.572, 2.092],
  [4.776, 3.323, 2.569, 2.031]
];

function calcola() {
  const durata = parseInt(document.getElementById("durata").value);
  const fascia = parseInt(document.getElementById("fascia").value);
  const tipo = document.getElementById("tipo").value;
  const valore = parseFloat(document.getElementById("valore").value);

  if (isNaN(valore)) {
    document.getElementById("risultato").textContent = "Valore non valido.";
    return;
  }

  const idx = [24, 36, 48, 60].indexOf(durata);
  const coeff = coefficienti[fascia][idx];
  let risultato = 0;

  if (tipo === "canone") {
    risultato = valore * coeff / 100;
  } else {
    risultato = valore * 100 / coeff;
  }

  document.getElementById("risultato").textContent = `Risultato: € ${risultato.toFixed(2)}`;
}
