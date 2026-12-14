document.addEventListener("DOMContentLoaded", () => {
  const toastBanner = document.getElementById("toastBanner");
  let toastTimeout = null;

  function showToast(message) {
    toastBanner.textContent = message;
    toastBanner.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.classList.remove("show");
    }, 2600);
  }

  // Selector para elegir cuál de las 3 pantallas ver
  const switchBtns = document.querySelectorAll(".switch-btn");
  const phoneWrappers = document.querySelectorAll(".phone-wrapper");

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.dataset.target;
      phoneWrappers.forEach((wrapper) => {
        if (target === "all" || wrapper.id === target) {
          wrapper.classList.remove("hidden");
        } else {
          wrapper.classList.add("hidden");
        }
      });
    });
  });

  document.querySelectorAll("[data-toast]").forEach((el) => {
    el.addEventListener("click", () => {
      showToast(el.dataset.toast);
    });
  });

  // Pantalla 1
  const sedesData = [
    {
      nombre: "Centro Médico Jesús María",
      tiempo: "15 min · 10 min viaje",
      copago: "S/ 15",
    },
    {
      nombre: "Policlínico Lince Salud",
      tiempo: "10 min · 14 min viaje",
      copago: "S/ 12",
    },
    {
      nombre: "Clínica San Isidro Norte",
      tiempo: "20 min · 8 min viaje",
      copago: "S/ 20",
    },
  ];
  let sedeIndex = 0;

  const sedeNombre = document.getElementById("sedeNombre");
  const sedeTiempo = document.getElementById("sedeTiempo");
  const sedeCopago = document.getElementById("sedeCopago");

  function renderSede(index) {
    const sede = sedesData[index];
    sedeNombre.textContent = sede.nombre;
    sedeTiempo.textContent = sede.tiempo;
    sedeCopago.textContent = sede.copago;
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      const filter = chip.dataset.filter;
      if (filter === "cerca") sedeIndex = 0;
      if (filter === "economico") sedeIndex = 1;
      if (filter === "rapido") sedeIndex = 2;
      renderSede(sedeIndex);
      showToast(`Filtro aplicado: ${chip.textContent.trim()}`);
    });
  });

  let selectedSlot = "09:30 AM";
  document.querySelectorAll(".slot-btn").forEach((slot) => {
    slot.addEventListener("click", () => {
      document.querySelectorAll(".slot-btn").forEach((s) => s.classList.remove("selected"));
      slot.classList.add("selected");
      selectedSlot = slot.dataset.time;
    });
  });

  document.getElementById("btnMasSedes").addEventListener("click", () => {
    sedeIndex = (sedeIndex + 1) % sedesData.length;
    renderSede(sedeIndex);
    showToast(`Mostrando sede: ${sedesData[sedeIndex].nombre}`);
  });

  document.getElementById("btnEditarFiltros").addEventListener("click", () => {
    const input = document.getElementById("searchInput1");
    input.focus();
    showToast("Edita tu búsqueda o elige otro filtro rápido");
  });

  document.getElementById("btnReservar1").addEventListener("click", () => {
    showToast(`Turno reservado: ${sedeNombre.textContent} a las ${selectedSlot}`);
  });

  // Pantalla 2
  const selectMenor = document.getElementById("selectMenor");
  const statusBoxMenor = document.getElementById("statusBoxMenor");
  const statusIconMenor = document.getElementById("statusIconMenor");
  const statusTextMenor = document.getElementById("statusTextMenor");
  const btnConfirmar2 = document.getElementById("btnConfirmar2");

  selectMenor.addEventListener("change", () => {
    const val = selectMenor.value;
    if (val === "lucas") {
      statusBoxMenor.classList.add("warning");
      statusIconMenor.textContent = "!";
      statusTextMenor.textContent = "Edad fuera de campaña (requiere 2 a 11 años)";
      btnConfirmar2.disabled = true;
      btnConfirmar2.style.opacity = "0.55";
    } else {
      statusBoxMenor.classList.remove("warning");
      statusIconMenor.textContent = "✓";
      statusTextMenor.textContent = "Cumple requisitos / Cupo verificado";
      btnConfirmar2.disabled = false;
      btnConfirmar2.style.opacity = "1";
    }
  });

  document.getElementById("btnAtras2").addEventListener("click", () => {
    showToast("Volviendo al paso 2: Requisitos");
  });

  btnConfirmar2.addEventListener("click", () => {
    const menorNombre = selectMenor.options[selectMenor.selectedIndex].text.split("·")[0].trim();
    showToast(`Reserva confirmada para ${menorNombre}`);
  });

  // Pantalla 3
  const selectedOptionText = document.getElementById("selectedOptionText");
  const seniorCards = document.querySelectorAll(".senior-option-card[data-option]");

  seniorCards.forEach((card) => {
    card.addEventListener("click", () => {
      seniorCards.forEach((c) => c.classList.remove("selected-option"));
      card.classList.add("selected-option");
      const choice = card.dataset.option;
      selectedOptionText.textContent = choice;
      showToast(`Seleccionado: ${choice}`);
    });
  });

  const btnVoz3 = document.getElementById("btnVoz3");
  const voiceStatusText = document.getElementById("voiceStatusText");
  let listening = false;

  btnVoz3.addEventListener("click", () => {
    listening = !listening;
    if (listening) {
      btnVoz3.classList.add("listening");
      voiceStatusText.textContent = "Escuchando... di tu consulta";
      showToast("Micrófono activado");
    } else {
      btnVoz3.classList.remove("listening");
      voiceStatusText.textContent = "Toca y di lo que necesitas";
      selectedOptionText.textContent = "Chequeo general (por voz)";
      showToast("Voz capturada: Chequeo general");
    }
  });

  document.getElementById("btnContinuar3").addEventListener("click", () => {
    showToast(`Avanzando con: ${selectedOptionText.textContent}`);
  });

  document.getElementById("btnEnviarFamiliar").addEventListener("click", () => {
    showToast("Resumen enviado por WhatsApp a Hija: Ana");
  });
});
