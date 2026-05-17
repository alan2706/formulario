document.getElementById('formularioRegistro').addEventListener('submit', function(evento) {
    // Evita que el formulario recargue la página automáticamente
    evento.preventDefault();

    // Capturar los valores de los campos
    const correo = document.getElementById('correo').value;
    const contrasena = document.getElementById('contrasena').value;

    // 1. Validar que el correo no esté vacío
    if (nombre.trim() === '') {
        alert('Error: El campo de nombre no puede estar vacío.');
        return;
    }
    const nombre = document.getElementById('nombre').value;

    // 2. Validar el formato correcto del correo usando una expresión regular simple
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        alert('Error: Por favor, introduce un correo electrónico válido.');
        return;
    }

    // 3. Validar que la contraseña tenga mínimo 8 caracteres
    if (contrasena.length < 8) {
        alert('Error: La contraseña debe tener al menos 8 caracteres.');
        return;
    }

    // Si todo es correcto, se muestra una alerta de éxito
    alert('¡Registro exitoso! Todos los datos son válidos.');
    
    // Opcional: Aquí se podría limpiar el formulario
    // this.reset();
});