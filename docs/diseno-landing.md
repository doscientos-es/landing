# Criterios de diseño de la landing

Aplicamos los patrones de la guía de Backoffice que ayudan a leer, navegar y
contactar en una web pública, sin trasladar la densidad visual de una aplicación
interna. Se mantienen los activos, Onest y los tokens del kit de marca.

- **Una acción principal por bloque:** en portada, el diagnóstico es el botón;
  reservar directamente sigue a mano como enlace. En Contacto, las alternativas
  no compiten con el formulario. La confirmación explica qué pasa y permite
  reservar, sin decir que ya se ha reservado ni asegurar que se envió un correo.
- **Color por función:** primario para la acción; acento en superficies ligeras;
  error acompañado de texto e icono. Para el texto de error usamos un tono más
  oscuro que el rojo del kit de marca, que no da contraste suficiente para
  texto pequeño.
- **Revelado progresivo y accesibilidad:** preguntas en desplegables nativos;
  recorrido por teclado con foco visible y salto al contenido. El menú móvil
  usa un diálogo nativo y se puede cerrar con Escape. Los pasos de contacto
  no dependen de animaciones.
- **Feedback al enviar:** etiquetas encima de cada campo, errores junto al
  campo o la acción, estado de espera con el mismo verbo y un solo envío
  simultáneo. Un fallo no borra el formulario; el reintento conserva la clave
  de deduplicación.
