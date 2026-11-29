document.addEventListener("DOMContentLoaded", function() {

    const formulario = document.getElementById("formAsistencia");
    const clienteSelect = document.getElementById("clienteAsistencia");
    const tabla = document.querySelector("#tablaAsistenciaHoy tbody");
    const fechaHoyTexto = document.getElementById("fechaHoyTexto");

    // Recuperar clientes registrados
    let clientes = [];
    const datosClientes = localStorage.getItem("usuarios");

    if (datosClientes != null) {
        clientes = JSON.parse(datosClientes);
    }

    // Recuperar asistencias guardadas
    let asistencias = [];
    const datosAsistencias = localStorage.getItem("asistencias");

    if (datosAsistencias != null) {
        asistencias = JSON.parse(datosAsistencias);
    }

    // Convertir una fecha a formato YYYY-MM-DD
    function formatearFecha(fecha) {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    }

    // Convertir una fecha a formato HH:MM
    function formatearHora(fecha) {
        const horas = String(fecha.getHours()).padStart(2, "0");
        const minutos = String(fecha.getMinutes()).padStart(2, "0");

        return `${horas}:${minutos}`;
    }

    const fechaHoy = formatearFecha(new Date());
    fechaHoyTexto.textContent = fechaHoy;

    // Mostrar clientes en el selector
    clientes.forEach(function(cliente, indice) {

        const opcion = document.createElement("option");

        opcion.value = indice;
        opcion.textContent = cliente.nombre + " " + cliente.apellido;

        clienteSelect.appendChild(opcion);
    });

    // Mostrar la asistencia registrada hoy
    function mostrarAsistenciaHoy() {

        tabla.innerHTML = "";

        const asistenciasHoy = asistencias.filter(function(asistencia) {
            return asistencia.fecha === fechaHoy;
        });

        asistenciasHoy.forEach(function(asistencia) {

            const fila = document.createElement("tr");

            const celdaCliente = document.createElement("td");
            celdaCliente.textContent = asistencia.cliente;

            const celdaHora = document.createElement("td");
            celdaHora.textContent = asistencia.hora;

            const celdaAcciones = document.createElement("td");
            const boton = document.createElement("button");

            boton.textContent = "Quitar";
            boton.type = "button";

            boton.addEventListener("click", function() {
                quitarAsistencia(asistencia);
            });

            celdaAcciones.appendChild(boton);

            fila.appendChild(celdaCliente);
            fila.appendChild(celdaHora);
            fila.appendChild(celdaAcciones);

            tabla.appendChild(fila);
        });
    }

    // Registrar la asistencia del cliente seleccionado
    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const indiceCliente = clienteSelect.value;

        if (indiceCliente === "") {
            alert("Debe seleccionar un cliente");
            return;
        }

        const cliente = clientes[Number(indiceCliente)];

        if (!cliente) {
            alert("Cliente no encontrado");
            return;
        }

        const nombreCompleto = cliente.nombre + " " + cliente.apellido;

        // Evitar marcar asistencia dos veces el mismo día para el mismo cliente
        const yaAsistioHoy = asistencias.some(function(asistencia) {
            return asistencia.cliente === nombreCompleto && asistencia.fecha === fechaHoy;
        });

        if (yaAsistioHoy) {
            alert(nombreCompleto + " ya registró su asistencia hoy");
            return;
        }

        const nuevaAsistencia = {
            cliente: nombreCompleto,
            fecha: fechaHoy,
            hora: formatearHora(new Date())
        };

        asistencias.push(nuevaAsistencia);

        localStorage.setItem("asistencias", JSON.stringify(asistencias));

        mostrarAsistenciaHoy();
        formulario.reset();
    });

    // Quitar un registro de asistencia (por si se marcó por error)
    function quitarAsistencia(asistencia) {

        const confirmar = confirm("¿Quitar la asistencia de " + asistencia.cliente + "?");

        if (confirmar) {

            const indice = asistencias.indexOf(asistencia);

            if (indice !== -1) {
                asistencias.splice(indice, 1);
                localStorage.setItem("asistencias", JSON.stringify(asistencias));
                mostrarAsistenciaHoy();
            }
        }
    }

    mostrarAsistenciaHoy();
});
