window.onload = function() {
    const nombreGuardado = localStorage.getItem("usuarioLogueado");

    if (nombreGuardado) {
        const botonMenu = document.getElementById("btnAbrir");
        
        // 1. Cambiamos el aspecto (lo que ya hacía)
        botonMenu.innerHTML = "👤 Hola, " + nombreGuardado;
        botonMenu.style.backgroundColor = "#28a745";
        botonMenu.style.color = "white";

        // 2. LA CLAVE: Le damos la función de cerrar sesión de inmediato
        botonMenu.onclick = function() {
            const respuesta = confirm("¿Deseas cerrar sesión, " + nombreGuardado + "? ");
            if (respuesta) {
                localStorage.removeItem("usuarioLogueado"); // Borramos de la memoria 
                location.reload(); // Refrescamos para que todo vuelva a "Ingresar"
            }
        };
    }
};

// 1. Guardamos los elementos en variables
const modal = document.getElementById("miModal");
const btnAbrir = document.getElementById("btnAbrir");
const btnCerrar = document.querySelector(".cerrar");

// 2. Funcion para abrir el modal
btnAbrir.onclick = function() {
    modal.style.display = "block";
}

// 3. Funcion para cerrar el modal al tocar la (x)
btnCerrar.onclick = function() {
    modal.style.display = "none";
}

// 4. Cerrar el modal si tocan fuera de la caja blanca
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


     // 1. Iniciamos la cuenta
let cuenta = 0;

// 2. Buscamos el elemento del número
const visorNumero = document.getElementById("contador-carrito");

// 3. Seleccionamos todos los botones que existen
const botonesDeLaPagina = document.querySelectorAll("button");

// 4. Recorremos los botones para encontrar los de "Agregar"
botonesDeLaPagina.forEach((boton) => {
    if (boton.textContent.trim().includes("Agregar")) {
        boton.addEventListener("click", function() {
            // Aumentamos el valor
            cuenta = cuenta + 1;
            // Lo mostramos en el menú ✨
            visorNumero.textContent = cuenta;
            console.log("Producto añadido. Total: " + cuenta);
        });
    }
});


// 1. Control universal para cerrar el modal
document.addEventListener("click", function(event) {
    // Si tocas la X (que tiene la clase "cerrar") 
    if (event.target.classList.contains("cerrar")) {
        modal.style.display = "none";
    }
    //Si tocas el fondo oscuro fuera de la cajita blanca
    if (event.target == modal) {
        modal.style.display = "none";
    }
});


const enlaceRegistro = document.getElementById("ir-a-registro");
const contenedorModal = document.querySelector(".contenido-modal");

enlaceRegistro.onclick = function(event) {
    event.preventDefault(); 
    
    // Cambiamos el contenido por el de Registro 
    contenedorModal.innerHTML = `
        <span class="cerrar">&times;</span>
        <h2>Crear Cuenta </h2>
        <form id="form-registro">
            <label for="nuevo-usuario">Nombre Completo:</label>
            <input type="text" id="nuevo-usuario" required>
            
            <label for="nuevo-email">Correo Electrónico:</label>
            <input type="email" id="nuevo-email" required>
            
            <label for="nueva-password">Contraseña:</label>
            <input type="password" id="nueva-password" required>
            
            <button type="submit">Registrarme</button>
        </form>
        <p>¿Ya tienes cuenta? <a href="#" id="ir-a-login">Inicia sesión aquí</a></p>
    `;
};


// 1. Funcion para mostrar el formulario de INICIO DE SESIÓN
function mostrarLogin() {
    contenedorModal.innerHTML = ` <span class="cerrar">&times;</span>
    <h2>Iniciar Sesión</h2>
    <form id="form-login">
    <form id="form-login">
    <label>Usuario:</label>
    <input type="text" id="text" required>
    <label>Contraseña:</label>
    <input type="password" required>
    <button type="submit">Entrar</button>
    </form>
    <p>¿No tienes cuenta?<a href="#" id="ir-a-registro">Regístrate aquí</a></p>`;
}

// 2. Funcion para mostrar el formulario de REGISTRO
function mostrarRegistro() {
    contenedorModal.innerHTML = `<span class="cerrar">&times;</span>
    <h2>Crear Cuenta </h2>
    <form id="form-registro">
    <label>Nombre Completo:</label>
    <input type="text" id="reg-nombre" required>
    <label>Correo Electrónico:</label>
    <input type="email" id="reg-correo" required>
    <label>Contraseña:</label>
    <input type="password" id="reg-pass" required>
    <button type="submit">Registrarme</button>
    </form>
    <p>¿Ya tienes cuenta? <a href="#" id="ir-a-login">Inicia sesión aquí</a></p>`;
   
}

// 3. El "Cerebro" que detecta los clicks en los enlaces
document.addEventListener("click", function(event) {
    if (event.target.id === "ir-a-registro") {
        event.preventDefault();
        mostrarRegistro();
    }
    if (event.target.id === "ir-a-login") {
        event.preventDefault();
        mostrarLogin();
    }
});



// 2. DESPUÉS creamos las funciones
function mostrarLogin() {
    contenedorModal.innerHTML = `
        <span class="cerrar">&times;</span>
        <h2>Iniciar Sesión </h2>
        <form>
            <label>Usuario:</label>
            <input type="text" required>
            <label>Contraseña:</label>
            <input type="password" required>
            <button type="submit">Entrar</button>
        </form>
        <p>¿No tienes cuenta? <a href="#" id="ir-a-registro">Regístrate aquí</a></p>
    `;
}

function mostrarRegistro() {
    contenedorModal.innerHTML = `
        <span class="cerrar">&times;</span>
        <h2>Crear Cuenta </h2>
        <form>
            <label>Nombre Completo:</label>
            <input type="text" id="reg-nombre" required>
            <label>Correo:</label>
            <input type="email" id="reg-correo" required>
            <label>Contraseña:</label>
            <input type="password" id="reg-pass" required>
            <button type="submit">Registrarme</button>
        </form>
        <p>¿Ya tienes cuenta? <a href="#" id="ir-a-login">Inicia sesión aquí</a></p>
    `;
}


// 3. AL FINAL ponemos los escuchadores de clics
document.addEventListener("click", function(event) {
    if (event.target.id === "ir-a-registro") {
        event.preventDefault();
        mostrarRegistro();
    }
    if (event.target.id === "ir-a-login") {
        event.preventDefault();
        mostrarLogin();
    }
    // Para cerrar el modal
    if (event.target.classList.contains("cerrar") || event.target === modal) {
        modal.style.display = "none";
    }
});

document.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("reg-nombre").value; 
    // Aqui se añade la linea
    localStorage.setItem("usuarioLogueado", nombre);

    // Atrapamos el nombre
    alert("¡Hola " + nombre + ", ya eres parte de la panadería! 🥐");
    //... resto del codigo (reset, cerrar modal, etc.)


    // AQUI AAGREGAMOS LA LINEA MAGICA:
    document.getElementById("btnAbrir").innerHTML = " 👤 Hola," + nombre;
    // Cambiamos el color de fondo a un tono elegante (ejemplo: verde exito)
    document.getElementById("btnAbrir").style.background = "#D4A379";
    document.getElementById("btnAbrir").style.color = "white"; //Aseguramos que el texto sea blanco

    // 3. Cambiamos lo que hace el botón al hacerle clic
document.getElementById("btnAbrir").onclick = function() {
    // Preguntamos al usuario si quiere salir
    const respuesta = confirm("¿Deseas cerrar sesión, " + nombre + "? ");
    
    if (respuesta) {
        // Si dice que sí, restauramos todo como al principio:
        this.innerHTML = "Ingresar";
        this.style.backgroundColor = ""; // Vuelve al color original del CSS
        this.style.color = "";
        
        // Volvemos a asignarle la función de abrir el modal
        this.onclick = function() {
            modal.style.display = "block";
            mostrarLogin();
        };
        
        alert("Has salido de la cuenta. ¡Vuelve pronto por más pan! ");
    }
};
    // 1. Limpiamos los campos del formulario 
    event.target.reset(); 

    // 2. Cerramos el modal usando la variable que ya creaste 
    modal.style.display = "none"; 
});

