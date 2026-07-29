"use strict";
const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const detalle = document.getElementById("detalleFactura");
const totalFactura = document.getElementById("totalFactura");
let total = 0;
if (carrito.length === 0) {
    detalle.innerHTML = '<tr><td colspan="4" class="mensaje-vacio">No existen productos en el carrito.</td></tr>';
} else {
    carrito.forEach((producto) => {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        detalle.innerHTML += `<tr><td>${producto.nombre}</td><td>${producto.cantidad}</td><td>$${producto.precio.toFixed(2)}</td><td>$${subtotal.toFixed(2)}</td></tr>`;
    });
}
totalFactura.textContent = `$${total.toFixed(2)}`;
