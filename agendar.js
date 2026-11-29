document.addEventListener("DOMContentLoaded", function() {

    const formulario = document.getElementById("FormAgendar");
    const tabla = document.querySelector("#tablaClases tbody");
    const btnCancelar = document.getElementById("btnCancelar");
    const selectFecha = document.getElementById("fecha");

    let clases = [];

    const datosGuardados = localStorage.getItem("clasesAgendadas");

    if (datosGuardados != null) {
        clases = JSON.parse(datosGuardados);
    }

    const diasSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

    // Convertir una fecha a formato YYYY-MM-DD
    function formatearFecha(fecha) {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    }

    // Cargar los próximos días disponibles en el select de fecha
    function cargarDiasDisponibles(cantidadDias) {

        const hoy = new Date();

        for (let i = 0; i < cantidadDias; i++) {

            const fecha = new Date(hoy);
            fecha.setDate(hoy.getDate() + i);

            const valor = formatearFecha(fecha);
            const etiqueta = diasSemana[fecha.getDay()] + " " + valor;

            const opcion = document.createElement("option");
            opcion.value = valor;
            opcion.textContent = etiqueta;

            selectFecha.appendChild(opcion);
        }
    }

    cargarDiasDisponibles(7);

    function mostrarClases() {

        tabla.innerHTML = "";

        clases.forEach(function(clase, indice) {

            const fila = document.createElement("tr");

            const datos = [
                clase.servicio,
                clase.fecha,
                clase.hora
            ];

            datos.forEach(function(dato) {
                const celda = document.createElement("td");
                celda.textContent = dato;
                fila.appendChild(celda);
            });

            // Botón para cancelar la clase
            const acciones = document.createElement("td");
            const btnCancelarClase = document.createElement("button");

            btnCancelarClase.textContent = "Cancelar";
            btnCancelarClase.type = "button";

            btnCancelarClase.addEventListener("click", function() {
                cancelarClase(indice);
            });

            acciones.appendChild(btnCancelarClase);
            fila.appendChild(acciones);

            tabla.appendChild(fila);
        });
    }

    // Cancelar una clase agendada
    function cancelarClase(indice) {

        const confirmar = confirm("¿Desea cancelar esta clase?");

        if (confirmar) {

            clases.splice(indice, 1);

            localStorage.setItem("clasesAgendadas", JSON.stringify(clases));

            mostrarClases();
        }
    }

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const servicio = document.getElementById("servicioSelect").value;
        const fecha = selectFecha.value;
        const hora = document.getElementById("hora").value;

        if (!servicio || !fecha || !hora) {
            alert("Debe completar todos los campos");
            return;
        }

        // Comprobar que el día y horario elegidos sean futuros
        const fechaClase = new Date(fecha + "T" + hora);

        if (isNaN(fechaClase.getTime()) || fechaClase <= new Date()) {
            alert("Debe seleccionar un día y horario futuro");
            return;
        }

        const nuevaClase = {
            servicio: servicio,
            fecha: fecha,
            hora: hora
        };

        clases.push(nuevaClase);

        localStorage.setItem("clasesAgendadas", JSON.stringify(clases));

        mostrarClases();
        formulario.reset();

    });

    btnCancelar.addEventListener("click", function() {
        formulario.reset();
    });

    mostrarClases();

});
