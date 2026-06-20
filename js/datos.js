const preguntasIniciales = [
    new Pregunta( //1
        "¿Cuál es el lenguaje de programación principal para el desarrollo web front-end?", 
        [
        "Python", //Первый вариант
        "Java", //Второй вариант
        "JavaScript", //Третий вариант
        "C++" //Четвертый вариант
    ],
        2, //правильный ответ
        15, //сколько балов начислено за правильный ответ
        "JavaScript es el lenguaje estándar que ejecutan los navegadores para crear interactividad en el cliente." //обяснение почему ответ правильный
    ),
    new Pregunta( //2
        "¿Qué significa la sigla CSS en el desarrollo web?",
        [
        "Cascading Style Sheets", 
        "Creative Style System", 
        "Computer Style Sheets", 
        "Complex Style Syntax"
    ],
        0, 
        10,
        "CSS significa Hojas de Estilo en Cascada y se utiliza para diseñar y dar formato a los documentos HTML."
    ),
    new Pregunta( //3
        "¿Qué comando de Git se usa para clonar un repositorio existente?",
        [
        "git download", 
        "git clone", 
        "git copy", 
        "git fork"
    ],
        1, 
        20,
        "El comando 'git clone' descarga una copia exacta de un repositorio remoto a tu máquina local."
    ),
    new Pregunta( //4
        "¿Qué etiqueta HTML se utiliza para insertar una imagen en una página web?",
        [
        "<picture>", 
        "<img>", 
        "<src>", 
        "<image>"
    ],
        1, 
        10,
        "La etiqueta <img> es la encargada de enlazar y mostrar recursos de imagen directamente en el documento HTML."
    ),
    new Pregunta( //5
        "¿Qué significa el estado HTTP 404?",
        [
        "OK", 
        "Internal Server Error", 
        "Unauthorized", 
        "Not Found"
    ],
        3, 
        15,
        "El código de estado 404 indica que el servidor no pudo encontrar el recurso solicitado por el navegador."
    ),
    new Pregunta( //6
        "En JavaScript, ¿cuál es la diferencia principal entre 'let' y 'const'?",
        [
        "'let' es global y 'const' es local", 
        "'const' no permite reasignar su valor",
        "'let' solo sirve para números", 
        "No hay ninguna diferencia"
    ],
        1, 
        20,
        "Las variables declaradas con 'const' mantienen un valor constante y el motor de JavaScript impide que sean reasignadas."
    ),
    new Pregunta( //7
        "¿Qué propiedad de CSS se utiliza para cambiar el color de fondo de un elemento?",
        [
        "color", 
        "background-color", 
        "bg-color", 
        "background-style"
    ],
        1, 
        10,
        "La propiedad 'background-color' define el color de fondo de cualquier caja o contenedor en el diseño web."
    ),
    new Pregunta( //8
        "¿Cuál es el objetivo principal de utilizar un bucle (como 'for' o 'while') en programación?",
        [
        "Declarar nuevas variables globales", 
        "Repetir un bloque de código varias veces", 
        "Conectar la página con internet", 
        "Cambiar el estilo visual del texto"
    ],
        1, 
        15,
        "Los bucles permiten automatizar tareas repetitivas ejecutando el mismo bloque de código mientras se cumpla una condición."
    ),
    new Pregunta( //9
        "¿Qué significa la sigla API en desarrollo de software?",
        [
        "Application Production Internet", 
        "Automated Program Integration", 
        "Application Programming Interface", 
        "Advanced Protocol Interface"
    ],
        2, 
        20,
        "Una API es como un puente o un 'menú' que permite que dos programas diferentes hablen entre sí y compartan información de forma sencilla."
    ),
    new Pregunta( //10
        "En CSS Flexbox, ¿qué propiedad alinea los elementos a lo largo del eje principal (eje que puede ser horizontal o vertical)?",
    [
        "align-items", 
        "justify-content", 
        "flex-direction", 
        "align-content"
    ],
        1, 
        15,
        "La propiedad 'justify-content' siempre alinea los elementos a lo largo del eje principal, incluso si este cambia a vertical con flex-direction: column."
    ),
    new Pregunta( //11
        "¿Qué símbolo se utiliza en JavaScript para realizar una asignación estricta de tipo y valor?",
        [
        "=", 
        "==", 
        "===", 
        "!="
    ],
        2, 
        15,
        "El operador '===' compara tanto el valor como el tipo de dato de los elementos, evitando la conversión automática."
    ),
    new Pregunta( //12
        "¿Cuál de los siguientes es un tipo de dato primitivo en JavaScript para representar texto?",
        [
        "number", 
        "boolean", 
        "string", 
        "array"
    ],
        2, 
        10,
        "El tipo de dato 'string' se utiliza en JavaScript para almacenar y manipular cadenas de texto o caracteres."
    ),
    new Pregunta( //13
        "¿Qué propiedad de CSS controla el espacio INTERNO entre el contenido y el borde de un elemento?",
        [
        "margin", 
        "border-spacing", 
        "outline", 
        "padding"
    ],
        3, 
        10,
        "El 'padding' define el espacio interior de una caja, mientras que 'margin' controla el espacio exterior hacia otros elementos."
    ),
    new Pregunta( //14
        "En CSS, ¿qué símbolo se utiliza para seleccionar un elemento por su atributo 'id'?",
        [
        ". (punto)", 
        "# (almohadilla)", 
        "* (asterisco)", 
        "$ (dólar)"
    ],
        1, 
        10,
        "El símbolo '#' se utiliza como selector de ID en CSS, mientras que el punto '.' se reserva para las clases."
    ),
    new Pregunta( //15
        "¿Qué formato de imagen es ideal para logotipos y gráficos porque no pierde calidad ni se pixela al cambiar su tamaño?",
        [
        "JPEG", 
        "PNG", 
        "GIF", 
        "SVG"
    ],
        3, 
        15,
        "SVG es un formato basado en fórmulas matemáticas, lo que permite estirar o encoger la imagen hasta el infinito sin que pierda nitidez."
    ),
    new Pregunta( //16
        "¿Qué significa la sigla DOM en el contexto del desarrollo JavaScript?",
        [
        "Data Object Model", 
        "Document Object Model", 
        "Digital Object Management", 
        "Dynamic Output Method"
    ],
        1, 
        20,
        "El DOM es la estructura en árbol que representa el documento HTML y permite a JavaScript modificar elementos dinámicamente."
    ),
    new Pregunta( //17
        "En Git, ¿qué comando se utiliza para enviar los cambios guardados desde tu ordenador hacia el servidor remoto en internet?",
        [
        "git pull", 
        "git commit", 
        "git push", 
        "git add"
    ],
        2, 
        15,
        "El comando 'git push' sube y sube de forma directa los cambios de tu proyecto local hacia el repositorio en la nube."
    ),
    new Pregunta( //18
        "¿Qué método de array en JavaScript filtra los elementos, devolviendo un nuevo array que contiene solo los datos que cumplen una condición?",
        [
        "map()", 
        "filter()", 
        "forEach()", 
        "reduce()"
    ],
        1, 
        20,
        "A diferencia de map() que transforma todos los elementos, filter() evalúa cada dato y solo mete en el nuevo array los que pasan la prueba."
    ),
    new Pregunta( //19
        "¿Cuál es la función principal del elemento HTML '<head>'?",
        [
        "Mostrar el texto principal y los párrafos de la página",
        "Contener metadatos, enlaces a estilos CSS y scripts", 
        "Dibujar las imágenes y los videos en la pantalla", 
        "Definir los enlaces del menú de navegación"
    ],
        1, 
        10,
        "La etiqueta <head> funciona como la sección invisible que guarda la configuración de la página, como el charset o los enlaces a CSS."
    ),
    new Pregunta( //20
        "¿Qué ventaja principal ofrece usar un framework como Tailwind CSS v4?",
        [
        "Escribir clases utilitarias directamente en el HTML sin hojas de estilo separadas", 
        "Aprender JavaScript más rápido", 
        "Hacer que las bases de datos sean seguras", 
        "Reemplazar por completo el código HTML"
    ],
        0, 
        15,
        "Tailwind CSS proporciona un sistema de clases de utilidad que agiliza el diseño responsive directamente desde la estructura HTML."
    )];
