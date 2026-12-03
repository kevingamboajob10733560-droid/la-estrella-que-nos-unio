
const calendario = document.getElementById("calendario");

const ventana = document.getElementById("ventana-dia");
const cerrarVentana = document.getElementById("cerrar-ventana");
const emojiVentana = document.getElementById("emoji-ventana");
const tituloVentana = document.getElementById("titulo-ventana");
const mensajeVentana = document.getElementById("mensaje-ventana");
const multimediaVentana = document.getElementById("multimedia-ventana");
const audioVentana = document.getElementById("audio-ventana");
const botonLeerHistoria = document.getElementById("leer-historia");
botonLeerHistoria.addEventListener("click", () => {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        botonLeerHistoria.textContent = "🔊 Escuchar historia";
        return;
    }

    const texto = mensajeVentana.textContent.trim();

    const narracion = new SpeechSynthesisUtterance(texto);

    narracion.lang = "es-ES";
    narracion.rate = 0.9;
    narracion.pitch = 1;

    narracion.onend = () => {
        botonLeerHistoria.textContent = "🔊 Escuchar historia";
    };

    narracion.onerror = () => {
        botonLeerHistoria.textContent = "🔊 Escuchar historia";
    };

    botonLeerHistoria.textContent = "⏹ Detener narración";

    window.speechSynthesis.speak(narracion);
});

const dias = [
    { numero: 1, emoji: "🎄" },
    { numero: 2, emoji: "⭐" },
    { numero: 3, emoji: "🍬" },
    { numero: 4, emoji: "🔔" },
    { numero: 5, emoji: "🧦" },
    { numero: 6, emoji: "🎁" },
    { numero: 7, emoji: "🎆" },
    { numero: 8, emoji: "🎶" },
    { numero: 9, emoji: "❄️" },
    { numero: 10, emoji: "☕" },
    { numero: 11, emoji: "🍪" },
    { numero: 12, emoji: "🌟" },
    { numero: 13, emoji: "❤️" },
    { numero: 14, emoji: "🏠" },
    { numero: 15, emoji: "🧸" },
    { numero: 16, emoji: "🧤" },
    { numero: 17, emoji: "🕯️" },
    { numero: 18, emoji: "🎅" },
    { numero: 19, emoji: "🛷" },
    { numero: 20, emoji: "🦌" },
    { numero: 21, emoji: "⛄" },
    { numero: 22, emoji: "🎀" },
    { numero: 23, emoji: "🦉" },
    { numero: 24, emoji: "🎄" }
];

// Distribución permanente de las casillas
function mezclar(array) {
    let semilla = 20261201;

    function aleatorio() {
        semilla = (semilla * 1664525 + 1013904223) % 4294967296;
        return semilla / 4294967296;
    }

    const resultado = [...array];

    for (let i = resultado.length - 1; i > 0; i--) {
        const j = Math.floor(aleatorio() * (i + 1));
        [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
    }

    return resultado;
}

// Comprueba si el día está desbloqueado
function estaDesbloqueado(numero) {
    const hoy = new Date();

    return (
        hoy.getFullYear() > 2026 ||
        (
            hoy.getFullYear() === 2026 &&
            hoy.getMonth() === 11 &&
            hoy.getDate() >= numero
        )
    );
}

// Mensajes de las sorpresas
function abrirSorpresa(dia) {
window.speechSynthesis.cancel();
botonLeerHistoria.textContent = "🔊 Escuchar historia";

    emojiVentana.textContent = dia.emoji;
    audioVentana.pause();
audioVentana.removeAttribute("src");
audioVentana.style.display = "none";
    if (dia.numero >= 1 && dia.numero <= 24) {
        multimediaVentana.innerHTML =
            `<img src="imagenes/dia-${dia.numero}.png"
            alt="Ilustración del día ${dia.numero}"
            class="imagen-sorpresa">`;
    } else {
        multimediaVentana.innerHTML = "";
    }
const diasConAudio = [
    1, 2, 3, 4, 5, 6, 7, 8, 9,
    10, 11, 12, 13, 14, 15, 16, 17,
    18, 19, 20, 21, 22, 23, 24
];

if (diasConAudio.includes(dia.numero)) {
    audioVentana.src = `musica/dia-${dia.numero}.mp3`;
    audioVentana.style.display = "block";
} else {
    audioVentana.pause();
    audioVentana.removeAttribute("src");
    audioVentana.style.display = "none";
}
    if (dia.numero === 1) {

        tituloVentana.textContent =
            "¡Bienvenidos a la magia de diciembre!";

        mensajeVentana.textContent =
            "¡Por fin llegó diciembre! Este año queremos " +
            "compartir algo diferente con ustedes. Hemos " +
            "preparado este pequeño calendario con mucho " +
            "cariño, pensando en nuestra familia y en todas " +
            "esas cosas bonitas que nos unen. Durante 24 días " +
            "encontrarán una sorpresa diferente. Cada día " +
            "deberán buscar y abrir la casilla correspondiente " +
            "a la fecha para descubrir lo que hay detrás de ella. " +
            "Encontrarán mensajes, fotografías, recuerdos, " +
            "historias, música, juegos y algunos detalles " +
            "preparados especialmente para ustedes. No importa " +
            "si estamos cerca o lejos, porque la Navidad también " +
            "se trata de recordar que hay personas que siempre " +
            "ocupan un lugar especial en nuestras vidas. " +
            "Esperamos que disfruten cada sorpresa tanto como " +
            "nosotros disfrutamos preparándola. " +
            "¡Que comience la magia de la Navidad! ❤️🎄";
    } else if (dia.numero === 2) {
        tituloVentana.textContent = "Una luz en el cielo ⭐";

        mensajeVentana.textContent =
            "Aquella noche, una pequeña estrella apareció " +
            "en el cielo. Su luz era débil, como si intentara " +
            "pedir ayuda. De repente, una carta apareció " +
            "junto a la ventana. En ella decía: " +
            "La Navidad está perdiendo su magia. Solo quienes " +
            "sepan encontrar aquello que realmente los une " +
            "podrán devolverle su luz. " +
            "Y así comenzó una aventura que nadie imaginaba... " +
            "Continuará. ⭐";
        } else if (dia.numero === 3) {
        tituloVentana.textContent = "El primer recuerdo 🔑";

        mensajeVentana.textContent =
            "A la mañana siguiente, la pequeña carta había " +
            "desaparecido. En su lugar, había una antigua " +
            "fotografía y una pequeña llave dorada. " +
            "Al tocarla, apareció una nueva frase: " +
            "Para recuperar la luz de la estrella, deberán " +
            "encontrar los recuerdos que mantienen unidos " +
            "sus corazones. La aventura apenas comenzaba. " +
            "Aquella llave guardaba el secreto de un recuerdo " +
            "muy especial. ¿Pero qué puerta podría abrir? " +
            "Continuará... 🔑❤️";
                 } else if (dia.numero === 4) {
        tituloVentana.textContent = "El secreto de la puerta 🚪";

        mensajeVentana.textContent =
            "Guiados por la pequeña llave dorada, nuestros " +
            "aventureros llegaron hasta una vieja puerta " +
            "escondida entre los árboles. Tenía grabadas " +
            "tres palabras: amor, unión y recuerdos. " +
            "La llave comenzó a brillar, pero no consiguió " +
            "abrirla. Entonces apareció una nueva nota: " +
            "Hay puertas que no se abren con llaves, sino " +
            "con aquello que llevamos en el corazón. " +
            "Quizás todavía faltaba descubrir algo importante... ❤️";
                      } else if (dia.numero === 5) {
        tituloVentana.textContent = "La primera chispa de esperanza ✨";

        mensajeVentana.textContent =
            "Mientras buscaban la manera de abrir la puerta, " +
            "una pequeña luz apareció entre los árboles. " +
            "Era una luciérnaga dorada que llevaba consigo " +
            "un diminuto mensaje: Una familia no necesita " +
            "estar siempre en el mismo lugar para permanecer " +
            "unida. Basta con que sus corazones recuerden " +
            "el camino de regreso. La llave dorada comenzó " +
            "a brillar nuevamente. Por primera vez, la puerta " +
            "parecía estar despertando. Continuará... ✨";
                } else if (dia.numero === 6) {
        tituloVentana.textContent = "La puerta comienza a abrirse 📖";

        mensajeVentana.textContent =
            "Al caer la noche, nuestros aventureros regresaron " +
            "a la vieja puerta. La luciérnaga dorada se posó " +
            "sobre la cerradura y la pequeña llave comenzó " +
            "a girar por sí sola. ¡Clic! La puerta se abrió " +
            "lentamente y dejó escapar una luz cálida. " +
            "Al otro lado encontraron una habitación llena " +
            "de fotografías, cartas y pequeños objetos que " +
            "parecían guardar historias de muchas familias. " +
            "En el centro había un libro cerrado. En su portada " +
            "se podía leer: Los recuerdos son las raíces de " +
            "quienes nunca dejan de estar unidos. Pero el libro " +
            "necesitaba algo para abrirse... Continuará. 📖✨";
            
    } else if (dia.numero === 7) {
                tituloVentana.textContent = "¡La Gritería! 🇳🇮";

        mensajeVentana.textContent =
            "Aquella noche, mientras nuestros aventureros " +
            "contemplaban el misterioso libro, algo " +
            "extraordinario ocurrió. Desde lejos comenzaron " +
            "a escucharse campanas, cantos y voces llenas " +
            "de alegría. La pequeña luciérnaga dorada comenzó " +
            "a brillar con más fuerza. Una voz se escuchó " +
            "entre las luces: ¡¿Quién causa tanta alegría?! " +
            "Y todos respondieron: ¡La Concepción de María! " +
            "Aquella celebración llenó el cielo de luces, " +
            "las calles de flores y los corazones de esperanza. " +
            "La estrella había recuperado una pequeña parte " +
            "de su brillo. Quizás la alegría compartida era " +
            "una de las claves para salvar la Navidad. " +
            "¡Que viva la Concepción de María! 🎆🇳🇮";
    } else if (dia.numero === 8) {
        tituloVentana.textContent = "Las páginas del libro 📖";

        mensajeVentana.textContent =
            "Después de aquella noche de celebración, " +
            "nuestros aventureros regresaron a la habitación " +
            "secreta. El libro que descansaba sobre la mesa " +
            "comenzó a abrirse lentamente. Sus páginas estaban " +
            "llenas de nombres, fotografías y recuerdos. " +
            "Pero había algo extraño: algunas páginas estaban " +
            "completamente vacías. De pronto, una frase apareció " +
            "escrita con letras doradas: Cada recuerdo compartido " +
            "es una estrella que nunca deja de brillar. " +
            "La luciérnaga iluminó una de las páginas y apareció " +
            "un nuevo dibujo: un pequeño árbol con seis estrellas. " +
            "¿Qué significaría aquel misterioso dibujo? " +
            "Continuará... 📖✨";
                } else if (dia.numero === 9) {
        tituloVentana.textContent = "El árbol de los recuerdos 🌟";

        mensajeVentana.textContent =
            "Nuestros aventureros observaron detenidamente " +
            "el dibujo del pequeño árbol. De repente, las seis " +
            "estrellas comenzaron a iluminarse una por una. " +
            "Junto al dibujo apareció una frase: Cada estrella " +
            "representa un momento que alguien guardó con " +
            "cariño: una sonrisa, un abrazo, una tarde en familia, " +
            "una palabra de aliento, una celebración y un " +
            "recuerdo inolvidable. Entonces, una séptima estrella " +
            "apareció sobre el árbol. La luciérnaga susurró: " +
            "Todavía falta el recuerdo más importante. " +
            "¿A qué recuerdo se refería? Continuará... ❤️✨";
                } else if (dia.numero === 10) {
        tituloVentana.textContent = "El susurro de la séptima estrella ✨";

        mensajeVentana.textContent =
            "Aquella noche, mientras nuestros aventureros " +
            "contemplaban el árbol, la séptima estrella " +
            "comenzó a parpadear. Su luz iluminó las páginas " +
            "vacías del libro y, lentamente, unas palabras " +
            "aparecieron sobre ellas: No todos los recuerdos " +
            "viven en el pasado. Algunos siguen creciendo " +
            "cada día, gracias a las personas que permanecen " +
            "unidas. La luciérnaga dorada se acercó al libro " +
            "y descubrió que, debajo de aquellas palabras, " +
            "había un pequeño dibujo: una casa con las " +
            "ventanas iluminadas. ¡Es una señal!, exclamó " +
            "uno de los aventureros. Entonces, la llave " +
            "dorada comenzó a brillar y señaló el camino " +
            "de regreso a casa. Pero antes de partir, la " +
            "luciérnaga les advirtió: La próxima respuesta " +
            "no estará escondida en un objeto, sino en algo " +
            "que deberán descubrir juntos. La séptima estrella " +
            "brilló con más fuerza y una nueva página del " +
            "libro comenzó a escribirse sola. Continuará... ❤️✨";
                } else if (dia.numero === 11) {
        tituloVentana.textContent = "El regreso a casa 🏡✨";

        mensajeVentana.textContent =
            "Nuestros aventureros siguieron el camino que " +
            "la llave dorada había señalado. La luciérnaga " +
            "volaba delante de ellos, iluminando cada paso. " +
            "Al llegar a casa, descubrieron que algo había " +
            "cambiado. En la ventana principal brillaba una " +
            "pequeña luz dorada y, junto a ella, había una " +
            "fotografía que ninguno recordaba haber colocado " +
            "allí. Al acercarse, reconocieron una escena llena " +
            "de sonrisas y momentos felices. La luciérnaga " +
            "explicó: Esta fotografía guarda algo muy especial. " +
            "No importa cuánto tiempo pase ni cuántos caminos " +
            "tenga que recorrer una familia; siempre habrá " +
            "un lugar donde los recuerdos puedan encontrarse. " +
            "De pronto, detrás de la fotografía apareció una " +
            "pequeña nota: Para descubrir el siguiente secreto, " +
            "deberán recordar que los momentos más valiosos " +
            "no siempre necesitan grandes regalos. La llave " +
            "dorada volvió a brillar y, desde el interior de " +
            "la casa, se escuchó una melodía muy suave. " +
            "Nuestros aventureros se miraron sorprendidos. " +
            "¿Qué secreto estaría esperando dentro de aquella " +
            "melodía? Continuará... ❤️";
                } else if (dia.numero === 12) {
        tituloVentana.textContent = "La melodía de los recuerdos 🎶✨";

        mensajeVentana.textContent =
            "Nuestros aventureros entraron lentamente en la " +
            "casa, siguiendo aquella hermosa melodía. Al llegar " +
            "a la sala, descubrieron una pequeña caja musical " +
            "sobre una mesa. Aunque nadie la había tocado, " +
            "seguía reproduciendo una canción dulce y familiar. " +
            "La luciérnaga dorada se acercó y sus alas comenzaron " +
            "a brillar al ritmo de la música. Entonces, la caja " +
            "se abrió y dejó aparecer una pequeña fotografía " +
            "junto a una cinta dorada. En la fotografía se " +
            "veían personas compartiendo una tarde especial, " +
            "rodeadas de sonrisas y cariño. La luciérnaga " +
            "susurró: Hay melodías que no necesitan palabras, " +
            "porque nos recuerdan a quienes hacen nuestra vida " +
            "más bonita. De pronto, la cinta dorada se elevó " +
            "en el aire y formó una nueva figura: un puente " +
            "que unía dos pequeñas estrellas. Debajo apareció " +
            "una frase: Incluso cuando los caminos se separan, " +
            "el cariño puede mantenernos cerca. La llave dorada " +
            "volvió a iluminarse. Nuestros aventureros comprendieron " +
            "que el siguiente secreto los esperaba al otro lado " +
            "de aquel misterioso puente. Continuará... ❤️✨";
                } else if (dia.numero === 13) {
        tituloVentana.textContent = "El puente de las promesas 🌉✨";

        mensajeVentana.textContent =
            "Nuestros aventureros llegaron hasta el misterioso " +
            "puente que habían descubierto en la caja musical. " +
            "Estaba formado por pequeñas luces doradas que " +
            "brillaban sobre un cielo lleno de estrellas. " +
            "La luciérnaga les explicó que aquel puente solo " +
            "podía cruzarse llevando una promesa en el corazón. " +
            "Entonces, nuestros aventureros comenzaron a " +
            "recordar todas aquellas palabras bonitas que " +
            "alguna vez se habían dicho: estar presentes, " +
            "cuidarse, compartir las alegrías y acompañarse " +
            "incluso en los días difíciles. Cada promesa hizo " +
            "aparecer una nueva luz sobre el puente. Cuando " +
            "la última estrella se encendió, apareció una " +
            "pequeña puerta al otro lado. Sobre ella había " +
            "una inscripción: Las promesas más valiosas no " +
            "son las que se dicen una sola vez, sino las que " +
            "se demuestran con pequeños actos cada día. " +
            "La llave dorada comenzó a girar entre sus manos, " +
            "pero antes de abrir la puerta, la luciérnaga " +
            "descubrió algo inesperado: detrás de ella había " +
            "una luz que parecía conocerlos desde siempre. " +
            "¿Qué encontrarían al cruzar? Continuará... ❤️✨";
                } else if (dia.numero === 14) {
        tituloVentana.textContent = "La habitación de los abrazos ❤️🏡";

        mensajeVentana.textContent =
            "Nuestros aventureros cruzaron la pequeña puerta " +
            "y encontraron una habitación iluminada por cientos " +
            "de luces cálidas. En las paredes había dibujos, " +
            "fotografías y mensajes escritos con mucho cariño. " +
            "Pero lo que más llamó su atención fue una gran " +
            "pared cubierta de pequeñas estrellas. Cada una " +
            "guardaba un abrazo, una palabra de ánimo o un " +
            "momento en el que alguien estuvo presente cuando " +
            "más se necesitaba. La luciérnaga dorada explicó: " +
            "Esta habitación guarda algo que ninguna distancia " +
            "puede borrar. Los abrazos que damos y recibimos " +
            "se convierten en recuerdos que permanecen con " +
            "nosotros. De pronto, una de las estrellas comenzó " +
            "a brillar más que las demás. Debajo apareció una " +
            "frase: A veces, el regalo más grande no se envuelve " +
            "en papel; simplemente se entrega con el corazón. " +
            "La llave dorada iluminó una pequeña caja que " +
            "descansaba en el centro de la habitación. Sobre " +
            "ella había un mensaje: El siguiente secreto " +
            "solo aparecerá cuando descubran qué significa " +
            "compartir de verdad. Nuestros aventureros se " +
            "miraron con curiosidad. ¿Qué encontrarían dentro " +
            "de aquella caja? Continuará... ❤️✨";
                } else if (dia.numero === 15) {
        tituloVentana.textContent = "El regalo que no se compra 🎁✨";

        mensajeVentana.textContent =
            "Nuestros aventureros se acercaron lentamente a " +
            "la pequeña caja que descansaba en el centro " +
            "de la habitación. La llave dorada comenzó a " +
            "brillar y, sin que nadie la tocara, la caja " +
            "se abrió suavemente. Dentro no había joyas, " +
            "monedas ni objetos valiosos. Solamente encontraron " +
            "un pequeño espejo rodeado de luces doradas. " +
            "Al mirarse en él, no vieron sus rostros, sino " +
            "momentos en los que habían compartido algo " +
            "con otras personas: una comida, una sonrisa, " +
            "una tarde de juegos y una mano extendida " +
            "cuando alguien necesitaba ayuda. La luciérnaga " +
            "dorada explicó: El verdadero regalo no siempre " +
            "es algo que podemos guardar en una caja. A veces " +
            "es nuestro tiempo, nuestra compañía y el cariño " +
            "que entregamos sin esperar nada a cambio. " +
            "Entonces, el espejo comenzó a iluminarse y " +
            "mostró una nueva imagen: un pequeño pueblo " +
            "adornado con luces navideñas, donde muchas " +
            "personas se preparaban para compartir una noche " +
            "especial. Debajo apareció una frase: La magia " +
            "crece cuando dejamos de pensar solamente en " +
            "lo que recibimos y descubrimos la alegría de " +
            "dar. Nuestros aventureros comprendieron que " +
            "aún tenían mucho por descubrir. Continuará... ❤️✨";
                } else if (dia.numero === 16) {
        tituloVentana.textContent = "Las luces de la generosidad 🕯️✨";

        mensajeVentana.textContent =
            "Nuestros aventureros llegaron al pequeño pueblo " +
            "que habían visto reflejado en el espejo. Sus " +
            "calles estaban adornadas con luces navideñas, " +
            "pero algunas ventanas permanecían oscuras. " +
            "Al acercarse, descubrieron que varias familias " +
            "necesitaban un poco de ayuda para preparar " +
            "la Navidad. La luciérnaga dorada se posó sobre " +
            "una farola y dijo: La verdadera luz no consiste " +
            "solamente en brillar para nosotros mismos, " +
            "sino en compartir un poquito de nuestra luz " +
            "con quienes nos rodean. Nuestros aventureros " +
            "decidieron ayudar. Compartieron alimentos, " +
            "regalaron sonrisas y dedicaron tiempo a escuchar " +
            "a quienes necesitaban compañía. Con cada pequeño " +
            "gesto, una ventana del pueblo comenzó a iluminarse. " +
            "Pronto, todas las calles resplandecieron con " +
            "una luz cálida y hermosa. Entonces, la estrella " +
            "del cielo recuperó otro fragmento de su brillo. " +
            "La luciérnaga sonrió y señaló una colina cercana, " +
            "donde se levantaba una antigua campana cubierta " +
            "de nieve. Junto a ella apareció una inscripción: " +
            "La próxima luz despertará cuando alguien recuerde " +
            "que nunca es tarde para volver a acercarse. " +
            "Nuestros aventureros miraron la campana con " +
            "curiosidad. ¿Qué recuerdo despertaría su sonido? " +
            "Continuará... ❤️✨";
                } else if (dia.numero === 17) {
        tituloVentana.textContent = "El sonido que despierta recuerdos 🔔✨";

        mensajeVentana.textContent =
            "Nuestros aventureros subieron hasta la colina " +
            "donde descansaba la antigua campana. La nieve " +
            "cubría su base y pequeñas estrellas doradas " +
            "decoraban su alrededor. La luciérnaga explicó: " +
            "Esta campana no anuncia la llegada de una " +
            "celebración. Su sonido despierta aquellos " +
            "recuerdos que el corazón guarda con cariño. " +
            "Uno de nuestros aventureros tomó suavemente " +
            "la cuerda y la campana comenzó a sonar. " +
            "¡Ding, dong! Su melodía recorrió el pueblo " +
            "y llegó hasta cada hogar. De pronto, aparecieron " +
            "pequeñas luces en el cielo, formando imágenes " +
            "de momentos compartidos: reuniones familiares, " +
            "risas alrededor de una mesa, juegos, canciones " +
            "y abrazos que el tiempo nunca pudo borrar. " +
            "La luciérnaga miró aquellas imágenes y dijo: " +
            "Cada familia tiene recuerdos que merecen " +
            "seguir brillando. Algunos nos hacen sonreír, " +
            "otros nos enseñan cuánto amor hemos recibido, " +
            "pero todos forman parte de nuestra historia. " +
            "Entonces, la campana dejó escapar una última " +
            "nota y una pequeña estrella descendió hasta " +
            "la llave dorada. Sobre ella apareció un número: " +
            "18. Nuestros aventureros comprendieron que " +
            "el siguiente secreto estaba a punto de revelarse. " +
            "Continuará... ❤️✨";
                } else if (dia.numero === 18) {
        tituloVentana.textContent = "El salón de los recuerdos ✨🖼️";

        mensajeVentana.textContent =
            "Guiados por el número que había aparecido sobre " +
            "la llave dorada, nuestros aventureros llegaron " +
            "hasta una enorme puerta escondida detrás de " +
            "la colina. Al abrirla, descubrieron un salón " +
            "maravilloso, iluminado por miles de pequeñas " +
            "estrellas. En sus paredes había muchos marcos " +
            "dorados, pero todos estaban vacíos. La luciérnaga " +
            "voló hasta el centro de la habitación y explicó: " +
            "Este lugar guarda un espacio para cada historia " +
            "que merece ser recordada. Ninguna familia es " +
            "igual a otra, porque cada una tiene momentos, " +
            "sonrisas y aventuras que la hacen especial. " +
            "Nuestros aventureros observaron los marcos y " +
            "comprendieron que todavía faltaba algo. " +
            "Entonces, una luz apareció en el centro del salón " +
            "y formó una pequeña estrella. De ella salió " +
            "una voz que dijo: Estos espacios no se llenarán " +
            "con tesoros ni con riquezas, sino con aquello " +
            "que cada corazón quiera compartir. La séptima " +
            "estrella del árbol apareció nuevamente y comenzó " +
            "a brillar con una fuerza extraordinaria. La " +
            "luciérnaga sonrió y dijo: Hoy han descubierto " +
            "que los recuerdos más hermosos no pertenecen " +
            "a una sola persona; también pueden convertirse " +
            "en parte de la historia de todos. Pero aún queda " +
            "una última puerta por encontrar. Continuará... ❤️✨";
                } else if (dia.numero === 19) {
        tituloVentana.textContent = "La última puerta dorada 🚪✨";

        mensajeVentana.textContent =
            "Nuestros aventureros continuaron recorriendo " +
            "el salón de los recuerdos. Al fondo encontraron " +
            "una puerta diferente a todas las anteriores. " +
            "Estaba cubierta de pequeñas estrellas doradas " +
            "y en el centro tenía grabada la figura de " +
            "una familia reunida alrededor de una luz. " +
            "La llave dorada comenzó a temblar suavemente. " +
            "La luciérnaga se acercó y dijo: Han llegado " +
            "muy lejos, pero antes de descubrir el último " +
            "secreto deberán comprender algo importante. " +
            "Nuestros aventureros observaron la puerta " +
            "y encontraron una inscripción: Una familia " +
            "no se construye solamente con los días felices, " +
            "también se fortalece con la paciencia, el perdón, " +
            "la comprensión y el cariño que se ofrece " +
            "incluso cuando las cosas no son fáciles. " +
            "Al leer aquellas palabras, la puerta comenzó " +
            "a iluminarse. Entonces apareció una pequeña " +
            "nota debajo de la cerradura: Para abrirme, " +
            "no busquen una llave nueva. Recuerden aquello " +
            "que les permitió llegar hasta aquí. " +
            "Nuestros aventureros miraron la llave dorada, " +
            "la fotografía y el libro de los recuerdos. " +
            "Todos aquellos objetos habían formado parte " +
            "de un mismo camino. La luciérnaga sonrió: " +
            "Quizás la respuesta siempre estuvo en el " +
            "camino que recorrieron juntos. Continuará... ❤️✨";
                } else if (dia.numero === 20) {
        tituloVentana.textContent = "El secreto detrás de la puerta 🌟🚪";

        mensajeVentana.textContent =
            "Nuestros aventureros se acercaron nuevamente " +
            "a la última puerta dorada. Esta vez no intentaron " +
            "abrirla con fuerza ni buscaron otra llave. " +
            "Colocaron juntos sobre la cerradura la pequeña " +
            "llave dorada, la fotografía y el libro de los " +
            "recuerdos. De pronto, los tres objetos comenzaron " +
            "a brillar al mismo tiempo. La puerta se abrió " +
            "lentamente y dejó escapar una luz tan hermosa " +
            "que iluminó todo el salón. Al otro lado encontraron " +
            "una habitación circular con un enorme cielo " +
            "estrellado en su techo. En el centro flotaba " +
            "una estrella grande, pero su luz todavía era " +
            "muy débil. La luciérnaga dorada se acercó y dijo: " +
            "Han encontrado el corazón de esta aventura. " +
            "Esta estrella guarda la magia de todos los " +
            "recuerdos, de cada sonrisa compartida y de " +
            "cada persona que ha dejado una huella en " +
            "sus vidas. Entonces, alrededor de la estrella " +
            "aparecieron veinticuatro pequeños espacios " +
            "luminosos. Diecinueve de ellos comenzaron " +
            "a brillar, pero los cinco restantes seguían " +
            "apagados. La luciérnaga explicó: Todavía " +
            "faltan cinco luces para completar esta historia. " +
            "Cada una tendrá que despertar con algo que " +
            "ninguna magia puede fabricar: el cariño " +
            "verdadero de quienes forman parte de ella. " +
            "Nuestros aventureros comprendieron que el " +
            "final de su viaje estaba cerca, pero que " +
            "aún quedaban sorpresas por descubrir. " +
            "Continuará... ❤️✨";
                } else if (dia.numero === 21) {
        tituloVentana.textContent = "Una luz para cada corazón 🕯️❤️";

        mensajeVentana.textContent =
            "Nuestros aventureros observaron los cinco espacios " +
            "que todavía permanecían apagados alrededor de " +
            "la gran estrella. La luciérnaga dorada explicó: " +
            "Cada luz representa algo que hace especial " +
            "a una familia. La primera despertará con gratitud, " +
            "por todas las personas que han acompañado " +
            "nuestro camino. La segunda brillará con esperanza, " +
            "para recordar que siempre podemos comenzar " +
            "de nuevo. La tercera nacerá de la generosidad, " +
            "cuando compartimos lo que tenemos con los demás. " +
            "La cuarta se encenderá con el perdón y la " +
            "comprensión, porque todos necesitamos paciencia " +
            "y nuevas oportunidades. Pero la quinta luz " +
            "seguía siendo un misterio. Nuestros aventureros " +
            "se miraron con curiosidad. Entonces, la estrella " +
            "grande proyectó una imagen sobre el techo: " +
            "muchas personas reunidas, compartiendo sonrisas, " +
            "abrazos y momentos que el tiempo jamás podría " +
            "borrar. La luciérnaga susurró: La última luz " +
            "no puede encenderse con una sola persona. " +
            "Necesitará el cariño de todos aquellos que " +
            "han formado parte de esta historia. De pronto, " +
            "uno de los espacios comenzó a brillar suavemente. " +
            "La aventura estaba llegando a su momento " +
            "más especial. Continuará... ❤️✨";
                } else if (dia.numero === 22) {
        tituloVentana.textContent = "El recuerdo que nunca se apaga 🕊️✨";

        mensajeVentana.textContent =
            "Nuestros aventureros permanecieron en silencio " +
            "mientras contemplaban la gran estrella. De pronto, " +
            "una luz cálida apareció en el centro de la " +
            "habitación. No era como las demás. Su brillo " +
            "transmitía una sensación de paz y ternura. " +
            "La luciérnaga dorada se acercó y habló suavemente: " +
            "Hay recuerdos que ocupan un lugar tan especial " +
            "en nuestro corazón que ni el paso del tiempo " +
            "puede apagarlos. A veces extrañamos a quienes " +
            "ya no pueden acompañarnos como antes, pero " +
            "el amor que compartimos con ellos permanece " +
            "en nuestras historias, en nuestras enseñanzas " +
            "y en cada momento bonito que nos regalaron. " +
            "Nuestros aventureros miraron aquella luz y " +
            "comprendieron que estar unidos también significa " +
            "llevar con cariño a quienes forman parte de " +
            "nuestra historia, aunque ya no estén presentes. " +
            "Entonces, una pequeña estrella se desprendió " +
            "de la luz cálida y ocupó uno de los espacios " +
            "que todavía permanecían apagados. La luciérnaga " +
            "susurró: El amor verdadero no desaparece; " +
            "se transforma en recuerdos que nos acompañan " +
            "siempre. La gran estrella brilló un poquito más. " +
            "Pero todavía quedaba una última luz por despertar. " +
            "Continuará... ❤️🕊️";
                } else if (dia.numero === 23) {
        tituloVentana.textContent = "La víspera de una noche mágica 🌠🎄";

        mensajeVentana.textContent =
            "La gran estrella brillaba ahora con una luz " +
            "mucho más intensa. Nuestros aventureros " +
            "observaron cómo los últimos espacios vacíos " +
            "comenzaban a iluminarse lentamente. La luciérnaga " +
            "dorada voló alrededor de la habitación y dijo: " +
            "Han recorrido un largo camino. Han descubierto " +
            "que la Navidad no vive solamente en los regalos, " +
            "las luces o las celebraciones. Su verdadera " +
            "magia se encuentra en las personas con quienes " +
            "compartimos la vida, en las historias que " +
            "construimos y en el cariño que permanece " +
            "incluso cuando estamos lejos. Entonces, el " +
            "libro de los recuerdos se abrió por su última " +
            "página. En ella apareció una invitación: " +
            "Mañana, cuando llegue la noche más especial " +
            "de diciembre, cada persona podrá compartir " +
            "un recuerdo, una fotografía, unas palabras " +
            "o simplemente un mensaje lleno de cariño. " +
            "La luciérnaga sonrió y añadió: Porque esta " +
            "historia nunca fue solamente de quienes " +
            "comenzaron la aventura. También pertenece " +
            "a todos los que han formado parte de ella. " +
            "Nuestros aventureros miraron hacia el cielo " +
            "y vieron que la estrella estaba a punto " +
            "de recuperar su luz completa. Solo faltaba " +
            "un último encuentro: el de toda la familia. " +
            "La luciérnaga susurró: Mañana descubriremos " +
            "por qué esta estrella nos reunió. " +
            "Continuará... ❤️✨";
                } else if (dia.numero === 24) {
        tituloVentana.textContent = "La estrella que nos reunió 🌟❤️";

        mensajeVentana.textContent =
            "Finalmente llegó la noche que todos habían " +
            "estado esperando. Nuestros aventureros " +
            "regresaron al lugar donde todo había comenzado. " +
            "La gran estrella permanecía suspendida en " +
            "el cielo, rodeada de pequeñas luces que " +
            "representaban cada recuerdo de aquella aventura. " +
            "La luciérnaga dorada se acercó y dijo: " +
            "¿Recuerdan lo que buscábamos desde aquella " +
            "primera noche? No buscábamos un tesoro, " +
            "ni una llave mágica, ni una puerta secreta. " +
            "Buscábamos aquello que nunca debimos olvidar: " +
            "el amor, la unión y los recuerdos que hacen " +
            "especial a una familia. " +
            "Entonces, el libro de los recuerdos se abrió " +
            "por última vez. Sus páginas comenzaron a " +
            "llenarse de fotografías, sonrisas, abrazos, " +
            "celebraciones y palabras bonitas. Cada recuerdo " +
            "compartido se convirtió en una nueva luz " +
            "que iluminó la gran estrella. " +
            "De pronto, una luz muy cálida apareció " +
            "entre todas las demás. La luciérnaga guardó " +
            "silencio por un instante y susurró: " +
            "También hay personas que, aunque ya no " +
            "puedan estar físicamente a nuestro lado, " +
            "siguen viviendo en cada recuerdo y en " +
            "cada corazón que aprendió a quererlas. " +
            "Su amor permanece en nuestras historias, " +
            "en las enseñanzas que nos dejaron y en " +
            "todos esos momentos bonitos que compartimos. " +
            "Por eso, nunca dejemos de disfrutar cada " +
            "abrazo, cada sonrisa y cada instante que " +
            "la vida nos regala. Hagámoslo también " +
            "en honor a quienes siempre tendrán un " +
            "lugar especial en nuestra familia. " +
            "Nuestros aventureros se reunieron alrededor " +
            "de la estrella. Cada uno compartió un " +
            "recuerdo, una palabra de cariño y un " +
            "deseo para los demás. Entonces ocurrió " +
            "algo maravilloso: la estrella recuperó " +
            "toda su luz y su brillo iluminó el cielo " +
            "como nunca antes. " +
            "La luciérnaga dorada sonrió y pronunció " +
            "las últimas palabras del libro: " +
            "La Navidad no se encuentra solamente " +
            "en una fecha, en un regalo o en una " +
            "celebración. Vive en el amor que damos, " +
            "en las personas que cuidamos y en " +
            "los recuerdos que construimos juntos. " +
            "Y aunque esta aventura llegue a su final, " +
            "la historia de esta familia seguirá " +
            "escribiéndose cada día. " +
            "Porque hay estrellas que iluminan el cielo, " +
            "pero hay familias que iluminan la vida. " +
            "Y esta estrella siempre tendrá un motivo " +
            "para brillar: ustedes. " +
            "¡Feliz Navidad, familia! " +
            "Gracias por ser parte de esta historia. " +
            "Fin... ❤️🌟🎄";
    } else if (dia.numero === 24) {
        tituloVentana.textContent = "¡Feliz Navidad! 🎄";

        mensajeVentana.textContent =
            "La mejor sorpresa de la Navidad es compartirla " +
            "con las personas que queremos. Que nunca falten " +
            "el amor, la unión y los recuerdos en nuestra familia. ❤️";

    } else {
        tituloVentana.textContent =
            "¡Has descubierto el día " + dia.numero + "!";

        mensajeVentana.textContent =
            "Cada día trae una nueva sorpresa y una oportunidad " +
            "para crear recuerdos bonitos juntos. ¡Disfruta este momento! 🎁";
    }

    ventana.classList.add("activa");
    ventana.setAttribute("aria-hidden", "false");
}

// Cerrar la ventana
function cerrarSorpresa() {
    audioVentana.pause();
audioVentana.currentTime = 0;

    ventana.classList.remove("activa");
    ventana.setAttribute("aria-hidden", "true");
}

cerrarVentana.addEventListener("click", cerrarSorpresa);

ventana.addEventListener("click", (evento) => {
    if (evento.target === ventana) {
        cerrarSorpresa();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        cerrarSorpresa();
    }
});

// Crear las 24 casillas
function crearCalendario() {
    const diasMezclados = mezclar(dias);

    diasMezclados.forEach(dia => {
        const casilla = document.createElement("div");

        casilla.classList.add("casilla");

        if (dia.numero === 7) {
            casilla.classList.add("dia-7");
        }

        if (dia.numero === 24) {
            casilla.classList.add("especial");
        }

        casilla.innerHTML = `
            <span class="numero">${dia.numero}</span>
            <span class="emoji">${dia.emoji}</span>
        `;

        casilla.addEventListener("click", () => {
            if (!estaDesbloqueado(dia.numero)) {
                alert(
                    "¡Todavía no! Esta sorpresa llegará el día " +
                    dia.numero + " de diciembre 🎄"
                );
                return;
            }

            abrirSorpresa(dia);
        });

        calendario.appendChild(casilla);
    });
}

crearCalendario();
