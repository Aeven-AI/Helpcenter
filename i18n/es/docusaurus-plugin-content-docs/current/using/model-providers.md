---
title: Añadir un proveedor de modelos
description: Conecta un proveedor con tu propia clave de API, una pasarela compatible con OpenAI o un modelo en tu propia máquina, elige cuáles de sus modelos aparecen y vuelve a quitarlo.
---

# Añadir un proveedor de modelos

Tu propia clave es una forma de primera clase de usar Æven, no una solución provisional. Un proveedor que añades aquí pone sus modelos en la lista de modelos junto a los [modelos de Æven](./models.md#empieza-por-los-modelos-de-aeven), y eliges entre ellos en el cuadro de mensaje como siempre.

Todo lo de esta página ocurre en **Ajustes → Proveedores**. Mientras no hayas añadido nada, la página dice **Aún no hay proveedores con clave de API. Agrega uno para usar sus modelos.** Una suscripción que ya pagas se conecta más abajo en la misma página: [Usar una suscripción de IA](./model-subscriptions.md).

## Añadir un proveedor que Æven conoce

1. Abre **Ajustes → Proveedores** y elige **Agregar proveedor**.
2. Escoge el proveedor en **Elige un proveedor**. **Buscar proveedores** acota la lista.
3. Pega tu clave en **Clave de API**.
4. Elige **Aplicar**.

El proveedor aparece con **Conectado con una clave de API** bajo su nombre, y sus modelos están en la lista de modelos desde tu siguiente mensaje. No hace falta reiniciar.

La línea bajo el nombre de un proveedor dice cómo inicia sesión:

| Bajo el nombre | Significado |
| --- | --- |
| **Conectado con una clave de API** | Æven guarda una clave para él |
| **Agrega una clave de API para usar sus modelos** | Necesita una clave y aún no la tiene: ábrelo y pega una |
| **Usa la autenticación del entorno** | No hay ninguna clave guardada en Æven; inicia sesión de otra forma configurada en la computadora, o no necesita clave |

## Elegir cuáles de sus modelos aparecen

Abre un proveedor (su nombre o el engranaje que tiene al lado). En la mayoría de los proveedores muestra **Modelos**: todos los modelos que ofrece, en hasta tres grupos: **Modelos de chat**, **Modelos de imagen** y **Modelos de video**. Si no ofrece ninguno, dice **Este proveedor no lista modelos.**; si su lista no se pudo leer, **No se pudieron cargar los modelos** y el motivo. Cada modelo tiene una casilla; uno desmarcado queda fuera de la lista de modelos y de las listas de imagen y de video. **Seleccionar todo** y **Deseleccionar todo** actúan sobre un grupo entero, el recuento junto al encabezado dice cuántos están activados, y **Buscar modelos** aparece cuando la lista es larga.

Unos iconos pequeños dicen qué puede hacer cada modelo:

| Etiqueta del icono | Significado |
| --- | --- |
| Razona antes de responder | El modelo puede pensar primero; los niveles de **Esfuerzo** del cuadro de mensaje salen de aquí |
| Lee imágenes | Puede mirar las imágenes que adjuntas |
| Genera imágenes | Puede crear imágenes: aparece en la lista **Modelo de imagen** |
| Genera video | Puede crear clips: aparece en la lista **Modelo de video** |

Un cambio en una casilla se aplica al momento; no hay nada que guardar.

## Cambiar la clave o la dirección

El proveedor abierto muestra **Clave de API** como **Configurada: escribe un nuevo valor para reemplazarla**: escribe una clave nueva para sustituirla, o déjala como está para conservar la guardada. Sin clave guardada, el campo vacío dice **Escribe tu clave de API** o, en los proveedores que pueden iniciar sesión de otra forma, **Escribe una clave de API o déjala vacía para usar la autenticación del entorno**: déjalo vacío solo si el proveedor no necesita clave de Æven. **Ajustes personalizados** contiene la **URL base**, la dirección a la que Æven envía las peticiones: déjala en **Predeterminado del proveedor** salvo que el proveedor te haya dado otra. **Aplicar** y **Cancelar** aparecen en cuanto algo cambia.

En DeepSeek, **Ajustes personalizados** también enumera sus modelos por **ID de modelo** y **Nombre visible**, con **Capacidades** para la **Ventana de contexto** y el **Máximo de tokens de salida**. Una capacidad vacía **Usa el predeterminado del proveedor**. **Agregar modelo** y **Eliminar modelo** cambian la lista, y **Restaurar predeterminados** vuelve a la que trae la aplicación. El encabezado dice **Usando los predeterminados del adaptador** mientras la lista es la de fábrica y **Catálogo de modelos personalizado** cuando la cambias. Si borras todos los modelos avisa **No se mostrará ningún modelo en el selector.**

## Añadir un proveedor que no está en la lista

Una pasarela que habla el protocolo de OpenAI, un servidor propio, un modelo que se ejecuta en tu computadora o un proveedor más reciente que la lista: elige **Agregar un proveedor personalizado** y rellena la tarjeta **Proveedor personalizado**.

| Campo | Qué escribir |
| --- | --- |
| **ID del proveedor** | Un nombre corto en minúsculas que empieza por una letra: letras, dígitos y guiones. No puede estar ya en uso |
| **Nombre visible** | El nombre que aparece en la lista de modelos; si lo dejas vacío se usa el ID |
| **URL base** | La dirección que da la documentación del servicio. A un modelo en tu propia máquina se llega por su dirección local |
| **Protocolo de API** | El protocolo que habla esa dirección, tal como lo nombra su documentación. Empieza en **Sin seleccionar** |
| **Clave de API** | La clave, o vacío si el servicio no necesita ninguna |
| **Modelos** | Al menos un modelo: **Agregar modelo** y escribe su **ID de modelo**, u **Obtener modelos disponibles** para pedirle al servicio su lista |

**Obtener modelos disponibles** necesita antes la URL base; al pasar el puntero dice **Escribe primero la URL base y luego obtén.** Abre **Elige los modelos para agregar** con un campo de búsqueda y **Seleccionar todo**; marca los que quieras y elige **Agregar seleccionados**. Si el servicio no enumera ninguno, la tarjeta dice **El proveedor no listó modelos. Agrégalos a mano.** Después elige **Crear proveedor**.

El proveedor nuevo lleva la etiqueta **Personalizado**. Su nombre, su dirección, su protocolo y sus modelos se pueden cambiar más tarde en **Ajustes personalizados**.

## Eliminar un proveedor

Elige la papelera junto al proveedor y confirma con **Eliminar** en el cuadro que lo nombra (**¿Eliminar OpenAI?**, por ejemplo). Se quitan sus ajustes y la clave de API guardada para él —*Eliminar … quita su configuración y la clave de API guardada.*— y sus modelos salen de la lista de modelos. Un proveedor que inicia sesión de otra forma dice en cambio que *Cualquier credencial que use se gestiona en otro lugar y se conservará.* Una conversación que usaba uno de ellos te pide que [elijas otro modelo](./models.md#cuando-un-modelo-no-esta-disponible).

## Cuando algo se rechaza

| Lo que ves | Qué hacer |
| --- | --- |
| **Esta clave de API no tiene un formato válido. Revísala.** | Vuelve a copiar la clave, sin espacios ni saltos de línea |
| **Escribe una clave de API para continuar.** | Este proveedor necesita una clave: pégala antes de **Aplicar** |
| **Escribe la clave de API o deja el campo vacío para conservar la guardada.** | El campo solo tiene espacios: escribe la clave o vacía el campo (un proveedor personalizado nuevo dice *…si este proveedor se autentica de otra forma*) |
| **Empieza con una letra minúscula; luego letras minúsculas, dígitos y guiones.** | Cambia el **ID del proveedor** para que siga ese patrón |
| **Ya hay un proveedor que usa este ID.** | Elige otro **ID del proveedor** |
| **Un proveedor personalizado necesita una URL base.** | Rellena la **URL base** |
| **El ID del modelo es obligatorio.** / **El ID del modelo debe ser único.** | Da un ID a cada fila de modelo, y cada uno una sola vez |
| **El nombre visible no puede estar vacío.** | Escribe un nombre o borra la fila |
| **La ventana de contexto debe ser un número positivo, como 131072, 256K o 1M.** / **El máximo de tokens de salida debe ser un número positivo, como 8192, 64K o 1M.** | Escribe un número entero, opcionalmente terminado en K o M, o déjalo vacío para usar el del proveedor |
| **Escribe una URL HTTP o HTTPS válida.** | La URL base tiene que empezar por `http://` o `https://` |
| Un proveedor personalizado necesita al menos un modelo | Añade un modelo, u obtén la lista, antes de **Crear proveedor** |
| Otra persona cambió estos ajustes mientras esta tarjeta estaba abierta | Cierra el proveedor y ábrelo de nuevo para ver los valores actuales |
| No se pudo cargar el directorio de proveedores | Elige **Reintentar** |

## Relacionado

- [Elegir un modelo](./models.md)
- [Usar una suscripción de IA](./model-subscriptions.md)
- [Imágenes y vídeo](./images-and-video.md)
