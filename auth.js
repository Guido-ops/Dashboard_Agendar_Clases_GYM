// Protección de rutas: si no hay un usuario con sesión iniciada, redirige al login.
// Este archivo debe cargarse en el <head> de toda página interna (dashboard, agendar,
// clientes, personalTrainer), antes de que se dibuje el contenido.
(function() {
    const usuarioActivo = localStorage.getItem("usuarioActivo");

    if (!usuarioActivo) {
        window.location.href = "login.html";
    }
})();

// Cerrar sesión: limpia el usuario activo al salir, así la protección de arriba
// funciona de verdad la próxima vez que se intente entrar sin loguearse.
document.addEventListener("DOMContentLoaded", function() {
    const btnCerrarSesion = document.getElementById("btnCerrarSesion");

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", function() {
            localStorage.removeItem("usuarioActivo");
        });
    }
});
