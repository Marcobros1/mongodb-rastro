# mongodb-rastro

Diseño y consultas de una base de datos para **Rastro**, una app de compraventa de segunda mano, en MongoDB 8.

## Contenido

- `rastro.js`: todo lo ejecutado en la Parte B (carga de datos, índices, consultas, agregaciones, modificaciones).
- `respuestas.md`: respuestas de la Parte A y de la Parte B.
- `compose.yaml`: contenedor de MongoDB de la clase.

## Arrancar

```bash
docker compose up -d
docker exec -it mongodb-practica mongosh -u admin -p admin_dev_123 --authenticationDatabase admin
```

Dentro de `mongosh`: `use rastro`.
