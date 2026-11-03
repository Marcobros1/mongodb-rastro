// Rastro — MongoDB

// Al ejecutar un archivo, mongosh arranca en la base "test". Esta línea lo manda a rastro.
db = db.getSiblingDB("rastro")

// ---------------------------------------------------------------------------
// Reinicio (solo si quieres empezar de cero)
// use rastro
// db.dropDatabase()

// ---------------------------------------------------------------------------
// Ejercicio B1 — Carga de datos (script proporcionado en el enunciado)

db.usuarios.insertMany([
  { _id: ObjectId("660000000000000000000001"), nombre: "Ana García",  email: "ana@rastro.es",   ciudad: "Valencia",  fechaAlta: new Date("2025-03-10"), favoritos: [ObjectId("670000000000000000000008")], valoracionMedia: 0, numValoraciones: 0 },
  { _id: ObjectId("660000000000000000000002"), nombre: "Luis Martín", email: "luis@rastro.es",  ciudad: "Valencia",  fechaAlta: new Date("2024-11-02"), favoritos: [], valoracionMedia: 0, numValoraciones: 0 },
  { _id: ObjectId("660000000000000000000003"), nombre: "Marta Ruiz",  email: "marta@rastro.es", ciudad: "Alicante",  fechaAlta: new Date("2025-06-21"), favoritos: [], valoracionMedia: 5, numValoraciones: 1 },
  { _id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz",   email: "hugo@rastro.es",  ciudad: "Castellón", fechaAlta: new Date("2026-01-15"), favoritos: [], valoracionMedia: 0, numValoraciones: 0 },
  { _id: ObjectId("660000000000000000000005"), nombre: "Sara López",  email: "sara@rastro.es",  ciudad: "Valencia",  fechaAlta: new Date("2026-09-30"), favoritos: [ObjectId("670000000000000000000001"), ObjectId("670000000000000000000003"), ObjectId("670000000000000000000008")], valoracionMedia: 0, numValoraciones: 0 }
])

db.anuncios.insertMany([
  { _id: ObjectId("670000000000000000000001"), titulo: "Seat Ibiza 2015", descripcion: "Siempre en garaje, ITV pasada.", precio: 6500, categoria: "Coches", estado: "DISPONIBLE", ciudad: "Valencia", fechaPublicacion: new Date("2026-10-01"), visitas: 340,
    vendedor: { id: ObjectId("660000000000000000000002"), nombre: "Luis Martín" },
    fotos: [ { url: "https://img.rastro.es/a1-1.jpg", orden: 1 }, { url: "https://img.rastro.es/a1-2.jpg", orden: 2 } ],
    atributos: { marca: "Seat", modelo: "Ibiza", anio: 2015, km: 98000, combustible: "gasolina" } },
  { _id: ObjectId("670000000000000000000002"), titulo: "Ford Focus 2012", descripcion: "Correa cambiada hace un año.", precio: 4200, categoria: "Coches", estado: "DISPONIBLE", ciudad: "Castellón", fechaPublicacion: new Date("2026-10-12"), visitas: 95,
    vendedor: { id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz" },
    fotos: [ { url: "https://img.rastro.es/a2-1.jpg", orden: 1 } ],
    atributos: { marca: "Ford", modelo: "Focus", anio: 2012, km: 165000, combustible: "diésel" } },
  { _id: ObjectId("670000000000000000000003"), titulo: "iPhone 13 128 GB", descripcion: "Con funda y cargador.", precio: 380, categoria: "Móviles", estado: "DISPONIBLE", ciudad: "Valencia", fechaPublicacion: new Date("2026-10-20"), visitas: 512,
    vendedor: { id: ObjectId("660000000000000000000001"), nombre: "Ana García" },
    fotos: [ { url: "https://img.rastro.es/a3-1.jpg", orden: 1 }, { url: "https://img.rastro.es/a3-2.jpg", orden: 2 }, { url: "https://img.rastro.es/a3-3.jpg", orden: 3 } ],
    atributos: { marca: "Apple", modelo: "iPhone 13", almacenamientoGB: 128, bateriaPct: 87 } },
  { _id: ObjectId("670000000000000000000004"), titulo: "Samsung Galaxy A52", descripcion: "Pantalla sin rayas.", precio: 150, categoria: "Móviles", estado: "VENDIDO", ciudad: "Alicante", fechaPublicacion: new Date("2026-09-05"), visitas: 210,
    vendedor: { id: ObjectId("660000000000000000000003"), nombre: "Marta Ruiz" },
    fotos: [ { url: "https://img.rastro.es/a4-1.jpg", orden: 1 } ],
    atributos: { marca: "Samsung", modelo: "Galaxy A52", almacenamientoGB: 128, bateriaPct: 80 } },
  { _id: ObjectId("670000000000000000000005"), titulo: "Xiaomi Redmi Note 10", descripcion: "Funciona perfecto.", precio: 90, categoria: "Móviles", estado: "DISPONIBLE", ciudad: "Valencia", fechaPublicacion: new Date("2026-10-22"), visitas: 48,
    vendedor: { id: ObjectId("660000000000000000000002"), nombre: "Luis Martín" },
    fotos: [ { url: "https://img.rastro.es/a5-1.jpg", orden: 1 } ],
    atributos: { marca: "Xiaomi", modelo: "Redmi Note 10", almacenamientoGB: 64, bateriaPct: 91 } },
  { _id: ObjectId("670000000000000000000006"), titulo: "Chaqueta vaquera Levi's", descripcion: "Poco uso.", precio: 25, categoria: "Ropa", estado: "DISPONIBLE", ciudad: "Alicante", fechaPublicacion: new Date("2026-10-25"), visitas: 12,
    vendedor: { id: ObjectId("660000000000000000000003"), nombre: "Marta Ruiz" },
    fotos: [],
    atributos: { talla: "M", marca: "Levi's", genero: "unisex" } },
  { _id: ObjectId("670000000000000000000007"), titulo: "Zapatillas Nike Air", descripcion: "Talla 42, como nuevas.", precio: 40, categoria: "Ropa", estado: "RESERVADO", ciudad: "Valencia", fechaPublicacion: new Date("2026-10-18"), visitas: 77,
    vendedor: { id: ObjectId("660000000000000000000001"), nombre: "Ana García" },
    fotos: [ { url: "https://img.rastro.es/a7-1.jpg", orden: 1 } ],
    atributos: { talla: "42", marca: "Nike", genero: "hombre" } },
  { _id: ObjectId("670000000000000000000008"), titulo: "Mesa de comedor de roble", descripcion: "Para 6 personas.", precio: 120, categoria: "Muebles", estado: "DISPONIBLE", ciudad: "Castellón", fechaPublicacion: new Date("2026-10-26"), visitas: 160,
    vendedor: { id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz" },
    fotos: [ { url: "https://img.rastro.es/a8-1.jpg", orden: 1 } ],
    atributos: { material: "roble", ancho: 160, fondo: 90, alto: 75 } }
])

db.ofertas.insertMany([
  { _id: ObjectId("680000000000000000000001"), importe: 340, estado: "PENDIENTE", fecha: new Date("2026-10-27"),
    anuncio: { id: ObjectId("670000000000000000000003"), titulo: "iPhone 13 128 GB", precio: 380 },
    comprador: { id: ObjectId("660000000000000000000005"), nombre: "Sara López" } },
  { _id: ObjectId("680000000000000000000002"), importe: 6000, estado: "RECHAZADA", fecha: new Date("2026-10-05"),
    anuncio: { id: ObjectId("670000000000000000000001"), titulo: "Seat Ibiza 2015", precio: 6500 },
    comprador: { id: ObjectId("660000000000000000000001"), nombre: "Ana García" } },
  { _id: ObjectId("680000000000000000000003"), importe: 6200, estado: "PENDIENTE", fecha: new Date("2026-10-26"),
    anuncio: { id: ObjectId("670000000000000000000001"), titulo: "Seat Ibiza 2015", precio: 6500 },
    comprador: { id: ObjectId("660000000000000000000005"), nombre: "Sara López" } },
  { _id: ObjectId("680000000000000000000004"), importe: 150, estado: "ACEPTADA", fecha: new Date("2026-09-10"),
    anuncio: { id: ObjectId("670000000000000000000004"), titulo: "Samsung Galaxy A52", precio: 150 },
    comprador: { id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz" } },
  { _id: ObjectId("680000000000000000000005"), importe: 35, estado: "ACEPTADA", fecha: new Date("2026-10-27"),
    anuncio: { id: ObjectId("670000000000000000000007"), titulo: "Zapatillas Nike Air", precio: 40 },
    comprador: { id: ObjectId("660000000000000000000002"), nombre: "Luis Martín" } }
])

db.valoraciones.insertOne({
  anuncioId: ObjectId("670000000000000000000004"),
  autor: { id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz" },
  valoradoId: ObjectId("660000000000000000000003"),
  estrellas: 5, comentario: "Todo perfecto", fecha: new Date("2026-09-15")
})

// Comprueba: 5 usuarios, 8 anuncios, 5 ofertas y 1 valoración con countDocuments()
print("B1 -> usuarios: " + db.usuarios.countDocuments() +
      ", anuncios: " + db.anuncios.countDocuments() +
      ", ofertas: " + db.ofertas.countDocuments() +
      ", valoraciones: " + db.valoraciones.countDocuments())

// ---------------------------------------------------------------------------
// Ejercicio B2 — Ahora tú: dos anuncios nuevos
// Escribe tú los dos insertOne. No les pongas _id: deja que MongoDB lo genere.

// Anuncio 1 — Bicicleta de montaña Orbea
//   descripcion: "Revisada en taller."  precio: 300  categoria: "Deporte"
//   estado: "DISPONIBLE"  ciudad: "Castellón"  fechaPublicacion: 2026-10-27  visitas: 0
//   vendedor: Hugo Sanz (660000000000000000000004)
//   fotos: https://img.rastro.es/bici-1.jpg
//   atributos: talla L, tipo montaña, 29 pulgadas de rueda
db.anuncios.insertOne({
  titulo: "Bicicleta de montaña Orbea",
  descripcion: "Revisada en taller.",
  precio: 300,
  categoria: "Deporte",
  estado: "DISPONIBLE",
  ciudad: "Castellón",
  fechaPublicacion: new Date("2026-10-27"),
  visitas: 0,
  vendedor: { id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz" },
  fotos: [{ url: "https://img.rastro.es/bici-1.jpg", orden: 1 }],
  atributos: { talla: "L", tipo: "montaña", pulgadasRueda: 29 }
})

// Anuncio 2 — Google Pixel 7
//   descripcion: "Libre, con caja."  precio: 260  categoria: "Móviles"
//   estado: "DISPONIBLE"  ciudad: "Valencia"  fechaPublicacion: 2026-10-28  visitas: 0
//   vendedor: Sara López (660000000000000000000005)
//   fotos: https://img.rastro.es/pixel-1.jpg y https://img.rastro.es/pixel-2.jpg
//   atributos: marca Google, modelo Pixel 7, 128 GB, batería 92 %
db.anuncios.insertOne({
  titulo: "Google Pixel 7",
  descripcion: "Libre, con caja.",
  precio: 260,
  categoria: "Móviles",
  estado: "DISPONIBLE",
  ciudad: "Valencia",
  fechaPublicacion: new Date("2026-10-28"),
  visitas: 0,
  vendedor: { id: ObjectId("660000000000000000000005"), nombre: "Sara López" },
  fotos: [
    { url: "https://img.rastro.es/pixel-1.jpg", orden: 1 },
    { url: "https://img.rastro.es/pixel-2.jpg", orden: 2 }
  ],
  atributos: { marca: "Google", modelo: "Pixel 7", almacenamientoGB: 128, bateriaPct: 92 }
})

// B2.3: responde en respuestas.md

// ---------------------------------------------------------------------------
// Ejercicio B3 — Índices

// B3.1 Índice único sobre el email de usuarios.
db.usuarios.createIndex({ email: 1 }, { unique: true })

// B3.2 Índice único sobre autor.id + anuncioId de valoraciones.
db.valoraciones.createIndex(
  { "autor.id": 1, anuncioId: 1 },
  { unique: true }
)

// B3.3 Índice sobre categoria y precio (búsqueda: anuncios de una categoría ordenados por precio).
db.anuncios.createIndex({ categoria: 1, precio: 1 })

// B3.4 Muestra los índices de las tres colecciones.
print("B3.4 indices de usuarios:");
printjson(db.usuarios.getIndexes().map(i => i.name))
print("B3.4 indices de anuncios:");
printjson(db.anuncios.getIndexes().map(i => i.name))
print("B3.4 indices de valoraciones:");
printjson(db.valoraciones.getIndexes().map(i => i.name))

// B3.5 Comprueba con explain() que db.anuncios.find({ categoria: "Coches" }).sort({ precio: 1 }) usa el índice.
const planB35 = db.anuncios.find({ categoria: "Coches" }).sort({ precio: 1 }).explain("executionStats")
print("B3.5 etapa ganadora: " + JSON.stringify(planB35.queryPlanner.winningPlan))
print("B3.5 documentos examinados: " + planB35.executionStats.totalDocsExamined +
      ", devueltos: " + planB35.executionStats.nReturned)

// ---------------------------------------------------------------------------
// Ejercicio B4 — Rompe la base de datos a propósito
// Antes de ejecutar cada instrucción, escribe tu predicción en respuestas.md.

// B4.1 Un usuario con el email de Ana
try {
  db.usuarios.insertOne({ nombre: "Ana Copia", email: "ana@rastro.es", ciudad: "Valencia", fechaAlta: new Date(), favoritos: [], valoracionMedia: 0, numValoraciones: 0 })
  print("B4.1 -> insertado sin error")
} catch (e) {
  print("B4.1 -> error: " + e.message)
}

// B4.2 Hugo valora otra vez a Marta por el mismo anuncio
try {
  db.valoraciones.insertOne({ anuncioId: ObjectId("670000000000000000000004"), autor: { id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz" }, valoradoId: ObjectId("660000000000000000000003"), estrellas: 1, comentario: "Cambio de opinión", fecha: new Date() })
  print("B4.2 -> insertado sin error")
} catch (e) {
  print("B4.2 -> error: " + e.message)
}

// B4.3 Un anuncio de un vendedor que no existe
try {
  const r = db.anuncios.insertOne({ titulo: "Prueba fantasma", precio: 10, categoria: "Libros", estado: "DISPONIBLE", ciudad: "Valencia", fechaPublicacion: new Date(), visitas: 0, vendedor: { id: ObjectId("660000000000000000000099"), nombre: "Nadie" }, fotos: [], atributos: {} })
  print("B4.3 -> insertado sin error, _id = " + r.insertedId)
} catch (e) {
  print("B4.3 -> error: " + e.message)
}
print("B4.3 -> el vendedor existe en usuarios? " +
      (db.usuarios.countDocuments({ _id: ObjectId("660000000000000000000099") }) === 1))

// B4.4 Un anuncio con el precio escrito como texto
try {
  const r = db.anuncios.insertOne({ titulo: "Prueba lámpara", precio: "75", categoria: "Muebles", estado: "DISPONIBLE", ciudad: "Valencia", fechaPublicacion: new Date(), visitas: 0, vendedor: { id: ObjectId("660000000000000000000001"), nombre: "Ana García" }, fotos: [], atributos: { material: "metal" } })
  print("B4.4 -> insertado sin error, _id = " + r.insertedId)
} catch (e) {
  print("B4.4 -> error: " + e.message)
}
print("B4.4 -> busqueda de precio < 100:")
printjson(db.anuncios.find({ precio: { $lt: 100 } }, { titulo: 1, precio: 1, _id: 0 }).toArray())
print("B4.4 -> la lámpara sale en la búsqueda? " +
      (db.anuncios.countDocuments({ titulo: /^Prueba lámpara/, precio: { $lt: 100 } }) === 1))

// B4.5 Cambiar el precio del Xiaomi sin operador
try {
  db.anuncios.updateOne({ _id: ObjectId("670000000000000000000005") }, { precio: 80 })
  print("B4.5 -> actualizado sin error")
} catch (e) {
  print("B4.5 -> error: " + e.message)
}

// B4.6 Buscar el iPhone por su id escrito como texto
print("B4.6 -> resultado de findOne con el id como texto:")
printjson(db.anuncios.findOne({ _id: "670000000000000000000003" }))

// Preguntas B4.7, B4.8 y B4.9: en respuestas.md

// Limpieza antes de seguir:
const limpieza = db.anuncios.deleteMany({ titulo: /^Prueba/ })
print("limpieza -> anuncios de prueba borrados: " + limpieza.deletedCount)

// ---------------------------------------------------------------------------
// Ejercicio B5 — Consultas
// Escribe una consulta para cada apartado.

// B5.1 Anuncios DISPONIBLE de Valencia: solo título y precio, sin _id, del más barato al más caro.
db.anuncios.find({ estado: "DISPONIBLE", ciudad: "Valencia" }, { titulo: 1, precio: 1, _id: 0 }).sort({ precio: 1 })

// B5.2 Coches con menos de 100.000 km.
db.anuncios.find({ categoria: "Coches", "atributos.km": { $lt: 100000 } })

// B5.3 Móviles con 128 GB o más.
db.anuncios.find({ categoria: "Móviles", "atributos.almacenamientoGB": { $gte: 128 } })

// B5.4 Anuncios entre 50 y 400 € (ambos incluidos), de cualquier categoría.
db.anuncios.find({ precio: { $gte: 50, $lte: 400 } })

// B5.5 Anuncios cuyo título contiene "nike", sin importar mayúsculas.
db.anuncios.find({ titulo: { $regex: /nike/i } })

// B5.6 Todos los anuncios de Luis Martín. Busca por su id, no por su nombre. ¿Por qué es mejor? (respóndelo en respuestas.md)
db.anuncios.find({ "vendedor.id": ObjectId("660000000000000000000002") })

// B5.7 Anuncios sin ninguna foto. (Pista: $size)
db.anuncios.find({ fotos: { $size: 0 } })

// B5.8 Las ofertas PENDIENTE del Seat Ibiza.
db.ofertas.find({ estado: "PENDIENTE", "anuncio.id": ObjectId("670000000000000000000001") })

// B5.9 Usuarios que tienen la mesa de roble en favoritos: solo su nombre.
db.usuarios.find({ favoritos: ObjectId("670000000000000000000008") }, { nombre: 1, _id: 0 })

// B5.10 ¿Cuántos anuncios están VENDIDO?
db.anuncios.countDocuments({ estado: "VENDIDO" })

// B5.11 Los 3 anuncios más vistos: título y visitas.
db.anuncios.find({}, { titulo: 1, visitas: 1, _id: 0 }).sort({ visitas: -1 }).limit(3)

// B5.12: responde en respuestas.md

// ---------------------------------------------------------------------------
// Ejercicio B6 — Agregaciones

// B6.1 Número de anuncios por categoría, de más a menos.
db.anuncios.aggregate([
  { $group: { _id: "$categoria", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

// B6.2 Precio medio por categoría.
db.anuncios.aggregate([
  { $group: { _id: "$categoria", precioMedio: { $avg: "$precio" } } }
])

// B6.3 Número de anuncios por ciudad.
db.anuncios.aggregate([
  { $group: { _id: "$ciudad", total: { $sum: 1 } } }
])

// B6.4 Para cada vendedor, valor total de lo que tiene en venta (solo DISPONIBLE): suma de precios, agrupado por vendedor.nombre.
print("B6.4 -> valor en venta por vendedor:")
printjson(db.anuncios.aggregate([
  { $match: { estado: "DISPONIBLE" } },
  { $group: { _id: "$vendedor.nombre", valorTotal: { $sum: "$precio" } } },
  { $sort: { valorTotal: -1 } }
]).toArray())

// B6.5 Reto: la categoría con más visitas en total, y solo esa.
db.anuncios.aggregate([
  { $group: { _id: "$categoria", totalVisitas: { $sum: "$visitas" } } },
  { $sort: { totalVisitas: -1 } },
  { $limit: 1 }
])

// ---------------------------------------------------------------------------
// Ejercicio B7 — Modificar
// Recuerda: antes de un update, un find con el mismo filtro.

// B7.1 Ana añade una cuarta foto al iPhone: https://img.rastro.es/a3-4.jpg, orden 4.
db.anuncios.updateOne(
  { _id: ObjectId("670000000000000000000003") },
  { $push: { fotos: { url: "https://img.rastro.es/a3-4.jpg", orden: 4 } } }
)

// B7.2 Alguien abre la ficha del Xiaomi: suma 1 a sus visitas.
db.anuncios.updateOne(
  { _id: ObjectId("670000000000000000000005") },
  { $inc: { visitas: 1 } }
)

// B7.3 Sara quita el iPhone de sus favoritos y añade el Ford Focus. Después, vuelve a añadir el Ford Focus con el mismo operador. ¿Se ha duplicado?
db.usuarios.updateOne(
  { _id: ObjectId("660000000000000000000005") },
  { $pull: { favoritos: ObjectId("670000000000000000000003") } }
)
db.usuarios.updateOne(
  { _id: ObjectId("660000000000000000000005") },
  { $addToSet: { favoritos: ObjectId("670000000000000000000002") } }
)
db.usuarios.updateOne(
  { _id: ObjectId("660000000000000000000005") },
  { $addToSet: { favoritos: ObjectId("670000000000000000000002") } }
)
print("B7.3 -> favoritos de Sara después de dos $addToSet:")
printjson(db.usuarios.findOne({ _id: ObjectId("660000000000000000000005") }, { favoritos: 1, _id: 0 }))

// B7.4 Luis acepta la oferta de Sara por el Seat:
//      - la oferta 680000000000000000000003 pasa a ACEPTADA;
//      - el anuncio del Seat pasa a RESERVADO.
//      ¿Cuántas instrucciones has necesitado? ¿Qué pasaría si se corta la luz entre la primera y la segunda? (respóndelo en respuestas.md)
db.ofertas.updateOne(
  { _id: ObjectId("680000000000000000000003") },
  { $set: { estado: "ACEPTADA" } }
)
db.anuncios.updateOne(
  { _id: ObjectId("670000000000000000000001") },
  { $set: { estado: "RESERVADO" } }
)

// B7.5 Rebajas: todos los coches bajan un 10 %. (Pista: $mul)
db.anuncios.updateMany(
  { categoria: "Coches" },
  { $mul: { precio: 0.9 } }
)
print("B7.5 -> precios de los coches después del 10 %:")
printjson(db.anuncios.find({ categoria: "Coches" }, { titulo: 1, precio: 1, _id: 0 }).toArray())

// B7.6 Luis cambia su nombre a "Luis M. Martín". Actualiza su usuario. Después busca sus anuncios: ¿qué nombre aparece? Arréglalo en todos los sitios donde se copió (piensa en qué colecciones).
db.usuarios.updateOne(
  { _id: ObjectId("660000000000000000000002") },
  { $set: { nombre: "Luis M. Martín" } }
)
print("B7.6 -> nombre copiado en sus anuncios antes de arreglarlo:")
printjson(db.anuncios.find({ "vendedor.id": ObjectId("660000000000000000000002") }, { "vendedor.nombre": 1, _id: 0 }).toArray())
db.anuncios.updateMany(
  { "vendedor.id": ObjectId("660000000000000000000002") },
  { $set: { "vendedor.nombre": "Luis M. Martín" } }
)
db.ofertas.updateMany(
  { "comprador.id": ObjectId("660000000000000000000002") },
  { $set: { "comprador.nombre": "Luis M. Martín" } }
)

// ---------------------------------------------------------------------------
// Ejercicio B8 — Explícalo con tus palabras: en respuestas.md
