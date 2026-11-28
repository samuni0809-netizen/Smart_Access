
document.addEventListener('DOMContentLoaded', function () {
    const botonesEditar = document.querySelectorAll('.boton-editar-registro');

    const campoId = document.getElementById('editar-id-usuario');
    const campoNombres = document.getElementById('editar-nombre');
    const campoApellidos = document.getElementById('editar-apellido');
    const campoDocumento = document.getElementById('editar-documento');
    const campoCorreo = document.getElementById('editar-correo');
    const campoEstado = document.getElementById('editar-estado');
    const campoCentro = document.getElementById('editar-centro');
    const campoTipo = document.getElementById('editar-tipo');
    const campoRol = document.getElementById('editar-rol');

    botonesEditar.forEach(function (boton) {
        boton.addEventListener('click', function () {
            campoId.value = boton.dataset.id;
            campoNombres.value = boton.dataset.nombres;
            campoApellidos.value = boton.dataset.apellidos;
            campoDocumento.value = boton.dataset.documento;
            campoCorreo.value = boton.dataset.correo;
            campoEstado.value = boton.dataset.estado;
            campoCentro.value = boton.dataset.centro;
            campoTipo.value = boton.dataset.tipoCuenta;
            campoRol.value = boton.dataset.idRol;
        });
    });
});

// Mostrar los datos del usuario seleccionado
document.addEventListener('DOMContentLoaded', function () {

    const botonesVer = document.querySelectorAll('.boton-ver-registro');

    const nombreCompleto = document.getElementById('ver-nombre-completo');
    const documento = document.getElementById('ver-documento');
    const correo = document.getElementById('ver-correo');
    const rol = document.getElementById('ver-rol');
    const estado = document.getElementById('ver-estado');
    const centro = document.getElementById('ver-centro');
    const tipoCuenta = document.getElementById('ver-tipo-cuenta');
    const fechaRegistro = document.getElementById('ver-fecha-registro');
    const idUsuario = document.getElementById('ver-id-usuario');

    botonesVer.forEach(function (boton) {

        boton.addEventListener('click', function () {

            nombreCompleto.textContent =
                boton.dataset.nombres + ' ' + boton.dataset.apellidos;

            documento.textContent = boton.dataset.documento;
            correo.textContent = boton.dataset.correo;

            estado.textContent = boton.dataset.estado;
            centro.textContent = boton.dataset.centro;

            tipoCuenta.textContent = boton.dataset.tipoCuenta;
            fechaRegistro.textContent = boton.dataset.fechaRegistro;
            idUsuario.textContent = boton.dataset.id;

            // Mostrar el nombre del rol según su ID
            if (boton.dataset.idRol === '1') {
                rol.textContent = 'Usuario';
            } else if (boton.dataset.idRol === '2') {
                rol.textContent = 'Vigilante';
            } else if (boton.dataset.idRol === '3') {
                rol.textContent = 'Administrador';
            } else {
                rol.textContent = 'No definido';
            }

        });

    });

});