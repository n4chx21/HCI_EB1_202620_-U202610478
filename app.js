/* =========================================================
   LÓGICA INTERACTIVA - LATAM CONECTA
   Evidencia de Principios IHC y Control Humano sobre IA
   ========================================================= */

// --- SEGMENTO 1: VIAJERO FRECUENTE ---
function mostrarPaseOffline() {
  const box = document.getElementById('feedback-ejecutivo');
  box.style.display = 'block';
  box.innerHTML = 'Tarjeta de embarque LA 2410 (Asiento 2A · Puerta B14) cargada desde caché local. Disponible sin conexión a internet.';
}

function confirmarCheckinRapido() {
  const box = document.getElementById('feedback-ejecutivo');
  box.style.display = 'block';
  box.innerHTML = 'Check-in confirmado en 1 toque. Tu pase digital ha sido actualizado.';
}

function enfocarReprogramacion() {
  const panel = document.getElementById('panel-ia-ejecutivo');
  panel.scrollIntoView({ behavior: 'smooth' });
}

function aprobarCambioIA() {
  const seleccion = document.getElementById('opcion-vuelo-ia').value;
  const box = document.getElementById('feedback-ia-vuelo');
  box.style.display = 'block';
  box.innerHTML = `Cambio aprobado manualmente por el usuario: Nuevo itinerario ${seleccion}. Sin penalidad.`;
}

function rechazarCambioIA() {
  const box = document.getElementById('feedback-ia-vuelo');
  box.style.display = 'block';
  box.innerHTML = 'Sugerencia de IA descartada. Conservas tu vuelo original LA 2410 (14:30).';
}

function canjearUpgrade() {
  const saldoEl = document.getElementById('saldo-millas');
  const box = document.getElementById('feedback-millas');
  saldoEl.textContent = '38,500';
  box.style.display = 'block';
  box.innerHTML = 'Upgrade a cabina Premium confirmado. Nuevo saldo transparente: 38,500 millas.';
}

// --- SEGMENTO 2: FAMILIA Y GRUPOS ---
const preciosBase = [180, 180, 140, 140];
const maletas = [1, 1, 0, 0];
const costoMaleta = 40;

function recalcularTotalFamiliar() {
  let total = 0;
  for (let i = 0; i < preciosBase.length; i++) {
    total += preciosBase[i] + maletas[i] * costoMaleta;
    const span = document.getElementById(`maleta-${i}`);
    if (span) span.textContent = maletas[i];
  }
  const totalEl = document.getElementById('total-familiar');
  const btnPagar = document.getElementById('btn-pagar-familia');
  if (totalEl) totalEl.textContent = `$${total} USD`;
  if (btnPagar && !btnPagar.disabled) {
    btnPagar.textContent = `Confirmar Compra Segura ($${total} USD)`;
  }
}

function cambiarMaleta(indice, delta) {
  maletas[indice] = Math.max(0, Math.min(3, maletas[indice] + delta));
  recalcularTotalFamiliar();
}

function aplicarCotizacionIA() {
  maletas[0] = 1;
  maletas[1] = 1;
  maletas[2] = 0;
  maletas[3] = 0;
  recalcularTotalFamiliar();
  seleccionarFila(12);
  const box = document.getElementById('feedback-ia-familia');
  box.style.display = 'block';
  box.innerHTML = 'Cotización IA aplicada: 2 maletas de 23 kg asignadas y 4 asientos contiguos en Fila 12. Puedes editar cualquier valor antes de pagar.';
}

function seleccionarFila(fila) {
  const asientos = document.querySelectorAll('.cabin-grid .seat:not(.occupied)');
  asientos.forEach((seat) => {
    if (seat.textContent.startsWith(String(fila))) {
      seat.classList.remove('available');
      seat.classList.add('selected');
    } else {
      seat.classList.remove('selected');
      seat.classList.add('available');
    }
  });
  const estado = document.getElementById('estado-asientos');
  if (estado) {
    estado.textContent = `Selección actual: Fila ${fila} completa (${fila}A, ${fila}B, ${fila}C, ${fila}D) · Sin cargo extra`;
  }
}

function procesarPagoSeguro() {
  const btn = document.getElementById('btn-pagar-familia');
  const box = document.getElementById('feedback-pago');
  // Principio HCI: Prevención de errores (bloqueo inmediato tras primer clic)
  btn.disabled = true;
  btn.textContent = 'Validando pago con tu banco... No cierres esta ventana';

  setTimeout(() => {
    box.style.display = 'block';
    box.innerHTML = 'Pago procesado correctamente (Transacción única verificada). Código de reserva grupal: LTM894.';
    btn.textContent = 'Reserva Confirmada';
  }, 1200);
}

// --- SEGMENTO 3: VIAJERO PRIMERIZO ---
function actualizarProgresoPrimerizo() {
  const checks = document.querySelectorAll('.checklist-item input[type="checkbox"]');
  let completados = 0;
  checks.forEach((c) => {
    if (c.checked) completados++;
  });
  const porcentaje = Math.round((completados / checks.length) * 100);
  const barra = document.getElementById('barra-progreso-viaje');
  const texto = document.getElementById('texto-progreso');
  if (barra) barra.style.width = `${porcentaje}%`;
  if (texto) texto.textContent = `Progreso de preparación: ${completados} de ${checks.length} requisitos listos (${porcentaje}%)`;
}

function alternarModoAR(modo) {
  const vistaAR = document.getElementById('vista-ar');
  const vistaTexto = document.getElementById('vista-texto');
  if (modo === 'ar') {
    vistaAR.style.display = 'block';
    vistaTexto.style.display = 'none';
  } else {
    vistaAR.style.display = 'none';
    vistaTexto.style.display = 'block';
  }
}
