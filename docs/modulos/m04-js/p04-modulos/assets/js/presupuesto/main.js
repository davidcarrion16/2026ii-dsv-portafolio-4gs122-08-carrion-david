
/* main.js */

import { obtenerServicios } from "./api.js";

import {
    crearEstado,
    mensajeDeError
} from "./estado.js";

import {
    iniciarTabla,
    usarServicios,
    pintarPlan
} from "./tabla.js";

import {
    iniciarSolicitud,
    botonEnviar
} from "./solicitud.js";


const estado = crearEstado({
    contenedor: document.querySelector("#estado-carga"),
    mensaje: document.querySelector("#mensaje-carga"),
    reintentar: document.querySelector("#btn-reintentar"),

    controles: [
        document.querySelector("#filtro-categoria"),
        document.querySelector("#filtro-especie"),
        document.querySelector("#buscar"),
        botonEnviar
    ]
});


async function cargarServicios() {
    estado.cargando();

    try {
        usarServicios(await obtenerServicios());

        estado.listo();

    } catch (error) {
        console.error("No se pudieron cargar los servicios:", error);

        estado.error(mensajeDeError(error));
    }
}


document.querySelector("#btn-reintentar")
    .addEventListener("click", cargarServicios);

iniciarTabla();
iniciarSolicitud();
pintarPlan();
cargarServicios();
