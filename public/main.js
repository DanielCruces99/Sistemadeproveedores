//  CARGAR PROVEEDORES EN LA TABLA
function cargarProveedores() {
    fetch('/api/proveedores')
        .then(res => res.json())
        .then(data => {
            const tabla = document
                .getElementById("proveedores-tabla")
                .getElementsByTagName("tbody")[0];

            tabla.innerHTML = ""; // limpiar tabla

            data.forEach((item) => {
                const fila = tabla.insertRow();
                fila.innerHTML = `
                <td>${item.nombre}</td>
                <td>${item.RUC}</td>
                <td>${item.direccion}</td>
                <td>${item.correo}</td>
                <td>${item.telefono}</td>
                <td>
                    <button class="actualizar-button" data-id="${item.id}"> Actualizar </button>
                    <button class="eliminar-button" data-id="${item.id}"> Eliminar </button>
                </td>
                `;
            });
        })
        .catch(err => console.error("Error cargando proveedores:", err));
}


//  AGREGAR PROVEEDOR
document.getElementById("item-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const RUC = document.getElementById("RUC").value;
    const direccion = document.getElementById("direccion").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;

    fetch('/api/proveedores', {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ nombre, RUC, direccion, correo, telefono })
    })
    .then(res => res.json())
    .then(data => {
        Swal.fire("Éxito", "Proveedor agregado correctamente", "success");

        document.getElementById("item-form").reset();
        cargarProveedores();
    })
    .catch(err => console.error("Error al agregar proveedor:", err));
});


//  CARGAR TABLA AUTOMÁTICAMENTE
document.addEventListener("DOMContentLoaded", cargarProveedores);
