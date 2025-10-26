/**
* PHP Email Form Validation - v3.11
* URL: https://bootstrapmade.com/php-email-form/
* Author: BootstrapMade.com
*/
/*
 (function () {
  "use strict";

  let forms = document.querySelectorAll('.php-email-form');

  forms.forEach( function(e) {
    e.addEventListener('submit', function(event) {
      event.preventDefault();

      let thisForm = this;

      let action = thisForm.getAttribute('action');
      let recaptcha = thisForm.getAttribute('data-recaptcha-site-key');
      
      if( ! action ) {
        displayError(thisForm, 'The form action property is not set!');
        return;
      }
      thisForm.querySelector('.loading').classList.add('d-block');
      thisForm.querySelector('.error-message').classList.remove('d-block');
      thisForm.querySelector('.sent-message').classList.remove('d-block');

      let formData = new FormData( thisForm );

      if ( recaptcha ) {
        if(typeof grecaptcha !== "undefined" ) {
          grecaptcha.ready(function() {
            try {
              grecaptcha.execute(recaptcha, {action: 'php_email_form_submit'})
              .then(token => {
                formData.set('recaptcha-response', token);
                php_email_form_submit(thisForm, action, formData);
              })
            } catch(error) {
              displayError(thisForm, error);
            }
          });
        } else {
          displayError(thisForm, 'The reCaptcha javascript API url is not loaded!')
        }
      } else {
        php_email_form_submit(thisForm, action, formData);
      }
    });
  });

  function php_email_form_submit(thisForm, action, formData) {
    fetch(action, {
      method: 'POST',
      body: formData,
      headers: {'X-Requested-With': 'XMLHttpRequest'}
    })
    .then(response => {
      if( response.ok ) {
        return response.text();
      } else {
        throw new Error(`${response.status} ${response.statusText} ${response.url}`); 
      }
    })
    .then(data => {
      thisForm.querySelector('.loading').classList.remove('d-block');
      if (data.trim() == 'OK') {
        thisForm.querySelector('.sent-message').classList.add('d-block');
        thisForm.reset(); 
      } else {
        throw new Error(data ? data : 'Form submission failed and no error message returned from: ' + action); 
      }
    })
    .catch((error) => {
      displayError(thisForm, error);
    });
  }

  function displayError(thisForm, error) {
    thisForm.querySelector('.loading').classList.remove('d-block');
    thisForm.querySelector('.error-message').innerHTML = error;
    thisForm.querySelector('.error-message').classList.add('d-block');
  }

})();
*/

document.querySelector('.php-email-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const token = '8115519916:AAHvJ5AQ91ryXoGFaV-MsN7yqCTgQ8UoVM4';
  const chatId = '786684867';
  const form = this;
  const formData = new FormData(form);

  let message = '📩 Нове повідомлення з сайту:\n';

  for (let [key, value] of formData.entries()) {
    const input = form.querySelector(`[name="${key}"]`);
    const wrapper = input?.closest('.form-field');

    // Пропускаем, если родитель имеет класс form-email или form-subject
    if (wrapper?.classList.contains('form-email') || wrapper?.classList.contains('form-subject')) {
      continue;
    }

    message += `🔹 ${key}: ${value}\n`;
  }

  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message
    })
  })
  .then(res => {
    if (res.ok) {
      form.querySelector('.sent-message').classList.add('d-block');
      form.reset();
    } else {
      form.querySelector('.error-message').textContent = 'Помилка при відправці';
      form.querySelector('.error-message').classList.add('d-block');
    }
  })
  .catch(err => {
    form.querySelector('.error-message').textContent = 'Помилка з’єднання';
    form.querySelector('.error-message').classList.add('d-block');
    console.error(err);
  });
});