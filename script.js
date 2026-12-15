const fecha = new Date(2026, 6, 15); // Note: Months are 0-indexed in JavaScript
document.getElementById("fecha").innerHTML = fecha.toLocaleDateString()


            alert("Iniciando sesión...");

            const usuario = document.getElementById("usuario").value;

            const contrasena = document.getElementById("contrasena").value;

            const mensaje = document.getElementById("mensaje");

            mensaje.textContent = "Verificando...";

            const { data, error } = await supabase.auth.signInWithPassword({

                email: usuario,

                password: contrasena

            });

            if (error) 

              
  // =================================
// CONEXIÓN CON SUPABASE
// =================================

 SUPABASE_URL = "https://hypxybgvxvpwfqflijty.supabase.co";
 const SUPABASE_KEYS = "sb_publishable_x6A2XiGzM9F2QIk9xwBUvA_UK3HoJJz";

const supabaseCRUD = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// =================================
// ELEMENTOS DEL FORMULARIO
// =================================

const formProducto = document.getElementById("formProducto");
const productoId = document.getElementById("productoId");
const productoNombre = document.getElementById("productoNombre");
const productoCategoria = document.getElementById("productoCategoria");
const productoPrecio = document.getElementById("productoPrecio");
const mensajeCRUD = document.getElementById("mensajeCRUD");
const tablaProductos = document.getElementById("tablaProductos");


// =================================
// INSERTAR Y ACTUALIZAR
// =================================

formProducto.addEventListener("submit", async function(e) {

    e.preventDefault();

    const producto = {
        nombre: productoNombre.value.trim(),
        categoria: productoCategoria.value,
        precio: Number(productoPrecio.value)
    };

    let resultado;

    if (productoId.value === "") {

        // INSERTAR
        resultado = await supabaseCRUD
            .from("productos")
            .insert([producto]);

    } else {

        // ACTUALIZAR
        resultado = await supabaseCRUD
            .from("productos")
            .update(producto)
            .eq("id", productoId.value);
    }

    if (resultado.error) {
        mensajeCRUD.textContent = resultado.error.message;
        return;
    }

    mensajeCRUD.textContent = "Operación realizada correctamente";

    limpiarProducto();
    consultarProductos();
});


// =================================
// CONSULTAR PRODUCTOS
// =================================

async function consultarProductos() {

    const { data, error } = await supabaseCRUD
        .from("productos")
        .select("*")
        .order("id");

    if (error) {
        mensajeCRUD.textContent = error.message;
        return;
    }

    tablaProductos.innerHTML = "";

    data.forEach(producto => {

        const fila = document.createElement("tr");

        [
            producto.id,
            producto.nombre,
            producto.categoria,
            producto.precio
        ].forEach(valor => {

            const celda = document.createElement("td");
            celda.textContent = valor;
            fila.appendChild(celda);

        });

        const acciones = document.createElement("td");

        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";

        botonEditar.onclick = function() {
            productoId.value = producto.id;
            productoNombre.value = producto.nombre;
            productoCategoria.value = producto.categoria;
            productoPrecio.value = producto.precio;

            document.getElementById("guardarProducto")
                .textContent = "Actualizar producto";
        };

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.onclick = function() {
            eliminarProducto(producto.id);
        };

        acciones.append(botonEditar, botonEliminar);
        fila.appendChild(acciones);
        tablaProductos.appendChild(fila);

    });
}


// =================================
// ELIMINAR PRODUCTOS
// =================================

async function eliminarProducto(id) {

    if (!confirm("¿Deseas eliminar este producto?")) {
        return;
    }

    const { error } = await supabaseCRUD
        .from("productos")
        .delete()
        .eq("id", id);

    if (error) {
        mensajeCRUD.textContent = error.message;
        return;
    }

    mensajeCRUD.textContent = "Producto eliminado correctamente";

    consultarProductos();
}


// =================================
// LIMPIAR FORMULARIO
// =================================

function limpiarProducto() {

    formProducto.reset();
    productoId.value = "";

    document.getElementById("guardarProducto")
        .textContent = "Insertar producto";
}


// =================================
// BOTONES
// =================================

document.getElementById("consultarProductos")
    .addEventListener("click", consultarProductos);

document.getElementById("cancelarEdicion")
    .addEventListener("click", limpiarProducto);


// CONSULTAR AL ABRIR
consultarProductos();
function mostrarInformacion() {
    const informacion = document.getElementById("informacion");
    informacion.style.display = "block";
    if (informacion.style.display === "block") {
        informacion.style.display = "block";
    } else {
        informacion.style.display = "block";
    }
}

function ocultarInformacion() {
    const informacion = document.getElementById("informacion");
    informacion.style.display = "none";
}
function cambiarTexto() {
    const texto = document.getElementById("texto");
    texto.innerHTML = "¡Encuentra los mejores precios en TECNO PLAY!";
}
function cambiarColor() {
    const texto2 = document.getElementById("texto2");
    texto2.style.color = "red";
}
function mostrartecla(event) {
    const tecla = document.getElementById("tecla");
    tecla.innerHTML = "Tecla presionada: " + event.key;
}

function elegircomputador(tipo) {
    const opcionSeleccionada = document.getElementById("opcionSeleccionada");
    opcionSeleccionada.innerHTML = "Opción seleccionada: " + tipo;
}
