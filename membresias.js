document.addEventListener("DOMContentLoaded", function() {

    // Elementos del HTML
    const formulario = document.getElementById("formMembresia");
    const clienteSelect = document.getElementById("clienteMembresia");
    const planSelect = document.getElementById("planMembresia");
    const fechaSelect = document.getElementById("fechaInicio");
    const montoInput = document.getElementById("montoMembresia");
    const tabla = document.querySelector("#tablaMembresias tbody");
    const modal = document.getElementById("modalMembresia");
    const modalTexto = document.getElementById("modalTexto");
    const btnCerrarModal = document.getElementById("btnCerrarModal");

    // Planes: nombre, duración en meses y precio
    const planes = {
        mensual: { nombre: "Mensual", meses: 1, precio: 25000 },
        trimestral: { nombre: "Trimestral", meses: 3, precio: 65000 },
        anual: { nombre: "Anual", meses: 12, precio: 220000 }
    };

    // Datos guardados en localStorage
    const clientes = JSON.parse(localStorage.getItem("usuarios")) || [];
    let membresias = JSON.parse(localStorage.getItem("membresias")) || [];

    // Convertir una fecha a formato YYYY-MM-DD
    function formatearFecha(fecha) {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");
        return anio + "-" + mes + "-" + dia;
    }

    // Llenar el select de clientes
    clientes.forEach(function(cliente) {
        const opcion = document.createElement("option");
        opcion.value = cliente.nombre + " " + cliente.apellido;
        opcion.textContent = cliente.nombre + " " + cliente.apellido;
        clienteSelect.appendChild(opcion);
    });

    // Llenar el select de fechas: hoy y los próximos 6 días
    for (let i = 0; i < 7; i++) {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() + i);

        const opcion = document.createElement("option");
        opcion.value = formatearFecha(fecha);
        opcion.textContent = formatearFecha(fecha);
        fechaSelect.appendChild(opcion);
    }

    // Mostrar las membresías en la tabla
    function mostrarMembresias() {

        tabla.innerHTML = "";
        const hoy = formatearFecha(new Date());

        membresias.forEach(function(membresia, indice) {

            // Si todavía no llega el vencimiento, está activa
            let estado = "Vencida";
            if (membresia.vencimiento >= hoy) {
                estado = "Activa";
            }

            const fila = document.createElement("tr");

            const datos = [
                membresia.cliente,
                membresia.plan,
                membresia.inicio,
                membresia.vencimiento,
                "$" + membresia.monto,
                estado
            ];

            datos.forEach(function(dato) {
                const celda = document.createElement("td");
                celda.textContent = dato;
                fila.appendChild(celda);
            });

            // Botón para eliminar
            const acciones = document.createElement("td");
            const boton = document.createElement("button");
            boton.textContent = "Eliminar";
            boton.type = "button";
            boton.addEventListener("click", function() {
                eliminarMembresia(indice);
            });
            acciones.appendChild(boton);
            fila.appendChild(acciones);

            tabla.appendChild(fila);
        });
    }

    // Registrar una membresía
    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const cliente = clienteSelect.value;
        const plan = planSelect.value;
        const inicio = fechaSelect.value;
        const monto = Number(montoInput.value);

        // Validación 1: cliente seleccionado
        if (cliente === "") {
            alert("Debe seleccionar un cliente");
            return;
        }

        // Validación 2: plan seleccionado
        if (plan === "") {
            alert("Debe seleccionar un plan");
            return;
        }

        // Validación 3: fecha seleccionada
        if (inicio === "") {
            alert("Debe seleccionar una fecha de inicio");
            return;
        }

        // Validación 4: el monto debe ser igual al precio del plan
        if (monto !== planes[plan].precio) {
            alert("El monto del plan " + planes[plan].nombre + " es $" + planes[plan].precio);
            return;
        }

        // Validación 5: el cliente no puede tener otra membresía activa
        const hoy = formatearFecha(new Date());

        const tieneActiva = membresias.some(function(membresia) {
            return membresia.cliente === cliente && membresia.vencimiento >= hoy;
        });

        if (tieneActiva) {
            alert(cliente + " ya tiene una membresía activa");
            return;
        }

        // Calcular el vencimiento: inicio + meses del plan
        const fechaVence = new Date(inicio + "T00:00");
        fechaVence.setMonth(fechaVence.getMonth() + planes[plan].meses);

        const nuevaMembresia = {
            cliente: cliente,
            plan: planes[plan].nombre,
            inicio: inicio,
            vencimiento: formatearFecha(fechaVence),
            monto: monto
        };

        membresias.push(nuevaMembresia);
        localStorage.setItem("membresias", JSON.stringify(membresias));

        mostrarMembresias();
        formulario.reset();

        // Abrir el modal con el resumen
        modalTexto.textContent = cliente + " quedó con plan " + nuevaMembresia.plan +
                                 " hasta el " + nuevaMembresia.vencimiento;
        modal.style.display = "flex";
    });

    // Cerrar el modal
    btnCerrarModal.addEventListener("click", function() {
        modal.style.display = "none";
    });

    // Eliminar una membresía
    function eliminarMembresia(indice) {

        const confirmar = confirm("¿Desea eliminar esta membresía?");

        if (confirmar) {
            membresias.splice(indice, 1);
            localStorage.setItem("membresias", JSON.stringify(membresias));
            mostrarMembresias();
        }
    }

    // Mostrar la tabla al abrir la página
    mostrarMembresias();
});
