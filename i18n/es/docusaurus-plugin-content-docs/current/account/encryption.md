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
2. Activa **Proteger con una llave de acceso** (mientras está desactivada dice **Que solo tus dispositivos lean tus datos.**). Marca **Entiendo que si pierdo a la vez todos mis dispositivos y la llave de acceso, mis datos sincronizados no se pueden recuperar, ni siquiera Æven puede.** y elige **Usar una llave de acceso**.
3. Se abre tu navegador y Æven dice **Termina en tu navegador. Esto se actualiza cuando acabes.** Crea allí la llave de acceso y vuelve a Æven. **Cancelar** detiene el paso.
4. Después aparece **Guarda una clave de recuperación**. Elige **Crear clave de recuperación** y **Tu clave de recuperación** te la muestra, un código de 28 caracteres (*Guárdala ahora. Æven no puede volver a mostrarla.*): **Copiar** o **Descargar** como archivo; luego elige **Continuar**, escríbela en **Confirma tu clave de recuperación** y elige **Listo**. **Omitir** te deja sin ella por ahora.

La fila dice entonces **Solo tus dispositivos leen tus datos.** Guarda la clave de recuperación en un sitio distinto al de la llave de acceso, por ejemplo en papel. Æven también puede ofrecerte la protección por sí solo al iniciar sesión: **Mantén tus datos en privado**, con **Usar una llave de acceso** o **Ahora no**.

Después tus dispositivos vuelven a enviar sus datos con la clave nueva. Lo que existía solo en la copia sincronizada anterior, y en ninguno de tus dispositivos, no vuelve.

La misma llave de acceso también inicia sesión: elige **Iniciar sesión con llave de acceso** en la pantalla de inicio de sesión. [Tu cuenta](your-account.md#iniciar-sesión)

### Cuando el paso de la llave de acceso no termina {#passkey-step-messages}

| Mensaje | Qué hacer |
| --- | --- |
| **El paso de la llave de acceso no terminó.** | Elige **Reintentar** |
| **Esta llave de acceso no puede desbloquear tus datos sincronizados.** | Elegiste otra llave de acceso. Æven indica cuál usar, por ejemplo *Usa tu llave de acceso de iCloud Keychain en tu Mac.* Elige **Reintentar** |
| **Este gestor de contraseñas ya tiene tu llave de acceso de Æven.** | Guarda la nueva en otro gestor de contraseñas, por ejemplo en tu teléfono |
| **Este navegador o proveedor de llaves de acceso no puede hacerlo, así que tus datos se siguen sincronizando como antes.** | No ha cambiado nada. Prueba con otro navegador o proveedor |
| **No coincide. Vuelve atrás y revisa la clave que guardaste.** | La clave de recuperación que escribiste no es la que se mostró. Elige **Atrás** y revísala |

## En un dispositivo nuevo

Al iniciar sesión, Æven te pide **Desbloquea tus datos sincronizados** y dice qué llave de acceso usar, por ejemplo *Usa tu llave de acceso de iCloud Keychain en tu Mac.*, o *Usa la llave de acceso con la que protegiste tus datos.* cuando no puede saberlo. Elige **Desbloquear con llave de acceso** y confirma. Tus conversaciones, memoria y ajustes se copian entonces en ese dispositivo.

**Ahora no** aparta la pregunta; **Seguridad de la cuenta** muestra entonces **Desbloquear este dispositivo** con el mismo botón **Desbloquear con llave de acceso**, y este dispositivo no se sincroniza hasta que lo desbloquees.

Si no tienes a mano una llave de acceso, mira bajo **¿No puedes usar tu llave de acceso?**:

- **Usar una clave de recuperación** (aparece si guardaste una): escríbela en **Usa tu clave de recuperación** y elige **Desbloquear**. **Esa clave de recuperación no desbloquea tus datos sincronizados.** significa que no es la correcta.
- **Empezar de nuevo en este dispositivo** pregunta primero **¿Empezar de nuevo en este dispositivo?**. **Empezar de nuevo** sube las conversaciones y la memoria de este dispositivo con una clave nueva. Lo que solo está en tus datos sincronizados, y no en este dispositivo, se pierde, y tus otros dispositivos preguntan antes de volver a sincronizarse.

## Cuida tu acceso

Con la protección activada, **Seguridad de la cuenta** tiene estas filas. Sus botones funcionan mientras este dispositivo está en línea.

| Fila | Qué hace |
| --- | --- |
| **Proteger con una llave de acceso** | Al desactivarla pregunta **¿Desactivar la protección con llave de acceso?**; **Desactivar** devuelve la clave a Æven, y tus dispositivos vuelven a enviar sus datos |
| **Llaves de acceso** | *Inicia sesión y desbloquea tus datos sincronizados con Touch ID o tu teléfono.* **Añadir una llave de acceso** en un segundo lugar, por ejemplo tu teléfono, evita que perder un dispositivo te deje fuera |
| Cada llave de acceso | Lleva el nombre del lugar donde está guardada, como *iCloud Keychain en tu Mac*, con la fecha en que se añadió (**Añadida el**…). **Quitar** pregunta **¿Quitar esta llave de acceso?**; tus otras llaves siguen funcionando. Quitar tu única llave pregunta **¿Quitar tu única llave de acceso?** y desactiva la protección |
| Una llave marcada **Solo desbloquea. Aún no inicia sesión.** | **Usar para iniciar sesión** hace que también inicie sesión |
| **Clave de recuperación** | **Por si pierdes tus llaves de acceso.** mientras no tienes una, **También desbloquea tus datos.** después. **Crear clave de recuperación** crea una; **Cambiar clave de recuperación** crea otra si alguien más ha podido verla, y la anterior deja de funcionar |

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
