---
title: Usar una suscripción de IA
description: Inicia sesión con una suscripción a ChatGPT, Grok, Claude o GitHub Copilot que ya pagas, usa sus modelos en Æven dentro de los límites de su plan y mira cuánto te queda de esos límites.
---

# Usar una suscripción de IA

Si ya pagas ChatGPT, Grok, Claude o GitHub Copilot, puedes usar los modelos de esa suscripción en Æven sin clave de API. Inicias sesión una vez; sus modelos se suman a la lista de modelos, y lo que usas cuenta contra los propios límites de esa suscripción.

Las suscripciones están en **Suscripciones**, al final de **Ajustes → Proveedores**:

| Tarjeta | Funciona con |
| --- | --- |
| **Grok** | Una suscripción SuperGrok o X Premium |
| **Codex** | Una suscripción ChatGPT Plus o Pro |
| **Claude** | Una suscripción Claude Pro o Max, a través de Claude Code — solo en la aplicación de escritorio; consulta [Claude a través de Claude Code](#claude-a-traves-de-claude-code) |
| **GitHub Copilot** | Copilot Free, Pro, Pro+, Business o Enterprise en github.com — solo en la aplicación de escritorio; consulta [GitHub Copilot](#github-copilot) |

## Iniciar sesión

1. Abre **Ajustes → Proveedores** y baja hasta **Suscripciones**.
2. Abre la tarjeta. Hasta que inicies sesión dice **Sin sesión iniciada** e *Inicia sesión para usar los modelos de esta suscripción y ver sus límites de uso.* Elige **Iniciar sesión**.
3. La página de inicio de sesión del proveedor se abre en tu navegador. Inicia sesión allí y aprueba a Æven.
4. De vuelta en Æven, la tarjeta muestra un punto junto al nombre; al pasar el puntero por encima dice **Sesión iniciada**.

Mientras Æven espera, la tarjeta dice **Esperando la autorización…** y **Termina de iniciar sesión en la página del proveedor que se abrió**. **Cancelar el inicio de sesión** detiene el intento.

Cuando usas Æven desde otra computadora, o tu navegador bloqueó la pestaña nueva, la tarjeta muestra los pasos: **Introduce este código en la página del proveedor:**, el código con **Copiar código**, y **Abrir la página de inicio de sesión**. Abre la página, escribe el código y la tarjeta termina sola. Si tu navegador bloquea la copia, el botón dice **No se pudo copiar**: escribe el código a mano.

Si el proveedor ya no acepta un inicio de sesión, la tarjeta vuelve a decir **Sin sesión iniciada**, con *Esta sesión ha caducado. Vuelve a iniciar sesión para usar la suscripción.* Elige **Iniciar sesión** otra vez.

Si las suscripciones no se pueden leer en absoluto, el grupo dice **La solicitud de la cuenta falló.** con **Reintentar**.

## Uso

Una tarjeta con la sesión iniciada muestra **Uso**: cuánto queda de cada límite, según lo informa el proveedor.

- Cada límite —**Límite de uso de 5 horas**, **Límite de uso semanal**, **Límite de uso mensual**, **Sesión actual**, **Límite de revisión de código** o un simple **Límite de uso**— muestra lo que queda (**restante**) y cuándo **Se restablece**.
- **Plan:** nombra el plan que ve el proveedor. **Créditos restantes** aparece cuando el plan tiene créditos —*Los créditos amplían el uso más allá de los límites de tu plan.*— y muestra la cantidad, o **Ilimitado**.
- En Grok, **Uso por producto** reparte el uso entre **Grok Build**, **Chat** e **Imagine**.
- **Última lectura:** dice cuándo se obtuvieron las cifras; el botón de actualizar (**Actualizar el uso**) las vuelve a leer.

En lugar de cifras, la tarjeta puede decir:

| Lo que ves | Qué significa |
| --- | --- |
| **Este plan no puede usar los modelos de suscripción de este proveedor.** | El plan de la cuenta con la que iniciaste sesión no incluye estos modelos |
| **Los límites de uso no están disponibles en este plan.** *Este proveedor solo informa cuota para una suscripción de pago.* | La cuenta no tiene un plan de pago, así que el proveedor no da cifras |
| **Gestiona el uso de esta cuenta con tu proveedor.** | El proveedor muestra el uso de esta cuenta solo en su propio sitio |
| **El uso no está disponible en este momento.** | No se pudieron leer las cifras; prueba el botón de actualizar más tarde |

En Claude, **Créditos de uso** muestra si los créditos están **Activados** o **Desactivados** y cuánto llevas gastado este mes: **… gastados este mes**, o **… de … gastados este mes** si fijaste un límite mensual, con **Quedan …** cuando hay saldo. **Gestionar créditos de uso** abre tus ajustes de uso en claude.ai.

**Abrir el proveedor**, cuando la tarjeta lo ofrece, te lleva a la página del propio proveedor para esa cuenta.

## Elegir sus modelos

En **Modelos**, cada modelo que ofrece la suscripción tiene una casilla. Uno desmarcado queda fuera de la lista de modelos; **Seleccionar todo** y **Anular la selección** los cambian a la vez. Unos iconos marcan los modelos que **Entiende imágenes** y **Genera imágenes**; estos últimos aparecen también en la lista **Modelo de imagen**. Un cambio se aplica al momento. Una suscripción que aún no ofrece nada dice **Esta suscripción aún no muestra ningún modelo.**

Después, los modelos se eligen como cualquier otro, en el cuadro de mensaje. [Elegir un modelo](./models.md)

## Cerrar sesión

Abre la tarjeta y elige **Cerrar sesión**. Una ventana pregunta **¿Cerrar sesión en …?** con el nombre de la tarjeta —*Sus modelos saldrán del selector de modelos hasta que vuelvas a iniciar sesión.*— y **Cerrar sesión** lo confirma. Una conversación que usaba uno de ellos te pide que [elijas otro modelo](./models.md#cuando-un-modelo-no-esta-disponible).

## Claude a través de Claude Code {#claude-a-traves-de-claude-code}

La tarjeta **Claude** no llama a Claude directamente. Una conversación con uno de sus modelos ejecuta Claude Code, el agente de programación de Anthropic, en tu computadora, con la sesión de tu cuenta de Claude, así que lo que usas cuenta contra tu plan de Claude. Solo está en la aplicación de escritorio.

:::note
La suscripción de Claude solo funciona en local, en la aplicación de escritorio de tu propia computadora. Æven Cloud no puede ejecutarla. [En Æven Web](#on-aeven-web)
:::

### Iniciar sesión en Claude

Abre la tarjeta **Claude** —*Suscripción Claude Pro o Max, a través de Claude Code*— y elige **Iniciar sesión**: *Inicia sesión con tu cuenta de Claude para chatear con los modelos de Claude Code. La página de inicio de sesión se abre en tu navegador.* Termina en la página de Claude (*Termina de iniciar sesión en la página de Claude que se abrió en tu navegador.*); **Cancelar el inicio de sesión** detiene el intento. Con la sesión iniciada, la tarjeta dice **Sesión iniciada como …** con tu correo de Claude.

Claude Code viene con Æven, así que no hay nada que instalar. La sesión es la misma que usa Claude Code en una terminal de esta computadora: iniciar o cerrar sesión en un lado lo hace en los dos.

Los límites de uso que informa Claude —como **Sesión actual** y **Límite de uso semanal**— aparecen en **Uso**, con tu plan en **Plan:** y, cuando los tienes, los [créditos de uso](#uso). En **Modelos**, los modelos que ofrece Claude Code, como Opus, Sonnet y Haiku, tienen cada uno su casilla, como en cualquier otra suscripción.

### Una conversación con Claude Code

Elige un modelo de Claude en el cuadro de mensaje, en **Claude Code**. A partir de ahí, Claude Code hace el trabajo en la carpeta de esa conversación:

- Sus respuestas llegan como siempre, con su razonamiento incluido, y cada herramienta que usa —leer o editar un archivo, ejecutar un comando, buscar— aparece como un paso con su resultado. [Sigue lo que hace Æven](./follow-the-work.md)
- Cuando Claude Code quiere hacer algo que sus propios ajustes todavía no permiten, Æven te lo pregunta en el aviso de aprobación de siempre, junto al paso en cuestión. Permitirlo deja que se ejecute ese único paso; rechazarlo le dice a Claude Code que no. [Lo que Æven pregunta antes de actuar](./approvals.md)
- La conversación sigue donde la dejaste, incluso después de reiniciar Æven.
- Los ajustes, los archivos `CLAUDE.md` y las habilidades del propio Claude Code se aplican, como en una terminal.
- Las [habilidades](./skills.md) de Æven también le llegan, igual que algunas de las herramientas de Æven: el [navegador junto a la conversación](./browser.md), las tareas pendientes, los objetivos, las preguntas y tus [aplicaciones conectadas](../connections/connected-apps.md).
- **Esfuerzo**, en el menú del modelo, ofrece los niveles que tiene Claude Code, y **Predeterminado**. Un nivel nuevo se aplica desde el siguiente mensaje.
- En una conversación con **Acceso completo** actúa sin preguntar; en una que puede cambiar su espacio de trabajo, edita allí los archivos sin preguntar. Cada aprobación que sí pide se puede permitir para el resto de la sesión.
- Puedes cambiar a Claude una conversación que empezó con otro modelo, por ejemplo cuando se agota el límite de ese modelo. Claude Code recibe la conversación hasta ese momento y continúa.

Funciona como Claude Code, no como el asistente propio de Æven: la memoria y la personalización de Æven no le llegan, y Claude Code gestiona por sí mismo el contexto de la conversación y su extensión. Cuando Claude Code pasa parte del trabajo a un ayudante suyo, ves un solo paso con el informe final del ayudante, no sus pasos por separado. Si Claude Code no tiene la sesión iniciada, la respuesta se detiene con un error que lo dice; inicia sesión en la tarjeta **Claude**.

## GitHub Copilot {#github-copilot}

Abre la tarjeta **GitHub Copilot** y elige **Iniciar sesión**. La tarjeta muestra un código: elige **Copiar código**, luego **Abrir la página de inicio de sesión**, y escribe el código en GitHub. La tarjeta termina sola.

Todos los planes de Copilot incluyen GPT-4.1; Copilot Free solo ofrece ese modelo, y los planes de pago añaden más en **Modelos**. **Uso** muestra la asignación del mes de solicitudes premium, o de chat en Copilot Free.

Copilot solo funciona en la aplicación de escritorio, como Claude.

## En Æven Web {#on-aeven-web}

Æven Web también muestra las tarjetas **Claude** y **GitHub Copilot**, pero no puede iniciar sesión en ellas: se ejecutan en tu propia computadora.

- Mientras uno de tus escritorios está encendido y tiene la sesión iniciada en la suscripción, su tarjeta dice **En** y el nombre de esa computadora. Sus modelos están en la lista de modelos, y una conversación con uno de ellos se ejecuta en esa computadora mientras está encendida. El inicio de sesión, el uso y los modelos se gestionan allí, en la aplicación de escritorio. [Tu escritorio desde Æven Web](./desktop-from-web.md)
- Si no, la tarjeta abre **Disponible en Aeven para escritorio**, que explica que la suscripción se usa desde la aplicación de escritorio.

## Relacionado

- [Elegir un modelo](./models.md)
- [Añadir un proveedor de modelos](./model-providers.md)
- [Planes y créditos](../account/plans-and-credits.md)
