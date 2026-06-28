/* =============================================
   PROVISIONES SAMY — app.js
   Sistema de Marcas + Variantes
   ============================================= */

// ─── CATÁLOGO DE PRODUCTOS ───────────────────
//
// ESTRUCTURA:
//   nombre:    nombre genérico del producto (ej. "Leche")
//   emoji:     icono
//   imagen:    imagen por defecto (opcional)
//   categoria: categoría
//   marcas:    array de marcas disponibles, cada una con:
//              { nombre, imagen (opcional), opciones (array de strings) }
//
// Si el producto NO tiene marcas (sólo un tamaño), usa opciones directamente.
// Si sólo hay una marca, igual ponla en marcas[] para consistencia.
//
const productos = [

  // ─── 🌾 GRANOS ────────────────────────────────────────────────────────────
  {
    nombre: "Arroz Blanco", emoji: "🍚", categoria: "Granos",
    marcas: [
      { nombre: "Diana",      opciones: ["500g", "1 Kg", "3 Kg", "5 Kg"] },
      { nombre: "Caribe",     opciones: ["500g", "1 Kg", "3 Kg", "5 Kg"] },
      { nombre: "Blanquita",  opciones: ["1 Kg", "5 Kg"] },
      { nombre: "Flor Huila", opciones: ["1 Kg", "5 Kg"] },
      { nombre: "A granel",   opciones: ["500g", "1 Kg", "2 Kg"] },
    ]
  },
  {
    nombre: "Arroz Integral", emoji: "🌾", categoria: "Granos",
    marcas: [
      { nombre: "Diana",    opciones: ["500g", "1 Kg"] },
      { nombre: "Caribe",   opciones: ["500g", "1 Kg"] },
      { nombre: "A granel", opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Fríjol Rojo", emoji: "🫘", categoria: "Granos",
    marcas: [
      { nombre: "A granel",    opciones: ["250g", "500g", "1 Kg"] },
      { nombre: "La Loma",     opciones: ["500g", "1 Kg"] },
      { nombre: "Surtifruver", opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Fríjol Cargamanto", emoji: "🫘", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
      { nombre: "Empacado", opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Fríjol Cabecita Negra", emoji: "🫘", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Lentejas", emoji: "🫘", categoria: "Granos",
    marcas: [
      { nombre: "A granel",  opciones: ["250g", "500g", "1 Kg"] },
      { nombre: "La Sierra", opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Garbanzos", emoji: "🫘", categoria: "Granos",
    marcas: [
      { nombre: "A granel",  opciones: ["250g", "500g", "1 Kg"] },
      { nombre: "La Sierra", opciones: ["400g"] },
    ]
  },
  {
    nombre: "Maíz Trillado", emoji: "🌽", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
      { nombre: "Empacado", opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Maíz Pira", emoji: "🌽", categoria: "Granos",
    marcas: [
      { nombre: "A granel",    opciones: ["250g", "500g"] },
      { nombre: "Microondas",  opciones: ["Bolsa x3"] },
    ]
  },
  {
    nombre: "Maíz Peto", emoji: "🌽", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Habichuelas Secas", emoji: "🫘", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Arveja Verde Seca", emoji: "🟢", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Arveja Amarilla", emoji: "🟡", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Quinua", emoji: "🌾", categoria: "Granos",
    marcas: [
      { nombre: "A granel",   opciones: ["250g", "500g"] },
      { nombre: "Doña Clara", opciones: ["250g", "500g"] },
    ]
  },
  {
    nombre: "Avena en Hojuelas", emoji: "🥣", categoria: "Granos",
    marcas: [
      { nombre: "Quaker",   opciones: ["200g", "500g", "1 Kg"] },
      { nombre: "La Abuela",opciones: ["200g", "500g"] },
      { nombre: "A granel", opciones: ["250g", "500g"] },
    ]
  },
  {
    nombre: "Avena Molida", emoji: "🥣", categoria: "Granos",
    marcas: [
      { nombre: "A granel",   opciones: ["250g", "500g", "1 Kg"] },
      { nombre: "La Abuela",  opciones: ["250g", "500g"] },
    ]
  },
  {
    nombre: "Cebada", emoji: "🌾", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Soya", emoji: "🌿", categoria: "Granos",
    marcas: [
      { nombre: "A granel", opciones: ["250g", "500g"] },
    ]
  },

  // ─── 🥔 TUBÉRCULOS ────────────────────────────────────────────────────────
  {
    nombre: "Papa Criolla", emoji: "🥔", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "libras",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Papa Pastusa", emoji: "🥔", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "libras",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Papa Sabanera", emoji: "🥔", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "libras",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Yuca", emoji: "🍠", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "yucas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Ñame", emoji: "🟤", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "trozos",
    marcas: [
      { nombre: "Ñame Espino" },
      { nombre: "Ñame Criollo" },
    ]
  },
  {
    nombre: "Batata", emoji: "🍠", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "batatas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Arracacha", emoji: "🟡", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "arracachas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Malanga", emoji: "🟤", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "malagas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Rábano", emoji: "🔴", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "rábanos",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Jengibre", emoji: "🌿", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "trozos",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Remolacha", emoji: "🟣", categoria: "Tubérculos",
    ventaPorCantidad: true, unidadLabel: "remolachas",
    marcas: [{ nombre: "A granel" }]
  },

  // ─── 🍎 FRUTAS ────────────────────────────────────────────────────────────
  {
    nombre: "Banano", emoji: "🍌", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "bananos",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Guineo", emoji: "🍌", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "guineos",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Plátano Verde", emoji: "🍌", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "plátanos",
    marcas: [
      { nombre: "Hartón" },
      { nombre: "Dominico" },
    ]
  },
  {
    nombre: "Plátano Maduro", emoji: "🍌", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "plátanos",
    marcas: [
      { nombre: "Hartón Maduro" },
      { nombre: "Dominico Maduro" },
    ]
  },
  {
    nombre: "Mango", emoji: "🥭", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "mangos",
    marcas: [
      { nombre: "Tommy / Mango" },
      { nombre: "Mango de azúcar" },
      { nombre: "Mango costeño" },
    ]
  },
  {
    nombre: "Papaya", emoji: "🍈", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "papayas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Piña", emoji: "🍍", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "piñas",
    marcas: [
      { nombre: "Miel" },
      { nombre: "Perolera" },
    ]
  },
  {
    nombre: "Sandía", emoji: "🍉", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "sandías",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Melón", emoji: "🍈", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "melones",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Naranja", emoji: "🍊", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "naranjas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Mandarina", emoji: "🍊", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "mandarinas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Limón", emoji: "🍋", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "limones",
    marcas: [
      { nombre: "Limón Tahití" },
      { nombre: "Limón Pajarito" },
    ]
  },
  {
    nombre: "Maracuyá", emoji: "🍋", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "maracuyás",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Guanábana", emoji: "🍈", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "guanábanas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Guayaba", emoji: "🍏", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "guayabas",
    marcas: [
      { nombre: "Guayaba pera" },
      { nombre: "Guayaba agria" },
    ]
  },
  {
    nombre: "Lulo", emoji: "🟠", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "lulos",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Mora", emoji: "🫐", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "libras",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Fresa", emoji: "🍓", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "libras",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Uva", emoji: "🍇", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "libras",
    marcas: [
      { nombre: "Uva verde" },
      { nombre: "Uva roja" },
    ]
  },
  {
    nombre: "Manzana Roja", emoji: "🍎", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "manzanas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Manzana Verde", emoji: "🍏", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "manzanas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Pera", emoji: "🍐", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "peras",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Coco", emoji: "🥥", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "cocos",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Aguacate", emoji: "🥑", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "aguacates",
    marcas: [
      { nombre: "Papelillo" },
      { nombre: "Hass" },
    ]
  },
  {
    nombre: "Ciruela", emoji: "🍑", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "ciruelas",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Tamarindo", emoji: "🟤", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "tamarindos",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Corozo", emoji: "🔴", categoria: "Frutas",
    ventaPorCantidad: true, unidadLabel: "libras",
    marcas: [{ nombre: "A granel" }]
  },

  // ─── 🥛 LÁCTEOS ───────────────────────────────────────────────────────────
  {
    nombre: "Leche Entera", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "Klarens",   opciones: ["Bolsa 900ml", "Litro", "Litro y Medio"] },
      { nombre: "Alquería",  opciones: ["Bolsa 900ml", "Litro", "2 Litros"] },
      { nombre: "Cantalac",  opciones: ["Bolsa 900ml", "Litro"] },
      { nombre: "Colanta",   opciones: ["Bolsa 900ml", "Litro"] },
    ]
  },
  {
    nombre: "Leche Deslactosada", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "Klarens Deslact.", opciones: ["Bolsa 900ml", "Litro"] },
      { nombre: "Alquería Deslact.",opciones: ["Bolsa 900ml", "Litro"] },
      { nombre: "Colanta Deslact.", opciones: ["Litro"] },
    ]
  },
  {
    nombre: "Leche en Polvo", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "Klim",   opciones: ["200g", "400g", "900g"] },
      { nombre: "Nido",   opciones: ["200g", "400g"] },
      { nombre: "Colanta",opciones: ["200g", "400g"] },
    ]
  },
  {
    nombre: "Yogurt", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina",    opciones: ["Bolsa 200g", "Vaso 200g", "1 Kg"] },
      { nombre: "Alquería", opciones: ["Vaso 200g", "1 Kg"] },
      { nombre: "Colanta",  opciones: ["Vaso 200g", "1 Kg"] },
    ]
  },
  {
    nombre: "Kumis", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina",   opciones: ["200ml", "Bolsa 1000g"] },
      { nombre: "Alquería", opciones: ["200ml", "1 L"] },
      { nombre: "Colanta",  opciones: ["200ml", "1 L"] },
    ]
  },
  {
    nombre: "Yogo Yogo", emoji: "🥤", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina", opciones: ["Mora 150ml", "Fresa 150ml", "Mora Bolsa 1000g", "Fresa Bolsa 1000g"] },
    ]
  },
  {
    nombre: "Bon Yurt", emoji: "🥣", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina", opciones: ["Choco Krispis 169g", "Zucaritas 170g"] },
    ]
  },
  {
    nombre: "Boggy Emochis (Gelatina)", emoji: "🍮", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina", opciones: ["Fresa 108g"] },
    ]
  },
  {
    nombre: "Queso Costeño", emoji: "🧀", categoria: "Lácteos",
    ventaPorValor: true, valorMin: 2000, valorMax: 50000,
    marcas: [
      { nombre: "Queso Costeño Duro" },
      { nombre: "Queso Costeño Suave" },
    ]
  },
  {
    nombre: "Queso Campesino", emoji: "🧀", categoria: "Lácteos",
    ventaPorValor: true, valorMin: 2000, valorMax: 50000,
    marcas: [
      { nombre: "Queso Campesino" },
    ]
  },
  {
    nombre: "Queso Doble Crema", emoji: "🧀", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina",   opciones: ["200g", "500g"] },
      { nombre: "Colanta",  opciones: ["200g", "500g"] },
      { nombre: "Freskaleche",opciones: ["200g", "500g"] },
    ]
  },
  {
    nombre: "Mantequilla", emoji: "🧈", categoria: "Lácteos",
    marcas: [
      { nombre: "Freskaleche", opciones: ["125g", "250g"] },
      { nombre: "Alpina",      opciones: ["125g", "250g"] },
      { nombre: "Rama",        opciones: ["250g", "500g"] },
    ]
  },
  {
    nombre: "Margarina", emoji: "🧈", categoria: "Lácteos",
    marcas: [
      { nombre: "Rama",       opciones: ["250g", "500g"] },
      { nombre: "La Fina",    opciones: ["250g", "500g"] },
      { nombre: "Deleite",    opciones: ["250g"] },
    ]
  },
  {
    nombre: "Crema de Leche", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina",    opciones: ["200ml", "500ml"] },
      { nombre: "Colanta",   opciones: ["200ml", "500ml"] },
      { nombre: "La Vaquita",opciones: ["200ml"] },
    ]
  },
  {
    nombre: "Arequipe", emoji: "🍮", categoria: "Lácteos",
    marcas: [
      { nombre: "Alpina",     opciones: ["Pote 200g", "Pote 500g"] },
      { nombre: "Colanta",    opciones: ["Pote 200g", "Pote 500g"] },
      { nombre: "Freskaleche",opciones: ["Pote 200g", "Pote 500g"] },
    ]
  },
  {
    nombre: "Leche Condensada", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "La Lechera", opciones: ["Lata 397g", "Tubo 390g"] },
      { nombre: "Nestlé",     opciones: ["Lata 397g"] },
    ]
  },
  {
    nombre: "Suero Costeño", emoji: "🥛", categoria: "Lácteos",
    marcas: [
      { nombre: "A granel",    opciones: ["Pequeño", "Mediano", "Grande"] },
      { nombre: "Freskaleche", opciones: ["Pote 200g", "Pote 500g"] },
    ]
  },
  {
    nombre: "Huevos AA", emoji: "🥚", categoria: "Lácteos",
    ventaPorCantidad: true, ocultarTipoEnVariante: true,
    marcas: [
      { nombre: "Huevos AA", unidadLabel: "huevos" },
      { nombre: "Bandeja completa (30)", unidadLabel: "bandejas", soloNumero: true },
    ]
  },
  {
    nombre: "Huevos AAA", emoji: "🥚", categoria: "Lácteos",
    ventaPorCantidad: true, ocultarTipoEnVariante: true,
    marcas: [
      { nombre: "Huevos AAA", unidadLabel: "huevos" },
      { nombre: "Bandeja completa (30)", unidadLabel: "bandejas", soloNumero: true },
    ]
  },

  // ─── 🍿 MECATO ────────────────────────────────────────────────────────────
  {
    nombre: "Papas Fritas", emoji: "🥔", categoria: "Mecato",
    marcas: [
      { nombre: "Margarita",  opciones: ["Personal 45g", "Mediana 110g", "Grande 180g"] },
      { nombre: "Pringles",   opciones: ["Pequeño 40g", "Grande 165g"] },
      { nombre: "Mr. Chips",  opciones: ["Personal", "Mediana"] },
      { nombre: "De Todito",  opciones: ["Personal", "Grande"] },
    ]
  },
  {
    nombre: "Chitos", emoji: "🟠", categoria: "Mecato",
    marcas: [
      { nombre: "Chitos",     opciones: ["Personal", "Grande"] },
      { nombre: "Cheetos",    opciones: ["Personal", "Mediano"] },
    ]
  },
  {
    nombre: "Platanitos", emoji: "🍌", categoria: "Mecato",
    marcas: [
      { nombre: "Natuchips",  opciones: ["Personal", "Grande"] },
      { nombre: "Margarita",  opciones: ["Personal", "Grande"] },
      { nombre: "Mr. Chips",  opciones: ["Personal"] },
    ]
  },
  {
    nombre: "Maicitos", emoji: "🌽", categoria: "Mecato",
    marcas: [
      { nombre: "Maicitos",   opciones: ["Personal", "Grande"] },
    ]
  },
  {
    nombre: "Maní", emoji: "🥜", categoria: "Mecato",
    marcas: [
      { nombre: "Maní Salado",    opciones: ["Personal 50g", "Mediano 100g"] },
      { nombre: "Maní Japonés",   opciones: ["Personal 50g", "Mediano 100g"] },
      { nombre: "Super Ricas",    opciones: ["Personal", "Mediano"] },
    ]
  },
  {
    nombre: "Galletas", emoji: "🍪", categoria: "Mecato",
    marcas: [
      { nombre: "Oreo",        opciones: ["Paquete pequeño", "Paquete grande"] },
      { nombre: "Festival",    opciones: ["Fresa", "Vainilla", "Mora"] },
      { nombre: "Ducales",     opciones: ["Paquete pequeño", "Paquete grande"] },
      { nombre: "Saltín Noel", opciones: ["Paquete individual", "Caja grande"] },
      { nombre: "Club Social", opciones: ["Original", "Integral"] },
    ]
  },
  {
    nombre: "Tostacos", emoji: "🌽", categoria: "Mecato",
    marcas: [
      { nombre: "Tostacos",   opciones: ["Personal", "Grande"] },
    ]
  },
  {
    nombre: "Rosquitas", emoji: "🍩", categoria: "Mecato",
    marcas: [
      { nombre: "Rosquitas",  opciones: ["Bolsa pequeña", "Bolsa grande"] },
    ]
  },
  {
    nombre: "Barras de Cereal", emoji: "🌾", categoria: "Mecato",
    marcas: [
      { nombre: "Quaker",     opciones: ["x1", "Paquete x5"] },
      { nombre: "Nature Valley",opciones: ["x1", "Paquete x5"] },
    ]
  },
  {
    nombre: "Ponqués", emoji: "🧁", categoria: "Mecato",
    marcas: [
      { nombre: "Bimbo",      opciones: ["Individual", "Caja x6"] },
      { nombre: "Ramo",       opciones: ["Individual", "Paquete x6"] },
    ]
  },
  {
    nombre: "Chocolatinas", emoji: "🍫", categoria: "Mecato",
    marcas: [
      { nombre: "Jet",         opciones: ["1 Unidad", "Paquete x10"] },
      { nombre: "Jet Pistacho Dubai Style", opciones: ["1 Unidad 29g"] },
      { nombre: "Gol",         opciones: ["1 Unidad", "Paquete x6"] },
      { nombre: "Jumbo Maní",  opciones: ["1 Unidad", "Paquete x6"] },
      { nombre: "Chocobreak",  opciones: ["1 Unidad", "Bolsa x5"] },
    ]
  },
  {
    nombre: "Gomitas y Dulces", emoji: "🍬", categoria: "Mecato",
    marcas: [
      { nombre: "Gomitas",     opciones: ["Bolsa pequeña", "Bolsa grande"] },
      { nombre: "Nucita",      opciones: ["1 Unidad", "Paquete x6"] },
      { nombre: "Chupetín",    opciones: ["1 Unidad", "Bolsa x12"] },
      { nombre: "Bon Bon Bum con Tajín", opciones: ["Sandía 17g", "Maracuyá 17g"] },
      { nombre: "10 Bubble Gum Pops", opciones: ["1 Unidad"] },
      { nombre: "Chicles",     opciones: ["1 Unidad", "Blister x5"] },
      { nombre: "Caramelos",   opciones: ["Bolsa x10", "Bolsa x20"] },
      { nombre: "Sonetto Mousse Chocolate Blanco", opciones: ["Bolsa 420g (100 uds)"] },
      { nombre: "VivaVita Vitadrops Jengibre y Miel", opciones: ["Bolsa 125g (25 uds)"] },
      { nombre: "Bombones",    opciones: ["1 Unidad", "Bolsa x10"] },
    ]
  },
  {
    nombre: "Snacks Yupi Horneados", emoji: "🌽", categoria: "Mecato",
    marcas: [
      { nombre: "Yupi", opciones: ["Picantik", "Queso", "Cheese", "Anillo de Cebolla"] },
    ]
  },
  {
    nombre: "Crocol con Todo", emoji: "🥨", categoria: "Mecato",
    marcas: [
      { nombre: "Yupi", opciones: ["Ranchero", "Intenso"] },
    ]
  },
  {
    nombre: "Palomitas", emoji: "🍿", categoria: "Mecato",
    marcas: [
      { nombre: "Yupi", opciones: ["Mantequilla", "Queso"] },
    ]
  },
  {
    nombre: "Tosti", emoji: "🍘", categoria: "Mecato",
    marcas: [
      { nombre: "Yupi", opciones: ["Pizza", "Nachos", "Picantikas"] },
    ]
  },
  {
    nombre: "Rulas", emoji: "🌽", categoria: "Mecato",
    marcas: [
      { nombre: "Yupi", opciones: ["Original"] },
    ]
  },
  {
    nombre: "Ticos", emoji: "🧀", categoria: "Mecato",
    marcas: [
      { nombre: "Yupi", opciones: ["Queso"] },
    ]
  },
  {
    nombre: "Chicharrones", emoji: "🥓", categoria: "Mecato",
    marcas: [
      { nombre: "Margarita", opciones: ["Salsa de Tomate"] },
    ]
  },
  {
    nombre: "Brownie Artesanal", emoji: "🍫", categoria: "Mecato",
    marcas: [
      { nombre: "Casero", opciones: ["1 Unidad"] },
    ]
  },

  // ─── 🍦 HELADOS Y PALETAS ─────────────────────────────────────────────────
  {
    nombre: "Paleta de Agua", emoji: "🧊", categoria: "Helados",
    marcas: [
      { nombre: "Polet",    opciones: ["Limón", "Mandarina", "Salpicón", "Mora", "Tamarindo", "Corozo"] },
      { nombre: "Heladino", opciones: ["Limón", "Fresa", "Mora", "Maracuyá"] },
      { nombre: "Artesanal",opciones: ["Limón", "Mango", "Maracuyá", "Coco"] },
    ]
  },
  {
    nombre: "Paleta de Leche", emoji: "🍦", categoria: "Helados",
    marcas: [
      { nombre: "Bocatto",     opciones: ["Vainilla", "Chocolate", "Fresa"] },
      { nombre: "Crem Helado", opciones: ["Vainilla", "Chocolate", "Fresa"] },
      { nombre: "Mimo's",      opciones: ["Vainilla", "Chocolate", "Coco"] },
    ]
  },
  {
    nombre: "Bon Ice", emoji: "🧊", categoria: "Helados",
    marcas: [
      { nombre: "Bon Ice", opciones: ["Mora", "Limón", "Fresa", "Mango", "Maracuyá", "Coco"] },
    ]
  },
  {
    nombre: "Helado en Vaso o Cono", emoji: "🍨", categoria: "Helados",
    marcas: [
      { nombre: "Crem Helado", opciones: ["Vasito Vainilla", "Vasito Chocolate", "Vasito Fresa", "Cono"] },
      { nombre: "Mimo's",      opciones: ["Vasito Vainilla", "Vasito Chocolate", "Vasito Fresa", "Cono"] },
    ]
  },
  {
    nombre: "Litro de Helado", emoji: "🍨", categoria: "Helados",
    marcas: [
      { nombre: "Mimo's",       opciones: ["Vainilla", "Chocolate", "Fresa", "Napolitano", "Ron con Pasas", "Coco", "Mango"] },
      { nombre: "Crem Helado",  opciones: ["Vainilla", "Chocolate", "Fresa", "Napolitano", "Frutas"] },
    ]
  },
  {
    nombre: "Helado Familiar", emoji: "🍨", categoria: "Helados",
    marcas: [
      { nombre: "Mimo's",       opciones: ["2 L Napolitano", "2 L Vainilla", "2 L Chocolate"] },
      { nombre: "Crem Helado",  opciones: ["2 L Napolitano", "2 L Vainilla"] },
    ]
  },
  {
    nombre: "Helado Artesanal", emoji: "🍦", categoria: "Helados",
    ventaPorValor: true, valorMin: 2000, valorMax: 30000,
    marcas: [
      { nombre: "Coco" },
      { nombre: "Mango" },
      { nombre: "Maracuyá" },
      { nombre: "Frutas mixtas" },
    ]
  },

  // ─── 🍦 HELADOS COLOMBINA (afiche) ────────────────────────────────────────
  // Precios tomados del afiche que enviaste — revísalos, hay un par que no
  // se leían del todo claro en la foto (los marqué abajo en el chat).
  {
    nombre: "Choco Break", emoji: "🍦", categoria: "Helados",
    precio: 4000,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Kick", emoji: "🍫", categoria: "Helados",
    precio: 3600,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Tentazione", emoji: "🍫", categoria: "Helados",
    precio: 5500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Nucita Paleta", emoji: "🍫", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Caseros", emoji: "🍦", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Tradicionales", emoji: "🍦", categoria: "Helados",
    precio: 3600,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Mega Conos", emoji: "🍦", categoria: "Helados",
    precio: 4000,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Twist", emoji: "🍦", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Robin Hood", emoji: "🍦", categoria: "Helados",
    precio: 3600,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Nucita Cono", emoji: "🍦", categoria: "Helados",
    precio: 3600,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Maxilatto", emoji: "🍨", categoria: "Helados",
    precio: 5600,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Sándwich", emoji: "🍪", categoria: "Helados",
    precio: 4000,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Galletas", emoji: "🍪", categoria: "Helados",
    precio: 3600,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Nucita Galleta", emoji: "🍪", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Muuu Galleta", emoji: "🐮", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Sundae Frutos Rojos", emoji: "🍨", categoria: "Helados",
    precio: 4000,
    marcas: [ { nombre: "Robin Hood", opciones: ["Vaso"] } ]
  },
  {
    nombre: "Muuu Vaso", emoji: "🐮", categoria: "Helados",
    precio: 2000,
    marcas: [ { nombre: "Colombina", opciones: ["Vaso"] } ]
  },
  {
    nombre: "Bon Bon Bum", emoji: "🍭", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Fruly", emoji: "🍭", categoria: "Helados",
    precio: 2000,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Lengua", emoji: "👅", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },
  {
    nombre: "Shake 2", emoji: "🍭", categoria: "Helados",
    precio: 2500,
    marcas: [ { nombre: "Colombina", opciones: ["Unidad"] } ]
  },

  // ─── 🍳 DESAYUNO ──────────────────────────────────────────────────────────
  {
    nombre: "Café", emoji: "☕", categoria: "Desayuno",
    marcas: [
      { nombre: "Sello Rojo",   opciones: ["125g", "250g", "500g"] },
      { nombre: "Colcafé Inst.",opciones: ["Sobre x1", "Tarro 85g", "Tarro 170g"] },
      { nombre: "Águila Roja",  opciones: ["250g", "500g"] },
      { nombre: "Juan Valdez",  opciones: ["125g", "250g"] },
    ]
  },
  {
    nombre: "Chocolate", emoji: "🍫", categoria: "Desayuno",
    marcas: [
      { nombre: "Corona Tradicional",  imagen: "img/corona.png", opciones: ["Pastillas x8", "Bolsa 250g", "Bolsa 500g"] },
      { nombre: "Corona Sin Azúcar",   opciones: ["Pastillas x8", "Bolsa 250g"] },
      { nombre: "Luker",               opciones: ["Pastillas x8", "Bolsa 250g"] },
      { nombre: "Sol",                 opciones: ["Pastillas x8", "Bolsa 125g"] },
      { nombre: "La Especial",         opciones: ["Pastillas x8", "Bolsa 250g"] },
    ]
  },
  {
    nombre: "Panela", emoji: "🟫", categoria: "Desayuno",
    marcas: [
      { nombre: "Entera",   opciones: ["Pastilla", "2 Pastillas"] },
      { nombre: "Molida",   opciones: ["250g", "500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Azúcar", emoji: "🍬", categoria: "Desayuno",
    marcas: [
      { nombre: "Riopaila",  opciones: ["250g", "500g", "1 Kg", "2 Kg"] },
      { nombre: "Manuelita", opciones: ["500g", "1 Kg"] },
      { nombre: "Incauca",   opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Arepas", emoji: "🫓", categoria: "Desayuno",
    marcas: [
      { nombre: "La Leyenda", opciones: ["De Chócolo x4 (300g)"] },
    ]
  },

  // ─── 🛒 MERCADO ───────────────────────────────────────────────────────────
  {
    nombre: "Aceite", emoji: "🫙", categoria: "Mercado",
    marcas: [
      { nombre: "Gourmet",    opciones: ["250ml", "500ml", "1 L", "3 L"] },
      { nombre: "Oleocali",   opciones: ["500ml", "1 L", "3 L"] },
      { nombre: "Premier",    opciones: ["500ml", "1 L"] },
      { nombre: "Palma de Oro",opciones: ["1 L", "3 L"] },
    ]
  },
  {
    nombre: "Sal", emoji: "🧂", categoria: "Mercado",
    marcas: [
      { nombre: "Refisal",  opciones: ["500g", "1 Kg"] },
      { nombre: "La Mina",  opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Caldo / Sazonador", emoji: "🟨", categoria: "Mercado",
    marcas: [
      { nombre: "Maggi",    opciones: ["Pastilla x1", "Sobre x1", "Caja x12"] },
      { nombre: "Knorr",    opciones: ["Pastilla x1", "Sobre x1", "Caja x12"] },
      { nombre: "Doña Gallina",opciones: ["Pastilla x1", "Caja x12"] },
    ]
  },
  // Productos "a granel": el cliente elige CUÁNTAS unidades quiere (ej. 7 tomates)
  // o escribe libremente la cantidad que desea (ej. "2.000 de tomate", "500g de cilantro").
  // `ventaPorCantidad: true` activa este flujo alterno en el modal.
  // `unidadLabel` es el sustantivo usado en el contador de unidades (ej. "tomates").
  {
    nombre: "Tomate", emoji: "🍅", categoria: "Mercado",
    ventaPorCantidad: true, unidadLabel: "tomates",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Cebolla", emoji: "🧅", categoria: "Mercado",
    ventaPorCantidad: true, unidadLabel: "cebollas",
    marcas: [
      { nombre: "Cabezona" },
      { nombre: "Larga / Junca" },
    ]
  },
  {
    nombre: "Ajo", emoji: "🧄", categoria: "Mercado",
    ventaPorCantidad: true, unidadLabel: "cabezas de ajo",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Cilantro", emoji: "🌿", categoria: "Mercado",
    ventaPorCantidad: true, unidadLabel: "atados",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Cebollín", emoji: "🌿", categoria: "Mercado",
    ventaPorCantidad: true, unidadLabel: "atados",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Zanahoria", emoji: "🥕", categoria: "Mercado",
    ventaPorCantidad: true, unidadLabel: "zanahorias",
    marcas: [{ nombre: "A granel" }]
  },
  {
    nombre: "Atún / Sardinas en Conserva", emoji: "🐟", categoria: "Mercado",
    marcas: [
      { nombre: "BJ",       opciones: ["Lata 425g"] },
      { nombre: "Catalina", opciones: ["Lata 155g"] },
    ]
  },




  // ─── 🥤 BEBIDAS ───────────────────────────────────────────────────────────
  {
    nombre: "Agua", emoji: "💧", categoria: "Bebidas",
    marcas: [
      { nombre: "Cristal",  opciones: ["600ml", "1.5 L", "2 L"] },
      { nombre: "Manantial",opciones: ["600ml", "1.5 L", "2 L"] },
      { nombre: "Brisa",    opciones: ["600ml", "2 L"] },
      { nombre: "Bolsa x12",opciones: ["Bolsa 240ml x12"] },
    ]
  },
  {
    nombre: "Gaseosa", emoji: "🥤", categoria: "Bebidas",
    marcas: [
      { nombre: "Coca-Cola",  opciones: ["Lata 330ml", "400ml", "1.5 L", "2 L"] },
      { nombre: "Pepsi",      opciones: ["Lata 330ml", "400ml", "1.5 L", "2 L"] },
      { nombre: "Postobón",   opciones: ["Manzana 400ml", "Uva 400ml", "Naranja 400ml", "1.5 L", "2.5 L (Promo Vaso)"] },
      { nombre: "Bretaña",    opciones: ["400ml", "1.5 L", "2 L"] },
    ]
  },
  {
    nombre: "Té / Bebida de Té", emoji: "🍵", categoria: "Bebidas",
    marcas: [
      { nombre: "California Amazté", opciones: ["Mangostino 200ml"] },
    ]
  },
  {
    nombre: "Jugo", emoji: "🧃", categoria: "Bebidas",
    marcas: [
      { nombre: "Hit",      opciones: ["Mora 250ml", "Mango 250ml", "Maracuyá 250ml", "Naranja 250ml", "1 L"] },
      { nombre: "Del Valle", opciones: ["Naranja 1 L", "Mango 1 L", "Mora 1 L"] },
      { nombre: "Frutto",   opciones: ["Mora 250ml", "Mango 250ml", "Naranja 250ml"] },
    ]
  },
  {
    nombre: "Pony Malta", emoji: "🍺", categoria: "Bebidas",
    marcas: [
      { nombre: "Pony Malta",opciones: ["Lata", "Botella 330ml", "Botella 1 L"] },
    ]
  },
  {
    nombre: "Bebida Energizante", emoji: "⚡", categoria: "Bebidas",
    marcas: [
      { nombre: "Gatorade",  opciones: ["Limón 500ml", "Naranja 500ml", "Uva 500ml"] },
      { nombre: "Powerade",  opciones: ["Mora 500ml", "Naranja 500ml"] },
      { nombre: "Speed",     opciones: ["Lata 250ml"] },
    ]
  },



  // ─── 🧼 ASEO PERSONAL ─────────────────────────────────────────────────────
  {
    nombre: "Jabón de Baño", emoji: "🧼", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Dove",      opciones: ["Original 90g", "Avena 90g"] },
      { nombre: "Palmolive", opciones: ["Original 90g", "Avena 90g"] },
      { nombre: "Protex",    opciones: ["Barras x3"] },
      { nombre: "Nivea",     opciones: ["Cremoso 90g"] },
    ]
  },
  {
    nombre: "Shampoo", emoji: "🧴", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Savital",          opciones: ["200ml", "400ml"] },
      { nombre: "Sedal",            opciones: ["200ml", "400ml"] },
      { nombre: "Pantene",          opciones: ["200ml", "400ml"] },
      { nombre: "Dove",             opciones: ["200ml", "400ml"] },
      { nombre: "Elvive",           opciones: ["200ml", "400ml"] },
      { nombre: "Head & Shoulders", opciones: ["200ml", "400ml"] },
      { nombre: "Herbal Essences",  opciones: ["200ml", "400ml"] },
      { nombre: "Fructis",          opciones: ["200ml", "400ml"] },
      { nombre: "Muss",             opciones: ["200ml", "400ml"] },
      { nombre: "Konzil",           opciones: ["200ml", "400ml"] },
      { nombre: "Nutribela",        opciones: ["200ml", "400ml"] },
      { nombre: "María Salomé",     opciones: ["200ml", "400ml"] },
      { nombre: "Johnson's",        opciones: ["200ml", "400ml"] },
      { nombre: "Ego",              opciones: ["200ml", "400ml"] },
      { nombre: "La Poción",        opciones: ["200ml", "400ml"] },
      { nombre: "Recamier",         opciones: ["200ml", "400ml"] },
      { nombre: "Tío Nacho",        opciones: ["200ml", "400ml"] },
      { nombre: "Bioexpert",        opciones: ["200ml", "400ml"] },
      { nombre: "Caprice",          opciones: ["200ml", "400ml"] },
      { nombre: "Familand",         opciones: ["200ml", "400ml"] },
    ]
  },
  {
    nombre: "Crema para Peinar", emoji: "💇", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Savital",         opciones: ["200g", "400g"] },
      { nombre: "Sedal",           opciones: ["200g", "400g"] },
      { nombre: "Pantene",         opciones: ["200g", "400g"] },
      { nombre: "Elvive",          opciones: ["200g", "400g"] },
      { nombre: "Muss",            opciones: ["200g", "400g"] },
      { nombre: "Konzil",          opciones: ["200g", "400g"] },
      { nombre: "Nutribela",       opciones: ["200g", "400g"] },
      { nombre: "Fructis",         opciones: ["200g", "400g"] },
      { nombre: "Herbal Essences", opciones: ["200g", "400g"] },
      { nombre: "María Salomé",    opciones: ["200g", "400g"] },
      { nombre: "La Poción",       opciones: ["200g", "400g"] },
      { nombre: "Johnson's",       opciones: ["200g", "400g"] },
      { nombre: "Recamier",        opciones: ["200g", "400g"] },
      { nombre: "Versátil",        opciones: ["200g", "400g"] },
      { nombre: "Rolda",           opciones: ["200g", "400g"] },
      { nombre: "Skala",           opciones: ["200g", "400g"] },
      { nombre: "Salon In",        opciones: ["200g", "400g"] },
      { nombre: "Bioexpert",       opciones: ["200g", "400g"] },
      { nombre: "Tío Nacho",       opciones: ["200g", "400g"] },
    ]
  },
  {
    nombre: "Pasta de Dientes", emoji: "🦷", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Colgate",  opciones: ["75ml", "150ml", "Triple Acción 150ml"] },
      { nombre: "Oral-B",   opciones: ["75ml", "150ml"] },
      { nombre: "Closeup",  opciones: ["75ml", "150ml"] },
    ]
  },
  {
    nombre: "Desodorante", emoji: "🪔", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Rexona",      opciones: ["Roll-on Hombre", "Roll-on Mujer", "Spray"] },
      { nombre: "Axe",         opciones: ["Spray", "Roll-on"] },
      { nombre: "Speed Stick", opciones: ["Hombre Spray", "Mujer Spray"] },
    ]
  },
  {
    nombre: "Papel Higiénico", emoji: "🧻", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Familia",  opciones: ["Doble Hoja x4", "Doble Hoja x8", "Triple Hoja x4"] },
      { nombre: "Scott",    opciones: ["x4", "x8"] },
      { nombre: "Suave",    opciones: ["x4", "x8"] },
      { nombre: "Don Pastor", opciones: ["Triple Hoja x4"] },
    ]
  },
  {
    nombre: "Shampoo en Sobre", emoji: "🧴", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Alma de Romero", opciones: ["Romero-Sábila 18ml (Reparación)", "Romero-Argán 18ml (Hidratación)"] },
    ]
  },
  {
    nombre: "Acondicionador en Sobre", emoji: "🧴", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Alma de Romero", opciones: ["Romero-Cebolla 18ml (Fortalecimiento)"] },
    ]
  },
  {
    nombre: "Tratamiento Capilar en Sobre", emoji: "💆", categoria: "Aseo Personal",
    marcas: [
      { nombre: "Alma de Romero", opciones: ["Romero-Argán 27ml (Hidratación)", "Romero-Aguacate 27ml (Nutrición)", "Romero-Sábila 27ml (Reparación)"] },
    ]
  },

  // ─── 🏠 ASEO HOGAR ────────────────────────────────────────────────────────
  {
    nombre: "Detergente en Polvo", emoji: "🫧", categoria: "Aseo Hogar",
    marcas: [
      { nombre: "Fab",   opciones: ["Sobre", "500g", "1 Kg", "3 Kg"] },
      { nombre: "Ariel", opciones: ["Sobre", "500g", "1 Kg", "2 Kg", "5 Kg Triple Poder"] },
      { nombre: "Bold",  opciones: ["Sobre", "500g", "1 Kg"] },
      { nombre: "Blanca Nieves",opciones: ["500g", "1 Kg"] },
    ]
  },
  {
    nombre: "Jabón de Lavar", emoji: "🧱", categoria: "Aseo Hogar",
    marcas: [
      { nombre: "Jabón Rey",    opciones: ["Barra Azul", "Barra Blanca", "Paquete x3"] },
      { nombre: "Jabón Azul K", opciones: ["1 Barra", "Paquete x3"] },
      { nombre: "Jabón Nevado", opciones: ["1 Barra", "Paquete x3"] },
    ]
  },
  {
    nombre: "Lavaplatos", emoji: "🍽️", categoria: "Aseo Hogar",
    marcas: [
      { nombre: "Axión",  opciones: ["Crema 250g", "Crema 500g", "Líquido 250ml"] },
      { nombre: "Dersa",  opciones: ["Crema 250g", "Crema 500g"] },
      { nombre: "Loza",   opciones: ["Crema 250g"] },
    ]
  },
  {
    nombre: "Limpiapisos / Desinfectante", emoji: "🧴", categoria: "Aseo Hogar",
    marcas: [
      { nombre: "Poett",    opciones: ["Cojín Lavanda", "Cojín Mar", "500ml", "1 L"] },
      { nombre: "Fabuloso", opciones: ["Cojín Lavanda", "Cojín Citrus", "500ml", "1 L"] },
      { nombre: "Mr. Músculo",opciones: ["500ml", "1 L"] },
    ]
  },
  {
    nombre: "Blanqueador / Clorox", emoji: "🫙", categoria: "Aseo Hogar",
    marcas: [
      { nombre: "Límpido", opciones: ["500ml", "1 L", "2 L"] },
      { nombre: "Clorox",  opciones: ["500ml", "1 L"] },
    ]
  },
  {
    nombre: "Esponja de Lavar", emoji: "🟩", categoria: "Aseo Hogar",
    marcas: [
      { nombre: "Bon Bril",  opciones: ["1 Unidad", "Paquete x3"] },
      { nombre: "Scotch-Brite",opciones: ["1 Unidad", "Paquete x3"] },
    ]
  },
  { nombre: "Paño Amarillo",  emoji: "🟨", categoria: "Aseo Hogar", marcas: [{ nombre: "Genérico",  opciones: ["1 Unidad", "Paquete x3"] }] },
  { nombre: "Escoba",         emoji: "🧹", categoria: "Aseo Hogar", marcas: [{ nombre: "A escoger", opciones: ["1 Unidad"] }] },
  { nombre: "Trapero",        emoji: "🪣", categoria: "Aseo Hogar", marcas: [{ nombre: "A escoger", opciones: ["1 Unidad"] }] },

  // ─── 📦 VARIOS ────────────────────────────────────────────────────────────
  {
    nombre: "Fósforos", emoji: "🔥", categoria: "Varios",
    marcas: [
      { nombre: "El Rey",  opciones: ["Caja pequeña", "Caja grande"] },
      { nombre: "Olympia", opciones: ["Caja pequeña"] },
    ]
  },
  {
    nombre: "Bolsas Negras", emoji: "🗑️", categoria: "Varios",
    marcas: [
      { nombre: "Glad",    opciones: ["Paquete x10 pequeña", "Paquete x10 grande"] },
      { nombre: "Genérico",opciones: ["Paquete x10 pequeña", "Paquete x10 grande", "Paquete x30"] },
    ]
  },
  {
    nombre: "Pilas", emoji: "🔋", categoria: "Varios",
    marcas: [
      { nombre: "Duracell",  opciones: ["AA x2", "AA x4", "AAA x2", "AAA x4"] },
      { nombre: "Energizer", opciones: ["AA x2", "AA x4"] },
      { nombre: "Toshiba",   opciones: ["AA x2", "AA x4", "AAA x2"] },
    ]
  },
  {
    nombre: "Velas", emoji: "🕯️", categoria: "Varios",
    marcas: [
      { nombre: "Genérico", opciones: ["x1", "Paquete x4", "Paquete x12"] },
    ]
  },
];

// ─── CONFIGURACIÓN ───────────────────────────
const TELEFONO_WHATSAPP = "573105566637"; // Provisiones Samy

// ─── CATEGORÍAS META ─────────────────────────
const CATEGORIAS_META = {
  "Granos":              { emoji: "🌾", id: "cat-granos" },
  "Tubérculos":          { emoji: "🥔", id: "cat-tuberculos" },
  "Frutas":              { emoji: "🍎", id: "cat-frutas" },
  "Lácteos":             { emoji: "🥛", id: "cat-lacteos" },
  "Mecato":              { emoji: "🍿", id: "cat-mecato" },
  "Helados":             { emoji: "🍦", id: "cat-helados" },
  "Desayuno":            { emoji: "🍳", id: "cat-desayuno" },
  "Mercado":             { emoji: "🛒", id: "cat-mercado" },
  "Bebidas":             { emoji: "🥤", id: "cat-bebidas" },
  "Aseo Personal":       { emoji: "🧼", id: "cat-aseo-personal" },
  "Aseo Hogar":          { emoji: "🏠", id: "cat-aseo-hogar" },
  "Varios":              { emoji: "📦", id: "cat-varios" },
};

// ─── ESTADO ──────────────────────────────────
let pedido = [];
let carritoAbierto = false;
let modalProductoIndex = null; // índice del producto en el modal
let quesoTipoSeleccionado = null; // "Queso Duro" | "Queso Suave" — sólo usado en el flujo de venta por valor

// ─── INICIALIZACIÓN ──────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderizarProductos(productos);
  actualizarNavCategorias();
  setupScrollCategoria();
  setupModal();
  precargarDatosCliente();
});

// Recuerda nombre y dirección del cliente en este navegador para que no
// tenga que escribirlos cada vez que hace un pedido.
function precargarDatosCliente() {
  try {
    const nombreGuardado    = localStorage.getItem("samy_nombre");
    const direccionGuardada = localStorage.getItem("samy_direccion");
    if (nombreGuardado)    document.getElementById("nombre").value    = nombreGuardado;
    if (direccionGuardada) document.getElementById("direccion").value = direccionGuardada;
  } catch (e) { /* localStorage no disponible, no pasa nada */ }
}

// =============================================
//  RENDER PRODUCTOS
// =============================================
function renderizarProductos(lista) {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";

  const categorias = [...new Set(lista.map(p => p.categoria))];

  if (lista.length === 0) {
    document.getElementById("sinResultados").style.display = "flex";
    return;
  }
  document.getElementById("sinResultados").style.display = "none";

  categorias.forEach(categoria => {
    const meta = CATEGORIAS_META[categoria] || { emoji: "📦", id: "cat-otros" };
    const productosCategoria = lista.filter(p => p.categoria === categoria);

    const section = document.createElement("section");
    section.className = "categoria";
    section.id = meta.id;

    let gridHTML = productosCategoria.map(producto => {
      const realIndex = productos.indexOf(producto);
      const enCarrito = pedidoContiene(realIndex);
      const badgeCount = contarEnPedido(realIndex);
      return tarjetaProductoHTML(producto, realIndex, enCarrito, badgeCount);
    }).join("");

    section.innerHTML = `
      <div class="categoria-titulo">
        <span class="categoria-emoji">${meta.emoji}</span>
        <h2>${categoria}</h2>
        <div class="categoria-linea"></div>
      </div>
      <div class="categoria-grid">${gridHTML}</div>
    `;

    contenedor.appendChild(section);
  });
}

function tarjetaProductoHTML(producto, index, enCarrito, badgeCount) {
  const marcas = producto.marcas || [];
  const totalMarcas = marcas.length;

  // Subtexto debajo del nombre: marcas disponibles
  let marcasTexto = "";
  if (producto.precio) {
    // Caso especial: producto con precio fijo (ej. helados Colombina del afiche)
    marcasTexto = `<div class="producto-marcas-sub producto-precio">${formatearPesos(producto.precio)}</div>`;
  } else if (producto.ventaPorValor) {
    // Caso especial: producto vendido por valor en pesos (ej. Queso)
    marcasTexto = `<div class="producto-marcas-sub">Duro o Suave · al gusto en $</div>`;
  } else if (producto.ventaPorCantidad) {
    // Caso especial: producto a granel, cantidad en número o escrita a mano
    marcasTexto = `<div class="producto-marcas-sub">Elige cantidad o escríbela</div>`;
  } else if (totalMarcas === 1) {
    marcasTexto = `<div class="producto-marcas-sub">${marcas[0].nombre}</div>`;
  } else if (totalMarcas > 1) {
    const nombres = marcas.slice(0, 3).map(m => m.nombre).join(", ");
    const extra = totalMarcas > 3 ? ` +${totalMarcas - 3}` : "";
    marcasTexto = `<div class="producto-marcas-sub">${nombres}${extra}</div>`;
  }

  // Imagen: prioriza la del producto, si no usa la primera marca con imagen
  let imgSrc = producto.imagen;
  if (!imgSrc && marcas.length > 0) {
    const marcaConImg = marcas.find(m => m.imagen);
    if (marcaConImg) imgSrc = marcaConImg.imagen;
  }

  const imgWrap = imgSrc
    ? `<div class="producto-img-wrap">
         <img src="${imgSrc}" alt="${producto.nombre}" loading="lazy"
              onerror="this.parentElement.classList.add('sin-imagen'); this.style.display='none'; this.parentElement.innerHTML='<span>${producto.emoji || '📦'}</span>'">
       </div>`
    : `<div class="producto-img-wrap sin-imagen"><span>${producto.emoji || '📦'}</span></div>`;

  // Chip de marcas disponibles
  const chipMarcas = (!producto.ventaPorValor && !producto.ventaPorCantidad && totalMarcas > 1)
    ? `<div class="producto-chip-marcas">${totalMarcas} marcas</div>`
    : "";

  // Producto agotado: se marca agregando `agotado: true` en su definición en el catálogo
  if (producto.agotado) {
    return `
      <div class="producto producto-agotado" id="producto-${index}">
        <div class="badge-agotado">Agotado</div>
        ${imgWrap}
        <div class="producto-info">
          <div class="producto-nombre">${producto.nombre}</div>
          ${marcasTexto}
          <button class="btn-agregar btn-agotado" disabled>
            No disponible
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="producto ${enCarrito ? "en-carrito" : ""}" id="producto-${index}">
      <span class="producto-badge">${badgeCount}</span>
      ${chipMarcas}
      ${imgWrap}
      <div class="producto-info">
        <div class="producto-nombre">${producto.nombre}</div>
        ${marcasTexto}
        <button class="btn-agregar" onclick="abrirModal(${index})" id="btn-${index}">
          + Agregar
        </button>
      </div>
    </div>
  `;
}

// =============================================
//  MODAL DE SELECCIÓN DE MARCA + VARIANTE
// =============================================
function setupModal() {
  document.getElementById("modalOverlay").addEventListener("click", cerrarModal);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") cerrarModal();
  });
}

function abrirModal(index) {
  modalProductoIndex = index;
  quesoTipoSeleccionado = null;
  const producto = productos[index];

  // Rellenar header del modal
  document.getElementById("modalNombre").textContent = producto.nombre;
  document.getElementById("modalEmoji").textContent  = producto.emoji || "📦";

  // Flujo especial: productos que se venden por valor en pesos (ej. Queso)
  if (producto.ventaPorValor) {
    renderModalQuesoTipos(index);
  } else if (producto.ventaPorCantidad) {
    // Flujo especial: productos a granel (ej. Tomate, Cebolla, Zanahoria)
    const tipos = producto.marcas || [];
    if (tipos.length > 1) {
      renderModalCantidadTipos(index);
    } else {
      renderModalCantidadInput(index, (tipos[0] && tipos[0].nombre) || "A granel");
    }
  } else {
    actualizarInstruccionModal("Elige la marca y presentación:");
    renderModalMarcas(index, producto);
  }

  // Mostrar modal
  document.getElementById("modalOverlay").classList.add("active");
  document.getElementById("modalPanel").classList.add("active");
  document.body.style.overflow = "hidden";
}

// Actualiza el texto de instrucción superior del modal (reutilizado por ambos flujos)
function actualizarInstruccionModal(texto) {
  const el = document.getElementById("modalInstruccion");
  if (el) el.textContent = texto;
}

// Render estándar: marcas + opciones (comportamiento original, sin cambios)
function renderModalMarcas(index, producto) {
  const marcas = producto.marcas || [];
  const container = document.getElementById("modalMarcas");
  container.innerHTML = marcas.map((marca, mi) => {
    const imgEl = marca.imagen
      ? `<img src="${marca.imagen}" alt="${marca.nombre}" class="marca-img"
              onerror="this.style.display='none'">`
      : `<span class="marca-emoji">${producto.emoji || '📦'}</span>`;

    const opcionesHTML = marca.opciones.map(op => {
      const etiqueta = producto.precio ? `${op} · ${formatearPesos(producto.precio)}` : op;
      return `<button class="opcion-btn" data-marca="${escHtml(marca.nombre)}" data-opcion="${escHtml(op)}" onclick="agregarDesdeModal(${index}, '${escHtml(marca.nombre)}', '${escHtml(op)}')">${etiqueta}</button>`;
    }).join("");

    return `
      <div class="marca-bloque">
        <div class="marca-header">
          <div class="marca-img-wrap">${imgEl}</div>
          <span class="marca-nombre">${marca.nombre}</span>
        </div>
        <div class="opciones-grid">${opcionesHTML}</div>
      </div>
    `;
  }).join("");
}

function cerrarModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.getElementById("modalPanel").classList.remove("active");
  document.body.style.overflow = "";
  modalProductoIndex = null;
  quesoTipoSeleccionado = null;
}

function agregarDesdeModal(index, marca, opcion) {
  const producto = productos[index];
  const variante = producto.precio
    ? `${marca} · ${opcion} · ${formatearPesos(producto.precio)}`
    : `${marca} · ${opcion}`;
  const key = `${index}-${marca}-${opcion}`;

  const item = {
    index,
    nombre:  producto.nombre,
    emoji:   producto.emoji || "📦",
    cantidad: 1,
    variante,
    key,
  };

  const existente = pedido.findIndex(p => p.key === key);
  if (existente >= 0) {
    pedido[existente].cantidad++;
  } else {
    pedido.push(item);
  }

  // Feedback visual en el botón de opción (se identifica por data-marca/data-opcion,
  // no por el texto visible, porque éste puede incluir el precio)
  const btns = document.querySelectorAll(".opcion-btn");
  let btnOrigen = null;
  btns.forEach(b => {
    if (b.dataset.marca === marca && b.dataset.opcion === opcion) {
      btnOrigen = b;
      b.classList.add("opcion-added");
      const orig = b.textContent;
      b.textContent = "✓ " + orig;
      setTimeout(() => {
        b.classList.remove("opcion-added");
        b.textContent = orig;
      }, 900);
    }
  });

  actualizarCarritoUI();
  marcarProductoEnCarrito(index, true);

  if (btnOrigen) {
    volarAlCarrito(btnOrigen, producto.emoji || "📦");
  } else {
    animarBadge();
  }

  // Cerrar modal después de un momento
  setTimeout(cerrarModal, 600);
}

function escHtml(str) {
  return str.replace(/'/g, "\\'");
}

// =============================================
//  FLUJO ESPECIAL: QUESO — VENTA POR VALOR ($)
// =============================================
// Paso 1: el usuario elige el tipo (Queso Duro / Queso Suave).
// Paso 2: el usuario ingresa el valor en pesos que desea pedir.
// Ambos pasos se renderizan dentro del mismo contenedor #modalMarcas
// para reutilizar el modal existente sin afectar al resto de productos.

// Paso 1 — Selección de tipo de queso
function renderModalQuesoTipos(index) {
  const producto = productos[index];
  const tipos = producto.marcas || [];

  actualizarInstruccionModal("Elige el tipo de queso:");

  const container = document.getElementById("modalMarcas");
  container.innerHTML = `
    <div class="queso-tipos-grid">
      ${tipos.map(tipo => `
        <button class="queso-tipo-btn" onclick="seleccionarTipoQueso(${index}, '${escHtml(tipo.nombre)}')">
          <span class="queso-tipo-emoji">${producto.emoji || "🧀"}</span>
          <span class="queso-tipo-nombre">${tipo.nombre}</span>
        </button>
      `).join("")}
    </div>
  `;
}

// Paso 2 — Captura y validación del valor en pesos
function seleccionarTipoQueso(index, tipo) {
  const producto = productos[index];
  quesoTipoSeleccionado = tipo;

  actualizarInstruccionModal("Ingresa el valor de tu pedido:");

  const container = document.getElementById("modalMarcas");
  container.innerHTML = `
    <div class="marca-bloque queso-valor-bloque">
      <div class="marca-header">
        <div class="marca-img-wrap"><span class="marca-emoji">${producto.emoji || "🧀"}</span></div>
        <span class="marca-nombre">${tipo}</span>
      </div>
      <div class="queso-valor-wrap">
        <label class="queso-valor-label" for="quesoValorInput">¿Cuánto deseas pedir?</label>
        <div class="queso-valor-input-wrap">
          <span class="queso-valor-prefijo">$</span>
          <input
            type="text"
            id="quesoValorInput"
            class="queso-valor-input"
            placeholder="Ej: 5000"
            maxlength="5"
            inputmode="numeric"
            oninput="validarInputQuesoEnVivo(${producto.valorMin}, ${producto.valorMax})"
          >
        </div>
        <div class="queso-valor-rango">Mínimo ${formatearPesos(producto.valorMin)} · Máximo ${formatearPesos(producto.valorMax)}</div>
        <small class="queso-valor-msg" id="quesoValorMsg"></small>
        <button class="btn-agregar-queso" id="btnAgregarQueso" onclick="confirmarQueso(${index})">
          🧀 Agregar al pedido
        </button>
        <button class="btn-volver-queso" type="button" onclick="abrirModal(${index})">← Cambiar tipo de queso</button>
      </div>
    </div>
  `;

  const input = document.getElementById("quesoValorInput");
  if (input) input.focus();
}

// Valida en vivo mientras el usuario escribe: sólo dígitos, sin letras ni signos.
function validarInputQuesoEnVivo(min, max) {
  const input = document.getElementById("quesoValorInput");
  const msgEl = document.getElementById("quesoValorMsg");
  if (!input || !msgEl) return;

  // Sanitiza: elimina cualquier caracter que no sea dígito (bloquea letras,
  // signos "-"/"+", comas, puntos y notación científica como "1e5"), y
  // limita a 5 dígitos en total.
  const limpio = input.value.replace(/[^0-9]/g, "").slice(0, 5);
  if (input.value !== limpio) input.value = limpio;

  msgEl.classList.remove("queso-valor-msg-error", "queso-valor-msg-ok");

  if (limpio === "") {
    msgEl.textContent = "";
    return;
  }

  const valor = parseInt(limpio, 10);
  if (valor < min) {
    msgEl.textContent = `El valor mínimo permitido es ${formatearPesos(min)}.`;
    msgEl.classList.add("queso-valor-msg-error");
  } else if (valor > max) {
    msgEl.textContent = `El valor máximo permitido es ${formatearPesos(max)}.`;
    msgEl.classList.add("queso-valor-msg-error");
  } else {
    msgEl.textContent = `✓ Pedirás ${formatearPesos(valor)} de queso`;
    msgEl.classList.add("queso-valor-msg-ok");
  }
}

// Valida el valor final ingresado antes de agregarlo al carrito.
// Devuelve { valido: true, valor } o { valido: false, mensaje }.
function validarValorQueso(valorStr, min, max) {
  const limpio = (valorStr || "").replace(/[^0-9]/g, "").slice(0, 5);

  if (limpio === "") {
    return { valido: false, mensaje: "Ingresa el valor que deseas pedir." };
  }

  const valor = parseInt(limpio, 10);

  if (isNaN(valor) || valor < 0) {
    return { valido: false, mensaje: "Ingresa un valor numérico válido." };
  }
  if (valor < min) {
    return { valido: false, mensaje: `El valor mínimo permitido es ${formatearPesos(min)}.` };
  }
  if (valor > max) {
    return { valido: false, mensaje: `El valor máximo permitido es ${formatearPesos(max)}.` };
  }
  return { valido: true, valor };
}

// Confirma la selección: valida y, si todo está correcto, agrega al pedido.
function confirmarQueso(index) {
  const producto = productos[index];
  const input = document.getElementById("quesoValorInput");
  const msgEl = document.getElementById("quesoValorMsg");
  if (!input || !msgEl) return;

  const resultado = validarValorQueso(input.value, producto.valorMin, producto.valorMax);

  if (!resultado.valido) {
    msgEl.textContent = resultado.mensaje;
    msgEl.classList.remove("queso-valor-msg-ok");
    msgEl.classList.add("queso-valor-msg-error");
    input.classList.add("queso-valor-input-shake");
    input.focus();
    setTimeout(() => input.classList.remove("queso-valor-input-shake"), 400);
    return;
  }

  agregarQuesoAlPedido(index, quesoTipoSeleccionado, resultado.valor);
}

// Agrega el queso (tipo + valor) al carrito siguiendo la estructura estándar
// del pedido, para que carrito, contador y WhatsApp funcionen sin cambios.
function agregarQuesoAlPedido(index, tipo, valor) {
  const producto = productos[index];
  // Cada combinación tipo+valor-unitario es una línea propia; repetir la
  // misma combinación sólo incrementa la cantidad, y el total en $ se
  // recalcula dinámicamente (valorUnitario × cantidad) al renderizar el carrito.
  const key = `queso-${index}-${tipo}-${valor}`;

  const existente = pedido.findIndex(p => p.key === key);
  if (existente >= 0) {
    pedido[existente].cantidad++;
  } else {
    pedido.push({
      index,
      nombre: tipo,
      emoji: producto.emoji || "🧀",
      cantidad: 1,
      variante: null,
      key,
      esQueso: true, // permite aplicar una clase CSS que evite truncar el texto largo "Tipo - $Valor"
      valorUnitario: valor,
    });
  }

  actualizarCarritoUI();
  marcarProductoEnCarrito(index, true);

  const btnOrigen = document.getElementById("btnAgregarQueso");
  if (btnOrigen) {
    volarAlCarrito(btnOrigen, producto.emoji || "🧀");
  } else {
    animarBadge();
  }

  setTimeout(cerrarModal, 600);
}

// Formatea un número entero como pesos colombianos: 5000 → "$5.000"
function formatearPesos(valor) {
  return "$" + Number(valor).toLocaleString("es-CO");
}

// =============================================
//  FLUJO ESPECIAL: PRODUCTOS A GRANEL — CANTIDAD
// =============================================
// Para productos como Tomate, Cebolla, Zanahoria, etc. el cliente puede:
//   A) Elegir cuántas unidades quiere con un contador (ej. 7 tomates), o
//   B) Escribir libremente la cantidad que desea (ej. "2.000 de tomate",
//      "500g de cilantro", "2 cebollín").
// Si el producto tiene más de un "tipo" (ej. Cebolla: Cabezona / Larga-Junca),
// primero se elige el tipo y luego se captura la cantidad.

// Paso 1 (opcional) — Selección de tipo, igual que en el flujo de Queso
function renderModalCantidadTipos(index) {
  const producto = productos[index];
  const tipos = producto.marcas || [];

  actualizarInstruccionModal("Elige el tipo:");

  const container = document.getElementById("modalMarcas");
  container.innerHTML = `
    <div class="queso-tipos-grid">
      ${tipos.map(tipo => `
        <button class="queso-tipo-btn" onclick="renderModalCantidadInput(${index}, '${escHtml(tipo.nombre)}')">
          <span class="queso-tipo-emoji">${producto.emoji || "📦"}</span>
          <span class="queso-tipo-nombre">${tipo.nombre}</span>
        </button>
      `).join("")}
    </div>
  `;
}

// Paso 2 — Captura de la cantidad: contador numérico O texto libre
function renderModalCantidadInput(index, tipo) {
  const producto = productos[index];
  const tipos = producto.marcas || [];
  const mostrarTipo = tipos.length > 1;
  const etiqueta = obtenerUnidadLabel(producto, tipo);
  const tipoObj = tipos.find(m => m.nombre === tipo);
  const soloNumero = !!(tipoObj && tipoObj.soloNumero);

  const container = document.getElementById("modalMarcas");
  container.innerHTML = `
    <div class="marca-bloque cantidad-bloque">
      <div class="marca-header">
        <div class="marca-img-wrap"><span class="marca-emoji">${producto.emoji || "📦"}</span></div>
        <span class="marca-nombre">${tipo}</span>
      </div>

      <div class="cantidad-modo-wrap">
        <div class="cantidad-modo-seccion">
          <label class="cantidad-modo-label">Cantidad en número</label>
          <div class="cantidad-stepper">
            <button type="button" class="cantidad-stepper-btn" onclick="cambiarStepperCantidad(-1)" aria-label="Restar">−</button>
            <input type="number" id="cantidadStepperInput" class="cantidad-stepper-input" value="1" min="1" max="99" inputmode="numeric" readonly>
            <button type="button" class="cantidad-stepper-btn" onclick="cambiarStepperCantidad(1)" aria-label="Sumar">+</button>
          </div>
          <button class="btn-agregar-queso" onclick="confirmarCantidadUnidades(${index}, '${escHtml(tipo)}')">
            ${producto.emoji || "📦"} Agregar ${etiqueta}
          </button>
        </div>

        ${soloNumero ? "" : `
        <div class="cantidad-divisor"><span>o</span></div>

        <div class="cantidad-modo-seccion">
          <label class="cantidad-modo-label" for="cantidadTextoInput">Escribe la cantidad que quieres</label>
          <input
            type="text"
            id="cantidadTextoInput"
            class="cantidad-texto-input"
            placeholder="Ej: 500, 1000, 2000"
            maxlength="5"
            inputmode="numeric"
            oninput="validarInputCantidadTexto()"
          >
          <small class="cantidad-texto-hint">Solo números, máx. 5 dígitos (ej: gramos o unidades)</small>
          <small class="queso-valor-msg" id="cantidadTextoMsg"></small>
          <button class="btn-agregar-queso" id="btnAgregarCantidadTexto" onclick="confirmarCantidadTexto(${index}, '${escHtml(tipo)}')">
            ✍️ Agregar cantidad escrita
          </button>
        </div>
        `}
      </div>

      ${mostrarTipo ? `<button class="btn-volver-queso" type="button" onclick="renderModalCantidadTipos(${index})">← Cambiar tipo</button>` : ""}
    </div>
  `;
}

// Busca el "tipo" (marca) seleccionado dentro del producto y devuelve su
// unidadLabel propio si lo tiene (ej. Huevos: "bandejas" o "huevos");
// si no, usa el unidadLabel general del producto.
function obtenerUnidadLabel(producto, tipoNombre) {
  const tipoObj = (producto.marcas || []).find(m => m.nombre === tipoNombre);
  return (tipoObj && tipoObj.unidadLabel) || producto.unidadLabel || "unidades";
}

// Contador +/- de unidades (límite 1–99)
function cambiarStepperCantidad(delta) {
  const input = document.getElementById("cantidadStepperInput");
  if (!input) return;
  let valor = parseInt(input.value, 10) || 1;
  valor = Math.min(99, Math.max(1, valor + delta));
  input.value = valor;
}

// Sanitiza en vivo: sólo dígitos (bloquea letras, signos, comas, puntos),
// limitado a 5 dígitos en total.
function validarInputCantidadTexto() {
  const input = document.getElementById("cantidadTextoInput");
  const msgEl = document.getElementById("cantidadTextoMsg");
  if (!input || !msgEl) return;

  const limpio = input.value.replace(/[^0-9]/g, "").slice(0, 5);
  if (input.value !== limpio) input.value = limpio;

  msgEl.textContent = "";
  msgEl.classList.remove("queso-valor-msg-error");
}

// Confirma el modo "cantidad en número" (ej. 7 tomates)
function confirmarCantidadUnidades(index, tipo) {
  const producto = productos[index];
  const input = document.getElementById("cantidadStepperInput");
  const valor = Math.min(99, Math.max(1, parseInt(input?.value, 10) || 1));
  const etiqueta = obtenerUnidadLabel(producto, tipo);
  const ocultarTipo = producto.marcas.length === 1 || producto.ocultarTipoEnVariante;

  const variante = ocultarTipo ? `${valor} ${etiqueta}` : `${tipo} · ${valor} ${etiqueta}`;
  const key = `cant-${index}-${tipo}-und-${valor}`;

  agregarCantidadAlPedido(index, key, variante, producto.emoji || "📦");
}

// Confirma el modo "cantidad escrita a mano" (ej. "2.000 de tomate")
function confirmarCantidadTexto(index, tipo) {
  const producto = productos[index];
  const input = document.getElementById("cantidadTextoInput");
  const msgEl = document.getElementById("cantidadTextoMsg");
  if (!input || !msgEl) return;

  const texto = input.value.replace(/[^0-9]/g, "").slice(0, 5);
  if (input.value !== texto) input.value = texto;

  if (!texto) {
    msgEl.textContent = "Escribe la cantidad que deseas (solo números, ej: 500).";
    msgEl.classList.add("queso-valor-msg-error");
    input.focus();
    return;
  }

  const ocultarTipo = producto.marcas.length === 1 || producto.ocultarTipoEnVariante;
  const variante = ocultarTipo ? texto : `${tipo} · ${texto}`;
  const key = `cant-${index}-${tipo}-texto-${texto.toLowerCase()}`;

  agregarCantidadAlPedido(index, key, variante, producto.emoji || "📦");
}

// Agrega la línea (unidades o texto libre) al carrito, reutilizando la
// estructura estándar del pedido (igual que el resto del catálogo).
function agregarCantidadAlPedido(index, key, variante, emoji) {
  const producto = productos[index];

  const existente = pedido.findIndex(p => p.key === key);
  if (existente >= 0) {
    pedido[existente].cantidad++;
  } else {
    pedido.push({
      index,
      nombre: producto.nombre,
      emoji,
      cantidad: 1,
      variante,
      key,
    });
  }

  actualizarCarritoUI();
  marcarProductoEnCarrito(index, true);
  animarBadge();

  setTimeout(cerrarModal, 600);
}

// ─── EFECTO "VOLAR AL CARRITO" ───────────────
function volarAlCarrito(origenEl, emoji) {
  const destino = document.querySelector(".carrito-btn");
  if (!origenEl || !destino) { animarBadge(); return; }

  const startRect = origenEl.getBoundingClientRect();
  const endRect   = destino.getBoundingClientRect();

  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height / 2;
  const endX   = endRect.left + endRect.width / 2;
  const endY   = endRect.top + endRect.height / 2;

  const flyer = document.createElement("span");
  flyer.className = "flyer-carrito";
  flyer.textContent = emoji;
  flyer.style.left = `${startX}px`;
  flyer.style.top  = `${startY}px`;
  flyer.style.setProperty("--dx", `${endX - startX}px`);
  flyer.style.setProperty("--dy", `${endY - startY}px`);
  document.body.appendChild(flyer);

  requestAnimationFrame(() => flyer.classList.add("volando"));

  flyer.addEventListener("animationend", () => {
    flyer.remove();
    animarBadge();
  }, { once: true });

  // Respaldo por si 'animationend' no dispara (reduced motion, etc.)
  setTimeout(() => {
    if (flyer.isConnected) {
      flyer.remove();
      animarBadge();
    }
  }, 900);
}

// =============================================
//  CARRITO
// =============================================
function eliminarItem(key) {
  const itemIndex = pedido.findIndex(p => p.key === key);
  if (itemIndex >= 0) {
    const prodIndex = pedido[itemIndex].index;
    pedido.splice(itemIndex, 1);
    const tieneOtros = pedido.some(p => p.index === prodIndex);
    if (!tieneOtros) marcarProductoEnCarrito(prodIndex, false);
  }
  actualizarCarritoUI();
}

function cambiarCantidadPedido(key, delta) {
  const item = pedido.find(p => p.key === key);
  if (!item) return;
  item.cantidad = Math.max(1, item.cantidad + delta);
  actualizarCarritoUI();
}

function actualizarCarritoUI() {
  const lista      = document.getElementById("listaPedido");
  const vacio      = document.getElementById("carritoVacio");
  const footer     = document.getElementById("carritoFooter");
  const badge      = document.getElementById("badgeCount");
  const flotante   = document.getElementById("carritoFlotante");
  const flotBadge  = document.getElementById("flotanteBadge");
  const flotTexto  = document.getElementById("flotanteTexto");
  const totalItems = document.getElementById("totalItems");

  // Actualizar indicadores en tarjetas destacadas
  if (typeof actualizarDestacadosCarrito === "function") actualizarDestacadosCarrito();

  const totalCantidad = pedido.reduce((s, p) => s + p.cantidad, 0);

  badge.textContent = totalCantidad;
  badge.style.display = totalCantidad > 0 ? "flex" : "none";

  if (totalCantidad > 0) {
    flotante.style.display = "flex";
    flotBadge.textContent  = totalCantidad;
    flotTexto.textContent  = `Ver pedido (${totalCantidad})`;
  } else {
    flotante.style.display = "none";
  }

  if (pedido.length === 0) {
    vacio.style.display  = "block";
    lista.style.display  = "none";
    footer.style.display = "none";
    return;
  }

  vacio.style.display  = "none";
  lista.style.display  = "flex";
  footer.style.display = "flex";

  const singular = totalCantidad === 1;
  totalItems.textContent = `${totalCantidad} producto${singular ? "" : "s"}`;

  lista.innerHTML = pedido.map(item => {
    const detalle = item.esQueso
      ? `${formatearPesos(item.valorUnitario * item.cantidad)}${item.cantidad > 1 ? ` <span class="item-detalle-mult">(${item.cantidad} × ${formatearPesos(item.valorUnitario)})</span>` : ""}`
      : item.variante;

    return `
    <li class="pedido-item">
      <span class="item-emoji">${item.emoji}</span>
      <div class="item-info">
        <div class="item-nombre${item.esQueso ? " item-nombre-queso" : ""}">${item.nombre}</div>
        ${detalle ? `<div class="item-detalle">${detalle}</div>` : ""}
      </div>
      <div class="item-cantidad-ctrl">
        <button class="item-qty-btn" onclick="cambiarCantidadPedido('${escHtml(item.key)}', -1)">−</button>
        <span class="item-cantidad">×${item.cantidad}</span>
        <button class="item-qty-btn" onclick="cambiarCantidadPedido('${escHtml(item.key)}', 1)">+</button>
      </div>
      <button class="item-eliminar" onclick="eliminarItem('${escHtml(item.key)}')" aria-label="Eliminar">🗑️</button>
    </li>
  `;
  }).join("");
}

function marcarProductoEnCarrito(index, activo) {
  const card  = document.getElementById(`producto-${index}`);
  const badge = card?.querySelector(".producto-badge");
  if (!card) return;
  if (activo) {
    card.classList.add("en-carrito");
    const count = contarEnPedido(index);
    if (badge) badge.textContent = count;
  } else {
    card.classList.remove("en-carrito");
  }
}

function contarEnPedido(index) {
  return pedido.filter(p => p.index === index).reduce((s, p) => s + p.cantidad, 0);
}

function pedidoContiene(index) {
  return pedido.some(p => p.index === index);
}

function animarBadge() {
  const badge = document.getElementById("badgeCount");
  badge.classList.remove("bump");
  void badge.offsetWidth;
  badge.classList.add("bump");
}

// ─── ABRIR / CERRAR CARRITO ──────────────────
function toggleCarrito() {
  carritoAbierto = !carritoAbierto;
  const panel   = document.getElementById("carritoPanel");
  const overlay = document.getElementById("carritoOverlay");
  panel.classList.toggle("active", carritoAbierto);
  overlay.classList.toggle("active", carritoAbierto);
  document.body.style.overflow = carritoAbierto ? "hidden" : "";
}

// ─── BUSCADOR ────────────────────────────────
function buscarProducto(termino) {
  document.getElementById("clearBtn").style.display = termino.length > 0 ? "block" : "none";
  const texto = termino.toLowerCase().trim();
  const sinResultados = document.getElementById("sinResultados");
  document.getElementById("terminoBusqueda").textContent = termino;

  if (!texto) {
    renderizarProductos(productos);
    sinResultados.style.display = "none";
    return;
  }

  const filtrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(texto) ||
    p.categoria.toLowerCase().includes(texto) ||
    (p.marcas || []).some(m =>
      m.nombre.toLowerCase().includes(texto) ||
      (m.opciones || []).some(o => o.toLowerCase().includes(texto))
    )
  );

  if (filtrados.length === 0) {
    sinResultados.style.display = "flex";
    document.getElementById("productos").innerHTML = "";
  } else {
    sinResultados.style.display = "none";
    renderizarProductos(filtrados);
  }
}

function limpiarBusqueda() {
  const b = document.getElementById("buscador");
  b.value = "";
  buscarProducto("");
  b.focus();
}

// ─── NAV CATEGORÍAS ──────────────────────────
function actualizarNavCategorias() {
  const nav = document.getElementById("categoriasNav");
  nav.innerHTML = "";
  Object.entries(CATEGORIAS_META).forEach(([nombre, meta]) => {
    const a = document.createElement("a");
    a.href      = `#${meta.id}`;
    a.className = "cat-link";
    a.textContent = `${meta.emoji} ${nombre.split(" ")[0]}`;
    a.addEventListener("click", e => {
      e.preventDefault();
      document.querySelectorAll(".cat-link").forEach(l => l.classList.remove("active"));
      a.classList.add("active");
      const target = document.getElementById(meta.id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    nav.appendChild(a);
  });
}

function setupScrollCategoria() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll(".cat-link").forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll(".categoria").forEach(s => observer.observe(s));
}

// ─── WHATSAPP ────────────────────────────────
// ─── VALIDACIÓN DE DIRECCIÓN ─────────────────
// Acepta: Calle 13 #6-61, Cr 5 45-12, Av Simón Bolívar, Diagonal 8b #3-20, etc.
// Rechaza: "goku", "mi casa", nombres propios sin números, texto random.
function esDireccionValida(texto) {
  const t = texto.toLowerCase().trim();
  // Debe tener al menos 5 caracteres
  if (t.length < 5) return false;
  // Debe contener al menos un número
  if (!/\d/.test(t)) return false;
  // Palabras clave de dirección colombiana
  const tieneVia = /\b(calle|cll|cl|carrera|cra|cr|carr|avenida|av|avda|diagonal|dg|transversal|tv|manzana|mz|bloque|bl|urb|urbanización|barrio|bº|vereda|km|kilómetro|autopista|circular|variante|interior|int|ap|apto|apartamento|casa|torre|edificio|ed|conj|conjunto|sector|sec)\b/.test(t);
  // O bien contiene patrón numérico típico: "13 #6-61", "5 45-12", "#3-20"
  const tienePatronNumerico = /\d+\s*[#nº°]?\s*\d+[\-]\d+/.test(t) || /[#nº°]\s*\d/.test(t);
  return tieneVia || tienePatronNumerico;
}

function mostrarErrorDireccion(msg) {
  const el = document.getElementById("direccion");
  el.focus();
  el.style.borderColor = "#ef4444";
  el.style.animation = "shake .35s ease";
  setTimeout(() => { el.style.borderColor = ""; el.style.animation = ""; }, 2500);
  // Muestra hint debajo del input
  let hint = document.getElementById("direccionHint");
  if (!hint) {
    hint = document.createElement("p");
    hint.id = "direccionHint";
    hint.className = "direccion-hint";
    el.parentNode.insertBefore(hint, el.nextSibling);
  }
  hint.textContent = msg;
  hint.style.display = "block";
  clearTimeout(hint._t);
  hint._t = setTimeout(() => { hint.style.display = "none"; }, 4000);
}

// Feedback en tiempo real mientras escribe
document.addEventListener("DOMContentLoaded", () => {
  const inputDir = document.getElementById("direccion");
  if (!inputDir) return;
  inputDir.addEventListener("input", () => {
    const hint = document.getElementById("direccionHint");
    const val = inputDir.value.trim();
    if (!val) { if (hint) hint.style.display = "none"; return; }
    if (esDireccionValida(val)) {
      inputDir.style.borderColor = "#22c55e";
      if (hint) hint.style.display = "none";
    } else {
      inputDir.style.borderColor = "#f59e0b";
    }
  });
  inputDir.addEventListener("blur", () => {
    const val = inputDir.value.trim();
    if (val && !esDireccionValida(val)) {
      mostrarErrorDireccion("📍 Ej: Calle 13 #6-61, Carrera 5 #45-12, Av Simón Bolívar");
    }
  });
});

function enviarWhatsApp() {
  if (pedido.length === 0) { alert("Agrega al menos un producto."); return; }

  const nombre    = document.getElementById("nombre").value.trim();
  const direccion = document.getElementById("direccion").value.trim();
  const notas     = document.getElementById("notas").value.trim();

  const highlightInput = id => {
    const el = document.getElementById(id);
    el.focus(); el.style.borderColor = "#ef4444";
    setTimeout(() => el.style.borderColor = "", 2000);
  };

  if (!nombre)    { highlightInput("nombre");    return; }
  if (!direccion) { highlightInput("direccion"); return; }
  if (!esDireccionValida(direccion)) {
    mostrarErrorDireccion("📍 Por favor escribe una dirección válida. Ej: Calle 13 #6-61 o Carrera 5 #45-12");
    return;
  }

  // Guarda los datos para no pedirlos de nuevo la próxima vez
  try {
    localStorage.setItem("samy_nombre", nombre);
    localStorage.setItem("samy_direccion", direccion);
  } catch (e) { /* localStorage no disponible, no pasa nada */ }

  const fecha = new Date().toLocaleString("es-CO", {
    weekday: "long", day: "numeric", month: "long",
    hour: "2-digit", minute: "2-digit"
  });

  let msg = `PROVISIONES SAMY\n`;
  msg += `Nuevo pedido — ${fecha}\n`;
  msg += `────────────────────\n`;
  pedido.forEach((item, i) => {
    const num = `${i + 1}.`;
    if (item.esQueso) {
      msg += `${num} ${item.nombre}\n`;
      msg += `   ${formatearPesos(item.valorUnitario * item.cantidad)}\n`;
      return;
    }
    msg += `${num} ${item.nombre}`;
    if (item.variante) msg += ` — ${item.variante}`;
    msg += `\n   Cantidad: ${item.cantidad}\n`;
  });
  msg += `────────────────────\n`;
  msg += `Cliente: ${nombre}\n`;
  msg += `Direccion: ${direccion}\n`;
  if (notas) msg += `Notas: ${notas}\n`;

  window.open(`https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");

  mostrarToast("✅ Pedido enviado — te contactaremos por WhatsApp para confirmar");
}

// Mensaje flotante de confirmación, desaparece solo después de unos segundos
function mostrarToast(texto) {
  let toast = document.getElementById("toastConfirmacion");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastConfirmacion";
    toast.className = "toast-confirmacion";
    document.body.appendChild(toast);
  }
  toast.textContent = texto;
  toast.classList.add("toast-visible");
  clearTimeout(toast._timeoutId);
  toast._timeoutId = setTimeout(() => {
    toast.classList.remove("toast-visible");
  }, 4000);
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && carritoAbierto) toggleCarrito();
});
// =============================================
//  NUEVAS FUNCIONALIDADES — SAMY v2
// =============================================

// ─── PRODUCTOS DESTACADOS ────────────────────
const PRODUCTOS_DESTACADOS = [
  "Arroz Blanco", "Leche Entera", "Huevos AA", "Aceite",
  "Aguacate", "Plátano Verde", "Queso Costeño", "Yuca",
  "Panela", "Tomate", "Cebolla Cabezona",
];

function renderDestacados() {
  const scroll = document.getElementById("destacadosScroll");
  if (!scroll) return;
  const items = PRODUCTOS_DESTACADOS
    .map(nombre => productos.find(p => p.nombre === nombre))
    .filter(Boolean);

  // Clases y estilos por ranking
  const rankMeta = [
    { cls: "dest-rank-1 ", borderCls: "dest-card-top1", fire: true },
    { cls: "dest-rank-2",  borderCls: "dest-card-top2", fire: true },
    { cls: "dest-rank-3",  borderCls: "dest-card-top3", fire: true },
  ];

  scroll.innerHTML = items.map((p, i) => {
    const idx      = productos.indexOf(p);
    const meta     = rankMeta[i] || { cls: "dest-rank-n", borderCls: "", fire: false };
    const rankNum  = i + 1;
    const enCart   = carrito.some(c => c.nombre === p.nombre) ? "dest-card-en-carrito" : "";

    // Imagen o emoji
    const imgHTML = p.imagen
      ? `<div class="dest-card-img-wrap">
           <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\"dest-card-emoji-wrap\\">${p.emoji || "📦"}</div>'">
         </div>`
      : `<div class="dest-card-emoji-wrap">${p.emoji || "📦"}</div>`;

    return `
      <button class="dest-card ${meta.borderCls} ${enCart}" onclick="abrirModal(${idx})" title="${p.nombre}" id="dest-card-${idx}">
        ${imgHTML}
        <span class="dest-rank ${meta.cls}">#${rankNum}</span>
        ${meta.fire ? `<span class="dest-fire">🔥</span>` : ""}
        <div class="dest-card-info">
          <span class="dest-card-nombre">${p.nombre}</span>
          <span class="dest-card-cta">Pedir
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="10" height="10">
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </svg>
          </span>
        </div>
      </button>
    `;
  }).join("");
}

// Actualizar estado en-carrito de las tarjetas destacadas sin re-renderizar
function actualizarDestacadosCarrito() {
  const items = PRODUCTOS_DESTACADOS
    .map(nombre => productos.find(p => p.nombre === nombre))
    .filter(Boolean);
  items.forEach(p => {
    const idx  = productos.indexOf(p);
    const card = document.getElementById(`dest-card-${idx}`);
    if (!card) return;
    const enCart = carrito.some(c => c.nombre === p.nombre);
    card.classList.toggle("dest-card-en-carrito", enCart);
  });
}

// ─── SALUDO DINÁMICO POR HORA ────────────────
const HORARIO_APERTURA = 7;   // 7am
const HORARIO_CIERRE   = 20;  // 8pm

function saludoDinamico() {
  const h = new Date().getHours();
  let saludo;
  if (h >= 5 && h < 12)       saludo = "☀️ ¡Buenos días! ¿Qué necesitas hoy?";
  else if (h >= 12 && h < 18) saludo = "🌤️ ¡Buenas tardes! Arma tu pedido aquí";
  else if (h >= 18 && h < 22) saludo = "🌙 ¡Buenas noches! Pedidos hasta las 8pm";
  else                         saludo = "🌙 Recibimos pedidos desde las 7am";

  const el = document.getElementById("saludoTexto");
  if (el) el.textContent = saludo;

  const chip = document.getElementById("horarioChip");
  if (!chip) return;
  const abierto = h >= HORARIO_APERTURA && h < HORARIO_CIERRE;
  chip.textContent = abierto
    ? `Abierto · cierra ${HORARIO_CIERRE}:00`
    : `Cerrado · abre ${HORARIO_APERTURA}:00`;
  chip.className = "horario-chip " + (abierto ? "abierto" : "cerrado");
}

// ─── HISTORIAL / REPETIR ÚLTIMO PEDIDO ───────
function guardarUltimoPedido() {
  try {
    if (pedido.length > 0) {
      localStorage.setItem("samy_ultimo_pedido", JSON.stringify(pedido));
    }
  } catch(e) {}
}

function repetirUltimoPedido() {
  try {
    const guardado = localStorage.getItem("samy_ultimo_pedido");
    if (!guardado) { mostrarToast("No hay pedido anterior guardado"); return; }
    const items = JSON.parse(guardado);
    items.forEach(item => {
      const existe = pedido.findIndex(p => p.key === item.key);
      if (existe >= 0) {
        pedido[existe].cantidad += item.cantidad;
      } else {
        pedido.push({ ...item });
      }
    });
    actualizarCarritoUI();
    // re-marcar todas las tarjetas
    pedido.forEach(p => marcarProductoEnCarrito(p.index, true));
    mostrarToast("✅ Pedido anterior restaurado");
  } catch(e) { mostrarToast("No se pudo restaurar el pedido"); }
}

function actualizarBotonesCarrito() {
  const btnVaciar  = document.getElementById("btnVaciar");
  const btnRepetir = document.getElementById("btnRepetir");
  if (!btnVaciar || !btnRepetir) return;
  const tieneItems = pedido.length > 0;
  btnVaciar.style.display  = tieneItems ? "inline-flex" : "none";
  // Mostrar "Repetir" solo cuando el carrito está vacío Y hay un pedido guardado
  try {
    const hayGuardado = !!localStorage.getItem("samy_ultimo_pedido");
    btnRepetir.style.display = (!tieneItems && hayGuardado) ? "inline-flex" : "none";
  } catch(e) {}
}

// ─── VACIAR CARRITO ───────────────────────────
function vaciarCarrito() {
  if (pedido.length === 0) return;
  abrirModalVaciar();
}

function abrirModalVaciar() {
  const overlay = document.getElementById("vaciarOverlay");
  const panel   = document.getElementById("vaciarPanel");
  if (!overlay || !panel) return;
  overlay.classList.add("active");
  panel.classList.add("active");
  document.body.style.overflow = "hidden";
}

function cerrarModalVaciar() {
  const overlay = document.getElementById("vaciarOverlay");
  const panel   = document.getElementById("vaciarPanel");
  if (!overlay || !panel) return;
  overlay.classList.remove("active");
  panel.classList.remove("active");
  document.body.style.overflow = "";
}

function confirmarVaciarCarrito() {
  cerrarModalVaciar();
  pedido.forEach(p => {
    const tieneOtros = pedido.filter(x => x.index === p.index).length > 1;
    if (!tieneOtros) marcarProductoEnCarrito(p.index, false);
  });
  pedido = [];
  actualizarCarritoUI();
  mostrarToast("🗑️ Pedido vaciado");
}

// ─── COMPARTIR CATÁLOGO (Web Share API) ──────
async function compartirCatalogo() {
  const url   = window.location.href.split("?")[0];
  const texto = "🛒 Provisiones Samy — Valledupar\nArma tu mercado y te lo llevamos a domicilio.\n";
  if (navigator.share) {
    try {
      await navigator.share({ title: "Provisiones Samy", text: texto, url });
    } catch(e) { /* cancelado por el usuario */ }
  } else {
    // Fallback: copiar al portapapeles
    try {
      await navigator.clipboard.writeText(texto + url);
      mostrarToast("📋 Enlace copiado al portapapeles");
    } catch(e) {
      mostrarToast("Copia este enlace: " + url);
    }
  }
}

// ─── VIBRACIÓN HÁPTICA ───────────────────────
function vibrarHaptico() {
  if (navigator.vibrate) navigator.vibrate(40);
}

// ─── SUGERENCIAS RÁPIDAS EN EL BUSCADOR ──────
let sugTimeout = null;

function mostrarSugerencias(termino) {
  const wrap = document.getElementById("sugerenciasWrap");
  const lista = document.getElementById("sugerenciasLista");
  if (!wrap || !lista) return;

  const texto = termino.toLowerCase().trim();
  if (!texto || texto.length < 2) { wrap.style.display = "none"; return; }

  const matches = productos
    .filter(p => p.nombre.toLowerCase().includes(texto) ||
                 p.categoria.toLowerCase().includes(texto) ||
                 (p.marcas || []).some(m => m.nombre.toLowerCase().includes(texto)))
    .slice(0, 6);

  if (matches.length === 0) { wrap.style.display = "none"; return; }

  lista.innerHTML = matches.map(p => {
    const idx = productos.indexOf(p);
    return `
      <li onclick="seleccionarSugerencia(${idx})">
        <span class="sug-emoji">${p.emoji || "📦"}</span>
        <span class="sug-nombre">${p.nombre}</span>
        <span class="sug-cat">${p.categoria}</span>
      </li>
    `;
  }).join("");

  wrap.style.display = "block";
}

function seleccionarSugerencia(index) {
  const producto = productos[index];
  document.getElementById("buscador").value = producto.nombre;
  buscarProducto(producto.nombre);
  document.getElementById("sugerenciasWrap").style.display = "none";
  // Scroll suave al producto
  setTimeout(() => {
    const el = document.getElementById(`producto-${index}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 300);
}

function ocultarSugerencias() {
  setTimeout(() => {
    const wrap = document.getElementById("sugerenciasWrap");
    if (wrap) wrap.style.display = "none";
  }, 200);
}

// ─── MODAL CONFIRMACIÓN ANTES DE WHATSAPP ─────
function abrirConfirm() {
  const nombre    = document.getElementById("nombre").value.trim();
  const direccion = document.getElementById("direccion").value.trim();
  const notas     = document.getElementById("notas").value.trim();

  const highlightInput = id => {
    const el = document.getElementById(id);
    el.focus(); el.style.borderColor = "#ef4444";
    setTimeout(() => el.style.borderColor = "", 2000);
  };
  if (!nombre)    { highlightInput("nombre");    return; }
  if (!direccion) { highlightInput("direccion"); return; }

  const resumen = document.getElementById("confirmResumen");
  resumen.innerHTML = pedido.map(item => {
    const emoji = item.emoji || "📦";
    const nombreCompleto = item.esQueso
      ? item.nombre
      : `${item.nombre}${item.variante ? " · " + item.variante : ""}`;
    const precio = item.esQueso
      ? `<span class="confirm-item-precio">${formatearPesos(item.valorUnitario * item.cantidad)}</span>`
      : `<span class="confirm-item-precio"></span>`;
    return `
      <div class="confirm-resumen-item">
        <div class="confirm-item-left">
          <span class="confirm-item-emoji">${emoji}</span>
          <span class="confirm-item-nombre">${nombreCompleto}</span>
        </div>
        <div class="confirm-item-right">
          <span class="confirm-item-qty">×${item.cantidad}</span>
          ${precio}
        </div>
      </div>`;
  }).join("");

  const clienteEl = document.getElementById("confirmCliente");
  clienteEl.innerHTML = `
    <div class="confirm-cliente-row">
      <span class="confirm-cliente-ico">👤</span>
      <span class="confirm-cliente-val"><strong>${nombre}</strong></span>
    </div>
    <div class="confirm-cliente-row">
      <span class="confirm-cliente-ico">📍</span>
      <span class="confirm-cliente-val">${direccion}</span>
    </div>
    ${notas ? `<div class="confirm-cliente-row"><span class="confirm-cliente-ico">📝</span><span class="confirm-cliente-val">${notas}</span></div>` : ""}
  `;

  document.getElementById("confirmOverlay").classList.add("active");
  document.getElementById("confirmPanel").classList.add("active");
  document.body.style.overflow = "hidden";
}

function cerrarConfirm() {
  document.getElementById("confirmOverlay").classList.remove("active");
  document.getElementById("confirmPanel").classList.remove("active");
  document.body.style.overflow = "";
}

function confirmarYEnviar() {
  cerrarConfirm();
  _doEnviarWhatsApp();
}

// ─── PATCHES A FUNCIONES EXISTENTES ──────────

// Patch actualizarCarritoUI para llamar a actualizarBotonesCarrito
const _origActualizarCarritoUI = actualizarCarritoUI;
actualizarCarritoUI = function() {
  _origActualizarCarritoUI();
  actualizarBotonesCarrito();
};

// Patch agregarDesdeModal para vibración háptica
const _origAgregarDesdeModal = agregarDesdeModal;
agregarDesdeModal = function(index, marca, opcion) {
  vibrarHaptico();
  _origAgregarDesdeModal(index, marca, opcion);
};

// Patch agregarQuesoAlPedido para vibración háptica
const _origAgregarQuesoAlPedido = agregarQuesoAlPedido;
agregarQuesoAlPedido = function(index, tipo, valor) {
  vibrarHaptico();
  _origAgregarQuesoAlPedido(index, tipo, valor);
};

// Patch agregarCantidadAlPedido para vibración háptica
const _origAgregarCantidadAlPedido = agregarCantidadAlPedido;
agregarCantidadAlPedido = function(index, key, variante, emoji) {
  vibrarHaptico();
  _origAgregarCantidadAlPedido(index, key, variante, emoji);
};

// ─── PANTALLA DE ÉXITO EN EL CARRITO ─────────
function mostrarPantallaExito(nombre, totalItems) {
  const carritoBody   = document.getElementById("carritoBody");
  const carritoFooter = document.getElementById("carritoFooter");

  carritoFooter.style.display = "none";

  carritoBody.innerHTML = `
    <div class="exito-wrap" id="exitoWrap">
      <div class="exito-anim">
        <svg class="exito-circulo" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
          <circle class="exito-ring" cx="40" cy="40" r="36" fill="none" stroke-width="4"/>
          <polyline class="exito-check" points="24,42 35,53 56,30" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h2 class="exito-titulo">¡Pedido enviado!</h2>
      <p class="exito-sub">Hola <strong>${nombre}</strong>, tu pedido de <strong>${totalItems} producto${totalItems !== 1 ? 's' : ''}</strong> fue enviado al WhatsApp de Provisiones Samy. Te contactaremos pronto para confirmar.</p>
      <div class="exito-info">
        <span>📲 +57 310 5566637</span>
        <span>🕐 Respuesta en minutos</span>
      </div>
      <button class="exito-btn-nuevo" onclick="nuevosPedido()">
        🛒 Hacer otro pedido
      </button>
    </div>
  `;
}

function nuevosPedido() {
  // Limpia el pedido
  pedido = [];
  try { localStorage.removeItem("samy_pedido"); } catch(e) {}

  // Restaura el carrito body normal
  const carritoBody = document.getElementById("carritoBody");
  carritoBody.innerHTML = `
    <div class="carrito-vacio" id="carritoVacio">
      <span>🛒</span>
      <p>Tu pedido está vacío</p>
      <small>Toca cualquier producto para agregar</small>
    </div>
    <ul class="lista-pedido" id="listaPedido"></ul>
  `;

  actualizarCarritoUI();
  toggleCarrito(); // cierra el carrito
}

function _doEnviarWhatsApp() {
  if (pedido.length === 0) { alert("Agrega al menos un producto."); return; }

  const nombre    = document.getElementById("nombre").value.trim();
  const direccion = document.getElementById("direccion").value.trim();
  const notas     = document.getElementById("notas").value.trim();

  if (!esDireccionValida(direccion)) {
    mostrarErrorDireccion("📍 Por favor escribe una dirección válida. Ej: Calle 13 #6-61");
    return;
  }

  try {
    localStorage.setItem("samy_nombre", nombre);
    localStorage.setItem("samy_direccion", direccion);
    guardarUltimoPedido();
  } catch (e) {}

  const fecha = new Date().toLocaleString("es-CO", {
    weekday: "long", day: "numeric", month: "long",
    hour: "2-digit", minute: "2-digit"
  });

  const totalItems = pedido.reduce((acc, i) => acc + i.cantidad, 0);

  let msg = `PROVISIONES SAMY\n`;
  msg += `Nuevo pedido — ${fecha}\n`;
  msg += `────────────────────\n`;
  pedido.forEach((item, i) => {
    const num = `${i + 1}.`;
    if (item.esQueso) {
      msg += `${num} ${item.nombre}\n`;
      msg += `   ${formatearPesos(item.valorUnitario * item.cantidad)}\n`;
      return;
    }
    msg += `${num} ${item.nombre}`;
    if (item.variante) msg += ` — ${item.variante}`;
    msg += `\n   Cantidad: ${item.cantidad}\n`;
  });
  msg += `────────────────────\n`;
  msg += `Cliente: ${nombre}\n`;
  msg += `Direccion: ${direccion}\n`;
  if (notas) msg += `Notas: ${notas}\n`;

  // Abre WhatsApp en segundo plano y devuelve el foco a la página
  const tab = window.open(`https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  if (tab) { tab.blur(); window.focus(); }

  // Muestra pantalla de éxito dentro del carrito
  mostrarPantallaExito(nombre, totalItems);
}

// Envío directo sin modal de confirmación
enviarWhatsApp = function() {
  if (pedido.length === 0) { alert("Agrega al menos un producto."); return; }
  _doEnviarWhatsApp();
};

// Patch buscarProducto para sugerencias
const _origBuscarProducto = buscarProducto;
buscarProducto = function(termino) {
  _origBuscarProducto(termino);
  clearTimeout(sugTimeout);
  sugTimeout = setTimeout(() => mostrarSugerencias(termino), 180);
  if (!termino) {
    const wrap = document.getElementById("sugerenciasWrap");
    if (wrap) wrap.style.display = "none";
  }
};

// Patch confirmOverlay click
document.addEventListener("DOMContentLoaded", () => {
  saludoDinamico();
  renderDestacados();
  actualizarBotonesCarrito();

  document.getElementById("confirmOverlay")?.addEventListener("click", cerrarConfirm);
  document.getElementById("vaciarOverlay")?.addEventListener("click", cerrarModalVaciar);

  // Ocultar sugerencias al perder foco del buscador
  document.getElementById("buscador")?.addEventListener("blur", ocultarSugerencias);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { cerrarConfirm(); cerrarModalVaciar(); }
  });
});