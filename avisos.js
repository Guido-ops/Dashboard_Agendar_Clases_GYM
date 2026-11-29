
document.addEventListener("DOMContentLoaded", function() {

    // Obtener los elementos del HTML
    const formulario = document.getElementById("formAvisos");
    const tabla = document.querySelector("#tablaAvisos tbody");

    // Recuperar los avisos guardados
    let avisos = JSON.parse(localStorage.getItem("avisos")) || [];

    // Función para mostrar los avisos en la tabla
    function mostrarAvisos() {

        tabla.innerHTML = "";

        avisos.forEach(function(aviso, indice) {

            const fila = document.createElement("tr");

            const datos = [aviso.titulo, aviso.mensaje];

            datos.forEach(function(dato) {

                const celda = document.createElement("td");
                celda.textContent = dato;
                fila.appendChild(celda);

            });

            // Crear botón para eliminar
            const celdaAcciones = document.createElement("td");
            const botonEliminar = document.createElement("button");

            botonEliminar.textContent = "Eliminar";
            botonEliminar.type = "button";

            botonEliminar.addEventListener("click", function() {
                eliminarAviso(indice);
            });

            celdaAcciones.appendChild(botonEliminar);
            fila.appendChild(celdaAcciones);

            tabla.appendChild(fila);

        });
    }

    // Evento para publicar un aviso
    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const titulo = document.getElementById("tituloAviso").value.trim();
        const mensaje = document.getElementById("mensajeAviso").value.trim();

        // Validar que los campos no estén vacíos
        if (titulo === "" || mensaje === "") {
            alert("Debe completar todos los campos");
            return;
        }

        // Crear un nuevo aviso
        const nuevoAviso = {
            titulo: titulo,
            mensaje: mensaje
        };

        // Agregar aviso al arreglo
        avisos.push(nuevoAviso);

        // Guardar en localStorage
        localStorage.setItem("avisos", JSON.stringify(avisos));

        // Actualizar la tabla
        mostrarAvisos();

        // Limpiar formulario
        formulario.reset();

        alert("Aviso publicado correctamente");

    });

    // Función para eliminar un aviso
    function eliminarAviso(indice) {

        const confirmar = confirm("¿Desea eliminar este aviso?");

        if (confirmar) {

            avisos.splice(indice, 1);

            localStorage.setItem("avisos", JSON.stringify(avisos));

            mostrarAvisos();

        }
    }

    // Mostrar los avisos al abrir la página
    mostrarAvisos();

});
