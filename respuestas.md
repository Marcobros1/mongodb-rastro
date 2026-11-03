# PARTE A — Pensar antes de escribir código

## A1

**1. Escribe las columnas que tendría la tabla anuncios si cada atributo es una columna. Cuéntalas.**

Las columnas base son titulo, descripcion, precio, categoria, estado, ciudad, fecha_publicacion, visitas y las columnas de atributos son 13, contando marca y modelo una sola vez, aunque aparezcan en varias categorías: marca, modelo, anio, km, combustible (coches), almacenamiento_gb, bateria_pct (móviles), talla, genero (ropa), material, ancho, fondo, alto (muebles).

Son unas 21 columnas, más el id.

**2. Rellena la fila de la chaqueta. ¿Cuántas columnas quedan en NULL?**

Las columnas que no se quedan con valor NULL son las de coche, móvil y mueble que no usa: modelo, anio, km, combustible, almacenamiento_gb, bateria_pct, material, ancho, fondo, alto, siendo un total de 10 columnas.

**3. Mañana llega la categoría Deporte (talla, tipo de bici, pulgadas de rueda). ¿Qué tendrías que cambiar en la base de datos?**

Hay que modificar la estructura de la tabla con ALTER TABLE anuncios ADD COLUMN ... La columna talla ya existe por la categoría Ropa, así que solo hay que añadir tipo_bici y pulgadas_rueda.

**4. Con una tabla por categoría (coches, moviles…), cada una con anuncio_id: ¿cuántos JOIN harían falta para listar «todos los anuncios de Valencia con sus datos»?**

Como cada anuncio está en una sola tabla de categoría, pero no sabemos en cuál, hay que unir con todas: coches, moviles, ropa y muebles, cada una con su LEFT JOIN por anuncio_id. Con la tabla anuncios y el JOIN a usuarios para el nombre del vendedor, son 5 JOIN en total.

**5. Escribe el documento del iPhone y el de la mesa.**

{ titulo: "iPhone 13 128 GB", categoria: "Móviles", precio: 380,
  atributos: { marca: "Apple", modelo: "iPhone 13", almacenamiento_gb: 128, bateria_pct: 87 } }
{ titulo: "Mesa de comedor de roble", categoria: "Muebles", precio: 120,
  atributos: { material: "roble", ancho: 160, fondo: 90, alto: 75 } }

## A2

**1. ¿Por qué no embebemos el usuario completo dentro del anuncio? Da dos razones.**

Primero, porque el usuario tiene vida propia: publica varios anuncios, hace ofertas y escribe valoraciones. Si lo embebemos en cada anuncio, sus datos se repiten en todos, y cambiar cualquiera (el email, por ejemplo) obliga a tocar todos esos documentos. Segundo, porque el anuncio solo necesita al vendedor para pintar la ficha: con su nombre basta, y el resto (email, favoritos, valoraciones) haría crecer cada anuncio sin que se lea en la ficha.

**2. ¿Por qué copiamos el nombre del vendedor y no su email ni su ciudad?**

Porque el nombre es lo que se muestra en la ficha, así que se copia para no hacer una consulta extra, y casi nunca cambia. El email no se muestra en la ficha y, si cambiara, habría que actualizarlo en todos sus anuncios. La ciudad del vendedor tampoco hace falta: el anuncio ya tiene su propio campo ciudad, que es donde está el producto.

**3. Si Luis cambia su nombre, ¿qué documentos hay que actualizar?**

Hay que actualizar cuatro documentos: el suyo en usuarios; los dos anuncios donde es vendedor (Seat Ibiza 2015 y Xiaomi Redmi Note 10), en el campo vendedor.nombre; y la oferta que hizo por las zapatillas, en el campo comprador.nombre. Las valoraciones solo copian el nombre del autor. Luis no es autor de ninguna en los datos de B1, pero si lo fuera, habría que actualizarla también.

**4. En el gimnasio de SQL, ¿cómo se resolvía «mostrar el nombre del monitor de cada clase»? ¿Qué cambia aquí?**

En SQL se hacía un JOIN entre clases y monitores por monitor_id, y el nombre se leía en la consulta. Aquí el nombre ya está copiado dentro del anuncio (vendedor.nombre), así que basta con leer un solo documento y no hace falta ningún JOIN. El coste es que, si el nombre cambia, hay que actualizar la copia en cada sitio donde aparece.

## A3

**1. Haz las preguntas del apartado 2. ¿Embebes las ofertas en el anuncio o creas una colección ofertas?**

Creo una colección ofertas. Las ofertas se consultan desde dos lados: el comprador quiere ver sus ofertas y el vendedor las de cada anuncio. Si estuvieran dentro del anuncio, «mis ofertas» obligaría a recorrer todos los anuncios. Además, un anuncio popular puede recibir muchas ofertas, y dentro del documento del anuncio ese array crecería sin límite. Cada oferta tiene además su propio ciclo (PENDIENTE, ACEPTADA, RECHAZADA), que cambia sin tocar el anuncio.

**2. Escribe un documento de oferta de ejemplo: Sara (660000000000000000000005) ofrece 340 € por el iPhone.**

{ _id: ObjectId("680000000000000000000006"), importe: 340, estado: "PENDIENTE", fecha: new Date(),
  anuncio: { id: ObjectId("670000000000000000000003"), titulo: "iPhone 13 128 GB", precio: 380 },
  comprador: { id: ObjectId("660000000000000000000005"), nombre: "Sara López" } }

**3. Cuando Sara abre «mis ofertas», quiere ver el título del anuncio y el precio que pedían, sin abrir el anuncio. ¿Qué copiarías dentro de la oferta?**

Copiaría el id del anuncio (para ir a él), su título y su precio en el momento de la oferta. Con eso, "mis ofertas" se pinta leyendo solo la colección ofertas. El importe, el estado y la fecha ya forman parte de la oferta.

**4. Si mañana Ana baja el precio del iPhone a 350 €, ¿debe cambiar el precio guardado en la oferta? ¿Por qué?**

No. El precio guardado en la oferta es una foto del momento en que se hizo: Sara ofreció 340 € sobre un anuncio que entonces costaba 380 €. Igual que una línea de pedido de Furniro guarda el precio que se pagó aunque el producto cambie después, la oferta registra las condiciones de aquel momento. Si se quiere saber el precio actual, se lee el anuncio.

## A4

**1. ¿Embebes las valoraciones dentro del usuario valorado, o colección aparte? Justifícalo.**

Colección aparte. Una valoración relaciona a tres entidades: quien escribe (autor), a quien valora (valorado) y el anuncio de la compra. Embebida en el usuario valorado, no se puede buscar por autor sin recorrer todos los usuarios, y no se puede comprobar fácilmente que un autor no valora dos veces la misma compra. Además, el perfil del vendedor y la nota media necesitan leer las valoraciones como conjunto, y eso es más natural con una colección propia. Por último, una valoración crece con el tiempo y no pertenece solo a uno de los dos usuarios.

**2. Escribe un documento de valoración: Hugo (660000000000000000000004) valora con 5 estrellas a Marta (660000000000000000000003) por el anuncio 670000000000000000000004, comentario «Todo perfecto».**

{ _id: ObjectId("690000000000000000000001"), anuncioId: ObjectId("670000000000000000000004"),
  autor: { id: ObjectId("660000000000000000000004"), nombre: "Hugo Sanz" },
  valoradoId: ObjectId("660000000000000000000003"),
  estrellas: 5, comentario: "Todo perfecto", fecha: new Date() }

**3. Un usuario solo puede valorar una vez cada compra. En SQL pondrías un UNIQUE (…, …). ¿Sobre qué dos campos crearías un índice único en MongoDB?**

Sobre autor.id y anuncioId, en la colección valoraciones. Así, para una misma compra (anuncio) un autor solo puede tener una valoración. El índice se crea con una clave compuesta: { "autor.id": 1, anuncioId: 1 } y con la opción unique: true.

**4. El perfil muestra la nota media del usuario. ¿Qué dos campos guardarías en el documento del usuario para mostrarla al momento?**

valoracionMedia (la media de sus estrellas) y numValoraciones (cuántas valoraciones recibió). Con los dos se puede actualizar la media al añadir una valoración sin recorrer todas, y el perfil la muestra con una sola lectura del usuario.

## A5

**1. Un usuario normal, ¿cuántos favoritos tendrá? ¿Y cuántos usuarios pueden tener en favoritos un anuncio popular?**

Un usuario normal tendrá pocos favoritos, del orden de decenas. Un anuncio popular puede estar en los favoritos de miles de usuarios, según el enunciado.

**2. Con eso, descarta una de las tres opciones (a, b o c) y explica por qué.**

Descarto la b). Un anuncio popular acumularía en su array miles de ids de usuario, y ese array crece sin límite hasta el tope de 16 MB de un documento. La a) solo guarda unas decenas de ids por usuario, así que no tiene ese problema.

**3. La pantalla «Mis favoritos» es de las más usadas. ¿Qué opción la hace más fácil?**

La a). La lista de favoritos está dentro del propio usuario, así que se lee su documento y ya se tienen los ids de los anuncios. Con la c) habría que consultar la colección intermedia y, después, los anuncios.

**4. Con la opción a), ¿cómo sabrías cuántos usuarios tienen un anuncio en favoritos? (Pista: un filtro sobre un array encuentra los documentos que contienen ese valor.)**

Con un filtro sobre el array de favoritos de la colección usuarios, que devuelve los documentos cuyo array contiene el id del anuncio, y contando el resultado: db.usuarios.countDocuments({ favoritos: ObjectId("...") }).

**5. ¿Qué operador usarías para añadir un favorito sin que se repita si el usuario pulsa dos veces?**

El operador $addToSet, que añade el valor al array solo si todavía no está.

## A6

Para cada caso, di si embeberías o referenciarías, y por qué en una frase. Si embebes, di dónde.

**1. Los mensajes de chat entre comprador y vendedor sobre un anuncio.**

Referencia. Es una colección propia de mensajes con el id del anuncio, el del comprador y el del vendedor. Crecen sin límite y se consultan por conversación, así que no caben dentro de un documento.

**2. La dirección de envío de una compra.**

Embebida en la oferta aceptada. Es un dato de esa operación concreta: si el comprador cambia de dirección después, la compra tiene que conservar la dirección a la que se envió.

**3. Las etiquetas de un anuncio ("urgente", "negociable").**

Embebido en el anuncio, como un array. Es un conjunto pequeño y acotado, y solo tiene sentido dentro de ese anuncio.

**4. Las categorías, si cada una tiene nombre, icono y lista de atributos obligatorios.**

Referencia, con una colección categorias propia. Una categoría la comparten muchos anuncios, se consulta sola (por ejemplo, para pintar el menú) y tiene sus propios atributos obligatorios. El anuncio guarda solo la referencia a su categoría.

**5. El historial de cambios de precio de un anuncio (fecha y precio).**

Embebido en el anuncio. Se lee siempre junto al anuncio y el número de cambios de precio de un mismo producto es pequeño. Si un anuncio pudiera tener miles de cambios, habría que pasarlo a una colección propia.

**6. Los anuncios de un usuario, dentro del documento del usuario.**

Referencia. Los anuncios son una colección propia con el id del vendedor. Dentro del usuario crecerían sin límite, y tanto compradores como vendedores los consultan por su cuenta.

**7. Furniro: las líneas de un pedido.**

Embebido en el pedido. Cada línea es parte del pedido y no tiene sentido fuera de él.

**8. Furniro: las reseñas de un producto.**

Referencia, con una colección reseñas que guarda el id del producto. Crecen sin límite y se consultan por producto y por usuario, igual que los mensajes.

## Diferencias con el modelo de la entrega (apartado 9)

Mi diseño sigue el modelo del apartado 9 en usuarios, ofertas y valoraciones, y en lo esencial de anuncios. Cambia o amplía en estos puntos:

1. Categoría. El modelo guarda categoria como texto. Yo creo una colección categorias (nombre, icono y atributosObligatorios), y el anuncio guarda categoriaId. Razón: una categoría la comparten muchos anuncios, se consulta sola (por ejemplo, para pintar el menú) y tiene sus propios atributos obligatorios. Así, Deporte se añade como documento nuevo sin tocar los anuncios.

2. Etiquetas e historial de precios dentro del anuncio. Añado etiquetas (array pequeño y acotado) e historialPrecios (array de fecha y precio). Pertenecen al anuncio, se leen con él y crecen poco. Si un anuncio pudiera tener miles de cambios de precio, el historial pasaría a una colección propia.

3. Dirección de envío dentro de la oferta aceptada. El modelo no la incluye. Va embebida en la oferta aceptada porque es un dato de esa operación: si el comprador cambia de dirección después, la compra conserva la dirección a la que se envió.

4. Mensajes. Colección propia con anuncioId, comprador y vendedor. El modelo no la incluye. Crece sin límite y se consulta por conversación.

5. Reseñas. En A6.8 hablo de las reseñas de Furniro, no de Rastro, así que no aparecen en el modelo. Si Rastro las necesitara, serían una colección propia con anuncioId y autor, por el mismo motivo que los mensajes.

6. Documentos de A1.5. El documento del iPhone y el de la mesa son parciales a propósito, con solo los campos que pide ese apartado. Los documentos completos del modelo son los de la carga de datos de B1.

Modelo resultante con las decisiones anteriores (los campos marcados como nuevos o cambiados respecto al apartado 9 llevan una nota):

    usuarios     { _id, nombre, email, ciudad, fechaAlta,
                   favoritos: [idAnuncio, ...],
                   valoracionMedia, numValoraciones }

    anuncios     { _id, titulo, descripcion, precio, estado, ciudad,
                   fechaPublicacion, visitas,
                   categoriaId,                                  (cambia: referencia a categorias)
                   vendedor: { id, nombre },
                   fotos: [ { url, orden } ],
                   etiquetas: ["urgente", "negociable"],         (nuevo)
                   historialPrecios: [ { fecha, precio } ],      (nuevo)
                   atributos: { ...segun la categoria... } }

    categorias   { _id, nombre, icono,                           (nuevo)
                   atributosObligatorios: ["marca", "modelo", ...] }

    ofertas      { _id, importe, estado, fecha,
                   anuncio:   { id, titulo, precio },
                   comprador: { id, nombre },
                   direccionEnvio: { calle, ciudad, cp }         (nuevo: solo si se acepta) }

    valoraciones { _id, anuncioId, autor: { id, nombre }, valoradoId,
                   estrellas, comentario, fecha }
                   indice unico: { "autor.id": 1, anuncioId: 1 }

    mensajes     { _id, anuncioId, comprador: { id }, vendedor: { id },   (nuevo)
                   texto, fecha }

---

# PARTE B — Construirlo en MongoDB

## B2

**B2.3. «Deporte» es una categoría que no existía. ¿Has tenido que cambiar algo antes de insertar? ¿Qué habría pasado en PostgreSQL?**

No hizo falta cambiar nada antes de insertar. Como la colección anuncios no tiene un esquema fijo, un documento puede llevar campos que los demás no tienen: los atributos de Deporte (talla, tipo de bici, pulgadas de rueda) se guardan dentro de atributos, y el resto de anuncios sigue igual. La talla ya existía en Ropa, así que solo hay que añadir el tipo de bici y las pulgadas.

En PostgreSQL, con una columna por atributo, habría que añadir columnas nuevas con ALTER TABLE, y todas las filas existentes recibirían NULL en esas columnas, aunque no les apliquen. Con una tabla por categoría, habría que crear una tabla nueva y añadirla a las consultas que unen categorías.

## B4

Para cada instrucción: predicción antes de ejecutarla, resultado después, y explicación.

**B4.1 Un usuario con el email de Ana**

- Predicción: no se inserta. El índice único de B3.1 ya tiene ese email.
- Resultado: error.
  E11000 duplicate key error collection: rastro.usuarios index: email_1 dup key: { email: "ana@rastro.es" }
- Explicación: el índice único compara el email y encuentra el de Ana. La inserción se rechaza entera, no se guarda nada.

**B4.2 Hugo valora otra vez a Marta por el mismo anuncio**

- Predicción: no se inserta. El índice único de B3.2 ya tiene esa pareja.
- Resultado: error.
  E11000 duplicate key error collection: rastro.valoraciones index: autor.id_1_anuncioId_1 dup key: { autor.id: ObjectId('660000000000000000000004'), anuncioId: ObjectId('670000000000000000000004') }
- Explicación: el índice único compuesto ya contiene esa pareja de autor y anuncio, así que la segunda valoración se rechaza.

**B4.3 Un anuncio de un vendedor que no existe**

- Predicción: se guarda. MongoDB no comprueba que la referencia exista.
- Resultado: se guarda sin error, con un _id nuevo. Al buscar después el vendedor 660000000000000000000099 en usuarios, no aparece.
- Explicación: la referencia es un ObjectId suelto dentro del documento. Nadie comprueba que ese usuario exista. En PostgreSQL lo habría impedido la clave ajena.

**B4.4 Un anuncio con el precio escrito como texto**

- Predicción: se guarda, pero después no aparece en la búsqueda de menos de 100 €.
- Resultado: se guarda sin error. La búsqueda de precio < 100 devuelve el Xiaomi (90), la chaqueta (25), las zapatillas (40) y el anuncio de prueba de 10 €, pero no la lámpara de 75 €.
- Explicación: el precio guardado es la cadena "75", no el número 75. En el orden de comparación de BSON las cadenas van después de los números, así que "75" no cumple $lt: 100.

**B4.5 Cambiar el precio del Xiaomi sin operador**

- Predicción: falla. El segundo argumento de updateOne no puede ser el documento pelado.
- Resultado: error.
  Update document requires atomic operators
- Explicación: MongoDB exige un operador de actualización ($set, $inc, $mul...) para que quede claro qué campos se tocan. Sin operador interpreta que quieres reemplazar el documento, y eso solo vale con replaceOne.

**B4.6 Buscar el iPhone por su id escrito como texto**

- Predicción: devuelve null, porque el _id guardado es un ObjectId.
- Resultado: null.
- Explicación: el filtro busca la cadena "670000000000000000000003" y en la colección el _id es ObjectId("670000000000000000000003"). Son dos valores de tipos distintos y no coinciden. Sin error, simplemente no encuentra nada.

**Preguntas B4:**

**B4.7 B4.3 se ha guardado. En el gimnasio, ¿qué habría pasado con un plan_id que no existe? ¿Quién debe comprobar en Rastro que el vendedor existe?**

En el gimnasio la clave ajena habría rechazado el insert con un error de integridad referencial. En Rastro, como MongoDB no lo comprueba, tiene que hacerlo la aplicación antes de insertar: leer el usuario y, si no existe, no guardar el anuncio. También se podría meter una validación con $jsonSchema, pero eso valida la forma del documento, no que la referencia exista.

**B4.8 En B4.4, ¿por qué la lámpara de 75 € no sale en la búsqueda de anuncios de menos de 100 €?**

Porque el precio está guardado como texto. La consulta compara números y "75" es una cadena, así que no entra en el rango. El dato está, pero mal tipado.

**B4.9 ¿Qué tienen en común B4.3 y B4.4? (Pista: piensa en lo que MongoDB no comprueba por ti.)**

Los dos se guardan sin error y los dos dejan un dato incoherente. MongoDB no comprueba ni que las referencias existan ni que los tipos sean los correctos. La base acepta lo que le mandes; la coherencia es cosa de la aplicación.

## B5

**B5.12. En la consulta 2 has filtrado por atributos.km. ¿Qué pasa con los anuncios que no tienen ese campo, como el iPhone? ¿Dan error?**

No dan error. El filtro { "atributos.km": { $lt: 100000 } } solo se cumple en los documentos que tienen ese campo con un valor numérico menor que 100000. Los que no tienen km, como el iPhone o la mesa, simplemente no entran en el resultado. MongoDB no exige que el campo exista.

## B6

**B6.4. Captura: valor total en venta por vendedor.** Adjunta la captura en el repositorio y pega aquí el resultado.

Resultado de la agregación:

    [
      { _id: 'Luis Martín', valorTotal: 6590 },
      { _id: 'Hugo Sanz',   valorTotal: 4620 },
      { _id: 'Ana García',  valorTotal: 380  },
      { _id: 'Sara López',  valorTotal: 260  },
      { _id: 'Marta Ruiz',  valorTotal: 25   }
    ]

Los totales incluyen los anuncios de B2. Luis suma el Seat (6500) y el Xiaomi (90). Hugo suma el Ford (4200), la bici (300) y la mesa (120). Ana solo tiene el iPhone (380), porque las zapatillas están RESERVADO. Sara tiene el Pixel (260). Marta, la chaqueta (25).

## B7

**B7.4. ¿Cuántas instrucciones has necesitado? ¿Qué pasaría si se corta la luz justo entre la primera y la segunda?**

Dos instrucciones: un updateOne sobre ofertas y otro sobre anuncios. No forman una unidad, así que si se corta la luz entre las dos, la oferta queda ACEPTADA y el anuncio sigue DISPONIBLE. La venta aparece cerrada por un lado y abierta por el otro.

Para que no pase, habría que meter las dos en una transacción (session.startTransaction y commit), que en MongoDB necesita un replica set. En el contenedor de clase, que va suelto, no está disponible.

---

# B8 — Explícalo con tus palabras

**1. Da dos razones por las que MongoDB encaja en Rastro.**

Cada categoría tiene atributos distintos y salen categorías nuevas, y con documentos eso no obliga a cambiar el esquema. Y la ficha del anuncio se lee millones de veces: con fotos, atributos y vendedor dentro del mismo documento, se resuelve con una sola consulta en vez de varios JOIN.

**2. ¿Qué parte de una app como Rastro guardarías en SQL? ¿Por qué?**

Los pagos, las facturas y los saldos. Ahí la estructura es fija y los datos están muy relacionados, y conviene que la base impida por sí sola un cobro sin pedido o un saldo que no cuadre.

**3. ¿Por qué las fotos van embebidas y las ofertas en otra colección?**

Las fotos se leen siempre con el anuncio, no existen sin él y son como mucho diez, así que van dentro. Las ofertas se consultan desde el comprador y desde el vendedor, y un anuncio popular puede recibir muchas: si estuvieran dentro del anuncio, «mis ofertas» tendría que recorrer todos los anuncios y el array crecería sin control.

**4. ¿Por qué la oferta guarda una copia del precio del anuncio?**

Porque la oferta es una foto del momento en que se hizo. Sara ofreció 340 € sobre un anuncio que entonces costaba 380 €. Si mañana el precio baja a 350 €, la oferta sigue teniendo sentido con el precio de entonces, igual que una línea de pedido guarda lo que se pagó.

**5. ¿Qué es desnormalizar? Di una ventaja y un inconveniente que hayas visto en esta entrega.**

Copiar un dato que ya está en otro documento. La ventaja se ve en la ficha: el nombre del vendedor está dentro del anuncio y no hay que ir a usuarios. El inconveniente salió en B7.6: al cambiar el nombre de Luis hubo que actualizarlo también en sus anuncios y en la oferta donde aparece como comprador.

**6. En PostgreSQL, una clave ajena impide referenciar algo que no existe. En MongoDB, ¿quién se encarga de eso?**

La aplicación. Antes de insertar el anuncio tiene que comprobar que el vendedor existe, y lo mismo con las ofertas y las valoraciones. MongoDB acepta el ObjectId aunque no corresponda a ningún documento, como se vio en B4.3.
