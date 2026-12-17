/* solicitud.js — Formulario de solicitud con validación.
   Práctica 4 · Paso 4.2. Casi todo se COPIA de tu Práctica 3. */

"use strict";

// =====================================================================
// MÓDULO DE SOLICITUD DEL PRESUPUESTO
// Módulo IV · Práctica 4
// =====================================================================

// Importar funciones de otros módulos
import * as plan from "./plan.js";

import {
    especie,
    totalTexto
} from "./tabla.js";


// =====================================================================
// 1. REFERENCIAS DEL FORMULARIO
// =====================================================================

const formSolicitud = document.querySelector("#form-solicitud");

const resumen = document.querySelector("#resumen");

const { dueno, correo, mascota, fecha } = formSolicitud.elements;

const campos = [dueno, correo, mascota, fecha];


// Exportar el botón para utilizarlo en main.js
export const botonEnviar = formSolicitud.querySelector("button");


// =====================================================================
// 2. MENSAJE SEGÚN EL ERROR
// =====================================================================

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


// =====================================================================
// 3. MOSTRAR ERRORES
// =====================================================================

function mostrarError(campo) {
    document.querySelector(`#error-${campo.id}`).textContent =
        mensajePara(campo);

    campo.classList.toggle("invalido", !campo.validity.valid);
}


// =====================================================================
// 4. REVISAR FECHA
// =====================================================================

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


// =====================================================================
// 5. INICIAR EVENTOS DEL FORMULARIO
// =====================================================================

export function iniciarSolicitud() {

    // Revisar los campos mientras se escribe
    formSolicitud.addEventListener("input", (event) => {

        if (event.target === fecha) {
            revisarFecha();
        }

        if (campos.includes(event.target)) {
            mostrarError(event.target);
        }

    });


    // Enviar solicitud
    formSolicitud.addEventListener("submit", (event) => {

        event.preventDefault();

        revisarFecha();

        campos.forEach(mostrarError);


        // Validar formulario
        if (!formSolicitud.checkValidity()) {

            campos.find((c) => !c.validity.valid).focus();

            resumen.textContent = "Revisa los datos marcados.";

            return;
        }


        // Comprobar que exista al menos un servicio
        if (plan.listar().length === 0) {

            resumen.textContent =
                "Agrega al menos un servicio a tu plan antes de enviar la solicitud.";

            return;
        }


        // Obtener datos del formulario
        const datos = Object.fromEntries(
            new FormData(formSolicitud)
        );


        // Crear objeto de solicitud
        const solicitud = {

            ...datos,

            especie: especie(),

            servicios: plan.listar(),

            total: totalTexto(),

        };


        // Mostrar solicitud en consola
        console.log("Solicitud enviada:", solicitud);


        // Mostrar confirmación
        resumen.textContent =
            `Gracias, ${solicitud.dueno}. Recibimos la solicitud para ${solicitud.mascota} ` +
            `(${solicitud.servicios.length} servicio(s), ${solicitud.total}) para el ${solicitud.fecha}. ` +
            `Te escribiremos a ${solicitud.correo}.`;


        // Limpiar formulario
        formSolicitud.reset();

    });

}
