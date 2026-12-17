"use strict";

// =====================================================================
// MÓDULO IV · PRÁCTICA 3
// Los servicios están definidos directamente en el código (sin JSON).
// =====================================================================

// =====================================================================
// PASO 1 · VARIABLES Y REFERENCIAS
// =====================================================================

const servicios = [
    {
        codigo: "SRV-01",
        nombre: "Consulta general",
        categoria: "Consulta",
        precioPerro: 15.0,
        precioGato: 15.0
    },
    {
        codigo: "SRV-02",
        nombre: "Vacunación anual",
        categoria: "Preventivo",
        precioPerro: 22.0,
        precioGato: 20.0
    },
    {
        codigo: "SRV-03",
        nombre: "Desparasitación interna y externa",
        categoria: "Preventivo",
        precioPerro: 12.5,
        precioGato: 12.0
    },
    {
        codigo: "SRV-04",
        nombre: "Baño medicado",
        categoria: "Estética",
        precioPerro: 18.0,
        precioGato: null
    },
    {
        codigo: "SRV-05",
        nombre: "Limpieza dental profiláctica",
        categoria: "Odontología",
        precioPerro: 45.0,
        precioGato: 40.0
    }
];

const tablaServicios = document.querySelector("#tabla-servicios");
const sinResultados = document.querySelector("#sin-resultados");
const filtroCategoria = document.querySelector("#filtro-categoria");
const filtroEspecie = document.querySelector("#filtro-especie");
const buscar = document.querySelector("#buscar");
const listaPlan = document.querySelector("#lista-plan");
const planVacio = document.querySelector("#plan-vacio");
const totalPlan = document.querySelector("#total-plan");
const formSolicitud = document.querySelector("#form-solicitud");
const resumen = document.querySelector("#resumen");

// Elementos opcionales del estado de carga (por si existen en el HTML)
const estadoCarga = document.querySelector("#estado-carga");
const mensajeCarga = document.querySelector("#mensaje-carga");
const btnReintentar = document.querySelector("#btn-reintentar");

// Botón de envío del formulario
const botonEnviar = formSolicitud.querySelector('[type="submit"]');

// Controles principales
const controles = [
    filtroCategoria,
    filtroEspecie,
    buscar,
    botonEnviar
];

// Servicios seleccionados por el usuario
const plan = [];

// =====================================================================
// PASO 2 · FORMATEAR PRECIOS
// =====================================================================

function formatearPrecio(valor) {
    if (valor === null) {
        return "no aplica";
    }

    return `B/. ${valor.toFixed(2)}`;
}

// =====================================================================
// PASO 3 · CREAR CELDAS Y FILAS DE LA TABLA
// =====================================================================

// 3.1 Crear una celda

function crearCelda(texto, clase) {
    const td = document.createElement("td");

    td.textContent = texto;

    if (clase) {
        td.classList.add(clase);
    }

    return td;
}

// 3.2 Crear una fila

function crearFila(servicio) {

    const fila = document.createElement("tr");

    fila.dataset.codigo = servicio.codigo;

    fila.append(
        crearCelda(servicio.codigo),
        crearCelda(servicio.nombre),
        crearCelda(servicio.categoria),
        crearCelda(
            formatearPrecio(servicio.precioPerro),
            servicio.precioPerro === null ? "no-aplica" : ""
        ),
        crearCelda(
            formatearPrecio(servicio.precioGato),
            servicio.precioGato === null ? "no-aplica" : ""
        )
    );

    const boton = document.createElement("button");

    boton.type = "button";
    boton.dataset.codigo = servicio.codigo;

    const celdaBoton = document.createElement("td");

    celdaBoton.append(boton);
    fila.append(celdaBoton);

    if (plan.includes(servicio.codigo)) {

        fila.classList.add("en-plan");
        boton.textContent = "En el plan";
        boton.disabled = true;

    } else {

        boton.textContent = "Agregar";
    }

    return fila;
}

// =====================================================================
// PASO 4 · FILTROS
// =====================================================================

// 4.1 Llenar categorías

function llenarCategorias() {

    const categorias = [
        ...new Set(servicios.map((s) => s.categoria))
    ];

    // Conservar la primera opción: "Todas"
    const opcionTodas = filtroCategoria.options[0];

    filtroCategoria.replaceChildren(opcionTodas);

    const opciones = categorias.map((categoria) => {

        const opcion = document.createElement("option");

        opcion.value = categoria;
        opcion.textContent = categoria;

        return opcion;
    });

    filtroCategoria.append(...opciones);
}

// 4.2 Pintar tabla con filtros

function pintarTabla() {

    const categoria = filtroCategoria.value;
    const texto = buscar.value.trim().toLowerCase();

    const visibles = servicios.filter((s) =>
        (categoria === "todas" || s.categoria === categoria) &&
        s.nombre.toLowerCase().includes(texto)
    );

    tablaServicios.replaceChildren(...visibles.map(crearFila));

    sinResultados.hidden = visibles.length > 0;
}

// =====================================================================
// PASO 5 · MI PLAN
// =====================================================================

// 5.1 Precio según especie

function precioSegunEspecie(servicio) {

    return filtroEspecie.value === "perro"
        ? servicio.precioPerro
        : servicio.precioGato;
}

// 5.2 Pintar plan

function pintarPlan() {

    const elegidos = plan
        .map((codigo) =>
            servicios.find((s) => s.codigo === codigo)
        )
        .filter(Boolean);

    const items = elegidos.map((servicio) => {

        const li = document.createElement("li");

        li.dataset.codigo = servicio.codigo;

        const precio = precioSegunEspecie(servicio);

        const texto = document.createElement("span");

        texto.textContent = precio === null
            ? `${servicio.nombre} · no aplica a esta especie`
            : `${servicio.nombre} · ${formatearPrecio(precio)}`;

        if (precio === null) {
            texto.classList.add("no-suma");
        }

        const quitar = document.createElement("button");

        quitar.type = "button";
        quitar.textContent = "Quitar";

        li.append(texto, quitar);

        return li;
    });

    listaPlan.replaceChildren(...items);

    planVacio.hidden = plan.length > 0;

    const total = elegidos.reduce(
        (suma, s) => suma + (precioSegunEspecie(s) ?? 0),
        0
    );

    totalPlan.textContent = formatearPrecio(total);
}

// =====================================================================
// PASO 6 · EVENTOS DE LOS FILTROS
// =====================================================================

filtroCategoria.addEventListener("change", pintarTabla);

buscar.addEventListener("input", pintarTabla);

filtroEspecie.addEventListener("change", pintarPlan);

// =====================================================================
// PASO 7 · AGREGAR Y QUITAR SERVICIOS
// =====================================================================

// 7.1 Agregar servicios mediante delegación

tablaServicios.addEventListener("click", (event) => {

    const boton = event.target.closest("button[data-codigo]");

    if (!boton) return;

    const codigo = boton.dataset.codigo;

    if (!plan.includes(codigo)) {

        plan.push(codigo);

        pintarTabla();
        pintarPlan();
    }
});

// 7.2 Quitar servicios mediante delegación

listaPlan.addEventListener("click", (event) => {

    const boton = event.target.closest("button");

    if (!boton) return;

    const codigo = boton.closest("li").dataset.codigo;

    plan.splice(plan.indexOf(codigo), 1);

    pintarTabla();
    pintarPlan();
});

// =====================================================================
// PASO 8 · SOLICITUD DEL PRESUPUESTO
// =====================================================================

// 8.1 Referencias a los campos

const { dueno, correo, mascota, fecha } = formSolicitud.elements;

const campos = [dueno, correo, mascota, fecha];

// 8.2 Mensaje según el error

function mensajePara(campo) {

    const v = campo.validity;

    if (v.valueMissing) {
        return "Este dato es obligatorio.";
    }

    if (v.typeMismatch) {
        return "Escribe un correo válido, por ejemplo nombre@dominio.com.";
    }

    if (v.tooShort) {
        return `Escribe al menos ${campo.minLength} caracteres.`;
    }

    if (v.customError) {
        return campo.validationMessage;
    }

    return "";
}

// 8.3 Mostrar errores

function mostrarError(campo) {

    document.querySelector(`#error-${campo.id}`).textContent =
        mensajePara(campo);

    campo.classList.toggle("invalido", !campo.validity.valid);
}

// 8.4 Revisar fecha

function revisarFecha() {

    fecha.setCustomValidity("");

    if (fecha.value) {

        const dia = new Date(`${fecha.value}T12:00`).getDay();

        if (dia === 0) {

            fecha.setCustomValidity(
                "La clínica no atiende los domingos. Elige otro día."
            );
        }
    }
}

// 8.5 Revisar mientras se escribe

formSolicitud.addEventListener("input", (event) => {

    if (!campos.includes(event.target)) return;

    if (event.target === fecha) {
        revisarFecha();
    }

    mostrarError(event.target);
});

// 8.6 Enviar solicitud

formSolicitud.addEventListener("submit", (event) => {

    event.preventDefault();

    revisarFecha();

    campos.forEach(mostrarError);

    if (!formSolicitud.checkValidity()) {

        campos.find((c) => !c.validity.valid).focus();

        resumen.textContent = "Revisa los datos marcados.";

        return;
    }

    if (plan.length === 0) {

        resumen.textContent =
            "Agrega al menos un servicio a tu plan antes de enviar la solicitud.";

        return;
    }

    const datos = Object.fromEntries(
        new FormData(formSolicitud)
    );

    const solicitud = {
        ...datos,
        especie: filtroEspecie.value,
        servicios: [...plan],
        total: totalPlan.textContent
    };

    console.log("Solicitud enviada:", solicitud);

    resumen.textContent =
        `Gracias, ${solicitud.dueno}. Recibimos la solicitud para ${solicitud.mascota} ` +
        `(${plan.length} servicio(s), ${solicitud.total}) para el ${solicitud.fecha}. ` +
        `Te escribiremos a ${solicitud.correo}.`;

    formSolicitud.reset();

});

// =====================================================================
// INICIO DEL PROGRAMA
// =====================================================================

function iniciarApp() {
    if (mensajeCarga) {
        mensajeCarga.textContent = "";
    }
    if (estadoCarga) {
        estadoCarga.classList.remove("con-error");
    }
    if (btnReintentar) {
        btnReintentar.hidden = true;
    }

    controles.forEach((control) => {
        control.disabled = false;
    });

    llenarCategorias();
    pintarTabla();
    pintarPlan();

    console.table(servicios);
}

iniciarApp();