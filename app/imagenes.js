
function mostrarImagen(src, alt) {
    document.getElementById('imgModalGrande').src = src;
    document.getElementById('imgModalGrande').alt = alt;
    document.getElementById('imgModalCaption').textContent = alt;
    document.getElementById('modalImagen').classList.remove('hidden');
}
function cerrarModal() {
    document.getElementById('modalImagen').classList.add('hidden');
}
// Cerrar modal con ESC
document.addEventListener('keydown', function(e) {
    if (e.key === "Escape") cerrarModal();
});
// Cerrar modal al hacer click fuera de la imagen
document.getElementById('modalImagen').addEventListener('click', function(e) {
    if (e.target === this) cerrarModal();
});
