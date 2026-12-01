---
title: Cifrado de extremo a extremo
description: Protege tus conversaciones y tu memoria sincronizadas con una llave de acceso, para que solo tus dispositivos puedan leerlas.
---

# Cifrado de extremo a extremo

Æven mantiene tus conversaciones, memoria, ajustes y personalización iguales en todos tus dispositivos pasando una copia por sus servidores. Esa copia siempre va cifrada. El **cifrado de extremo a extremo** decide quién tiene la clave que la abre.

## Las dos opciones

| | Estándar (así empieza toda cuenta) | Protegida con una llave de acceso |
| --- | --- | --- |
| Quién tiene la clave | Æven | Solo tus dispositivos |
| ¿Puede Æven abrir tu copia sincronizada? | Técnicamente sí. No la leemos, y el acceso está limitado y registrado | **No** |
| Preparar un dispositivo nuevo | Iniciar sesión | Iniciar sesión y desbloquear con tu llave de acceso |
| Si pierdes todos tus dispositivos y todas tus llaves de acceso | Vuelves a iniciar sesión | Necesitas tu **clave de recuperación**. Sin ella los datos sincronizados se pierden para siempre, y Æven no puede recuperarlos |

Una **llave de acceso** es lo que tu dispositivo o tu gestor de contraseñas usa en lugar de una contraseña: confirmas con Touch ID, Face ID, Windows Hello, tu teléfono o una llave de seguridad.

## Actívalo

1. Abre **Ajustes → Cuenta** y busca **Seguridad de la cuenta**. Las filas de la llave de acceso están ahí mientras este dispositivo se sincroniza. [Sincronización](sync.md)
2. Activa **Proteger con una llave de acceso**, lee lo que dice sobre perder el acceso y confirma.
3. Se abre tu navegador. Crea allí la llave de acceso y vuelve a Æven.
4. Guarda la **clave de recuperación** que ofrece Æven y escríbela de nuevo para demostrar que la tienes. Æven no puede volver a mostrarla.

Guarda la clave de recuperación en un sitio distinto al de la llave de acceso, por ejemplo en papel. Æven también puede ofrecerte la protección por sí solo al iniciar sesión, con **Usar una llave de acceso**.

Después tus dispositivos vuelven a enviar sus datos con la clave nueva. Lo que existía solo en la copia sincronizada anterior, y en ninguno de tus dispositivos, no vuelve.

Si ves que tu navegador o tu proveedor de llaves de acceso no puede hacerlo, tu cuenta queda como estaba. Prueba con otro navegador o gestor de contraseñas.

La misma llave de acceso también inicia sesión: elige **Iniciar sesión con llave de acceso** en la pantalla de inicio de sesión. [Tu cuenta](your-account.md#iniciar-sesión)

## En un dispositivo nuevo

Inicia sesión, elige **Desbloquear con llave de acceso** y confirma. Tus conversaciones, memoria y ajustes se copian entonces en ese dispositivo. Si no tienes a mano una llave de acceso, elige **¿No puedes usar tu llave de acceso?** y **Usar una clave de recuperación**.

Sin ninguna de las dos, **Empezar de nuevo en este dispositivo** sube las conversaciones y la memoria de este dispositivo con una clave nueva. Lo que solo está en tus datos sincronizados, y no en este dispositivo, se pierde, y tus otros dispositivos preguntan antes de volver a sincronizarse.

## Cuida tu acceso

Con la protección activada, **Seguridad de la cuenta** enumera cada llave de acceso con la fecha en que se añadió.

- **Añadir una llave de acceso** en un segundo lugar, por ejemplo tu teléfono, evita que perder un dispositivo te deje fuera. Si Æven dice que el gestor de contraseñas ya tiene tu llave de acceso de Æven, guarda la nueva en otro.
- **Quitar** saca una llave de acceso de la lista; tus otras llaves de acceso siguen funcionando. Quitar tu única llave de acceso desactiva la protección.
- Una llave de acceso marcada **Solo desbloquea. Aún no inicia sesión.** ofrece **Usar para iniciar sesión**.
- **Cambiar clave de recuperación** si alguien más ha podido verla. La anterior deja de funcionar.
- Desactivar la protección devuelve la clave a Æven, y tus dispositivos vuelven a enviar sus datos.

Si la protección con llave de acceso se desactiva en otro lugar, este dispositivo muestra **Se desactivó la protección con llave de acceso** y te espera: **Seguir sincronizando** continúa con Æven guardando la clave.

## Lo que no cubre

- **Los archivos de tu propio equipo** no los cifra Æven. Activa el cifrado de disco de tu equipo.
- **Æven Web.** Responderte en un navegador implica que nuestros servidores lean tu conversación. Cuando desbloqueas una cuenta protegida en [chat.aeven.io](https://chat.aeven.io), el servidor tiene allí tu clave. Para que tus conversaciones nunca residan en nuestros servidores, usa solo la aplicación de escritorio.
- **El modelo.** Lo que una tarea necesita se envía al modelo que la responde.
- **Tus cuentas conectadas y claves de API** no forman parte de la copia sincronizada; se quedan en el dispositivo donde las introdujiste.

La [Política de privacidad](../legal/privacy.md) explica qué sale de tu equipo.

## Relacionado

- [Sincronización](sync.md)
- [Tus datos](./your-data.md)
- [Lo que Æven recuerda](../using/memory.md)
