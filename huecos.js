/* huecos.js · lo que encaja en el sitio de la demo del banco: la unidad 4 (y la otra sesión que se abre entera), el
   Tablón por RA, el vídeo y el curso listo. Lo escribe construir.py desde fuentes\huecos.json (2026-12-01 18:56).
   A mano: cambia aquí la entrada y pon el archivo en su sitio (la ruta «a», desde esta carpeta); «estado»
   «provisional» enseña el «aviso» en la tarjeta y en la barra de arriba; «final», no. «bytes», el tamaño que se enseña. */
window.HUECOS = {
 "unidad4": {
  "estado": "final",
  "sesion": "T06",
  "tarjeta": {
   "cod": "U4",
   "titulo": "Sistemas de archivos y permisos",
   "tipoTxt": "La unidad 4 del libro, interactiva",
   "horas": 4,
   "partible": true,
   "npo": "",
   "presentacion": false,
   "dur": "La del libro: unas cuatro horas, tres de teoría con actividades y una de práctica. La versión interactiva cubre las tres de teoría.",
   "cuando": "Viene de la unidad 3 (particiones) y sigue en la 8 (cuentas y grupos), la 10 (discos) y la 14 (Linux).",
   "falta": "",
   "piezas": [
    {
     "corto": "U4",
     "tipo": "unidad interactiva (18 actividades que se corrigen solas, tres pizarras paso a paso y una autoevaluación)",
     "notaTxt": "nota sobre 10 (en Moodle, sobre 100)",
     "como": "SCORM 1.2: al entregar"
    }
   ]
  },
  "ver": [
   {
    "txt": "La unidad 4 interactiva (lo que hace el alumno)",
    "a": "unidad4/unidad-4-interactiva.html",
    "bytes": 516574
   }
  ],
  "guia": null,
  "llevar": [
   {
    "txt": "La unidad 4 interactiva",
    "corto": "U4",
    "a": "paquetes/unidad-4-interactiva-scorm12.zip",
    "bytes": 259740
   }
  ],
  "guia_aparte": true
 },
 "otra": {
  "estado": "final",
  "sesion": "W05",
  "ver": [
   {
    "txt": "La sesión (lo que hace el alumno)",
    "a": "w05/W05-grupos.html",
    "bytes": 471950
   }
  ],
  "guia": null,
  "llevar": [
   {
    "txt": "La sesión",
    "corto": "W05",
    "a": "paquetes/SOM-W05-grupos-scorm12.zip",
    "bytes": 201856
   }
  ],
  "guia_aparte": true
 },
 "tablon": {
  "estado": "final",
  "a": "tablon/tablon-ra.html",
  "nota": "Dentro, «Probar con la exportación de muestra»: la de un curso de Moodle 4.5 con ocho alumnos inventados. Un solo archivo, sin servidor ni internet.",
  "bytes": 172230
 },
 "video": {
  "estado": "final",
  "videos": [
   {
    "titulo": "Lo que hace el profesor",
    "txt": "Algo más de un minuto, sin sonido: coge dos sesiones del catálogo, mira la guía, se lleva una a su curso, la nota llega sola y el Tablón le da la nota por RA.",
    "a": "video/demo-editorial-profesor.mp4",
    "poster": {
     "a": "video/poster-profesor.jpg",
     "bytes": 38432
    },
    "bytes": 6943897
   },
   {
    "titulo": "Lo que hace el alumno",
    "txt": "Unos dos minutos, sin sonido: lo que hace el alumno en muchas sesiones ya publicadas, tal cual.",
    "a": "video/demo-editorial-alumno.mp4",
    "poster": {
     "a": "video/poster-alumno.jpg",
     "bytes": 45764
    },
    "bytes": 5915939
   }
  ]
 },
 "curso": {
  "a": "curso-listo/SOM-curso-listo-demo.mbz",
  "txt": "El curso listo de SOM (demo: la unidad 4 interactiva y la W05)",
  "aviso": "En la demo trae las 15 unidades del libro y, dentro, la unidad 4 interactiva y la W05 con sus paquetes; el del banco, todas las sesiones.",
  "bytes": 931951
 }
};
