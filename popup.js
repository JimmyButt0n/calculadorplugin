let valores = {};

const formatoCLP = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  minimumFractionDigits: 2
});

const formatoUSD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2
});

async function obtenerValores() {
  try {
    const res = await fetch("https://mindicador.cl/api");
    const data = await res.json();
    valores.uf = data.uf.valor;
    valores.utm = data.utm.valor;
    valores.usd = data.dolar.valor;

    document.getElementById("valores").innerText =
      `UF: ${formatoCLP.format(valores.uf)}\n` +
      `UTM: ${formatoCLP.format(valores.utm)}\n` +
      `USD: ${formatoUSD.format(valores.usd)}`;
  } catch (error) {
    document.getElementById("valores").innerText = "Error al cargar valores.";
  }
}

document.getElementById("convertir").addEventListener("click", () => {
  const monto = parseFloat(document.getElementById("monto").value);
  const origen = document.getElementById("origen").value;

  if (isNaN(monto)) {
    alert("Ingresa un monto válido.");
    return;
  }

  let clp = 0;
  if (origen === "clp") clp = monto;
  if (origen === "uf") clp = monto * valores.uf;
  if (origen === "utm") clp = monto * valores.utm;
  if (origen === "usd") clp = monto * valores.usd;

  const uf = clp / valores.uf;
  const utm = clp / valores.utm;
  const usd = clp / valores.usd;

  document.getElementById("resultado").innerText =
    `CLP: ${formatoCLP.format(clp)}\n` +
    `UF: ${uf.toFixed(4)}\n` +
    `UTM: ${utm.toFixed(4)}\n` +
    `USD: ${formatoUSD.format(usd)}`;
});

document.getElementById("monto").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    document.getElementById("convertir").click();
  }
});

// 👇 Agrega este bloque para enfocar el input al abrir el popup
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("monto").focus();
});

obtenerValores();
