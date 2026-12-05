/**
 * Yaira Beauty Brows - Lógica interactiva de agendamiento por WhatsApp
 */
(function () {
  const WHATSAPP_NUMBER = '573005052909';

  const form = document.getElementById('bookingForm');
  const clientNameInput = document.getElementById('clientName');
  const dateInput = document.getElementById('appointmentDate');
  const customTimeInput = document.getElementById('customTime');
  const notesInput = document.getElementById('clientNotes');
  const previewText = document.getElementById('messagePreviewText');
  const errorBox = document.getElementById('formError');
  const successBox = document.getElementById('formSuccess');
  const fallbackWaLink = document.getElementById('fallbackWaLink');
  const timeChips = document.querySelectorAll('.time-chip');
  const serviceButtons = document.querySelectorAll('.select-service-btn');
  const serviceRadios = document.querySelectorAll('input[name="service"]');
  const yearEl = document.getElementById('currentYear');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Configurar fecha mínima (hoy) y valor por defecto (hoy)
  function getTodayISO() {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
  }

  const todayISO = getTodayISO();
  if (dateInput) {
    dateInput.min = todayISO;
    if (!dateInput.value) {
      dateInput.value = todayISO;
    }
  }

  function formatSpanishDate(isoDate) {
    if (!isoDate) return '[Fecha por definir]';
    const [year, month, day] = isoDate.split('-').map(Number);
    if (!year || !month || !day) return isoDate;
    const localDate = new Date(year, month - 1, day);
    return localDate.toLocaleDateString('es-CO', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  function getSelectedService() {
    const checked = document.querySelector('input[name="service"]:checked');
    return checked ? checked.value : 'Cejas Semipermanentes ($10.000)';
  }

  function buildWhatsAppMessage() {
    const name = clientNameInput.value.trim() || '[Tu nombre]';
    const service = getSelectedService();
    const formattedDate = formatSpanishDate(dateInput.value);
    const time = customTimeInput.value.trim() || '[Hora por definir]';
    const notes = notesInput.value.trim();

    const lines = [
      '✨ *Hola Yaira Beauty Brows!* ✨',
      'Quiero agendar una cita en *San Luis*:',
      '',
      `👤 *Nombre:* ${name}`,
      `💆‍♀️ *Servicio:* ${service}`,
      `📅 *Fecha:* ${formattedDate}`,
      `🕒 *Hora:* ${time}`,
    ];

    if (notes) {
      lines.push(`📝 *Nota:* ${notes}`);
    }

    lines.push('', '¿Me confirmas disponibilidad, por favor? 💜');
    return lines.join('\n');
  }

  function updatePreview() {
    if (previewText) {
      previewText.textContent = buildWhatsAppMessage();
    }
  }

  // Sincronizar chips de horario rápido
  timeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      timeChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      customTimeInput.value = chip.dataset.time || '';
      updatePreview();
    });
  });

  customTimeInput.addEventListener('input', () => {
    const val = customTimeInput.value.trim().toUpperCase();
    timeChips.forEach((chip) => {
      chip.classList.toggle('active', (chip.dataset.time || '').toUpperCase() === val);
    });
    updatePreview();
  });

  // Botones de tarjetas de servicio que seleccionan el servicio y hacen scroll
  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetService = btn.dataset.service;
      serviceRadios.forEach((radio) => {
        if (radio.value === targetService) {
          radio.checked = true;
        }
      });
      updatePreview();
      document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        clientNameInput?.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Actualizar vista previa en vivo
  [clientNameInput, dateInput, notesInput].forEach((el) => {
    el?.addEventListener('input', updatePreview);
  });
  serviceRadios.forEach((radio) => {
    radio.addEventListener('change', updatePreview);
  });

  // Envío del formulario hacia WhatsApp
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    errorBox.hidden = true;
    successBox.hidden = true;

    const name = clientNameInput.value.trim();
    const dateVal = dateInput.value;
    const timeVal = customTimeInput.value.trim();

    if (!name) {
      errorBox.textContent = 'Por favor escribe tu nombre completo para personalizar tu cita.';
      errorBox.hidden = false;
      clientNameInput.focus();
      return;
    }

    if (!dateVal) {
      errorBox.textContent = 'Por favor selecciona una fecha deseada para tu cita.';
      errorBox.hidden = false;
      dateInput.focus();
      return;
    }

    if (!timeVal) {
      errorBox.textContent = 'Por favor indica o selecciona la hora que prefieres.';
      errorBox.hidden = false;
      customTimeInput.focus();
      return;
    }

    const message = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    fallbackWaLink.href = waUrl;
    successBox.hidden = false;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  // Inicializar vista previa al cargar
  updatePreview();
})();
