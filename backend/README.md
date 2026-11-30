# Registro OS1

`OS1.gs` se añadió al servicio existente «OS5 — Expedientes y trimestre», conservando las funciones anteriores y la misma implementación pública. En `doPost`, dentro del bloqueo:

```js
return json_(p.app==='os1'?os1Api_(p):p.app==='os4'?os4Api_(p):api_(p));
```

Publicado como versión 3 el 30 de noviembre de 2026. La hoja permanece privada. OS1 no permite listar alumnos ni recuperar expedientes por nombre: registra sesiones y admite envíos con su token. El navegador conserva el token por perfil local para reintentos; no contiene credenciales del profesor. Los alumnos se identifican por nombre completo para uso supervisado del laboratorio, no como autenticación personal.
