Alumna: Lindys Arely Martinez Herrera.         SMSS1170822.

<img width="416" height="320" alt="image" src="https://github.com/user-attachments/assets/ff3fc871-8577-46e6-9419-2b484dbf9b4a" />

¿Utilizó listeners para sus eventos o los describió como propiedades de los elementos? Justifique su elección 
Utilicé listeners mediante addEventListener para manejar todos los eventos de la página por ejemplo: contextmenu, wheel, input, keyup, copy, paste, dragstart/drop y resize. Elegí listeners ya que me permiten mantener el HTML limpio y separar la estructura (HTML) del comportamiento (JavaScript), lo que hace el proyecto más ordenado y fácil de mantener. Además, con listeners pude agregar varios eventos a un mismo elemento y controlar mejor los eventos por ejemplo, usar preventDefault() para evitar que se abra el menú del navegador en el evento contextmenu. Por eso es más recomendable que usar propiedades como onclick, onchange, etc. 

 Seleccione uno de sus eventos y explique porque ese tipo de evento era la mejor elección para esa situación y que otro podría haber utilizado
Evento: Menú ocult aplicado a la tarjeta #ctxCard. Este evento fue la mejor elección porque está diseñado específicamente para detectar el clic derecho del mouse. Gracias a esto se puede mostrar un mensaje personalizado y, con e.preventDefault(), evitar que aparezca el menú del navegador, logrando exactamente el comportamiento deseado.
