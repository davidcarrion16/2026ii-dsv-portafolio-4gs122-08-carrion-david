/* =====================================================================
   servicios.js — Datos de la Práctica 1 (Módulo IV)
   Los servicios de la clínica como un arreglo de objetos.
   Usa los mismos precios de tarifas.html, en balboas.
   Si un servicio no aplica a una especie, su precio vale null.
   ===================================================================== */

{
  "clinica": "Clínica Veterinaria ConSentidos",
  "actualizado": "2026-12-07",
  "moneda": "B/.",
  "servicios": [
    {
      "codigo": "CON-01",
      "nombre": "Consulta general",
      "categoria": "consulta",
      "precioPerro": 25,
      "precioGato": 22,
      "duracionMin": 30
    },
    {
      "codigo": "CON-02",
      "nombre": "Consulta especializada",
      "categoria": "consulta",
      "precioPerro": 25,
      "precioGato": 25,
      "duracionMin": 15
    },
    {
      "codigo": "VAC-01",
      "nombre": "Vacuna antirrábica",
      "categoria": "vacunas",
      "precioPerro": 18,
      "precioGato": 16,
      "duracionMin": 15
    },
    {
      "codigo": "VAC-02",
      "nombre": "Vacuna polivalente canina",
      "categoria": "vacunas",
      "precioPerro": 18,
      "precioGato": null,
      "duracionMin": 15
    },
    {
      "codigo": "VAC-03",
      "nombre": "Vacuna triple felina",
      "categoria": "vacunas",
      "precioPerro": null,
      "precioGato": 16,
      "duracionMin": 15
    },
    {
      "codigo": "PRE-01",
      "nombre": "Desparasitación",
      "categoria": "prevención",
      "precioPerro": 12,
      "precioGato": 10,
      "duracionMin": 15
    },
    {
      "codigo": "PRE-02",
      "nombre": "Control antipulgas",
      "categoria": "prevención",
      "precioPerro": 12,
      "precioGato": 10,
      "duracionMin": 15
    },
    {
      "codigo": "EST-01",
      "nombre": "Baño y cepillado",
      "categoria": "estética",
      "precioPerro": 8,
      "precioGato": 8,
      "duracionMin": 10
    },
    {
      "codigo": "EST-02",
      "nombre": "Corte de pelo",
      "categoria": "estética",
      "precioPerro": 8,
      "precioGato": null,
      "duracionMin": 10
    },
    {
      "codigo": "CIR-01",
      "nombre": "Esterilización",
      "categoria": "cirugía",
      "precioPerro": 80,
      "precioGato": 70,
      "duracionMin": 60
    }
  ]
}


  // TODO Paso 1: completa al menos OCHO servicios en total, con estas categorías:
  //   consulta, vacunas, prevención, estética y cirugía.
  //   Toma los precios de tarifas.html (desparasitación, corte de uñas,
  //   cirugía menor, consulta de urgencia…) y agrega al menos una vacuna
  //   solo para gatos (precioPerro: null). Cada código debe ser único.

