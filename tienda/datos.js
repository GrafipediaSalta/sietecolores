/* ===================================================================
   TIENDA SIETE COLORES · DATOS
   Para cambiar precios, fotos o productos, editá solo este archivo.
   p: precio (null = "Consultá el precio")
   opciones: variantes con precio propio  [["Nombre", precio], ...]
   fotos: carpeta img/p/<id>-1.jpg, -2.jpg ... (n = cantidad)
   =================================================================== */
const WHATSAPP = "5493875374394";

const CATEGORIAS = [
  { id: "agendas",       n: "Agendas 2027",     emoji: "📅", color: "#3F51B5" },
  { id: "cuadernos",     n: "Cuadernos",        emoji: "📓", color: "#FF6F91" },
  /* "En stock" oculta por pedido de Gabi (19/12, sin stock). Para volver: descomentar esta línea y pasar PRODUCTOS_STOCK_OCULTOS a PRODUCTOS. */
  // { id: "stock",         n: "En stock",         emoji: "🎁", color: "#F2994A" },
  { id: "emprendedores", n: "Emprendedores",    emoji: "🏷️", color: "#2BB3A3" },
  { id: "fiestas",       n: "Fiestas",          emoji: "🎉", color: "#BB6BD9" }
];

const CONTIENE_BN_SAV_V = ["Datos personales", "Metas del año", "Calendario", "Carátulas mensuales con lunas, fechas importantes, prioridades y objetivos", "Planner mensual", "Ingresos y egresos", "Semana a la vista con horarios de 8 a 20 hs y mini calendario", "Espacio para lo que no podés dejar pasar y momentos clave", "Hojas con renglones para notas"];

const PRODUCTOS = [
  /* ---------------- AGENDAS BLANCO Y NEGRO ---------------- */
  { id: "bn-diaria", qc: true, cat: "agendas", linea: "Blanco y negro", n: "Agenda Diaria", sub: "Un día por página · con horarios", hojas: 192, p: 45000, fotos: 5, tag: "Más completa",
    d: "La más completa: un día por página con horarios de 6 a 22 hs (con opción cada media hora) y mini calendario en cada día.",
    contiene: ["Datos personales", "Metas del año", "Calendario", "Carátulas mensuales con lunas, fechas importantes, prioridades y objetivos", "Planner mensual", "Ingresos y egresos", "Agenda diaria de 6 a 22 hs, con opción cada media hora", "Mini calendario mensual en cada día", "Espacio para lo que no podés dejar pasar y destacados del finde", "Hojas con renglones para notas"] },
  { id: "bn-2dias", qc: true, cat: "agendas", linea: "Blanco y negro", n: "Agenda 2 días por página", sub: "Con horarios de 8 a 20 hs", hojas: 120, p: 36000, fotos: 5,
    d: "Dos días por página con horarios y mini calendario mensual. Espacio extra para los destacados del finde.",
    contiene: ["Datos personales", "Metas del año", "Calendario", "Carátulas mensuales con lunas, fechas importantes, prioridades y objetivos", "Planner mensual", "Ingresos y egresos", "Dos días por página con horarios de 8 a 20 hs", "Mini calendario mensual", "Espacio para lo que no podés dejar pasar y destacados del finde", "Hojas con renglones para notas"] },
  { id: "bn-sav-v", qc: true, cat: "agendas", linea: "Blanco y negro", n: "Semana a la vista vertical", sub: "Con horarios de 8 a 20 hs", hojas: 112, p: 30000, fotos: 6,
    d: "Toda la semana de un vistazo, en columnas, con horarios y mini calendario mensual.", contiene: CONTIENE_BN_SAV_V },
  { id: "bn-sav-h", qc: true, cat: "agendas", linea: "Blanco y negro", n: "Semana a la vista horizontal", sub: "Con horarios", hojas: 90, p: 30000, fotos: 5,
    d: "La semana en renglones horizontales, con horarios. Incluye página de feriados 2027.",
    contiene: ["Hoja de datos", "Calendario 2027 – 2028", "Organizador anual", "Hoja de contraseñas", "Planilla de gastos", "Feriados 2027", "Portadas mes a mes + planner mensual", "Semana a la vista horizontal con horarios", "Hojas para notas"] },
  { id: "bn-semanal", qc: true, cat: "agendas", linea: "Blanco y negro", n: "Agenda Semanal", sub: "Con notas, tareas y “no olvidar”", hojas: 104, p: 25000, fotos: 5,
    d: "Semanal con mini calendario, notas, tareas y “no olvidar”. Cierra con hojas bullet journal.",
    contiene: ["Datos personales", "Calendario 2027 y 2028", "Fechas importantes", "Horarios", "Carátulas mensuales con objetivos, plan de acción y lunas", "Planner mensual", "Agenda semanal con mini calendario, notas, tareas y no olvidar", "Ingresos y egresos", "Hojas bullet journal para notas"] },

  /* ---------------- AGENDAS COLOR ---------------- */
  { id: "rainbow-2dias", qc: true, cat: "agendas", linea: "Color", n: "Rainbow · 2 días por página", sub: "Vertical · con horarios", hojas: 140, p: 40000, fotos: 5, tag: "Color",
    d: "Interior a todo color: dos días por página con horarios, tracker de hábitos y planner mensual a dos hojas.",
    contiene: ["Portada", "Calendario 2027 y 2028", "Planificador anual", "Contactos importantes", "Contraseñas", "Tracker de hábitos", "Gastos mensuales", "Portadas mensuales", "Planner mensual a dos hojas", "Dos días por página vertical (con horarios)", "Hojas para notas"] },
  { id: "rainbow-sav-v", qc: true, cat: "agendas", linea: "Color", n: "Rainbow · Semana a la vista vertical", sub: "Con horarios", hojas: 100, p: 34000, fotos: 5, tag: "Color",
    d: "Semana a la vista en columnas con horarios, con el interior Rainbow a todo color.",
    contiene: ["Portada", "Calendario 2027 y 2028", "Planificador anual", "Contactos importantes", "Contraseñas", "Tracker de hábitos", "Gastos mensuales", "Portadas mensuales", "Planner mensual a dos hojas", "Semana a la vista vertical (con horarios)", "Hojas para notas"] },
  { id: "rainbow-sav-h", qc: true, cat: "agendas", linea: "Color", n: "Rainbow · Semana a la vista horizontal", sub: "Sin horarios", hojas: 100, p: 34000, fotos: 5, tag: "Color",
    d: "Semana a la vista en renglones, sin horarios: libertad total para organizarte, a todo color.",
    contiene: ["Portada", "Calendario 2027 y 2028", "Planificador anual", "Contactos importantes", "Contraseñas", "Tracker de hábitos", "Gastos mensuales", "Portadas mensuales", "Planner mensual a dos hojas", "Semana a la vista horizontal (sin horarios)", "Hojas para notas"] },
  { id: "sky-sav-h", qc: true, cat: "agendas", linea: "Color", n: "Sky · Semana a la vista horizontal", sub: "Sin horarios · tonos pastel", hojas: 100, p: 34000, fotos: 6, tag: "Color",
    d: "Interior Sky en tonos pastel, semana a la vista horizontal y dos diseños de hojas para notas.",
    contiene: ["Portada para datos", "Calendario 2027 y 2028", "Planificador anual", "Contactos importantes", "Contraseñas", "Tracker de hábitos", "Gastos mensuales", "Portadas mensuales", "Planner mensual a dos hojas", "Semana a la vista horizontal (sin horarios)", "Hojas para notas (2 diseños)"] },

  /* ---------------- PERPETUAS ---------------- */
  { id: "perpetua", qc: true, cat: "agendas", linea: "Perpetuas", n: "Agenda Perpetua", sub: "Sin fechas · la empezás cuando quieras", hojas: 70, p: 20000, fotos: 13,
    opcionesTexto: ["Semana a la vista vertical", "Semana a la vista horizontal"],
    d: "No tiene fechas impresas: arrancala el día que quieras y no se “vence”. Semana a la vista vertical u horizontal.",
    contiene: ["Hoja de datos", "Organizador anual", "Hoja de contraseñas", "Semana a la vista", "Agenda telefónica", "Hojas para notas"] },

  /* ---------------- CUADERNOS ---------------- */
  { id: "cuaderno-a5", qc: true, cat: "cuadernos", n: "Cuaderno personalizado A5", sub: "15×21 cm · 100 hojas", p: 22000, fotos: 4, tag: "Con tu nombre",
    d: "Ideal para llevar a todos lados o para regalar. Elegís la portada de nuestro catálogo y lo personalizamos con tu nombre.",
    contiene: ["100 hojas rayadas, cuadriculadas o lisas", "Hoja de datos y calendario (opcional)", "Portada a elección, personalizada con tu nombre", "Elástico y sobre"] },
  { id: "cuaderno-a4", qc: true, cat: "cuadernos", n: "Cuaderno A4", sub: "21×30 cm · ideal para la facu", opciones: [["Tapa flexible", 20000], ["Tapa rígida", 25000]], img: "img/productos/verte-brillar.jpg", portada: true,
    d: "Cuaderno grande, ideal para la universidad. Elegís la portada que más te guste y lo personalizamos con tu nombre.",
    contiene: ["100 hojas rayadas, cuadriculadas o lisas", "Hoja de datos", "Portada a elección, personalizable con tu nombre", "Elástico, sobre y señalador magnético"] },
  { id: "personajes", cat: "cuadernos", n: "Cuadernos de personajes", sub: "90 hojas · tapa holográfica", p: 25000, fotos: 9, tag: "Con tu nombre",
    opcionesTexto: ["Hojas rayadas", "Hojas cuadriculadas", "Hojas lisas"],
    d: "Tapas holográficas con tus personajes favoritos: Minnie y Fígaro, Stitch, Snoopy y Garfield. El nombre en la tapa está incluido en el precio.",
    contiene: ["90 hojas rayadas, cuadriculadas o lisas", "Tapa holográfica del personaje que elijas", "Tu nombre en la tapa (incluido)", "Hoja de datos personales"] },
  { id: "libreta-a6", cat: "cuadernos", n: "Libreta A6", sub: "Tapa dura · anillada", p: 13000, fotos: 1,
    d: "Ideal para llevar en la mochila o la cartera. Tapa dura, anillada y con elástico. 50 hojas lisas (consultá por otros modelos de hoja)." },
  { id: "pediatrico", cat: "cuadernos", n: "Cuaderno pediátrico", sub: "Para acompañar a tu peque", p: 25000, fotos: 13,
    d: "Un aliado para registrar controles, vacunas y el crecimiento de tu peque.",
    contiene: ["Portada “Hola! Yo soy…”", "Mi nombre, mi primer foto y el significado de mi nombre", "Mis aventuras: primer baño, primeros pasitos y primeras palabras", "Mi historia: datos del nacimiento", "Mis enfermedades: diagnóstico, síntomas y medicación", "Mis médicos: fichas de contacto", "Control de crecimiento y desarrollo del bebé mes a mes", "Hojas de control y de ingreso a la guardia"] },
  { id: "planner-iman", cat: "cuadernos", n: "Planner semanal con imán", sub: "Con fibra borrable", opciones: [["21×29 cm", 15000], ["15×21 cm", 9000]], fotos: 1,
    d: "Para la heladera: lo escribís, lo borrás y lo volvés a usar. Incluye fibra borrable." },
  { id: "bobbie", cat: "cuadernos", n: "Bobbie Goods", sub: "Libros para pintar", p: 7000, fotos: 3,
    d: "Hermosa idea para desarrollar la creatividad pintando. Se vende solo el libro: los marcadores de la foto no están incluidos." },
  { id: "corporativos", cat: "cuadernos", n: "Cuadernos corporativos", sub: "Con el logo de tu empresa", p: null, precioTxt: "Consultá el precio", fotos: 2,
    d: "Cuadernos anillados para empresas y eventos, con o sin elástico. Llevan el logo de tu empresa en la tapa y también en las hojas. Consultanos por cantidades y diseño." },

  /* ---------------- EMPRENDEDORES ---------------- */
  { id: "etiquetas", qc: true, cat: "emprendedores", n: "Etiquetas packaging", sub: "9×5 cm · glossy o mate 230 g", opciones: [["10 etiquetas", 2500], ["20 etiquetas", 4600]], galeria: { carpeta: "img/etiquetas/et-", n: 36, cod: "Etiqueta" },
    d: "Diseños prediseñados a los que les agregamos sin cargo tu Instagram o tu celular (uno de los dos). No se modifican colores, textos ni elementos. ¿Querés un diseño propio? Lo hacemos a pedido, desde $6.000." },
  { id: "stickers", qc: true, cat: "emprendedores", n: "Stickers redondos", sub: "5 cm · de a 15 iguales", opciones: [["15 stickers", 3000], ["30 stickers", 5500], ["60 stickers", 10000]], galeria: { carpeta: "img/stickers/st-", n: 13, cod: "Sticker" },
    d: "Diseños prediseñados, sin modificaciones (el espacio es chiquito). También los hacemos a pedido con tu logo, celular e Instagram (consultá el costo)." },
  { id: "vinilo", cat: "emprendedores", n: "Stickers en vinilo", sub: "Plancha A4 · blancos u holográficos", p: 4500, fotos: 4,
    d: "Para decorar o personalizar lo que quieras." },
  { id: "diseno", cat: "emprendedores", n: "Diseño a pedido", sub: "Etiquetas, stickers o lo que necesites", p: 6000, desde: true, ilus: "🎨",
    d: "Si necesitás un diseño digital propio antes de imprimir, lo hacemos a pedido. Tarifas desde $6.000." },

  /* ---------------- FIESTAS ---------------- */
  { id: "comunion", cat: "fiestas", n: "Primera Comunión", sub: "Tarjeta y denario", p: null, precioTxt: "Consultá por combos", fotos: 2, d: "Tarjeta personalizada y denario para la Primera Comunión. Consultá por combos." },
  { id: "cumple-mickey", cat: "fiestas", n: "Cumple temático", sub: "Banderín, tarjetitas y bolsitas", p: null, precioTxt: "Consultá por combos", fotos: 4, d: "Kit personalizado para el cumple: banderín, tarjetitas y bolsitas con el personaje y el nombre. En la foto, Mickey piloto. Consultá por combos." },
  { id: "banderines", cat: "fiestas", n: "Banderines", sub: "Cumples, bautismos y comuniones", p: null, ilus: "🎈", d: "Personalizados para tu evento." },
  { id: "invitaciones", cat: "fiestas", n: "Invitaciones", sub: "Personalizadas", p: null, ilus: "💌", d: "Personalizadas para tu evento." },
  { id: "cake-topper", cat: "fiestas", n: "Cake topper", sub: "Para tu torta", p: null, ilus: "🎂", d: "Personalizado para tu torta." },
  { id: "props", cat: "fiestas", n: "Props de fotos", sub: "Para la cabina de fotos", p: null, ilus: "📸", d: "Personalizados para las fotos de tu evento." }
];

/* Portadas para agendas y cuadernos: prefijo de archivo, nombre, cantidad */
const COLECCIONES = [
  { id: "flo", n: "Florales", c: 40 }, { id: "amp", n: "Amor Propio by Monona", c: 20 }, { id: "mas", n: "Masculinas", c: 40 },
  { id: "arg", n: "Cápsula Argentina", c: 40 }, { id: "lov", n: "Lovely", c: 20 }, { id: "bou", n: "Bouquet", c: 20 },
  { id: "coq", n: "Coquette", c: 20 }, { id: "mul", n: "Multicolor", c: 20 }, { id: "ani", n: "Animalitos", c: 40 },
  { id: "pri", n: "Princesas", c: 20 }, { id: "nud", n: "Nude", c: 40 }
];

const FORMA_DE_TRABAJO = [
  ["📝", "Pedidos con 5 días hábiles de anticipación y seña del 50%."],
  ["🎨", "Antes de imprimir te mandamos el diseño para que lo apruebes. Hasta 2 cambios sin costo."],
  ["💸", "Una vez aprobado, se abona el total y coordinamos la entrega. Efectivo o transferencia."],
  ["📍", "Retiro en Comodoro Etchegoyen 773, B° Ciudad del Milagro."],
  ["🛵", "Envíos por Uber a cargo del cliente."],
  ["⏳", "Los presupuestos tienen una validez de 10 días."]
];

/* Productos en stock ocultos (19/12). */
const PRODUCTOS_STOCK_OCULTOS = [
  { id: "st-mariposas", cat: "stock", n: "Mariposas coquette", sub: "Listo para llevar · hojas lisas", p: 30000, img: "img/productos/mariposas-coquette.jpg", tag: "En stock",
    d: "Ideal para regalar, ¡o para vos misma! Interior de hojas lisas." },
  { id: "st-honro", cat: "stock", n: "Honro lo que fui", sub: "Listo para llevar · hojas lisas", p: 30000, img: "img/productos/honro.jpg", tag: "En stock",
    d: "Ideal para regalar, ¡o para vos misma! Interior de hojas lisas." },
  { id: "st-hoy", cat: "stock", n: "Hoy elijo quererme", sub: "Listo para llevar · hojas lisas", p: 30000, img: "img/productos/hoy-elijo-quererme.jpg", tag: "En stock",
    d: "Ideal para regalar, ¡o para vos misma! Interior de hojas lisas." },
  { id: "st-brillar", cat: "stock", n: "Verte brillar", sub: "Listo para llevar · hojas lisas", p: 30000, img: "img/productos/verte-brillar.jpg", tag: "En stock",
    d: "Ideal para regalar, ¡o para vos misma! Interior de hojas lisas." }
];
