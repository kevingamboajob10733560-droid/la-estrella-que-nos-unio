
/* =====================================
   ÁLBUM FAMILIAR - LA ESTRELLA QUE NOS REUNIÓ
   ===================================== */

const albumSupabase = supabaseClient;

async function obtenerUsuarioAlbum() {
    let { data, error } = await albumSupabase.auth.getSession();

    if (error) throw error;

    if (!data.session) {
        const resultado = await albumSupabase.auth.signInAnonymously();

        if (resultado.error) throw resultado.error;

        return resultado.data.user;
    }

    return data.session.user;
}

function crearElementoAlbum(tag, clase, texto) {
    const elemento = document.createElement(tag);
    if (clase) elemento.className = clase;
    if (texto) elemento.textContent = texto;
    return elemento;
}

async function iniciarAlbumFamiliar() {
    const multimedia = document.getElementById("multimedia-ventana");
    const titulo = document.getElementById("titulo-ventana");

    if (!multimedia || !titulo) return;

    if (!titulo.textContent.includes("La estrella que nos reunió")) {
        return;
    }

    if (document.getElementById("album-familiar")) return;

    const album = document.createElement("section");
    album.id = "album-familiar";
    album.className = "album-familiar";

    album.innerHTML = `
        <h3>❤️ Nuestro álbum familiar ❤️</h3>

        <p class="album-descripcion">
            Los recuerdos que compartimos mantienen viva
            la magia de nuestra familia.
        </p>

        <form class="album-formulario" id="formulario-foto">
            <input
                type="text"
                id="nombre-foto"
                maxlength="40"
                placeholder="Tu nombre"
                required
            >

            <input
                type="file"
                id="archivo-foto"
                accept="image/jpeg,image/png,image/webp"
                required
            >

            <button type="submit">📸 Compartir una foto</button>
        </form>

        <p class="album-estado" id="estado-album">
            Cargando nuestros recuerdos...
        </p>

        <div class="album-fotos" id="lista-fotos"></div>
    `;

    multimedia.appendChild(album);

    const formulario = document.getElementById("formulario-foto");
    const estado = document.getElementById("estado-album");
    const lista = document.getElementById("lista-fotos");

    async function cargarFotos() {
        lista.replaceChildren();

        const { data: fotos, error } = await albumSupabase
            .from("fotos")
            .select("id, nombre, imagenurl, created_at")
            .eq("aprovada", true)
            .order("created_at", { ascending: false });

        if (error) throw error;

        if (!fotos || fotos.length === 0) {
            estado.textContent =
                "Todavía no hay recuerdos publicados. ¡Sé el primero en compartir!";
            return;
        }

        estado.textContent = "Nuestros recuerdos compartidos ❤️";

        const { data: comentarios, error: errorComentarios } =
            await albumSupabase
                .from("comentarios")
                .select("foto_id, nombre, mensaje, created_at")
                .order("created_at", { ascending: true });

        if (errorComentarios) throw errorComentarios;

        const { data: meGusta, error: errorMeGusta } =
            await albumSupabase
                .from("me_gusta")
                .select("foto_id, user_id");

        if (errorMeGusta) throw errorMeGusta;

        const usuario = await obtenerUsuarioAlbum();

        fotos.forEach((foto) => {
            const tarjeta = crearElementoAlbum("article", "album-foto");

            const imagen = document.createElement("img");
            imagen.src = foto.imagenurl;
            imagen.alt = "Recuerdo familiar compartido";
            imagen.loading = "lazy";

            const nombre = crearElementoAlbum("p", "", foto.nombre);

            const likesFoto = meGusta.filter(
                (like) => like.foto_id === foto.id
            );

            const yaLeGusta = likesFoto.some(
                (like) => like.user_id === usuario.id
            );

            const botonLike = crearElementoAlbum(
                "button",
                "album-me-gusta",
                `❤️ Me gusta (${likesFoto.length})`
            );

            botonLike.type = "button";

            botonLike.addEventListener("click", async () => {
                botonLike.disabled = true;

                try {
                    if (yaLeGusta) {
                        const { error } = await albumSupabase
                            .from("me_gusta")
                            .delete()
                            .eq("foto_id", foto.id)
                            .eq("user_id", usuario.id);

                        if (error) throw error;
                    } else {
                        const { error } = await albumSupabase
                            .from("me_gusta")
                            .insert({
                                foto_id: foto.id,
                                user_id: usuario.id
                            });

                        if (error) throw error;
                    }

                    await cargarFotos();
                } catch (error) {
                    estado.textContent = "No se pudo actualizar el Me gusta: " + error.message;
                    botonLike.disabled = false;
                }
            });

            const seccionComentarios = crearElementoAlbum(
                "div",
                "album-comentarios"
            );

            const tituloComentarios = crearElementoAlbum(
                "p",
                "",
                "💬 Comentarios"
            );

            seccionComentarios.appendChild(tituloComentarios);

            comentarios
                .filter((comentario) => comentario.foto_id === foto.id)
                .forEach((comentario) => {
                    const texto = crearElementoAlbum(
                        "p",
                        "album-comentario"
                    );

                    const autor = crearElementoAlbum(
                        "strong",
                        "",
                        comentario.nombre + ": "
                    );

                    texto.appendChild(autor);
                    texto.append(
                        document.createTextNode(comentario.mensaje)
                    );

                    seccionComentarios.appendChild(texto);
                });

            const formularioComentario = crearElementoAlbum(
                "form",
                "album-formulario"
            );

            const nombreComentario = document.createElement("input");
            nombreComentario.type = "text";
            nombreComentario.maxLength = 40;
            nombreComentario.placeholder = "Tu nombre";
            nombreComentario.required = true;

            const mensajeComentario = document.createElement("textarea");
            mensajeComentario.maxLength = 500;
            mensajeComentario.placeholder = "Escribe un recuerdo o mensaje...";
            mensajeComentario.required = true;

            const botonComentario = crearElementoAlbum(
                "button",
                "",
                "Enviar comentario"
            );

            botonComentario.type = "submit";

            formularioComentario.append(
                nombreComentario,
                mensajeComentario,
                botonComentario
            );

            formularioComentario.addEventListener("submit", async (evento) => {
                evento.preventDefault();
                botonComentario.disabled = true;

                try {
                    const { error } = await albumSupabase
                        .from("comentarios")
                        .insert({
                            foto_id: foto.id,
                            user_id: usuario.id,
                            nombre: nombreComentario.value.trim(),
                            mensaje: mensajeComentario.value.trim()
                        });

                    if (error) throw error;

                    await cargarFotos();
                } catch (error) {
                    estado.textContent = "No se pudo publicar el comentario: " + error.message;
                    botonComentario.disabled = false;
                }
            });

            tarjeta.append(
                imagen,
                nombre,
                botonLike,
                seccionComentarios,
                formularioComentario
            );

            lista.appendChild(tarjeta);
        });
    }

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const boton = formulario.querySelector("button");
        const nombre = document.getElementById("nombre-foto").value.trim();
        const archivo = document.getElementById("archivo-foto").files[0];

        if (!archivo || !nombre) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(archivo.type)) {
            estado.textContent = "Solo se permiten imágenes JPG, PNG o WEBP.";
            return;
        }

        if (archivo.size > 8 * 1024 * 1024) {
            estado.textContent = "La imagen debe pesar menos de 8 MB.";
            return;
        }

        boton.disabled = true;
        estado.textContent = "Compartiendo tu recuerdo...";

        try {
            const usuario = await obtenerUsuarioAlbum();

            const extension = archivo.name.split(".").pop().toLowerCase();
            const nombreArchivo = `${Date.now()}-${crypto.randomUUID()}.${extension}`;
            const ruta = `${usuario.id}/${nombreArchivo}`;

            const { error: errorSubida } = await albumSupabase
                .storage
                .from("fotos-navidad")
                .upload(ruta, archivo, {
                    contentType: archivo.type,
                    upsert: false
                });

            if (errorSubida) throw errorSubida;

            const { data: urlPublica } = albumSupabase
                .storage
                .from("fotos-navidad")
                .getPublicUrl(ruta);

            const { error: errorRegistro } = await albumSupabase
                .from("fotos")
                .insert({
                    nombre: nombre,
                    imagenurl: urlPublica.publicUrl,
                    user_id: usuario.id,
                    aprovada: false
                });

            if (errorRegistro) throw errorRegistro;

            formulario.reset();

            estado.textContent =
                "¡Foto recibida! Estará visible cuando sea aprobada ❤️";

            await cargarFotos();

        } catch (error) {
            estado.textContent = "No se pudo compartir la foto: " + error.message;
        } finally {
            boton.disabled = false;
        }
    });

    try {
        await obtenerUsuarioAlbum();
        await cargarFotos();
    } catch (error) {
        estado.textContent = "Error al cargar el álbum: " + error.message;
    }
}

/* Detectar cuándo se abre la sorpresa del día 24 */

const observadorAlbum = new MutationObserver(() => {
    const ventana = document.getElementById("ventana-dia");

    if (ventana && ventana.classList.contains("activa")) {
        iniciarAlbumFamiliar();
    }
});

const ventanaAlbum = document.getElementById("ventana-dia");

if (ventanaAlbum) {
    observadorAlbum.observe(ventanaAlbum, {
        attributes: true,
        attributeFilter: ["class"]
    });
}
