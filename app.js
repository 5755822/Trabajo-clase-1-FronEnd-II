const input = document.getElementById('ingresar-tarea');
const btnCrear = document.getElementById('btn-crear');
const lista = document.getElementById('lista-de-tareas');


const STORAGE_KEY = 'mis_tareas_v1';
let tareas = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');


function guardar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}


function render() {
  lista.innerHTML = '';
  if (tareas.length === 0) {
    lista.innerHTML = '<p>No hay tareas</p>';
    return;
  }
  tareas.forEach((t, i) => {
    const cont = document.createElement('div');
    cont.className = 'tarea-item';
    cont.innerHTML = `
      <span class="texto">${escapeHtml(t)}</span>
      <div class="acciones">
        <button class="editar" data-index="${i}">Editar</button>
        <button class="borrar" data-index="${i}">Borrar</button>
      </div>
    `;
    lista.appendChild(cont);
  });
}


function agregarTarea() {
  const val = input.value.trim();
  if (!val) return;
  tareas.push(val);
  input.value = '';
  guardar();
  render();
}


function borrarTarea(index) {
  tareas.splice(index, 1);
  guardar();
  render();
}


function editarTarea(index) {
  const nuevo = prompt('Editar tarea:', tareas[index]);
  if (nuevo === null) return; // cancelado
  const trimmed = nuevo.trim();
  if (!trimmed) return;
  tareas[index] = trimmed;
  guardar();
  render();
}


// Delegación de eventos para botones editar/borrar
lista.addEventListener('click', (e) => {
  const btn = e.target;
  const idx = btn.dataset.index;
  if (btn.classList.contains('borrar')) {
    borrarTarea(Number(idx));
  } else if (btn.classList.contains('editar')) {
    editarTarea(Number(idx));
  }
});


btnCrear.addEventListener('click', agregarTarea);


// Enter para crear tarea
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarTarea();
});


function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}


// Inicializa render
render();
