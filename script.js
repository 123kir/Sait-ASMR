(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');

  function show(type, message) {
    status.textContent = message;
    status.classList.remove('is-error', 'is-success');
    status.classList.add(type === 'error' ? 'is-error' : 'is-success', 'is-visible');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var topic = form.elements.topic.value;
    var message = form.elements.message.value.trim();
    var consent = form.elements.consent.checked;

    if (name.length < 2) {
      show('error', 'Пожалуйста, укажите имя (не короче 2 символов).');
      return;
    }
    if (!email || email.indexOf('@') === -1) {
      show('error', 'Укажите корректный email для ответа.');
      return;
    }
    if (!topic) {
      show('error', 'Выберите, что вас интересует.');
      return;
    }
    if (message.length < 10) {
      show('error', 'Добавьте сообщение — минимум 10 символов.');
      return;
    }
    if (!consent) {
      show('error', 'Отметьте согласие на обработку персональных данных.');
      return;
    }

    show('success', 'Спасибо! Это демо-режим: данные пока не отправляются. Подключение отправки — в следующей версии.');
    form.reset();
  });
})();
