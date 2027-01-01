# Mundo Familiar

Tablero de estrellas para familias de 1 a 8 personas, con lugar para invitados. El tablero está en `index.html`: funciona sin internet, sin cuentas y sin instalar nada.

## Abrirlo

Doble clic en `index.html`.

La primera vez guía para armar el tablero: quiénes viven en casa, tareas sugeridas por edad, premios, PIN de adultos y otros aparatos.

- La edad solo sirve para sugerir tareas y no se guarda. Las ideas están en `IDEAS` y `REGALOS`, en `index.html`.
- El precio de cada premio sale de las tareas elegidas: cuántos días de ayudar cuesta (`L.precio`).
- Hasta elegir el PIN no hay tablero, solo un borrador en ese aparato: se puede cerrar y seguir después.
- **Ya tenemos un tablero** entra con el enlace, la imagen de la llave o una copia.
- Después, **Primeros pasos** acompaña en la casa hasta completar lo básico.

## Instalarlo en un celular o una tablet

Hace falta que la carpeta esté en una dirección web con https. Al abrirla en Chrome aparece un cartel para instalarla. **Ahora no** lo esconde una semana. Después funciona sin internet y los datos quedan en la tablet. `manifest.webmanifest`, `sw.js` y los íconos son para esto.

Se actualiza sola: al abrirla con internet trae la última versión. Si quedó abierta, revisa cada 10 minutos y al volver a la pantalla, y se recarga cuando nadie la está usando. Las tareas, estrellas y el PIN no se tocan.

## Compartirlo entre varios aparatos

Es opcional. En **Adultos > Varios aparatos** se comparte el tablero y se conectan los demás con un código QR o un enlace. Cada aparato sigue funcionando sin internet y junta los cambios al volver la conexión.

- **Guardar la llave** baja una imagen con el código y el enlace. Es la forma de recuperar el tablero si se pierden todos los aparatos; quien la tenga puede entrar.
- El tablero se guarda en Firestore (Firebase), cifrado en el aparato antes de salir. La clave va en el enlace de la familia y no se envía al servidor: quien tenga el enlace puede ver y cambiar el tablero.
- El proyecto de Firebase es la constante `PROYECTO` de `index.html`. Vacía, la opción no aparece y no se usa internet. Las reglas de acceso están en `reglas-firestore.txt`.
- Si se agregan datos nuevos al tablero, hay que subir `FORMATO`: así un aparato con la app vieja espera a actualizarse en lugar de borrar lo que no conoce. El formato 3 se marca recién cuando hay un invitado o un color nuevo (`L.formato`), el 4 cuando se restan estrellas o se cambian las penalizaciones, el 5 cuando hay otra casa, el 6 cuando una casa muestra todo o se canjea un premio de otra, y el 7 cuando la familia no usa estrellas negativas.
- **Varios aparatos** muestra la lista de aparatos conectados, cuándo se usó cada uno y si tiene la app al día. Para eso hay que subir `VERSION` en cada publicación.

## Cómo funciona

- Cada perfil abre en **la casa**, una maqueta en 3D. Se toca una tarea, el muñeco camina hasta el lugar, la hace y la casa queda ordenada. El lugar sale del dibujo de la tarea (`LUGAR` en `index.html`); las que no tienen uno van al pizarrón. Afuera crece una flor por cada tarea confirmada de la semana, hasta 42.
- **Todo está dentro de la casa.** Ocupa la pantalla entera y cada opción se abre desde un objeto: el puesto (premios), el cofre (premios canjeados), el buzón (crear una tarea), el almanaque (historial: qué se hizo y qué no cada día, y marcar en una fecha anterior), el retrato (la familia) y la casita con candado (adultos). La cámara se acerca y la hoja se abre al costado, o abajo en el celular.
- **Al tocar a una persona** se abre su rueda: tareas de hoy, crear tarea, premios, cofre, historial y restar estrellas. En la casa las tareas son puntitos y al tocarlos se ven los nombres. La estrella de arriba muestra la propia o la de toda la familia.
- La casa está en un **mapa** con río, puente, plaza, huerta y molino. Se recorre arrastrando, y se acerca con dos dedos, la rueda del mouse o **+** y **−**. **Mapa** lo muestra entero y **Mi casa** vuelve. En el mapa chico se toca un punto para ir hasta ahí.
- **Sumar otra casa**, en el mapa o en **Adultos > Casas**, le da casa propia a los invitados que se elijan, por ejemplo los abuelos. Se mudan con sus estrellas, que son las mismas en todas las casas. Cada casa tiene su gente, sus tareas, sus premios y su PIN. Entran hasta dos casas además de la principal.
- **Enviar invitación** abre el menú de compartir del aparato con el enlace de esa casa. Quien lo abre entra solo, elige el PIN de su casa y ve el botón para instalar la app.
- **Conectar su aparato** muestra el código y el enlace de esa casa: el aparato que lo abre entra directo ahí. Una tarea con gente de más de una casa es en conjunto: la ven todas y la confirma un adulto de cualquiera. Lo que cada casa ve de las otras es una forma de mostrar, no un candado: el tablero es uno solo y su clave va en los dos enlaces.
- **La plaza**, en el mapa, reúne las tareas en conjunto: cada persona marca lo suyo y crece una estrella en el borde por cada vez que se hizo una en la semana. Ahí se crean tareas para gente de varias casas.
- Cada casa elige en **Adultos** qué ven las otras: solo lo compartido, o todo sin poder cambiarlo. En **Premios** se puede canjear también lo que ofrece otra casa, con las mismas estrellas.
- **Crear tarea** es para cualquiera: para sí, para otra persona o para varias. Las de un chico valen 1 estrella y son hasta 3 por persona; un adulto elige estrellas y veces por semana, y se le pide el PIN.
- **Invitado**, al lado de los muñecos, suma a quien venga a casa: abuelos, amigos. Tiene su muñeco con sombrero, sus tareas y sus estrellas, y un adulto lo confirma con el PIN. En su rueda, **Se va** lo saca de la pantalla sin borrar nada; la próxima vez se toca su muñeco y vuelve. Pueden estar hasta 12 a la vez. No entran en las comparaciones de la familia. Se cambian o quitan en **Adultos**.
- Las estrellas negativas son optativas: se eligen al armar el tablero y se prenden o apagan en **Adultos**.
- **Restar estrellas** pide a quién, cuántas, por qué y cuándo, y el PIN de adulto. El saldo puede quedar en negativo y se acumula; los premios, en cambio, solo se canjean con estrellas que se tienen. En **Adultos > Historial** se edita o se borra.
- **La revisión del mes** se avisa en la casa cuando alguien debe estrellas del mes anterior. Se abre desde ese aviso, La familia o Adultos: a cada persona que debe se le elige una penalización y cuántas estrellas compensa. Queda entre sus tareas y las estrellas vuelven cuando un adulto la marca como cumplida. La lista se cambia en **Adultos > Penalizaciones**.
- **Ver las repisas**, en Adultos, cambia ese aparato a la vista sin 3D. Si un aparato no puede con el 3D, la muestra solo.
- La casa se dibuja con WebGL, sin bibliotecas. Solo trabaja mientras algo se mueve y baja la definición si el aparato va lento.
- En las repisas, las tareas están así: las de hoy, las que pueden hacerse cualquier día de la semana y las ya hechas. Se toca la que se hizo y un adulto confirma con el PIN. Recién ahí suma.
- Para anotar algo de otro día se elige **Ayer** u **Otro día** antes de tocar la tarea. No se pueden elegir días futuros, y vuelve solo a hoy tras 3 minutos sin tocar la pantalla.
- En **Adultos > Historial** están todas las tareas y canjes, por persona y por día. Un adulto puede borrar cualquier entrada y editar lo restado; si esas estrellas ya se usaron, primero hay que borrar el canje.
- El muñeco avanza hacia la estrella del día con cada tarea marcada. Esa estrella es solo la meta de hoy, no suma puntos.
- Una tarea semanal pasa a las de hoy cuando ya no quedan días de margen para llegar a la meta.
- La estrella de papel se llena según las estrellas disponibles: completa equivale al próximo premio. En La familia todos usan la misma medida, para poder compararlos.
- Al marcar una tarea se puede contar cómo salió. Es opcional.
- El chico puede pedirle tareas a los adultos, por hoy o para todos los días. Valen 1 estrella, hay hasta 3 por adulto a la vez y se cambian o quitan en **Adultos**.
- **La familia** muestra los tres perfiles, compara la semana (trabajos, días y estrellas ganadas) y lista lo que hizo cada uno. Solo cuenta tareas confirmadas.
- El calendario de **La familia** muestra el mes: cada día crece una flor con un pétalo por tarea, del color de quien la hizo. Si ayudan todos, el centro es dorado. Al tocar un día se ve qué hizo cada uno.
- Las tareas se renuevan cada día. Las que quedaron sin confirmar siguen en **Adultos**.
- En el mercado de abajo se elige un premio, se ve cuántas estrellas usa y cuántas quedan, y un adulto lo canjea con el PIN. El premio queda en **Premios canjeados**, en el perfil de quien lo canjeó. Ahí espera en **Por disfrutar** hasta que se toca **Ya lo disfrutamos**; se puede deshacer.
- Nombres, colores, tareas y premios se cambian en **Adultos**. También se suma o se quita gente de la casa.
- Hay 91 dibujos por tema para las tareas, los premios y los pedidos. En **Adultos** se cambian tocando el dibujo.
- Cada tarea se hace todos los días o de 1 a 6 veces por semana, una por día. La semana va de lunes a domingo y se cuenta por persona. Al llegar a la meta queda completa hasta el lunes.
- Una tarea puede ser de una, dos o todas las personas. Cada una la marca y gana sus propias estrellas.

## Datos

Se guardan solo en el navegador del aparato donde se abre. Si se borran los datos del navegador o se mueve `index.html`, el tablero puede empezar de cero: conviene usar **Adultos > Descargar copia** de vez en cuando. La copia contiene nombres y actividad de la familia.

## Si se olvida el PIN

Abrir la página agregando `#nuevo-pin` al final de la dirección. Los datos se conservan. El PIN es una traba para chicos, no una protección de seguridad.

## Pruebas

    node --test pruebas/logica.test.mjs
