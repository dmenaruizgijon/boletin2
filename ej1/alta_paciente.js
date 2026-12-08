const form = document.miformulario;
const fecha = document.getElementById("mifecha");
const fumador = document.getElementById("mifumador");
const cigarrillos = document.getElementById("micigarrillos");

function validarEdad() {
  if (fecha.value === "") {
    fecha.setCustomValidity(""); 
    return;
  }

  const hoy = new Date();
  const limite = new Date(hoy.getFullYear() - 18, hoy.getMonth(), hoy.getDate());
  const nacimiento = new Date(fecha.value + "T00:00:00");

  if (nacimiento > limite) {
    fecha.setCustomValidity("Debes ser mayor de edad (18 años o más).");
  } else {
    fecha.setCustomValidity("");
  }
}

function actualizarCigarrillos() {
  cigarrillos.disabled = !fumador.checked;
  cigarrillos.required = fumador.checked;
  if (!fumador.checked) {
    cigarrillos.value = "";
  }
}

fecha.addEventListener("input", validarEdad);
fecha.addEventListener("change", validarEdad);
fumador.addEventListener("change", actualizarCigarrillos);

form.addEventListener("reset", function () {
  setTimeout(function () {
    actualizarCigarrillos();
    validarEdad();
  }, 0);
});

actualizarCigarrillos();