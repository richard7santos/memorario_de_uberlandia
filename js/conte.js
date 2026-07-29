// Memorário de Uberlândia — página "Conte sua história"
// Pré-visualização de fotos, nome do vídeo selecionado e tela de agradecimento
// (demonstração: nada é enviado a um servidor)

(function () {
  'use strict';

  // ------------------------------------------------------------------
  // Fotos: mostra a imagem escolhida dentro do próprio slot
  // ------------------------------------------------------------------
  document.querySelectorAll('.photo-slot input[type="file"]').forEach(function (input) {
    input.addEventListener('change', function () {
      var slot = input.closest('.photo-slot');
      var arquivo = input.files && input.files[0];
      if (!arquivo) return;

      var imgAntiga = slot.querySelector('img');
      if (imgAntiga) imgAntiga.remove();

      var img = document.createElement('img');
      img.alt = arquivo.name;
      img.src = URL.createObjectURL(arquivo);
      slot.appendChild(img);
    });
  });

  // ------------------------------------------------------------------
  // Vídeo: exibe o nome do arquivo selecionado
  // ------------------------------------------------------------------
  var inputVideo = document.getElementById('input-video');
  var labelVideo = document.getElementById('video-label');
  if (inputVideo && labelVideo) {
    inputVideo.addEventListener('change', function () {
      var arquivo = inputVideo.files && inputVideo.files[0];
      labelVideo.textContent = arquivo ? arquivo.name : 'Nenhum vídeo selecionado';
    });
  }

  // ------------------------------------------------------------------
  // Envio: troca o formulário pela mensagem de agradecimento
  // ------------------------------------------------------------------
  var form = document.getElementById('form-historia');
  var telaForm = document.getElementById('tela-formulario');
  var telaObrigado = document.getElementById('tela-obrigado');

  if (form) {
    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      telaForm.hidden = true;
      telaObrigado.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
