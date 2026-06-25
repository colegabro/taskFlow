
document.querySelectorAll('.alert').forEach(function(el) {
  el.style.cursor = 'pointer';
  el.title = 'Clique para fechar';
  el.addEventListener('click', function() {
    el.style.display = 'none';
  });
});
