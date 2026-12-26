// ====================================================================
// Tapicero Ramón — lógica de la página (sin frameworks, JS puro)
//
// *** PARA PONER EL NÚMERO REAL DE WHATSAPP, CAMBIAR SOLO ESTA LÍNEA ***
// Formato: código de país + código de área + número, todo junto, sin
// espacios, sin "+" y sin el "0" ni el "15" delante.
// Ejemplo Buenos Aires: 5491122334455
const WHATSAPP_NUMBER = '5491158066566';
// ====================================================================

(function () {
  'use strict';

  function waLink(numero, texto) {
    return 'https://wa.me/' + numero + '?text=' + encodeURIComponent(texto);
  }

  function setAllHrefs(selector, href) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.setAttribute('href', href);
    });
  }

  // ---------- Links generales de WhatsApp (nav, hero, footer) ----------
  var MENSAJE_GENERAL = 'Hola Ramón! Vi tu página de tapicería y quería hacerte una consulta.';
  setAllHrefs('.js-wa-general', waLink(WHATSAPP_NUMBER, MENSAJE_GENERAL));

  // ---------- Lightbox ----------
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');

  function openLightbox(src, alt, caption) {
    lightboxImg.setAttribute('src', src);
    lightboxImg.setAttribute('alt', alt);
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
  }
  function closeLightbox() {
    lightbox.hidden = true;
  }
  document.querySelectorAll('[data-lightbox]').forEach(function (el) {
    el.addEventListener('click', function () {
      openLightbox(el.getAttribute('data-src'), el.getAttribute('data-alt'), el.getAttribute('data-caption'));
    });
  });
  lightbox.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-fig').addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  // ---------- Formulario de presupuesto ----------
  var form = {
    nombre: '',
    tipo: 'Sillón / butaca',
    tipoOtro: '',
    cantidad: '1',
    material: 'Cuerina',
    materialOtro: '',
    medidas: '',
    presupuesto: '',
    disponibilidad: ''
  };

  var $nombre = document.getElementById('f-nombre');
  var $tipo = document.getElementById('f-tipo');
  var $tipoOtroField = document.getElementById('f-tipo-otro-field');
  var $tipoOtro = document.getElementById('f-tipo-otro');
  var $cantidad = document.getElementById('f-cantidad');
  var $material = document.getElementById('f-material');
  var $materialOtroField = document.getElementById('f-material-otro-field');
  var $materialOtro = document.getElementById('f-material-otro');
  var $medidas = document.getElementById('f-medidas');
  var $presupuesto = document.getElementById('f-presupuesto');
  var $disponibilidad = document.getElementById('f-disponibilidad');
  var $preview = document.getElementById('mensaje-preview');
  var $waFormBtn = document.getElementById('wa-form-btn');

  function buildMensaje() {
    var tipoFinal = form.tipo === 'Otro' ? (form.tipoOtro.trim() || 'Otro (sin especificar)') : form.tipo;
    var materialFinal = form.material === 'Otro' ? (form.materialOtro.trim() || 'Otro (sin especificar)') : form.material;
    var cantidadFinal = (form.cantidad + '').trim() || '1';
    var medidasFinal = form.medidas.trim() || 'A confirmar con el tapicero';
    var presupuestoFinal = form.presupuesto.toString().trim() ? ('$' + form.presupuesto.toString().trim()) : 'A confirmar';
    var disponibilidadFinal = form.disponibilidad.trim() || 'A coordinar';

    var lineas = [
      'Hola Ramón! Te escribo desde tu página para pedirte un presupuesto.',
      form.nombre.trim() ? ('Nombre: ' + form.nombre.trim()) : null,
      'Qué quiero tapizar: ' + tipoFinal,
      'Cantidad: ' + cantidadFinal,
      'Material: ' + materialFinal,
      'Medidas del mueble: ' + medidasFinal,
      'Presupuesto disponible: ' + presupuestoFinal,
      'Disponibilidad para la cita: ' + disponibilidadFinal,
      'Quedo atento/a, muchas gracias!'
    ].filter(function (l) { return !!l; });

    return lineas.join('\n');
  }

  function updatePreview() {
    var mensaje = buildMensaje();
    $preview.textContent = mensaje;
    $waFormBtn.setAttribute('href', waLink(WHATSAPP_NUMBER, mensaje));
  }

  function bind(el, key, after) {
    el.addEventListener('input', function () {
      form[key] = el.value;
      if (after) after();
      updatePreview();
    });
  }

  bind($nombre, 'nombre');
  bind($tipo, 'tipo', function () { $tipoOtroField.hidden = form.tipo !== 'Otro'; });
  bind($tipoOtro, 'tipoOtro');
  bind($cantidad, 'cantidad');
  bind($material, 'material', function () { $materialOtroField.hidden = form.material !== 'Otro'; });
  bind($materialOtro, 'materialOtro');
  bind($medidas, 'medidas');
  bind($presupuesto, 'presupuesto');
  bind($disponibilidad, 'disponibilidad');

  updatePreview();

  // ---------- Chat widget ----------
  var chatPanel = document.getElementById('chat-panel');
  var chatLauncher = document.getElementById('chat-launcher');
  var chatClose = document.getElementById('chat-close');
  var chatShowFlow = document.getElementById('chat-flow-bubble');
  var chatShowPrecio = document.getElementById('chat-precio-bubble');
  var chatMsgInput = document.getElementById('chat-msg');
  var chatSendBtn = document.getElementById('chat-send-btn');

  chatLauncher.addEventListener('click', function () {
    chatPanel.hidden = !chatPanel.hidden;
  });
  chatClose.addEventListener('click', function () { chatPanel.hidden = true; });
  document.getElementById('chat-chip-flow').addEventListener('click', function () {
    chatShowFlow.hidden = !chatShowFlow.hidden;
  });
  document.getElementById('chat-chip-precio').addEventListener('click', function () {
    chatShowPrecio.hidden = !chatShowPrecio.hidden;
  });
  document.getElementById('chat-chip-presupuesto').addEventListener('click', function () {
    chatPanel.hidden = true;
  });

  function updateChatSendLink() {
    var texto = chatMsgInput.value.trim() || 'Hola Ramón! Te escribo desde el chat de tu página.';
    chatSendBtn.setAttribute('href', waLink(WHATSAPP_NUMBER, texto));
  }
  chatMsgInput.addEventListener('input', updateChatSendLink);
  updateChatSendLink();
})();
