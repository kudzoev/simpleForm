const form = document.getElementById('contactForm');

function clearAllErrors() {
    const errorMessages = document.querySelectorAll('.form__error-message');
    const errorInputs = document.querySelectorAll('.form__input--error, .form__select--error, .form__textarea--error');
    const checkboxGroup = document.getElementById('agreementGroup'); 

    errorMessages.forEach(msg => {
        msg.textContent = '';
        msg.classList.remove('form__error-message--visible');
    });

    errorInputs.forEach(input => {
        input.classList.remove('form__input--error', 'form__select--error', 'form__textarea--error');
    });

    if (checkboxGroup) checkboxGroup.classList.remove('has-error');
}

function showError(inputId, message) {
    const errorElement = document.getElementById(inputId + 'Error');
    const inputElement = document.getElementById(inputId);

    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('form__error-message--visible');
    }

    if (inputElement) {
        if (inputElement.tagName === 'SELECT') {
            inputElement.classList.add('form__select--error');
        } else if (inputElement.tagName === 'TEXTAREA') {
            inputElement.classList.add('form__textarea--error');
        } else {
            inputElement.classList.add('form__input--error');
        }
    }
}


function applyPhoneMask(input) {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, ''); 

        if (value.startsWith('7') || value.startsWith('8')) {
            value = value.slice(1);
        }

        let formatted = '+7 ';
        if (value.length > 0) formatted += '(' + value.slice(0, 3);
        if (value.length > 3) formatted += ') ' + value.slice(3, 6);
        if (value.length > 6) formatted += '-' + value.slice(6, 8);
        if (value.length > 8) formatted += '-' + value.slice(8, 10);

        e.target.value = formatted.trim();
    });
}


function validateForm() {
    clearAllErrors();
    let isValid = true;


    const name = document.getElementById('name').value.trim();
    if (name.length < 2) {
        showError('name', 'Имя должно содержать минимум 2 символа');
        isValid = false;
    }


    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email', 'Введите корректный email адрес');
        isValid = false;
    }


    const phone = document.getElementById('phone').value.trim();
    if (phone.length < 16) { 
        showError('phone', 'Введите полный номер телефона');
        isValid = false;
    }


    const subject = document.getElementById('subject').value;

    /* if (!subject) {
            showError('subject', 'Выберите тему обращения');
        isValid = false;
        }*/


    const message = document.getElementById('message').value.trim();
    if (message.length < 10) {
        showError('message', 'Сообщение должно содержать минимум 10 символов');
        isValid = false;
    }


    const agreement = document.getElementById('agreement').checked;
    if (!agreement) {
        const checkboxGroup = document.getElementById('agreementGroup') || 
                                document.querySelector('.form__group--checkbox');
        if (checkboxGroup) checkboxGroup.classList.add('has-error');
        
        const agreementError = document.getElementById('agreementError');
        if (agreementError) {
            agreementError.textContent = 'Необходимо дать согласие на обработку данных';
            agreementError.classList.add('form__error-message--visible');
        }
        isValid = false;
    }

    return isValid;
}


form.addEventListener('submit', function(e) {
    e.preventDefault();        

    if (validateForm()) {

        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
            background: #ecfdf5;
            color: #10b981;
            padding: 16px;
            border-radius: 8px;
            text-align: center;
            font-weight: 600;
            margin-top: 24px;
            border: 1px solid #a7f3d0;
        `;
        successMessage.textContent = '✅ Форма успешно отправлена! Спасибо, мы свяжемся с вами в ближайшее время.';


        form.parentNode.insertBefore(successMessage, form.nextSibling);


        setTimeout(() => {
            form.reset();
            clearAllErrors();
            if (successMessage.parentNode) successMessage.parentNode.removeChild(successMessage);
        }, 4000);
    }
});


window.addEventListener('load', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        applyPhoneMask(phoneInput);
    }
});
