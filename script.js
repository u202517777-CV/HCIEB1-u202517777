const catalogoData = [
  {
    titulo: "Cien años de soledad • Ed. Conmemorativa",
    categoria: "Libro",
    edad: "Mayores",
    etiquetaEdad: "Mayores de 18 años",
    sede: "San Isidro",
    horario: "Préstamo 7 días",
    descripcion: "Gabriel García Márquez • Estante Literatura B-12."
  },
  {
    titulo: "El Principito • Edición Ilustrada",
    categoria: "Libro",
    edad: "Menores",
    etiquetaEdad: "Menores de 18 años",
    sede: "San Miguel",
    horario: "Préstamo 5 días",
    descripcion: "Antoine de Saint-Exupéry • Zona Infantil A-04."
  },
  {
    titulo: "Sala Colaborativa Grupal B",
    categoria: "Sala",
    edad: "Mayores",
    etiquetaEdad: "Mayores de 18 años",
    sede: "SJL",
    horario: "14:00 – 20:00",
    descripcion: "Capacidad 8 personas • Pizarra acrílica y red."
  },
  {
    titulo: "Fundamentos de Diseño UX/UI • 3.ª Ed.",
    categoria: "Libro",
    edad: "Mayores",
    etiquetaEdad: "Mayores de 18 años",
    sede: "San Isidro",
    horario: "Consulta en sala",
    descripcion: "Manual de arquitectura de información y accesibilidad."
  },
  {
    titulo: "Sala Creativa Arcoíris",
    categoria: "Sala",
    edad: "Menores",
    etiquetaEdad: "Menores de 18 años",
    sede: "San Miguel",
    horario: "10:00 – 17:00",
    descripcion: "Espacio escolar para lectura y talleres guiados."
  },
  {
    titulo: "Crónicas de Narnia • Ed. Juvenil",
    categoria: "Libro",
    edad: "Menores",
    etiquetaEdad: "Menores de 18 años",
    sede: "SJL",
    horario: "Préstamo 7 días",
    descripcion: "C.S. Lewis • Colección Fantasía Juvenil C-02."
  }
];

const solicitudesData = [
  {
    codigo: "Azxx1",
    recurso: "Clean Code • 1.ª Edición",
    sede: "San Isidro",
    edad: "Mayores de 18 años",
    horario: "09:00 – 11:00",
    estado: "Pendiente",
    lector: "Mateo Ríos",
    detalle: "En espera de validación en mostrador de Sede San Isidro."
  },
  {
    codigo: "Azxx2",
    recurso: "Don Quijote de la Mancha • Ed. Anotada",
    sede: "San Miguel",
    edad: "Mayores de 18 años",
    horario: "14:00 – 16:00",
    estado: "Recibido",
    lector: "Mateo Ríos",
    detalle: "Libro entregado y recibido conforme por el lector."
  },
  {
    codigo: "Azxx3",
    recurso: "El Principito • Edición Ilustrada",
    sede: "SJL",
    edad: "Menores de 18 años",
    horario: "11:00 – 13:00",
    estado: "Modificado",
    lector: "Camila Torres",
    detalle: "Horario y sede actualizados por el usuario."
  }
];

let contadorCodigo = 4;

function precargarReserva(nombre, tipo, edad, sede) {
  document.getElementById('res-tipo-badge').textContent = `● ${tipo.toUpperCase()}`;
  document.getElementById('res-titulo').textContent = nombre;
  document.getElementById('res-subtitulo').textContent = `Sede ${sede} • ${edad}`;
  document.getElementById('input-recurso').value = nombre;
  document.getElementById('input-sede').value = sede;
  document.getElementById('input-edad').value = edad;
  document.getElementById('tab-reserva').checked = true;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderizarCatalogo(lista) {
  const grid = document.getElementById('grid-catalogo');
  grid.innerHTML = '';

  if (lista.length === 0) {
    grid.innerHTML = '<p class="subtitle">No se encontraron recursos con esos filtros.</p>';
    return;
  }

  lista.forEach(item => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-body">
        <div class="card-top-row">
          <span class="badge-pill">● ${item.etiquetaEdad}</span>
          <span class="age-pill">Sede ${item.sede}</span>
        </div>
        <span class="eyebrow">${item.categoria.toUpperCase()}</span>
        <h3>${item.titulo}</h3>
        <p class="card-desc">${item.descripcion}</p>
        <div class="card-footer-info">
          <div>
            <span class="label-mini">DISPONIBILIDAD</span>
            <p class="time-text">${item.horario}</p>
          </div>
          <span class="status-available">● Disponible</span>
        </div>
        <button type="button" class="btn-primary btn-sol-cat">Solicitar →</button>
      </div>
    `;
    card.querySelector('.btn-sol-cat').addEventListener('click', () => {
      precargarReserva(item.titulo, item.categoria, item.etiquetaEdad, item.sede);
    });
    grid.appendChild(card);
  });
}

function filtrarCatalogo() {
  const cat = document.getElementById('filtro-categoria').value;
  const edad = document.getElementById('filtro-edad').value;
  const texto = document.getElementById('filtro-texto').value.toLowerCase();

  const filtrados = catalogoData.filter(item => {
    const okCat = cat === 'todos' || item.categoria === cat;
    const okEdad = edad === 'todos' || item.edad === edad;
    const okTexto = item.titulo.toLowerCase().includes(texto) || item.descripcion.toLowerCase().includes(texto);
    return okCat && okEdad && okTexto;
  });

  renderizarCatalogo(filtrados);
}

function obtenerClaseEstado(estado) {
  if (estado === 'Recibido') return 'badge-pill';
  if (estado === 'Modificado') return 'badge-modified';
  return 'badge-pending';
}

function renderizarSolicitudes() {
  const tbody = document.getElementById('tabla-solicitudes-body');
  tbody.innerHTML = '';

  solicitudesData.forEach((sol, index) => {
    const badgeClass = obtenerClaseEstado(sol.estado);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <span class="eyebrow" style="margin-bottom: 2px;">${sol.codigo}</span>
        <strong>${sol.recurso}</strong>
      </td>
      <td>Sede ${sol.sede}</td>
      <td><span class="${badgeClass}">● ${sol.estado}</span></td>
      <td>
        <div class="action-row">
          <button type="button" class="btn-outline btn-det">Ver detalle</button>
          <button type="button" class="btn-primary btn-mod">Modificar</button>
        </div>
      </td>
    `;
    tr.querySelector('.btn-det').addEventListener('click', () => verDetalleSolicitud(index));
    tr.querySelector('.btn-mod').addEventListener('click', () => abrirModificarSolicitud(index));
    tbody.appendChild(tr);
  });
}

function verDetalleSolicitud(index) {
  const sol = solicitudesData[index];
  const panel = document.getElementById('panel-accion-solicitud');
  const contenido = document.getElementById('contenido-panel-accion');

  contenido.innerHTML = `
    <div class="card-top-row">
      <span class="eyebrow" style="margin:0;">DETALLE DE SOLICITUD • ${sol.codigo}</span>
      <button type="button" class="close-link" style="background:none;border:none;cursor:pointer;" id="btn-cerrar-panel">✕ Cerrar</button>
    </div>
    <h3>${sol.recurso}</h3>
    <p class="card-desc" style="margin-bottom: 0.75rem;">${sol.detalle}</p>
    <div class="ticket-box">
      <p><strong>Código:</strong> ${sol.codigo}</p>
      <p><strong>Sede:</strong> Sede ${sol.sede}</p>
      <p><strong>Estado:</strong> ${sol.estado}</p>
      <p><strong>Rango de edad:</strong> ${sol.edad}</p>
      <p><strong>Rango horario:</strong> ${sol.horario}</p>
      <p><strong>Lector:</strong> ${sol.lector}</p>
    </div>
  `;
  document.getElementById('btn-cerrar-panel').addEventListener('click', () => panel.classList.add('hidden'));
  panel.classList.remove('hidden');
}

function abrirModificarSolicitud(index) {
  const sol = solicitudesData[index];
  const panel = document.getElementById('panel-accion-solicitud');
  const contenido = document.getElementById('contenido-panel-accion');

  contenido.innerHTML = `
    <div class="card-top-row">
      <span class="eyebrow" style="margin:0;">MODIFICAR SOLICITUD • ${sol.codigo}</span>
      <button type="button" class="close-link" style="background:none;border:none;cursor:pointer;" id="btn-cancelar-mod">✕ Cancelar</button>
    </div>
    <h3>${sol.recurso}</h3>
    <form id="form-modificar" style="margin-top: 0.75rem;">
      <div class="grid-2">
        <div class="form-group">
          <label for="mod-sede">SEDE</label>
          <select id="mod-sede">
            <option value="San Isidro" ${sol.sede === 'San Isidro' ? 'selected' : ''}>Sede San Isidro</option>
            <option value="San Miguel" ${sol.sede === 'San Miguel' ? 'selected' : ''}>Sede San Miguel</option>
            <option value="SJL" ${sol.sede === 'SJL' ? 'selected' : ''}>Sede SJL</option>
          </select>
        </div>
        <div class="form-group">
          <label for="mod-hora">RANGO DE HORA</label>
          <select id="mod-hora">
            <option value="09:00 – 11:00" ${sol.horario === '09:00 – 11:00' ? 'selected' : ''}>09:00 – 11:00</option>
            <option value="11:00 – 13:00" ${sol.horario === '11:00 – 13:00' ? 'selected' : ''}>11:00 – 13:00</option>
            <option value="14:00 – 16:00" ${sol.horario === '14:00 – 16:00' ? 'selected' : ''}>14:00 – 16:00</option>
            <option value="16:00 – 19:00" ${sol.horario === '16:00 – 19:00' ? 'selected' : ''}>16:00 – 19:00</option>
          </select>
        </div>
      </div>
      <button type="submit" class="btn-primary">Guardar modificación →</button>
    </form>
  `;
  document.getElementById('btn-cancelar-mod').addEventListener('click', () => panel.classList.add('hidden'));
  document.getElementById('form-modificar').addEventListener('submit', (e) => {
    e.preventDefault();
    const nuevaSede = document.getElementById('mod-sede').value;
    const nuevaHora = document.getElementById('mod-hora').value;

    solicitudesData[index].sede = nuevaSede;
    solicitudesData[index].horario = nuevaHora;
    solicitudesData[index].estado = 'Modificado';
    solicitudesData[index].detalle = `Solicitud actualizada a Sede ${nuevaSede} en el bloque ${nuevaHora}.`;

    panel.classList.add('hidden');
    renderizarSolicitudes();
  });
  panel.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn-precarga').forEach(btn => {
    btn.addEventListener('click', () => {
      precargarReserva(btn.dataset.nombre, btn.dataset.tipo, btn.dataset.edad, btn.dataset.sede);
    });
  });

  document.getElementById('filtro-categoria').addEventListener('change', filtrarCatalogo);
  document.getElementById('filtro-edad').addEventListener('change', filtrarCatalogo);
  document.getElementById('filtro-texto').addEventListener('input', filtrarCatalogo);

  document.getElementById('form-reserva').addEventListener('submit', (e) => {
    e.preventDefault();
    const recurso = document.getElementById('input-recurso').value;
    const sede = document.getElementById('input-sede').value;
    const edad = document.getElementById('input-edad').value;
    const hora = document.getElementById('input-hora').value;
    const lector = document.getElementById('input-solicitante').value;
    const codigo = 'Azxx' + contadorCodigo++;

    document.getElementById('tk-cod').textContent = codigo;
    document.getElementById('tk-rec').textContent = recurso;
    document.getElementById('tk-sede').textContent = 'Sede ' + sede;
    document.getElementById('tk-edad').textContent = edad;
    document.getElementById('tk-hora').textContent = hora;
    document.getElementById('tk-nom').textContent = lector;
    document.getElementById('ticket-info-texto').textContent = 'Solicitud registrada en estado Pendiente. Puedes gestionarla en "Mis solicitudes".';

    solicitudesData.unshift({
      codigo: codigo,
      recurso: recurso,
      sede: sede,
      edad: edad,
      horario: hora,
      estado: 'Pendiente',
      lector: lector,
      detalle: `Solicitado por ${lector} para Sede ${sede}. En espera de validación.`
    });
    renderizarSolicitudes();
  });

  renderizarCatalogo(catalogoData);
  renderizarSolicitudes();
});