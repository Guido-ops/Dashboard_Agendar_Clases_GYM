document.addEventListener("DOMContentLoaded", function() {

    const tabla = document.querySelector("#tablaClientes tbody");
    const inputBuscar = document.getElementById("buscarCliente");

    const formEditar = document.getElementById("formEditarCliente");
    const btnCancelarEdicion = document.getElementById("btnCancelarEdicion");

    let clientes = [];
    const datosGuardados = localStorage.getItem("usuarios");

    if (datosGuardados != null) {
        clientes = JSON.parse(datosGuardados);
    }

    let indiceEditando = null;

    function guardarClientes() {
        localStorage.setItem("usuarios", JSON.stringify(clientes));
    }

    function mostrarClientes(listaClientes) {

        tabla.innerHTML = "";

        listaClientes.forEach(function(cliente) {

            const fila = document.createElement("tr");

            const datos = [
                cliente.nombre,
                cliente.apellido,
                cliente.correo,
                cliente.pais
            ];

            datos.forEach(function(dato) {

                const celda = document.createElement("td");
                celda.textContent = dato || "";

                fila.appendChild(celda);
            });

            // Columna de acciones: editar y eliminar
            const acciones = document.createElement("td");

            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.type = "button";
            btnEditar.addEventListener("click", function() {
                abrirEdicion(cliente);
            });

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.type = "button";
            btnEliminar.addEventListener("click", function() {
                eliminarCliente(cliente);
            });

            acciones.appendChild(btnEditar);
            acciones.appendChild(btnEliminar);
            fila.appendChild(acciones);

            tabla.appendChild(fila);
        });
    }

    // Filtrar clientes por nombre o apellido (sin distinguir mayúsculas/minúsculas)
    function filtrarClientes(texto) {

        const textoBusqueda = texto.trim().toLowerCase();

        if (textoBusqueda === "") {
            return clientes;
        }

        return clientes.filter(function(cliente) {

            const nombre = (cliente.nombre || "").toLowerCase();
            const apellido = (cliente.apellido || "").toLowerCase();

            return nombre.includes(textoBusqueda) || apellido.includes(textoBusqueda);
        });
    }

    function refrescarTabla() {
        mostrarClientes(filtrarClientes(inputBuscar.value));
    }

    inputBuscar.addEventListener("input", refrescarTabla);

    // Abrir el formulario de edición con los datos del cliente seleccionado
    function abrirEdicion(cliente) {

        indiceEditando = clientes.indexOf(cliente);

        document.getElementById("editNombre").value = cliente.nombre || "";
        document.getElementById("editApellido").value = cliente.apellido || "";
        document.getElementById("editCorreo").value = cliente.correo || "";
        document.getElementById("editTelefono").value = cliente.telefono || "";
        document.getElementById("editDireccion").value = cliente.direccion || "";
        document.getElementById("editPais").value = cliente.pais || "";

        formEditar.style.display = "flex";
        formEditar.scrollIntoView({ behavior: "smooth" });
    }

    // Guardar los cambios del cliente que se está editando
    formEditar.addEventListener("submit", function(event) {

        event.preventDefault();

        if (indiceEditando === null) {
            return;
        }

        const nombre = document.getElementById("editNombre").value.trim();
        const apellido = document.getElementById("editApellido").value.trim();
        const correo = document.getElementById("editCorreo").value.trim();
        const telefono = document.getElementById("editTelefono").value.trim();
        const direccion = document.getElementById("editDireccion").value.trim();
        const pais = document.getElementById("editPais").value;

        if (!nombre || !apellido || !correo) {
            alert("Nombre, apellido y correo no pueden estar vacíos");
            return;
        }

        const clienteActual = clientes[indiceEditando];

        clienteActual.nombre = nombre;
        clienteActual.apellido = apellido;
        clienteActual.correo = correo;
        clienteActual.telefono = telefono;
        clienteActual.direccion = direccion;
        clienteActual.pais = pais;

        guardarClientes();
        cerrarEdicion();
        refrescarTabla();
    });

    btnCancelarEdicion.addEventListener("click", cerrarEdicion);

    function cerrarEdicion() {
        indiceEditando = null;
        formEditar.reset();
        formEditar.style.display = "none";
    }

    // Eliminar un cliente de la lista
    function eliminarCliente(cliente) {

        const confirmar = confirm("¿Desea eliminar a " + cliente.nombre + " " + cliente.apellido + "?");

        if (!confirmar) {
            return;
        }

        const indice = clientes.indexOf(cliente);

        if (indice !== -1) {
            clientes.splice(indice, 1);
            guardarClientes();
            refrescarTabla();
        }
    }

    mostrarClientes(clientes);
});
