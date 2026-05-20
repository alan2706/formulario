const formularioRegistro = document.getElementById('formularioRegistro');
const formularioLogin = document.getElementById('formularioLogin');
const botonLogin = document.getElementById('botonLogin');
const tituloFormulario = document.getElementById('tituloFormulario');

botonLogin.addEventListener('click', function() {
    const esRegistroVisible = formularioRegistro.classList.contains('activo');

    if (esRegistroVisible) {
        formularioRegistro.classList.remove('activo');
        formularioRegistro.classList.add('oculto');
        formularioLogin.classList.remove('oculto');
        formularioLogin.classList.add('activo');
        tituloFormulario.textContent = 'Login';
        botonLogin.textContent = 'Volver a registro';
    } else {
        formularioLogin.classList.remove('activo');
        formularioLogin.classList.add('oculto');
        formularioRegistro.classList.remove('oculto');
        formularioRegistro.classList.add('activo');
        tituloFormulario.textContent = 'Registro';
        botonLogin.textContent = 'Ir a login';
    }
});

function mostrarAlertaPersonalizada(mensaje, tipo) {
    const contenedor = document.createElement('div');
    contenedor.textContent = mensaje;
    contenedor.className = tipo === 'error' ? 'mensaje-error' : 'mensaje-exito';
    const formularioActivo = document.querySelector('form.activo');

    // Eliminar mensajes previos
    const mensajePrevio = formularioActivo.querySelector('.mensaje-error, .mensaje-exito');
    if (mensajePrevio) {
        mensajePrevio.remove();
    }

    formularioActivo.appendChild(contenedor);
}

function validarCorreo(correo) {
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexCorreo.test(correo);
}

formularioRegistro.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const contrasena = document.getElementById('contrasena').value;

    if (nombre.trim() === '') {
        mostrarAlertaPersonalizada('El nombre no puede quedar vacío.', 'error');
        return;
    }

    if (nombre.length < 3) {
        mostrarAlertaPersonalizada('El nombre debe tener al menos 3 caracteres.', 'error');
        return;
    }

    if (!validarCorreo(correo)) {
        mostrarAlertaPersonalizada('Introduce un correo electrónico válido.', 'error');
        return;
    }

    if (contrasena.length < 8) {
        mostrarAlertaPersonalizada('La contraseña debe tener al menos 8 caracteres.', 'error');
        return;
    }

    if (/\s/.test(contrasena)) {
        mostrarAlertaPersonalizada('La contraseña no puede contener espacios.', 'error');
        return;
    }

    mostrarAlertaPersonalizada('Registro exitoso. Bienvenido/a, ' + nombre + '!', 'exito');
    formularioRegistro.reset();
});

formularioLogin.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const correoLogin = document.getElementById('correoLogin').value;
    const contrasenaLogin = document.getElementById('contrasenaLogin').value;

    if (correoLogin.trim() === '' || contrasenaLogin.trim() === '') {
        mostrarAlertaPersonalizada('Ambos campos del login son obligatorios.', 'error');
        return;
    }

    if (!validarCorreo(correoLogin)) {
        mostrarAlertaPersonalizada('Por favor introduce un correo válido para login.', 'error');
        return;
    }

    if (contrasenaLogin.length < 8) {
        mostrarAlertaPersonalizada('La contraseña de acceso debe tener al menos 8 caracteres.', 'error');
        return;
    }

    mostrarAlertaPersonalizada('¡Login correcto! Has ingresado con éxito.', 'exito');
    formularioLogin.reset();
});
