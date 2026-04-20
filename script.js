const inputSalario = document.querySelector("#salarioBruto");
const botonCalcular = document.querySelector("#btnCalcular");
const contenedorResultado = document.querySelector("#resultado");
const montoNeto = document.querySelector("#montoNeto");
const porcentaje = document.querySelector("#porcentaje");

botonCalcular.addEventListener("click", () => {
  const salarioBrutoAnual = Number(inputSalario.value);

  if (!salarioBrutoAnual || salarioBrutoAnual <= 0) {
    alert("Introduce un salario bruto anual válido.");
    return;
  }

  const retencion = salarioBrutoAnual > 30000 ? 20 : 15;
  const salarioNetoAnual = salarioBrutoAnual * (1 - retencion / 100);
  const salarioNetoMensual = salarioNetoAnual / 12;

  montoNeto.textContent = salarioNetoMensual.toFixed(2);
  porcentaje.textContent = retencion;
  contenedorResultado.classList.remove("hidden");

  if (salarioNetoMensual >= 2000) {
    montoNeto.style.color = "#198754";
  } else if (salarioNetoMensual >= 1200) {
    montoNeto.style.color = "#d97706";
  } else {
    montoNeto.style.color = "#dc2626";
  }
});
