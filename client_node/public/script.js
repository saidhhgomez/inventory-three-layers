const API_URL = "http://localhost:1808/cliente/productos";
const API_URL_LOGIN = "http://localhost:1808/cliente/login";
const API_URL_REGISTRO = "http://localhost:1808/cliente/registrar";

// logica del inicio
window.addEventListener("DOMContentLoaded", () => {
  const mensaje = localStorage.getItem("mensajeAlerta");
  const tipo = localStorage.getItem("tipoAlerta");

  if (mensaje) {
    mostrarAlerta(mensaje, tipo);
    // para que no se repita al refrescar
    localStorage.removeItem("mensajeAlerta");
    localStorage.removeItem("tipoAlerta");
  }

  // Si existe el formulario de login
  if (document.getElementById("formLogin")) {
    inicializarLogin();
    return;
  }

  // Si existe el formulario de registro
  if (document.getElementById("formRegistro")) {
    inicializarRegistro();
    return;
  }

  // Si está en agregar.html
  if (document.getElementById("formAgregar")) {
    initAgregar();
  }

  // Verifica si hay token en otras páginas
  if (!localStorage.getItem("token")) {
    window.location.href = "login.html"; // redirige si no hay token
  }

  // Carga de productos (index.html)
  if (document.getElementById("listaProductos")) {
    cargarProductos();
    document.getElementById("formBuscar")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const id = document.getElementById("idBuscar").value;
      buscarProducto(id);
    });
  }
});

// funcion del login
function inicializarLogin() {
  const formLogin = document.getElementById("formLogin");
  const mensaje = document.getElementById("mensaje");

  formLogin.addEventListener("submit", async function (e) {
    e.preventDefault();

    const credenciales = {
      usuario: document.getElementById("usuario").value,
      password: document.getElementById("password").value,
    };

    try {
      const res = await fetch(API_URL_LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credenciales),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("token", data.token); // guardar token
        window.location.href = "index.html";
      } else {
        mostrarAlerta("Credenciales inválidas.", "error");
      }
      } catch (error) {
        mostrarAlerta("Error al conectar con el servidor.", "error");
    }
  });
}

// funcion del registro
function inicializarRegistro() {
  const formRegistro = document.getElementById("formRegistro");
  const mensaje = document.getElementById("mensaje");

  formRegistro.addEventListener("submit", async function (e) {
    e.preventDefault();

    const nuevoUsuario = {
      usuario: document.getElementById("usuario").value,
      password: document.getElementById("password").value,
    };

    try {
      const res = await fetch(API_URL_REGISTRO, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoUsuario),
      });

      const texto = await res.text();

      if (res.status === 201) {
        // guardar el mensaje en localStorage antes de redirigir
        localStorage.setItem("mensajeAlerta", "Usuario creado correctamente. Ahora puedes iniciar sesión.");
        localStorage.setItem("tipoAlerta", "success");
        window.location.href = "login.html";
      } else {
        mostrarAlerta(texto, "error");
      }
      } catch (error) {
        mostrarAlerta("Error de red o del servidor.", "error");
    }
  });
}

//CRUD
async function cargarProductos() {
  try {
    const res = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const productos = await res.json();

    const contenedor = document.getElementById("listaProductos");
    contenedor.innerHTML = "";

    if (productos.length === 0) {
      mostrarAlerta("No hay productos disponibles.", "error");
    } else {
      productos.forEach((p) => {
        const div = document.createElement("div");
        div.className = "producto";
        div.innerHTML = `<strong>${p.nombre}</strong><br>
                         Precio: S/. ${p.precio}<br>
                         Stock: ${p.stock}
                         <button class="btn btn-editar" onclick="editarProducto(${p.id})">✏️ Editar</button>
                         <button class="btn btn-eliminar" onclick="eliminarProducto(${p.id})">🗑️ Eliminar</button>`;
        contenedor.appendChild(div);
      });
    }
  } catch (error) {
    mostrarAlerta("Error al cargar productos.", "error");
  }
}

async function buscarProducto(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (res.ok) {
      const producto = await res.json();
      const resultado = document.getElementById("resultadoBusqueda");
      resultado.style.display = "block";
      resultado.innerHTML = `<h3>Resultado de la búsqueda:</h3>
                             <p><strong>${producto.nombre}</strong> - S/. ${producto.precio} - Stock: ${producto.stock}</p>`;
    } else {
      mostrarAlerta("Producto no encontrado.", "error");
    }
  } catch (error) {
    mostrarAlerta("Error al buscar producto.", "error");
  }
}

function mostrarAlerta(mensaje, tipo = "info") {
  let contenedor = document.getElementById("alerta-container");
  if (!contenedor) {
    contenedor = document.createElement("div");
    contenedor.id = "alerta-container";
    document.body.appendChild(contenedor);
  }

  const alerta = document.createElement("div");
  alerta.className = `alert alert-${tipo}`;
  alerta.textContent = mensaje;

  contenedor.appendChild(alerta);

  setTimeout(() => {
    alerta.remove();
  }, 3000);
}

async function eliminarProducto(id) {
  if (confirm("¿Estás seguro de que deseas eliminar este producto?")) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.ok) {
        mostrarAlerta("Producto eliminado con éxito", "success");
        cargarProductos();
      } else {
        mostrarAlerta("Error al eliminar producto", "error");
      }
    } catch (error) {
      mostrarAlerta("Error de red al eliminar producto", "error");
    }
  }
}

async function editarProducto(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    if (!res.ok) throw new Error("No encontrado");
    const producto = await res.json();

    document.getElementById("editarId").value = producto.id;
    document.getElementById("editarNombre").value = producto.nombre;
    document.getElementById("editarPrecio").value = producto.precio;
    document.getElementById("editarStock").value = producto.stock;

    document.getElementById("modalEditar").style.display = "flex";
  } catch (error) {
    mostrarAlerta("Error al cargar producto para editar", "error");
  }
}

//Funcion para editar flotante
function cerrarModal() {
  document.getElementById("modalEditar").style.display = "none";
}

document.getElementById("formEditar")?.addEventListener("submit", async function (e) {
  e.preventDefault();

  const id = document.getElementById("editarId").value;
  const producto = {
    nombre: document.getElementById("editarNombre").value,
    precio: parseFloat(document.getElementById("editarPrecio").value),
    stock: parseInt(document.getElementById("editarStock").value),
  };

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(producto),
    });

    if (res.ok) {
      mostrarAlerta("Producto actualizado correctamente", "success");
      cerrarModal();
      cargarProductos();
    } else {
      mostrarAlerta("Error al actualizar producto", "error");
    }
  } catch (error) {
    mostrarAlerta("Error de red al actualizar producto", "error");
  }
});


function initAgregar() {
  const formAgregar = document.getElementById("formAgregar");
  if (!formAgregar) return;

  formAgregar.addEventListener("submit", async function (e) {
    e.preventDefault();

    const producto = {
      nombre: document.getElementById("nombre").value,
      precio: parseFloat(document.getElementById("precio").value),
      stock: parseInt(document.getElementById("stock").value)
    };

    try {
      const res = await fetch(`${API_URL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(producto)
      });

      if (res.ok) {
        mostrarAlerta("Producto agregado con éxito.");
        window.location.href = "index.html";
      } else {
        mostrarAlerta("Error al agregar producto.");
      }
    } catch (error) {
      console.error(error);
      mostrarAlerta("Ocurrió un error de red.");
    }
  });
}

//funcion para cerrar sesion
function cerrarSesion() {
  localStorage.setItem("mensajeAlerta", "Has cerrado sesión correctamente.");
  localStorage.setItem("tipoAlerta", "success");
  localStorage.removeItem("token");
  window.location.href = "login.html";
}