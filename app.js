const STORAGE_KEY = 'fcsb_coach_board_v3';

const PLANTILLA_DEFAULT = [
  {
    id: 'p1', numero: 1, nombre: 'Frayban', rol: '🧤 Portero', titular: true, esPortero: true,
    x: 50, y: 88,
    desc: 'Última línea y primer eslabón del ataque. Distribución rápida activa el contragolpe. Organiza la defensa con voz constante.',
    rolDef: 'Última línea', rolOf: 'Salida al #5',
    stats: [{ k: 'Posición', v: 94 }, { k: 'Reflejos', v: 82 }, { k: 'Salida', v: 86 }]
  },
  {
    id: 'p2', numero: 2, nombre: 'Yamamoto', rol: '🛡 Central Derecho', titular: true, esPortero: false,
    x: 68, y: 72,
    desc: 'Eje del bloque defensivo junto a Jhair y Jeison. Cubre el carril derecho cuando Junior (#4) sube. Primer pase limpio al pivote.',
    rolDef: 'Carril der.', rolOf: '1er pase al #5',
    stats: [{ k: 'Defensa', v: 84 }, { k: 'Pase', v: 78 }, { k: 'Posición', v: 82 }]
  },
  {
    id: 'p3', numero: 3, nombre: 'Jhair', rol: '🛡 Central Izquierdo', titular: true, esPortero: false,
    x: 32, y: 72,
    desc: 'Espejo de Yamamoto en carril izquierdo. Cuando Carlier (#7) sube, Jhair cubre el espacio. Nunca abandona su zona.',
    rolDef: 'Carril izq.', rolOf: '1er pase al #5',
    stats: [{ k: 'Defensa', v: 85 }, { k: 'Pase', v: 76 }, { k: 'Posición', v: 81 }]
  },
  {
    id: 'p5', numero: 5, nombre: 'Jeison', rol: '⭐ Volante Central · Cerebro', titular: true, esPortero: false,
    x: 50, y: 50,
    desc: 'Conecta defensa y ataque. Siempre debe tener mínimo 2 opciones de pase. En defensa equilibra; en ataque distribuye.',
    rolDef: 'Presiona, equilibra', rolOf: 'Cerebro, distribuye',
    stats: [{ k: 'Pase', v: 92 }, { k: 'Visión', v: 90 }, { k: 'Defensa', v: 76 }]
  },
  {
    id: 'p7', numero: 7, nombre: 'Carlier', rol: '💪 Volante-Extremo Izq', titular: true, esPortero: false,
    x: 18, y: 48,
    desc: 'Jugador de ida y vuelta. Sube hasta línea de fondo y baja al área. Regla clave: nunca subir si Junior (#4) también subió.',
    rolDef: 'Baja a cubrir', rolOf: 'Sube banda, centra',
    stats: [{ k: 'Físico', v: 92 }, { k: 'Velocidad', v: 88 }, { k: 'Defensa', v: 77 }]
  },
  {
    id: 'p4', numero: 4, nombre: 'Junior', rol: '💪 Volante-Extremo Der', titular: true, esPortero: false,
    x: 82, y: 48,
    desc: 'Mismo rol que Carlier en banda derecha. Coordinación obligatoria: nunca ambos laterales arriba al mismo tiempo.',
    rolDef: 'Baja a cubrir', rolOf: 'Sube banda, centra',
    stats: [{ k: 'Físico', v: 90 }, { k: 'Velocidad', v: 88 }, { k: 'Defensa', v: 80 }]
  },
  {
    id: 'p10', numero: 10, nombre: 'Plin', rol: '⚡ Delantero · Referencia', titular: true, esPortero: false,
    x: 50, y: 20,
    desc: 'Punta de lanza. Presiona al portero rival en pérdida para evitar salidas limpias. Busca espacios, recibe y define.',
    rolDef: 'Presiona portero', rolOf: 'Referencia, define',
    stats: [{ k: 'Gol', v: 89 }, { k: 'Movim.', v: 86 }, { k: 'Defensa', v: 25 }]
  },
  {
    id: 'p9', numero: 9, nombre: 'Gato', rol: '🔄 Suplente · Extremo/Lateral', titular: false, esPortero: false,
    x: 20, y: 40,
    desc: 'Cubre el puesto de Carlier (#7) o Junior (#4). Desequilibrante en 1v1 para dar frescura en las bandas.',
    rolDef: 'Relevo banda', rolOf: 'Desborde 1v1',
    stats: [{ k: 'Velocidad', v: 88 }, { k: 'Regate', v: 84 }, { k: 'Físico', v: 80 }]
  },
  {
    id: 'p8', numero: 8, nombre: 'Chuky', rol: '🔄 Suplente · Mediocampo', titular: false, esPortero: false,
    x: 50, y: 54,
    desc: 'Releva a Jeison (#5) como pivote. Motor del equipo, cubre mucho campo y tiene llegada al área.',
    rolDef: 'Cobertura eje', rolOf: 'Llegada al área',
    stats: [{ k: 'Físico', v: 90 }, { k: 'Pase', v: 78 }, { k: 'Defensa', v: 75 }]
  },
  {
    id: 'p11', numero: 11, nombre: 'Carrascal', rol: '🔄 Suplente · Extremo Ofensivo', titular: false, esPortero: false,
    x: 75, y: 25,
    desc: 'Variante ofensiva. Puede jugar como segundo delantero junto a Plin o abrir en banda cuando se busca el gol.',
    rolDef: 'Presión alta', rolOf: 'Segundo punta / Banda',
    stats: [{ k: 'Ataque', v: 86 }, { k: 'Técnica', v: 82 }, { k: 'Defensa', v: 40 }]
  },
  {
    id: 'p13', numero: 13, nombre: 'Maikol', rol: '🔄 Suplente · Delantero', titular: false, esPortero: false,
    x: 50, y: 18,
    desc: 'Suplente de Plin (#10). Referencia arriba, presión al portero y definición clara.',
    rolDef: 'Presión salida', rolOf: 'Referencia área',
    stats: [{ k: 'Gol', v: 84 }, { k: 'Movim.', v: 82 }, { k: 'Presión', v: 78 }]
  },
  {
    id: 'p22', numero: 22, nombre: 'Flaco', rol: '🔄 Suplente · Portero', titular: false, esPortero: true,
    x: 50, y: 88,
    desc: 'Segundo portero. Salida rápida al #5, organización vocal de la defensa y distribución precisa.',
    rolDef: 'Última línea', rolOf: 'Saque rápido',
    stats: [{ k: 'Posición', v: 82 }, { k: 'Reflejos', v: 78 }, { k: 'Salida', v: 80 }]
  }
];

let plantilla = cargarPlantilla();
let jugadorActivoId = 'p1';
let suplenteCambioId = null;

let jugadorArrastradoEl = null;
let jugadorArrastradoObj = null;
let inicioX = 0, inicioY = 0;
let seMovio = false;

function escaparHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cargarPlantilla() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn('Error leyendo localStorage:', e);
  }
  return JSON.parse(JSON.stringify(PLANTILLA_DEFAULT));
}

function guardarPlantilla() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plantilla));
}

document.addEventListener('DOMContentLoaded', () => {
  inicializarModoDia();
  inicializarTabs();
  inicializarEventosCampo();
  inicializarModalEditor();
  renderizarTodo();
});

function inicializarModoDia() {
  const btnDia = document.getElementById('btn-modo-dia');
  if (!btnDia) return;
  btnDia.addEventListener('click', () => {
    const activo = document.body.classList.toggle('modo-dia');
    btnDia.setAttribute('aria-pressed', activo ? 'true' : 'false');
  });
}

function inicializarTabs() {
  const btns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });
}

function renderizarTodo() {
  renderizarCampo();
  renderizarSuplentes();
  renderizarFicha(jugadorActivoId);
  renderizarTablaResumen();
}

function renderizarCampo() {
  const campo = document.getElementById('campo-tactico');
  campo.querySelectorAll('.jugador-campo').forEach(el => el.remove());

  const titulares = plantilla.filter(j => j.titular);
  titulares.forEach(j => {
    const el = document.createElement('div');
    el.className = `jugador-campo ${j.esPortero ? 'gk' : ''} ${j.id === jugadorActivoId ? 'activo' : ''}`;
    el.dataset.id = j.id;
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `Titular #${j.numero} ${j.nombre}, ${j.rol}`);
    el.style.left = `${j.x}%`;
    el.style.top = `${j.y}%`;
    el.innerHTML = `
      <div class="chip-circle">${escaparHTML(j.numero)}</div>
      <span class="chip-name">${escaparHTML(j.nombre)}</span>
    `;

    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (suplenteCambioId) {
          ejecutarSustitucion(j.id, suplenteCambioId);
        } else {
          renderizarFicha(j.id);
        }
      }
    });

    campo.appendChild(el);
  });
}

function renderizarSuplentes() {
  const contenedor = document.getElementById('lista-suplentes');
  contenedor.innerHTML = '';

  const suplentes = plantilla.filter(j => !j.titular);
  suplentes.forEach(j => {
    const seleccionado = suplenteCambioId === j.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `jugador-suplente ${seleccionado ? 'seleccionado-cambio' : ''}`;
    btn.dataset.id = j.id;
    btn.setAttribute('aria-pressed', seleccionado ? 'true' : 'false');
    btn.innerHTML = `<span class="sub-num">#${escaparHTML(j.numero)}</span> <span class="sub-name">${escaparHTML(j.nombre)}</span>`;

    btn.addEventListener('click', () => {
      jugadorActivoId = j.id;
      renderizarFicha(j.id);

      if (suplenteCambioId === j.id) {
        suplenteCambioId = null;
      } else {
        suplenteCambioId = j.id;
      }
      actualizarEstadoSustitucion();
    });

    contenedor.appendChild(btn);
  });
}

function actualizarEstadoSustitucion() {
  const campo = document.getElementById('campo-tactico');
  const estado = document.getElementById('estado-modo');
  if (suplenteCambioId) {
    const sup = plantilla.find(p => p.id === suplenteCambioId);
    campo.classList.add('modo-sustitucion');
    estado.textContent = `⚡ Cambio activo: toca al titular que sale por #${sup ? sup.numero + ' ' + sup.nombre : ''}`;
  } else {
    campo.classList.remove('modo-sustitucion');
    estado.textContent = 'Arrastra en cancha · Toca suplente + titular para cambiar';
  }
  renderizarSuplentes();
}

function renderizarFicha(id) {
  const j = plantilla.find(p => p.id === id) || plantilla[0];
  if (!j) return;
  jugadorActivoId = j.id;

  document.getElementById('ficha-dorsal').textContent = j.numero;
  document.getElementById('ficha-nombre').textContent = j.nombre;
  document.getElementById('ficha-rol').textContent = j.rol;
  document.getElementById('ficha-desc').textContent = j.desc;

  const statsEl = document.getElementById('ficha-stats');
  statsEl.innerHTML = (j.stats || []).map(s => `
    <div class="stat-box">
      <span class="stat-label">${escaparHTML(s.k)}</span>
      <span class="stat-val">${escaparHTML(s.v)}</span>
    </div>
  `).join('');

  document.querySelectorAll('.jugador-campo').forEach(el => {
    el.classList.toggle('activo', el.dataset.id === j.id);
  });
}

function renderizarTablaResumen() {
  const tbody = document.querySelector('#tabla-resumen tbody');
  if (!tbody) return;
  const titulares = plantilla.filter(j => j.titular);
  tbody.innerHTML = titulares.map(j => `
    <tr>
      <td><strong>#${escaparHTML(j.numero)} ${escaparHTML(j.nombre)}</strong></td>
      <td>${escaparHTML(j.rol)}</td>
      <td>${escaparHTML(j.rolDef || '-')}</td>
      <td>${escaparHTML(j.rolOf || '-')}</td>
    </tr>
  `).join('');
}

function inicializarEventosCampo() {
  const campo = document.getElementById('campo-tactico');

  function onStart(e) {
    const ficha = e.target.closest('.jugador-campo');
    if (!ficha) return;

    const id = ficha.dataset.id;
    jugadorArrastradoEl = ficha;
    jugadorArrastradoObj = plantilla.find(p => p.id === id);
    seMovio = false;

    const pt = e.type.includes('mouse') ? e : e.touches[0];
    inicioX = pt.clientX;
    inicioY = pt.clientY;
    ficha.style.zIndex = '40';
  }

  function onMove(e) {
    if (!jugadorArrastradoEl || !jugadorArrastradoObj) return;

    const pt = e.type.includes('mouse') ? e : e.touches[0];
    if (Math.abs(pt.clientX - inicioX) > 5 || Math.abs(pt.clientY - inicioY) > 5) {
      seMovio = true;
      if (e.cancelable) e.preventDefault();
    }
    if (!seMovio) return;

    const rect = campo.getBoundingClientRect();
    let x = ((pt.clientX - rect.left) / rect.width) * 100;
    let y = ((pt.clientY - rect.top) / rect.height) * 100;

    x = Math.max(9, Math.min(91, Math.round(x * 10) / 10));
    y = Math.max(9, Math.min(91, Math.round(y * 10) / 10));

    jugadorArrastradoObj.x = x;
    jugadorArrastradoObj.y = y;
    jugadorArrastradoEl.style.left = `${x}%`;
    jugadorArrastradoEl.style.top = `${y}%`;
  }

  function onEnd() {
    if (!jugadorArrastradoEl) return;
    jugadorArrastradoEl.style.zIndex = '10';

    if (seMovio) {
      guardarPlantilla();
    } else if (jugadorArrastradoObj) {
      if (suplenteCambioId) {
        ejecutarSustitucion(jugadorArrastradoObj.id, suplenteCambioId);
      } else {
        renderizarFicha(jugadorArrastradoObj.id);
      }
    }

    jugadorArrastradoEl = null;
    jugadorArrastradoObj = null;
  }

  campo.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);

  campo.addEventListener('touchstart', onStart, { passive: false });
  window.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('touchend', onEnd);

  document.getElementById('btn-reset-campo').addEventListener('click', () => {
    plantilla.forEach(j => {
      const base = PLANTILLA_DEFAULT.find(d => d.id === j.id);
      if (base) {
        j.x = base.x;
        j.y = base.y;
      }
    });
    guardarPlantilla();
    renderizarCampo();
  });
}

function ejecutarSustitucion(titularId, suplenteId) {
  const titular = plantilla.find(p => p.id === titularId);
  const suplente = plantilla.find(p => p.id === suplenteId);
  if (!titular || !suplente) return;

  const posX = titular.x;
  const posY = titular.y;

  titular.titular = false;
  suplente.titular = true;
  suplente.x = posX;
  suplente.y = posY;

  suplenteCambioId = null;
  jugadorActivoId = suplente.id;
  guardarPlantilla();
  actualizarEstadoSustitucion();
  renderizarTodo();
}

// ==========================================
// EDITOR DE NÓMINA EN ACORDEÓN
// ==========================================
function inicializarModalEditor() {
  const modal = document.getElementById('modal-nomina');
  const btnAbrir = document.getElementById('btn-editar-nomina');
  const btnAbrirFicha = document.getElementById('btn-editar-ficha-actual');
  const btnCerrar = document.getElementById('btn-cerrar-modal');
  const btnAgregar = document.getElementById('btn-agregar-jugador');
  const btnGuardar = document.getElementById('btn-guardar-nomina');
  const btnRestaurar = document.getElementById('btn-restaurar-fabrica');

  btnAbrir.addEventListener('click', () => {
    construirFormularioNomina(null);
    modal.classList.remove('hidden');
  });

  btnAbrirFicha.addEventListener('click', () => {
    construirFormularioNomina(jugadorActivoId);
    modal.classList.remove('hidden');
  });

  btnCerrar.addEventListener('click', () => modal.classList.add('hidden'));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      modal.classList.add('hidden');
    }
  });

  btnAgregar.addEventListener('click', () => {
    const nuevoId = 'p_' + Date.now();
    plantilla.push({
      id: nuevoId,
      numero: 99,
      nombre: 'Nuevo Jugador',
      rol: '🔄 Suplente',
      titular: false,
      esPortero: false,
      x: 50,
      y: 50,
      desc: 'Indicaciones tácticas del jugador.',
      rolDef: 'Cobertura',
      rolOf: 'Apoyo',
      stats: [{ k: 'Físico', v: 80 }, { k: 'Pase', v: 80 }, { k: 'Defensa', v: 80 }]
    });
    construirFormularioNomina(nuevoId);
  });

  btnGuardar.addEventListener('click', () => {
    const tarjetas = document.querySelectorAll('.editor-card');
    const nuevaLista = [];

    tarjetas.forEach(card => {
      const id = card.dataset.id;
      const previo = plantilla.find(p => p.id === id);
      const numero = parseInt(card.querySelector('.inp-num').value, 10) || 0;
      const nombre = card.querySelector('.inp-nombre').value.trim() || 'Jugador';
      const rol = card.querySelector('.inp-rol').value.trim() || 'Jugador';
      const estado = card.querySelector('.inp-estado').value;
      const desc = card.querySelector('.inp-desc').value.trim();

      const statRows = card.querySelectorAll('.editor-stat-row');
      const stats = Array.from(statRows).map(st => ({
        k: st.querySelector('.st-k').value.trim() || 'Stat',
        v: parseInt(st.querySelector('.st-v').value, 10) || 75
      }));

      nuevaLista.push({
        ...previo,
        numero,
        nombre,
        rol,
        titular: estado === 'titular',
        esPortero: rol.toLowerCase().includes('portero'),
        desc,
        stats
      });
    });

    plantilla = nuevaLista;
    guardarPlantilla();
    modal.classList.add('hidden');
    renderizarTodo();
  });

  btnRestaurar.addEventListener('click', () => {
    plantilla = JSON.parse(JSON.stringify(PLANTILLA_DEFAULT));
    suplenteCambioId = null;
    jugadorActivoId = 'p1';
    guardarPlantilla();
    construirFormularioNomina('p1');
    renderizarTodo();
  });
}

function construirFormularioNomina(abrirId) {
  const lista = document.getElementById('editor-lista-jugadores');
  lista.innerHTML = '';

  const titulares = plantilla.filter(j => j.titular);
  const suplentes = plantilla.filter(j => !j.titular);

  const grupos = [
    { titulo: `⚽ Titulares en Campo (${titulares.length})`, jugadores: titulares },
    { titulo: `🔄 Banca de Suplentes (${suplentes.length})`, jugadores: suplentes }
  ];

  grupos.forEach(grupo => {
    if (grupo.jugadores.length === 0) return;

    const heading = document.createElement('div');
    heading.className = 'editor-section-heading';
    heading.textContent = grupo.titulo;
    lista.appendChild(heading);

    grupo.jugadores.forEach(j => {
      const estaAbierto = j.id === abrirId;
      const card = document.createElement('div');
      card.className = `editor-card ${estaAbierto ? 'abierto' : ''}`;
      card.dataset.id = j.id;

      const statsHTML = (j.stats || []).map(s => `
        <div class="editor-stat-row">
          <input type="text" class="st-k" value="${escaparHTML(s.k)}" placeholder="Atributo (ej. Pase)" aria-label="Nombre de estadística" />
          <input type="number" class="st-v" value="${escaparHTML(s.v)}" min="1" max="99" aria-label="Valor de estadística" />
        </div>
      `).join('');

      card.innerHTML = `
        <button type="button" class="editor-card-summary" aria-expanded="${estaAbierto ? 'true' : 'false'}">
          <span class="summary-left">
            <span class="summary-badge">#${escaparHTML(j.numero)}</span>
            <span class="summary-info">
              <span class="summary-name">${escaparHTML(j.nombre)}</span>
              <span class="summary-role">${escaparHTML(j.rol)}</span>
            </span>
          </span>
          <span class="summary-right">
            <span class="summary-status ${j.titular ? 'es-titular' : 'es-suplente'}">${j.titular ? 'Titular' : 'Suplente'}</span>
            <span class="summary-chevron" aria-hidden="true">▾</span>
          </span>
        </button>
        <div class="editor-card-body">
          <div class="field-grid-2">
            <div class="field-group">
              <label>Dorsal</label>
              <input type="number" class="inp-num" value="${escaparHTML(j.numero)}" min="1" max="99" />
            </div>
            <div class="field-group">
              <label>Nombre</label>
              <input type="text" class="inp-nombre" value="${escaparHTML(j.nombre)}" />
            </div>
          </div>

          <div class="field-group">
            <label>Posición / Rol Táctico</label>
            <input type="text" class="inp-rol" value="${escaparHTML(j.rol)}" />
          </div>

          <div class="field-group">
            <label>Condición en el equipo</label>
            <select class="inp-estado">
              <option value="titular" ${j.titular ? 'selected' : ''}>Titular en campo</option>
              <option value="suplente" ${!j.titular ? 'selected' : ''}>Suplente en banca</option>
            </select>
          </div>

          <div class="field-group">
            <label>Indicaciones Tácticas</label>
            <textarea class="inp-desc">${escaparHTML(j.desc)}</textarea>
          </div>

          <div class="field-group">
            <label>Estadísticas (Nombre y Valor)</label>
            <div class="editor-stats-stack">${statsHTML}</div>
          </div>

          <button type="button" class="btn-delete-player">🗑 Eliminar jugador</button>
        </div>
      `;

      const summaryBtn = card.querySelector('.editor-card-summary');
      summaryBtn.addEventListener('click', () => {
        const estabaAbierto = card.classList.contains('abierto');
        document.querySelectorAll('.editor-card').forEach(c => {
          c.classList.remove('abierto');
          const btn = c.querySelector('.editor-card-summary');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
        if (!estabaAbierto) {
          card.classList.add('abierto');
          summaryBtn.setAttribute('aria-expanded', 'true');
          setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
        }
      });

      card.querySelector('.btn-delete-player').addEventListener('click', () => {
        if (plantilla.length <= 7) {
          alert('Debe haber al menos 7 jugadores en la plantilla.');
          return;
        }
        plantilla = plantilla.filter(item => item.id !== j.id);
        construirFormularioNomina(null);
      });

      lista.appendChild(card);
    });
  });

  if (abrirId) {
    const abierta = lista.querySelector('.editor-card.abierto');
    if (abierta) {
      setTimeout(() => abierta.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
    }
  }
}
