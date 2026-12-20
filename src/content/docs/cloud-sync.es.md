---
lang: "es"
title: "Sincroniza entre tus dispositivos"
description: "Un interruptor para toda tu cuenta, con el plan Cloud: qué viaja, cómo se unen dos dispositivos, las copias en conflicto, la Papelera y cómo borrar."
section: settings
sectionLabel: "Configuración"
order: 2
updatedAt: 2026-11-17
---
Con **Sincroniza entre tus dispositivos** encuentras tus canvas, tu estudio y tus ajustes en cada dispositivo con el que entras. Es un solo interruptor para toda la cuenta, no uno por canvas, y está apagado hasta que lo enciendes tú.

## Encender la sincronización

1. Entra con una cuenta (una sesión de invitado no basta). Necesitas el plan Cloud.
2. Abre **Configuración → Datos y sincronización** y enciende **Sincroniza entre tus dispositivos**.

Vale enseguida para toda la cuenta: cada dispositivo con el que entras se sincroniza solo. Cuando lo enciendes, el servidor registra la fecha y la versión de la política de privacidad (en inglés) que tenías delante. Sin el plan Cloud el interruptor te dice que hace falta; si el plan termina, sigue encendido pero en pausa.

## En un dispositivo nuevo

1. Instala Fluera y entra con la misma cuenta.
2. La galería muestra enseguida la lista de tus canvas. Un canvas que todavía está solo en la nube lleva la marca de la nube: se descarga cuando lo abres, y para eso necesitas conexión.
3. El resto baja solo en segundo plano, cuando estás en Wi-Fi o en una red por cable y la batería no está baja.

## Qué viaja y qué se queda en el dispositivo

Con el interruptor encendido suben a la nube:

- los canvas enteros: trazos, secciones, fórmulas, tablas, gráficos, enlaces, los PDF con las marcas hechas en el lector, las fotos;
- las clases grabadas: el audio, en partes, con los trazos ligados al audio;
- el estudio de cada canvas: las tarjetas de repaso con el historial de tus respuestas, los conceptos, los exámenes con su tinta, el tutor socrático, el chat, el recuerdo, el mapa conceptual, los cursos;
- las carpetas de la galería, la carpeta de cada canvas, los canvas fijados, las etiquetas y la Papelera;
- el texto que Fluera ha reconocido en tu escritura a mano, con tus correcciones;
- tus elecciones en los ajustes: apariencia, idioma, papel, repaso, exámenes y recordatorios, colores, goma y similares.

Se quedan en el dispositivo el historial del canvas (Time Travel), el deshacer y los ajustes ligados a ese dispositivo (mano, palma, lápiz, ventana). El historial, los favoritos y las pestañas de Stilonda tienen su propio interruptor, **Stilonda en tus otros dispositivos**, y viajan cifrados de extremo a extremo.

## El mismo canvas en todas partes

Entre tus dispositivos, un canvas es uno solo: ábrelo en dos a la vez y escribes en los dos, y lo que escribes en uno aparece en el otro en directo. En el canvas solo ves que están conectados: **Conectando con …**, luego **Conectado a …**.

Sin conexión puedes escribir igual: es tu copia en el dispositivo.

## Las copias en conflicto

Si el mismo canvas cambió en dos dispositivos sin conexión, no se pierde nada y no nace ninguna copia: cuando vuelven a tener conexión, las dos versiones se unen elemento por elemento, en los dos. Si cambiaste el mismo texto en los dos, la otra versión queda al lado, en el canvas.

Un dispositivo con una Fluera más antigua no escribe encima de un canvas guardado con una Fluera más nueva: te pide actualizar (**Actualiza Fluera para guardar en la nube**) y su trabajo sube como copia al lado, **«Título» — de …, para unir**.

## Papelera y carpetas

- Las carpetas viajan con nombre, color, carpeta superior y fijado; cada canvas sigue en su carpeta en todos los dispositivos.
- Un canvas en la **Papelera** está en la Papelera en cada dispositivo. Los 30 días de la Papelera cuentan desde la hora en que entró, la misma en todas partes. Si vuelves a escribir en él desde otro dispositivo, sale de la Papelera.
- Si eliminas una carpeta, los canvas que contenía se quedan.

## Apagar no borra nada

Puedes apagar el interruptor desde cualquier dispositivo: se detiene en todos. También se apaga si retiras el consentimiento **Cloud sync** en **Configuración → Privacidad y telemetría**. Apagarlo **no borra nada**: lo que está en la nube se queda hasta que lo borres tú, y en los dispositivos se queda todo.

## Si el plan Cloud se cierra

Si el plan Cloud se cierra (vencimiento, reembolso, cambio de plan o revocación), la sincronización se pausa y durante **6 meses** todo se queda en la nube: puedes descargarlo en cualquiera de tus dispositivos, y la app te dice hasta cuándo. Pasados los 6 meses podemos quitar de la nube el audio de las clases, los PDF y las fotos que superan los 500 MB del plan Free, empezando por los más antiguos. La tinta de tus canvas se queda siempre, y no quitamos nada de un canvas compartido con otra cuenta ni de las tarjetas del catálogo privado. Si reactivas Cloud antes, el cierre se anula.

## Borrar de la nube

- **Eliminar definitivamente** en un canvas de la Papelera lo quita de la nube con todo lo que le pertenece: trazos, fotos, PDF, clases, tarjetas de repaso con las respuestas, conceptos, títulos, estudio, texto reconocido y la tinta de sus exámenes.
- Una respuesta de examen descartada y una foto quitada de un canvas salen de la nube en cuanto el dispositivo tiene conexión.
- **Eliminar todos mis datos de la nube** (**Configuración → Privacidad y telemetría**) quita todos los canvas, las clases, la tinta de los exámenes, los ajustes que viajan y las carpetas, y apaga el interruptor en todos tus dispositivos. Solo queda el registro del interruptor (cuándo lo encendiste y lo apagaste, con la versión de la política), que es la prueba de tu consentimiento.
- **Eliminar la cuenta** (**Configuración → Perfil y cuenta**) borra también eso.
- Si apagas la **Memoria cognitiva**, también se borran sus copias en la nube: tarjetas de repaso con las respuestas, conceptos, mapa conceptual y títulos de los grupos de apuntes.

Las copias en tus dispositivos se quedan hasta que las eliminas allí.

## Cómo se protegen los datos

- En el dispositivo, la base de datos local está cifrada en reposo con ChaCha20-Poly1305 (sqlite3mc); la clave está en el llavero del sistema.
- En la nube los datos están en Supabase, región UE `eu-north-1` (Estocolmo), cifrados en tránsito (TLS) y en reposo a nivel de infraestructura.
- La sincronización **no** está cifrada de extremo a extremo: Fluera, como responsable del tratamiento, puede acceder técnicamente a los datos para hacer funcionar, proteger y dar soporte al servicio. No los vendemos ni los usamos para publicidad. La excepción son el historial, los favoritos y las pestañas de Stilonda, cifrados de extremo a extremo.

## Siguiente

- [Privacidad y consentimiento](/es/docs/privacy-consent)
- [FAQ y troubleshooting](/es/docs/faq)
- [Arquitectura de seguridad](/es/security/architecture)
