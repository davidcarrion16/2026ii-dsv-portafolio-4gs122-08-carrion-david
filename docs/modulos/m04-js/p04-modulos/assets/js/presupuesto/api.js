/* api.js — Acceso a los datos. Es el único módulo que sabe de dónde salen
   los servicios. No toca el DOM.
   Práctica 4 · Paso 1.2. Completa el TODO con la guía abierta. */


/* api.js */

const URL_SERVICIOS = "data/servicios.json";

export async function obtenerServicios() {
    const respuesta = await fetch(URL_SERVICIOS);

    if (!respuesta.ok) {
        throw new Error(
            `El servidor respondió ${respuesta.status} (${respuesta.statusText})`
        );
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos.servicios)) {
        throw new Error("El JSON no contiene un arreglo de servicios válido.");
    }

    console.log(
        `Servicios cargados: ${datos.servicios.length} (actualizado el ${datos.actualizado})`
    );

    return datos.servicios;
}

