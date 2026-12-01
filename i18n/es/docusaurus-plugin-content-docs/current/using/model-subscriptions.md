---
title: Usar una suscripción de IA
description: Inicia sesión con una suscripción a ChatGPT o Grok que ya pagas, usa sus modelos en Æven dentro de los límites de su plan y mira cuánto te queda de esos límites.
---

# Usar una suscripción de IA

Si ya pagas ChatGPT o Grok, puedes usar los modelos de esa suscripción en Æven sin clave de API. Inicias sesión una vez; sus modelos se suman a la lista de modelos, y lo que usas cuenta contra los propios límites de esa suscripción.

Las suscripciones están en **Suscripciones**, al final de **Ajustes → Proveedores**:

| Tarjeta | Funciona con |
| --- | --- |
| **Grok** | Una suscripción SuperGrok o X Premium |
| **Codex** | Una suscripción ChatGPT Plus o Pro |

## Iniciar sesión

1. Abre **Ajustes → Proveedores** y baja hasta **Suscripciones**.
2. Abre la tarjeta y elige **Iniciar sesión**.
3. La página de inicio de sesión del proveedor se abre en tu navegador. Inicia sesión allí y aprueba a Æven.
4. De vuelta en Æven, la tarjeta muestra un punto junto al nombre: has iniciado sesión.

Mientras Æven espera, la tarjeta dice **Esperando la autorización…** y **Termina de iniciar sesión en la página del proveedor que se abrió**. **Cancelar el inicio de sesión** detiene el intento.

Cuando usas Æven desde otra computadora, o tu navegador bloqueó la pestaña nueva, la tarjeta muestra los pasos: **Introduce este código en la página del proveedor:**, el código con **Copiar código**, y **Abrir la página de inicio de sesión**. Abre la página, escribe el código y la tarjeta termina sola.

## Uso

Una tarjeta con la sesión iniciada muestra **Uso**: cuánto queda de cada límite, según lo informa el proveedor.

- Cada límite —**Límite de uso de 5 horas**, **Límite de uso semanal**, **Límite de uso mensual** y otros que informe el proveedor— muestra lo que queda (**restante**) y cuándo **Se restablece**.
- **Plan** nombra el plan que ve el proveedor; **Créditos restantes** aparece cuando el plan tiene créditos que amplían el uso más allá de sus límites.
- En Grok, **Uso por producto** reparte el uso entre **Grok Build**, **Chat** e **Imagine**.
- **Última lectura** dice cuándo se obtuvieron las cifras; el botón de actualizar (**Actualizar el uso**) las vuelve a leer.

Si la tarjeta dice **Este plan no puede usar los modelos de suscripción de este proveedor**, el proveedor informa de que el plan de la cuenta con la que iniciaste sesión no incluye esos modelos. **Abrir el proveedor**, cuando la tarjeta lo ofrece, te lleva a la página del propio proveedor para esa cuenta.

## Elegir sus modelos

En **Modelos**, cada modelo que ofrece la suscripción tiene una casilla. Uno desmarcado queda fuera de la lista de modelos; **Seleccionar todo** y **Anular la selección** los cambian a la vez. Unos iconos marcan los modelos que **Entiende imágenes** y **Genera imágenes**; estos últimos aparecen también en la lista **Modelo de imagen**. Un cambio se aplica al momento.

Después, los modelos se eligen como cualquier otro, en el cuadro de mensaje. [Elegir un modelo](./models.md)

## Cerrar sesión

Abre la tarjeta, elige **Cerrar sesión** y confirma **Cerrar sesión**: *¿Cerrar sesión en esta suscripción? Sus modelos saldrán del selector de modelos.* Una conversación que usaba uno de ellos te pide que [elijas otro modelo](./models.md#cuando-un-modelo-no-esta-disponible).

## Relacionado

- [Elegir un modelo](./models.md)
- [Añadir un proveedor de modelos](./model-providers.md)
- [Planes y créditos](../account/plans-and-credits.md)
