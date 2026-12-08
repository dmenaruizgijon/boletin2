let SEGUROS_MEDICOS = [
    { value: 1, texto: 'Adeslas' },
    { value: 2, texto: 'Asisa' },
    { value: 3, texto: 'Caser Salud' },
    { value: 4, texto: 'DKV' },
    { value: 5, texto: 'Mapfre' },
    { value: 6, texto: 'Sanitas' }
];

const LETRAS_DNI = "TRWAGMYFPDXBNJZSQVHLCKE";

const form = document.miformulario;
const nombre = document.getElementById("inputNombre");
const apellidos = document.getElementById("inputApellidos");
const dni = document.getElementById("inputDNI");
const seguro = document.getElementById("inputSeguroMedico");
const medicoFamilia = document.getElementById("inputMedicoFamilia");
const medicoEspecialista = document.getElementById("inputMedicoEspecialista");
const especialidad = document.getElementById("inputEspecialidad");
const fecha = document.getElementById("inputFechaCita");
const hora = document.getElementById("inputHoraCita");
const enviar = document.getElementById("enviar");

// c) Poblar el desplegable de seguros médicos
SEGUROS_MEDICOS.forEach(function (s) {
    const opcion = document.createElement("option");
    opcion.value = s.value;
    opcion.textContent = s.texto;
    seguro.appendChild(opcion);
});

// a) Nombre y apellidos obligatorios (también rechaza solo espacios)
function validarTexto(campo, mensaje) {
    if (campo.value.trim() === "") {
        campo.setCustomValidity(mensaje);
    } else {
        campo.setCustomValidity("");
    }
}

// b) DNI: formato y letra
function validarDNI() {
    const valor = dni.value.trim();

    if (valor === "") {
        dni.setCustomValidity("El DNI es obligatorio");
        return;
    }

    if (!/^[0-9]{8}[trwagmyfpdxbnjzsqvhlcke]$/i.test(valor)) {
        dni.setCustomValidity("Formato de DNI no válido");
        return;
    }

    const numero = parseInt(valor.substring(0, 8), 10);
    const letra = valor.charAt(8).toUpperCase();

    if (LETRAS_DNI.charAt(numero % 23) !== letra) {
        dni.setCustomValidity("La letra del DNI no es válida");
    } else {
        dni.setCustomValidity("");
    }
}

// d) Especialidad: solo si elige "Especialista"
function actualizarEspecialidad() {
    especialidad.disabled = !medicoEspecialista.checked;
    especialidad.required = medicoEspecialista.checked;
    if (!medicoEspecialista.checked) {
        especialidad.value = "";
    }
}

// Devuelve el día de la semana: 0 = domingo, 1 = lunes ... 6 = sábado
function diaSemana() {
    return new Date(fecha.value + "T00:00:00").getDay();
}

// e) Fecha: solo de lunes a jueves
function validarFecha() {
    if (fecha.value === "") {
        fecha.setCustomValidity("");
        return;
    }

    const dia = diaSemana();
    if (dia >= 1 && dia <= 4) {
        fecha.setCustomValidity("");
    } else {
        fecha.setCustomValidity("El día de la cita sólo puede ser de lunes a jueves");
    }
}

// f) Hora: depende del día de la semana
function validarHora() {
    // Si no hay hora o la fecha no es válida, de eso ya se encargan required y validarFecha
    if (hora.value === "" || fecha.value === "" || fecha.validationMessage !== "") {
        hora.setCustomValidity("");
        return;
    }

    const partes = hora.value.split(":");
    const minutos = parseInt(partes[0], 10) * 60 + parseInt(partes[1], 10);

    if (diaSemana() === 4) {
        // Jueves: 18:30 a 20:00
        if (minutos < 18 * 60 + 30 || minutos > 20 * 60) {
            hora.setCustomValidity("El jueves la hora debe estar entre las 18:30 y las 20:00");
        } else {
            hora.setCustomValidity("");
        }
    } else {
        // Lunes a miércoles: 10:00 a 14:15
        if (minutos < 10 * 60 || minutos > 14 * 60 + 15) {
            hora.setCustomValidity("De lunes a miércoles la hora debe estar entre las 10:00 y las 14:15");
        } else {
            hora.setCustomValidity("");
        }
    }
}

function validarTodo() {
    validarTexto(nombre, "El nombre es obligatorio");
    validarTexto(apellidos, "Los apellidos son obligatorios");
    validarDNI();
    validarFecha();
    validarHora();
}

// Validaciones en directo
nombre.addEventListener("input", function () { validarTexto(nombre, "El nombre es obligatorio"); });
apellidos.addEventListener("input", function () { validarTexto(apellidos, "Los apellidos son obligatorios"); });
dni.addEventListener("input", validarDNI);
medicoFamilia.addEventListener("change", actualizarEspecialidad);
medicoEspecialista.addEventListener("change", actualizarEspecialidad);
fecha.addEventListener("input", function () {
    validarFecha();
    validarHora();
});
hora.addEventListener("input", validarHora);

// El click ocurre ANTES de que el navegador valide, así que aquí dejamos todo calculado
enviar.addEventListener("click", validarTodo);

// Al pulsar "Borrar" los valores se restablecen después del evento reset
form.addEventListener("reset", function () {
    setTimeout(function () {
        actualizarEspecialidad();
        validarTodo();
    }, 0);
});

actualizarEspecialidad();