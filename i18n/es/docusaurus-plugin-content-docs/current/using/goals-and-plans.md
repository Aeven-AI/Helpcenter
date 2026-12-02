---
title: Metas y modo plan
description: Da a Æven un objetivo en el que siga trabajando por su cuenta, o pide un plan para aprobarlo antes de que se haga nada.
---

# Metas y modo plan

Dos formas de dar forma a un trabajo largo. Una **meta** mantiene a Æven en marcha por su cuenta hasta cumplir un objetivo. El **modo plan** hace que se detenga y te muestre un plan antes de cambiar nada.

## Metas

Una petición normal recibe una respuesta. Una meta es un objetivo hacia el que Æven sigue trabajando durante varias rondas sin que se lo vuelvas a pedir: «que pasen todas las pruebas», «completa los precios que faltan en las doce hojas». Tras cada ronda comprueba el objetivo y empieza otra, hasta que considera cumplida la meta o no puede avanzar más.

### Fijar una meta

Elige **+ → Meta**, o escribe `/goal`, escribe detrás el objetivo (**describe el objetivo para una tarea de larga duración**) y envía. Puedes adjuntar imágenes para mostrar lo que quieres decir. Æven empieza enseguida.

Cada ronda es una respuesta completa, así que una meta consume de tu plan lo mismo que las respuestas que necesite. [Planes y créditos](../account/plans-and-credits.md)

### La barra de la meta

Mientras hay una meta, una barra sobre el cuadro de mensaje muestra el objetivo:

| Botón | Qué hace |
| --- | --- |
| **Pausar la meta** | Detiene la ronda en curso y no empieza más |
| **Reanudar la meta** | Continúa una meta en pausa |
| **Editar la meta** | Cambia el objetivo en el sitio: **Intro** o **Guardar la meta** lo conserva, **Esc** o **Cancelar la edición** no |
| **Borrar la meta** | Quita la meta; la conversación queda como está |

Elegir **Detener generación** durante una ronda también pausa la meta.

La barra desaparece cuando la meta se cumple o se borra. Si Æven se detiene porque no puede avanzar, o porque necesita algo de ti, la meta se queda: señala la barra para ver por qué y luego edita el objetivo, bórralo o escribe `/goal resume` para intentarlo de nuevo.

### Lo mismo, escrito

Con una meta fijada, la pista del cuadro dice **meta activa — edit / pause / resume / clear**.

| Escribe | Resultado |
| --- | --- |
| `/goal` | Muestra la meta actual y cuánto ha avanzado |
| `/goal` y un objetivo | Fija una meta nueva. Una meta sin terminar hay que borrarla antes |
| `/goal edit` y un objetivo | Cambia el objetivo |
| `/goal pause`, `/goal resume`, `/goal clear` | Como los botones |

Después de que Æven se reinicie, o en una copia de la conversación hecha con **Bifurcar sesión** o una ramificación, la meta se conserva pero no sigue sola: escribe `/goal resume`.

## Modo plan {#plan-mode}

En modo plan, Æven estudia primero la tarea (lee los archivos, comprueba cómo funcionan las cosas, te pregunta lo que solo tú puedes decidir) y vuelve con un plan escrito. No se lleva nada a cabo hasta que lo apruebes.

### Activarlo

Elige **+ → Plan**, o escribe `/plan`, y describe la tarea detrás (**describe tu tarea para generar el plan**). Mientras el modo plan está activado, aparece una etiqueta **Plan** en el cuadro de mensaje; al señalarla dice **Modo plan activado — haz clic para desactivarlo (/plan off)**. Para salir sin plan, haz clic en ella o escribe `/plan off`. Si no funciona, aparece **No se pudo salir del modo plan** junto a la etiqueta; señálalo para ver el motivo y vuelve a intentarlo.

### Revisar el plan {#review-the-plan}

Cuando el plan está listo, una tarjeta **Revisión del plan** ocupa el lugar del cuadro de mensaje, con el plan completo:

| Botón | Qué pasa |
| --- | --- |
| **Aprobar** | El modo plan termina y Æven lleva a cabo el plan |
| **Rechazar** | El modo plan sigue activado; Æven revisa el plan y lo presenta de nuevo |
| **Comentarlo en el chat** | La tarjeta se cierra y el modo plan sigue activado. Escribe qué quieres cambiar; Æven espera tu mensaje |

El plan se queda en la conversación con su propio título, para que puedas volver a él mientras avanza el trabajo.

El modo plan no cambia tu [modo de permisos](./approvals.md#permission-modes): una vez aprobado el plan, las acciones que necesitan tu aprobación siguen preguntando.

## Relacionado

- [Comandos y menciones](./commands.md)
- [Sigue lo que hace Æven](./follow-the-work.md)
- [Responder a las preguntas de Æven](./questions.md)
