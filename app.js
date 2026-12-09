const STORAGE_KEY = 'fcsb_coach_board_v4';

const PLANTILLA_DEFAULT = [
  {
    id: 'p_maikol', numero: 13, nombre: 'Maikol', rol: '🧤 Arquero', titular: true, esPortero: true,
    x: 50, y: 88,
    desc: 'Última línea y primer eslabón del ataque. Distribución rápida activa el contragolpe y ordena el bloque defensivo.',
    rolDef: 'Última línea', rolOf: 'Salida rápida',
    stats: [{ k: 'Reflejos', v: 88 }, { k: 'Posición', v: 86 }, { k: 'Salida', v: 85 }]
  },
  {
    id: 'p_yamamoto', numero: 2, nombre: 'Yamamoto', rol: '🛡 Central Derecho', titular: true, esPortero: false,
    x: 68, y: 72,
    desc: 'Eje del bloque defensivo derecho. Cubre el carril derecho y asegura el primer pase limpio hacia Edson o Sebastian.',
    rolDef: 'Cierre derecho', rolOf: '1er pase limpio',
    stats: [{ k: 'Defensa', v: 86 }, { k: 'Pase', v: 80 }, { k: 'Posición', v: 84 }]
  },
  {
    id: 'p_vesga', numero: 14, nombre: 'Vesga', rol: '🛡 Central · Medio Centro', titular: true, esPortero: false,
    x: 32, y: 72,
    desc: 'Central izquierdo con vocación de mediocentro. Aporta salida clara desde el fondo y respaldo en la contención.',
    rolDef: 'Cierre izq. / Apoyo', rolOf: 'Salida y equilibrio',
    stats: [{ k: 'Defensa', v: 84 }, { k: 'Pase', v: 82 }, { k: 'Posición', v: 83 }]
  },
  {
    id: 'p_edson', numero: 18, nombre: 'Edson', rol: '⚙️ Mediocentro', titular: true, esPortero: false,
    x: 50, y: 52,
    desc: 'Ancla en la línea de 3 volantes. Equilibra transiciones, recupera en zona media y conecta defensa con ataque.',
    rolDef: 'Contención eje', rolOf: 'Distribución corta',
    stats: [{ k: 'Defensa', v: 85 }, { k: 'Pase', v: 84 }, { k: 'Físico', v: 86 }]
  },
  {
    id: 'p_sebastian', numero: 10, nombre: 'Sebastian', rol: '⭐ Armador', titular: true, esPortero: false,
    x: 20, y: 46,
    desc: 'Conductor creativo del equipo. Filtra pases entre líneas, maneja los tiempos y abastece a los delanteros.',
    rolDef: 'Presión tras pérdida', rolOf: 'Creación y último pase',
    stats: [{ k: 'Visión', v: 91 }, { k: 'Pase', v: 90 }, { k: 'Técnica', v: 89 }]
  },
  {
    id: 'p_alejo', numero: 9, nombre: 'Alejo', rol: '⚡ Delantero o Ala', titular: true, esPortero: false,
    x: 80, y: 46,
    desc: 'Atacante versátil por banda o como referencia. Desborda en velocidad y pisa el área para definir.',
    rolDef: 'Presión banda', rolOf: 'Desborde y gol',
    stats: [{ k: 'Gol', v: 88 }, { k: 'Velocidad', v: 87 }, { k: 'Físico', v: 85 }]
  },
  {
    id: 'p_jhair', numero: 23, nombre: 'Jhair', rol: '⚡ Delantero o Ala', titular: true, esPortero: false,
    x: 50, y: 20,
    desc: 'Punta de lanza y extremo desequilibrante. Presiona la salida rival, ataca los espacios y define en el área.',
    rolDef: 'Presión salida', rolOf: 'Ruptura y definición',
    stats: [{ k: 'Velocidad', v: 89 }, { k: 'Gol', v: 87 }, { k: 'Movim.', v: 86 }]
  },
  {
    id: 'p_plin', numero: 8, nombre: 'Julián Plin', rol: '🔄 Pivote · Armador', titular: false, esPortero: false,
    x: 50, y: 50,
    desc: 'Relevo de jerarquía en el mediocampo. Combina recuperación de pivote con visión de armador para manejar el partido.',
    rolDef: 'Equilibrio pivote', rolOf: 'Organización y pase',
    stats: [{ k: 'Pase', v: 89 }, { k: 'Visión', v: 88 }, { k: 'Físico', v: 84 }]
  },
  {
    id: 'p_negro9', numero: 99, nombre: 'Negro9', rol: '🔄 Pivote · Delantero', titular: false, esPortero: false,
    x: 50, y: 34,
    desc: 'Jugador polivalente de potencia física. Puede sostener el mediocampo como pivote o jugar arriba como delantero.',
    rolDef: 'Choque y recuperación', rolOf: 'Pivoteo / Área',
    stats: [{ k: 'Físico', v: 88 }, { k: 'Gol', v: 85 }, { k: 'Defensa', v: 80 }]
  },
  {
    id: 'p_carlos', numero: 7, nombre: 'Carlos', rol: '🔄 Pasador · Medio Campo', titular: false, esPortero: false,
    x: 30, y: 48,
    desc: 'Mediocampista de toque preciso. Da claridad en la salida, cambia de frente y mantiene la posesión bajo presión.',
    rolDef: 'Cobertura media', rolOf: 'Pase largo y control',
    stats: [{ k: 'Pase', v: 90 }, { k: 'Técnica', v: 86 }, { k: 'Visión', v: 85 }]
  },
  {
    id: 'p_lobo', numero: 4, nombre: 'Lobo', rol: '🔄 Central Derecho', titular: false, esPortero: false,
    x: 68, y: 72,
    desc: 'Relevo natural para el sector derecho de la defensa. Firme en el mano a mano y seguro en el juego aéreo.',
    rolDef: 'Marca sector der.', rolOf: 'Despeje y apoyo',
    stats: [{ k: 'Defensa', v: 85 }, { k: 'Físico', v: 86 }, { k: 'Posición', v: 82 }]
  },
  {
    id: 'p_millonarios', numero: 6, nombre: 'Millonarios', rol: '🔄 Medio Centro', titular: false, esPortero: false,
    x: 50, y: 52,
    desc: 'Volante central de ida y vuelta. Refuerza la marca en el medio campo y aporta intensidad en la recuperación.',
    rolDef: 'Presión y marca', rolOf: 'Apoyo en transición',
    stats: [{ k: 'Físico', v: 87 }, { k: 'Defensa', v: 84 }, { k: 'Pase', v: 81 }]
  }
];

let plantilla = cargarPlantilla();
let jugadorActivoId = 'p_maikol';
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
    jugadorActivoId = 'p_maikol';
    guardarPlantilla();
    construirFormularioNomina('p_maikol');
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
